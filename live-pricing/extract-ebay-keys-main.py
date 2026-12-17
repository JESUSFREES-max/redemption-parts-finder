#!/usr/bin/env python3
"""
extract-ebay-keys-main.py — build the eBay price key list for the
Redemption MAIN site (jesusfrees-max.github.io index.html Shop cards +
toolbox.html static cards).

Two key kinds, matching how the cards link:
  * Shop cards (index.html, JS-rendered from SHOP_ITEMS) link to eBay
    SEARCH urls built from the item's `q` string (ebayLink(q) ->
    /sch/i.html?_nkw=<q>). Key = the raw `q` string, exactly as the
    Parts Finder bake keys its _nkw queries. Items flagged `noEbay`
    or `direct` render no eBay button and are skipped.
  * Toolbox cards (toolbox.html, static) link to specific listings
    (ebay.com/itm/<id>?...campid=5339257663...). Key = "itm:<id>".

Output JSON: { extractedAt, queries: [...], items: [...], keys: [...] }
where keys = queries + ["itm:<id>", ...] in stable order.

Usage:
  python3 extract-ebay-keys-main.py --index index.html \
      --toolbox toolbox.html --out ebay-keys-main.json
The ebay-prices GitHub Actions workflow curls the two live pages to
temp files and runs this on them, so coverage re-derives from what is
actually published — same pattern as extract-ebay-queries.py.
"""

import argparse
import json
import re
import sys
from datetime import datetime, timezone


def shop_queries(index_html: str):
    m = re.search(r"var SHOP_ITEMS = \[(.*?)\n\s*\];", index_html, re.S)
    if not m:
        raise SystemExit("SHOP_ITEMS block not found in index page")
    block = m.group(1)
    # Split into per-item object chunks on top-level "},\n" boundaries
    # that precede a new "{ cat:" or "{" entry start. The catalog format
    # is one object per line group; a brace-depth split is safest.
    items, depth, cur = [], 0, ""
    for ch in block:
        cur += ch
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                items.append(cur)
                cur = ""
    queries = []
    for it in items:
        qm = re.search(r"q: '((?:[^'\\]|\\.)*)'", it)
        if not qm:
            continue
        if re.search(r"\bnoEbay\s*:", it) or re.search(r"\bdirect\s*:", it):
            continue  # renders no eBay button
        q = qm.group(1).replace("\\'", "'").replace("\\\\", "\\")
        if q not in queries:
            queries.append(q)
    return queries


def toolbox_items(toolbox_html: str):
    ids = []
    for m in re.finditer(r"ebay\.com/itm/(\d+)", toolbox_html):
        if m.group(1) not in ids:
            ids.append(m.group(1))
    return ids


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--index", required=True)
    ap.add_argument("--toolbox", required=True)
    ap.add_argument("--out", required=True)
    args = ap.parse_args()

    with open(args.index, encoding="utf-8") as f:
        index_html = f.read()
    with open(args.toolbox, encoding="utf-8") as f:
        toolbox_html = f.read()

    queries = shop_queries(index_html)
    items = toolbox_items(toolbox_html)
    keys = queries + [f"itm:{i}" for i in items]

    payload = {
        "extractedAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
        "source": "main-site index.html SHOP_ITEMS + toolbox.html /itm/ links",
        "queryCount": len(queries),
        "itemCount": len(items),
        "queries": queries,
        "items": items,
        "keys": keys,
    }
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=1)
        f.write("\n")
    print(f"{len(queries)} shop queries, {len(items)} toolbox items -> {args.out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
