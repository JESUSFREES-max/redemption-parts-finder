# Amazon live pricing — integration scaffold

Built 2026-12-16, the day De's Amazon Associates account
(redemptionm06-20) was approved. Everything that does **not** need the
Creators API credential is built and dry-run-proven. The one remaining
input is De creating the credential in Associates Central (owner-only)
and handing it over via secure entry.

Design follows `../live-pricing-plan.md` §7 (Amazon checklist) and §4a
(scheduled-bake pattern): a scheduled job holds the credentials, fetches
prices per ASIN, and commits a small JSON next to the page; the page
fills prices in and hides any that go stale. See `RENDER-PLAN.md` for
exactly how the page will consume the JSON.

## Files

| File | What it is |
|---|---|
| `asins.json` | The coverage list: every unique ASIN in a live Amazon row of the catalog, reuse-weight order. **212 ASINs / 1,261 row occurrences** at build time (2026-12-16). Regenerated from the live page by the extractor, never hand-edited. |
| `extract-asins.py` | Regenerates `asins.json` from `../site/index.html` (or any index passed with `--index`). Run before every refresh so growth-added ASINs are covered automatically. |
| `fetch-amazon-prices.mjs` | The fetch script (Node, no dependencies). Env-var credentials only — see its header. Batches GetItems 10 ASINs/call, ≥1.1s between calls (1 req/sec starting limit), writes `amazon-prices.json` + a dated copy; unreturned/unpriced ASINs land in `missing` with a reason. `--dry-run` runs the whole pipeline on clearly fake sample data (writes only a `DRYRUN` file). |
| `amazon-prices-DRYRUN-2026-12-16.json` | Dry-run output proving the plumbing: 200 priced / 12 missing of 212. **Fake prices — never publish.** |
| `RENDER-PLAN.md` | How `index.html` will consume the JSON: the price span in `rowsTableHtml`, the loader script, Amazon's timestamp wording, and the expiry rules (24h for Amazon API prices — the house 7-day rule is for manual CarParts/ECS prices and does not apply). |
| `github-actions-amazon-prices.yml` | Ready-to-install GitHub Actions workflow sketch (4-hour refresh). Not installed; goes in when the credential exists. |

## API facts the scaffold is built on (verified 2026-12-16)

- Auth: OAuth 2.0 client_credentials via Login with Amazon —
  `POST https://api.amazon.com/auth/o2/token` (NA credential v3.1),
  body `{grant_type, client_id, client_secret, scope:
  "creatorsapi::default"}`; token lasts 3600s.
- Call: `POST https://creatorsapi.amazon/catalog/v1/getItems`,
  headers `Authorization: Bearer <token>`, `x-marketplace:
  www.amazon.com`; body `itemIds` (1–10), `itemIdType: "ASIN"`,
  `partnerTag`, resources incl. `offersV2.listings.price`.
- Price used per ASIN: the **first listing carrying a price** in
  `offersV2.listings` (the featured offer a customer tapping through
  lands on).
- Limits: 1 req/sec, 8,640 req/day starting tier. Full refresh = 22
  calls; a 4-hour cycle ≈ 132 calls/day.

## Remaining steps once De hands over the credential (in order)

1. De creates the application + credential in Associates Central →
   Tools → Creators API → Create Application → Add New Credential, and
   copies the Credential ID + Secret (secret shown **once**) into
   secure entry for Muse. Note the credential **Version** it shows
   (expected 3.1).
2. Smoke test from this folder: set the two env vars (+
   `CREATORS_API_CREDENTIAL_VERSION` if not 3.1) and run
   `node fetch-amazon-prices.mjs` — expect ~212 priced/missing results
   and a real `amazon-prices.json`. Eyeball 3–4 prices against
   CamelCamelCamel / the live listings before anything ships.
3. Add the two repo secrets to `JESUSFREES-max/redemption-parts-finder`
   (Settings → Secrets and variables → Actions) — De pastes the secret
   himself; install `github-actions-amazon-prices.yml` as
   `.github/workflows/amazon-prices.yml`; run it once manually
   (workflow_dispatch) and confirm the commit lands.
4. Ship the render batch (per `RENDER-PLAN.md`) through the hourly
   growth job's normal merge/deploy cycle — price span + loader +
   timestamp line — then live-verify: one Amazon row shows a fresh
   price with its "as of" stamp, one missing-ASIN row shows no price,
   and regressions (C-HR / F-150 / TX 350) stay clean.
5. Add a standing watch: Creators API access lapses after 30
   consecutive days with no qualifying Associates sales — fold a
   sales-activity check into the weekly affiliate monitor so the feed
   never silently dies.

---

# eBay live pricing — search leg + item leg

Two coverage legs feed one file, `ebay-prices.json`, baked every 4
hours by `.github/workflows/ebay-prices.yml` (Browse API; displayed
data must be ≤ 6 hours old per eBay's license, and the page hides
anything older):

| Leg | Coverage | Extractor | Pricing |
|---|---|---|---|
| Search | eBay `/sch/` rows, keyed by the row's `_nkw` query | `extract-ebay-queries.py` → `ebay-queries.json` | one `item_summary/search` per query; lowest total (item + known shipping), new + Buy It Now |
| Item (added 2026-12-20) | eBay `/itm/<id>` rows, keyed `itm:<id>` | `extract-ebay-items.py` → `ebay-items.json` (651 unique ids / ~3,336 row occurrences at build time) | one `getItem` per id (with `get_item_by_legacy_id` fallback), the listing's own total; Fixed Price only, known shipping only |

Both legs are priced by `fetch-ebay-prices.mjs` in one run and merged
into the same `prices` map; the page's single loader
(`rpfApplyEbayPrices`) fills both span kinds — `ebayPriceSpan` emits
`data-q` = the query for `/sch/` rows and `itm:<id>` for `/itm/` rows.
The item leg ports its getItem/itemTotal/carry-forward code from
`fetch-ebay-prices-main.mjs` (the main site's fetcher, which has run
`itm:` keys since 2026-12-16): on a transient API failure an item
keeps its previous bake's price with the ORIGINAL `fetchedAt`, so the
6-hour rule still retires it — prices are never invented. Quota:
~252 queries + 651 items ≈ 903 calls/refresh ≈ 5,400/day vs the
~5,000/day standard Browse quota; items run in reuse-weight order so
a quota-short run covers the highest-traffic listings first and
carries the rest forward.
