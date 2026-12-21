#!/usr/bin/env node
/**
 * hunt-conversion.mjs — eBay Browse API hunt for the Parts Finder
 * search-link conversion job (run87, API route). Replaces the
 * bot-walled browser route with the SAME Browse API the live price
 * feed has used since 2026-12-16 (same repo secrets, client-
 * credentials grant, campaign id 5339257663).
 *
 * For each part in hunt-input.json: keyword search (new, Fixed
 * Price), rank by delivered total, then getItem on the top
 * candidates to read the item specifics (localizedAspects: Brand,
 * Manufacturer Part Number), seller record, estimated availability
 * and shipping detail. Raw candidate data is written to
 * hunt-output.json; verification/adjudication happens in the
 * conversion coordinator pass, exactly as browser tallies were
 * coordinator-reviewed in prior runs.
 *
 * Credentials ONLY from environment: EBAY_CLIENT_ID, EBAY_CERT_ID.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const MARKETPLACE_ID = process.env.EBAY_MARKETPLACE_ID || "EBAY_US";
const CAMPAIGN_ID = process.env.EBAY_CAMPAIGN_ID || "5339257663";
const TOKEN_URL = "https://api.ebay.com/identity/v1/oauth2/token";
const SEARCH_URL = "https://api.ebay.com/buy/browse/v1/item_summary/search";
const ITEM_URL = "https://api.ebay.com/buy/browse/v1/item";
const SCOPE = "https://api.ebay.com/oauth/api_scope";
const MAX_GETITEM_PER_PART = 8;
const GAP_MS = 200;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getAppToken() {
  const basic = Buffer.from(`${process.env.EBAY_CLIENT_ID}:${process.env.EBAY_CERT_ID}`).toString("base64");
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { Authorization: `Basic ${basic}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "client_credentials", scope: SCOPE }).toString(),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Token request failed: HTTP ${res.status} ${text}`);
  const body = JSON.parse(text);
  if (!body.access_token) throw new Error("Token response carried no access_token");
  return body.access_token;
}

function apiHeaders(token) {
  return {
    Authorization: `Bearer ${token}`,
    "X-EBAY-C-MARKETPLACE-ID": MARKETPLACE_ID,
    "X-EBAY-C-ENDUSERCTX": `affiliateCampaignId=${CAMPAIGN_ID}`,
  };
}

async function fetchJson(url, headers) {
  let last = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await fetch(url, { headers });
    const text = await res.text();
    if (res.ok) return JSON.parse(text);
    last = { status: res.status, text };
    if (res.status !== 429 && res.status < 500) break;
    if (attempt === 0) await sleep(2000);
  }
  const err = new Error(`HTTP ${last.status} ${last.text.slice(0, 300)}`);
  err.status = last.status;
  throw err;
}

async function search(token, q) {
  const params = new URLSearchParams({
    q, limit: "50", sort: "price",
    filter: "buyingOptions:{FIXED_PRICE},conditionIds:{1000}",
  });
  return fetchJson(`${SEARCH_URL}?${params}`, apiHeaders(token));
}

async function getItem(token, itemId) {
  return fetchJson(`${ITEM_URL}/${encodeURIComponent(itemId)}`, apiHeaders(token));
}

function shipCost(summary) {
  const opt = (summary?.shippingOptions || [])[0];
  if (!opt || opt.shippingCostType === "CALCULATED") return null;
  if (opt?.shippingCost?.value == null) return null;
  if ((opt.shippingCost.currency || "USD") !== "USD") return null;
  const v = Number(opt.shippingCost.value);
  return Number.isFinite(v) ? v : null;
}

function aspectMap(item) {
  const map = {};
  for (const a of item?.localizedAspects || []) {
    if (a?.name) map[a.name] = a.value;
  }
  return map;
}

async function main() {
  if (!process.env.EBAY_CLIENT_ID || !process.env.EBAY_CERT_ID) {
    console.error("Missing EBAY_CLIENT_ID / EBAY_CERT_ID env vars.");
    process.exit(2);
  }
  const input = JSON.parse(readFileSync(join(HERE, process.env.HUNT_INPUT || "hunt-input.json"), "utf8"));
  const token = await getAppToken();
  const results = [];
  for (const part of input) {
    const q = part.query_override || `${part.brand_base} ${part.mpn}`;
    const rec = { ...part, query: q, search_total: null, candidates: [], error: null };
    try {
      const resp = await search(token, q);
      rec.search_total = resp?.total ?? 0;
      const sums = (resp?.itemSummaries || []).map((s) => {
        const price = Number(s?.price?.value);
        const ship = shipCost(s);
        return { s, price, ship, total: Number.isFinite(price) && ship != null ? price + ship : null };
      }).filter((x) => x.total != null && (x.s?.price?.currency || "USD") === "USD");
      sums.sort((a, b) => a.total - b.total);
      const top = sums.slice(0, MAX_GETITEM_PER_PART);
      for (const cand of top) {
        await sleep(GAP_MS);
        try {
          const item = await getItem(token, cand.s.itemId);
          const aspects = aspectMap(item);
          const av = (item?.estimatedAvailabilities || [])[0] || {};
          const shipOpt = (item?.shippingOptions || [])[0] || {};
          rec.candidates.push({
            item_id: item?.legacyItemId || cand.s.itemId,
            itemId: item?.itemId || cand.s.itemId,
            title: item?.title || cand.s.title || null,
            condition: item?.condition || cand.s.condition || null,
            buying_options: item?.buyingOptions || cand.s.buyingOptions || [],
            price: item?.price?.value ?? cand.s.price?.value ?? null,
            shipping_cost: shipOpt?.shippingCost?.value ?? (cand.ship != null ? String(cand.ship) : null),
            shipping_type: shipOpt?.type || shipOpt?.shippingCostType || null,
            delivered_total: cand.total,
            seller: item?.seller?.username || cand.s.seller?.username || null,
            seller_feedback_pct: item?.seller?.feedbackPercentage ?? cand.s.seller?.feedbackPercentage ?? null,
            seller_feedback_score: item?.seller?.feedbackScore ?? cand.s.seller?.feedbackScore ?? null,
            item_location_country: item?.itemLocation?.country || cand.s.itemLocation?.country || null,
            item_location: item?.itemLocation ? [item.itemLocation.city, item.itemLocation.stateOrProvince, item.itemLocation.country].filter(Boolean).join(", ") : null,
            est_quantity: av.estimatedQuantity ?? null,
            est_sold: av.estimatedSoldQuantity ?? null,
            est_remaining: av.estimatedRemainingQuantity ?? null,
            availability_status: av.estimatedAvailabilityStatus || null,
            aspects,
            item_url: item?.itemWebUrl || cand.s.itemWebUrl || null,
          });
        } catch (e) {
          rec.candidates.push({ itemId: cand.s.itemId, title: cand.s.title || null, getitem_error: `HTTP ${e.status || "?"} ${e.message}` });
        }
      }
      rec.summaries_seen = sums.length;
    } catch (e) {
      rec.error = `HTTP ${e.status || "?"} ${e.message}`;
    }
    console.log(`${part.brand_base} ${part.mpn}: total=${rec.search_total} candidates=${rec.candidates.length}${rec.error ? " ERROR " + rec.error : ""}`);
    results.push(rec);
    await sleep(GAP_MS);
  }
  const out = { generatedAt: new Date().toISOString(), source: "ebay-browse-api", campaignId: CAMPAIGN_ID, results };
  writeFileSync(join(HERE, process.env.HUNT_OUTPUT || "hunt-output.json"), JSON.stringify(out, null, 1) + "\n");
  console.log(`Wrote hunt-output.json (${results.length} parts)`);
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });
