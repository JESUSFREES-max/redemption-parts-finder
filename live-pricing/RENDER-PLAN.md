# Render plan — how the Finder page consumes amazon-prices.json

Prepared 2026-12-16. **Plan only** — nothing here is built into the page
yet. The hourly growth job owns `site/index.html`; these changes ship
later as one prepared batch through that job (same route as every other
page change), after the first real prices file exists.

## What exists today (verified in site/index.html, 2026-12-16)

- Store rows render in `rowsTableHtml(rows)` as a
  `<table class="compare">` (Brand / Part # / Order).
- A live Amazon row is exactly:
  `<td class="where"><a class="order-btn amz" href="https://www.amazon.com/dp/<ASIN>?tag=redemptionm06-20" ...>Order on Amazon →</a></td>`
  — **there is no price element on the page at all today.** The row
  data's `price: "See today's price"` field is not rendered; the button
  is the whole offer.
- `renderVerified(e)` prints under every entry: *"Prices change daily,
  so we send you to today's price at the store instead of printing a
  stale one."*

## The change (3 pieces, all additive — nothing existing is removed)

1. **Price span in the Amazon row.** In `rowsTableHtml`, for rows with
   `r.where === 'Amazon'` and a `/dp/<ASIN>` URL, append inside the same
   `td.where`, right after the order anchor:
   `<span class="amz-price" data-asin="<ASIN>" hidden></span>`
   The ASIN is parsed from `r.url` at render time (the pattern
   `r.url.indexOf('/dp/' + asin)` is already used elsewhere in the page
   for Gold Picks). Non-Amazon rows are untouched. eBay keeps its own
   separate plan (live-pricing-plan.md §4a).

2. **Loader script.** One new trailing `<script>` block (added after the
   existing blocks; the SESSION MEMORY block and the PLACE MEMORY —
   SCROLL block in project.md must be carried forward verbatim, as
   always). On page load it fetches `amazon-prices.json` from the same
   directory GitHub Pages serves `index.html` from, then for every
   `.amz-price` span:
   - look up `prices[asin]`;
   - **freshness check:** `Date.now() - Date.parse(fetchedAt) <= 24h`
     (see expiry rules below);
   - if priced and fresh: unhide and set text to
     `$24.99 · as of Dec 16, 9:41 AM PT` (formatted from that ASIN's own
     `fetchedAt`, America/Los_Angeles);
   - otherwise: leave the span hidden — the row looks exactly like
     today's page.
   Results render lazily too: because rows are built by JS on selection,
   the loader also exposes `window.rpfApplyAmazonPrices(root)` and
   `renderResult`/`renderPnResults` call it on the freshly built HTML's
   container after each render, using the already-fetched JSON (no
   refetch per selection).

3. **Timestamp wording (Amazon's requirement).** Because the refresh
   cycle (4 hours) is less frequent than hourly, Amazon requires the
   date/time stamp with the prices. The per-price "as of" stamp in
   piece 2 carries it; in the same batch, the first time any price is
   shown on an entry, one line is appended under the compare table:
   *"Amazon prices above are accurate as of the time shown and can
   change — tap through for today's price."* The existing "Prices
   change daily…" line stays (it remains true for every other store).

## Expiry / self-expiry handling — read carefully, two different rules

- **Amazon API prices: 24-hour self-expiry.** Amazon's display rules
  (live-pricing-plan.md §7.4): a price may be printed **only** when
  Amazon supplied it through the Creators API, and cached price data
  must be refreshed within **24 hours**. So each price carries its own
  `fetchedAt`, and the loader hides any price older than 24 hours —
  per ASIN, not per file — and the row falls back to today's plain
  order button. If the whole refresh pipeline dies, every Amazon price
  on the site hides itself within 24 hours and the site is back to
  exactly its current state. No manual cleanup is ever needed.
- **The house 7-day self-expiry does NOT apply to Amazon.** The 7-day
  rule (project.md, BEST-VALUE GATE) governs *manually observed*
  CarParts/ECS dated prices. For Amazon, manual prices are banned
  outright ("Amazon manual prices never"), and API prices follow
  Amazon's stricter 24-hour rule above. Do not "align" the Amazon
  loader to 7 days — that would breach Amazon's terms.
- **Missing ASIN** (in the feed's `missing` map, or absent from the
  JSON): no span content, same fallback. A listing that loses its offer
  simply stops showing a price at the next refresh.

## Refresh cadence and budget

- Scheduled bake every **4 hours** (GitHub Actions in the parts-finder
  repo, same pattern as the eBay plan §4a; sketch in
  `github-actions-amazon-prices.yml` in this folder — not installed).
- Each run: `extract-asins.py` re-reads the live `index.html` (so new
  growth ASINs join automatically), then `fetch-amazon-prices.mjs`
  spends 22 GetItems calls for today's 212 ASINs (~132 calls/day at a
  4-hour cycle vs the 8,640/day starting cap; ≥1.1s spacing respects
  the 1 req/sec limit; full run ≈ 30 seconds).
- The workflow commits only `amazon-prices.json` (+ dated copy) — it
  never touches `index.html`, so it cannot collide with the growth job.
- Credentials live only as GitHub Actions secrets
  (`CREATORS_API_CREDENTIAL_ID`, `CREATORS_API_CREDENTIAL_SECRET`).
  They never appear in the page, the repo files, or chat.

## Fallback summary

Stale (>24h), missing, fetch-failed, or JSON-absent → every Amazon row
shows exactly what it shows today: the tracked "Order on Amazon →"
button and no printed price. The fallback is the current design, not a
degraded one.
