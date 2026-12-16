#!/usr/bin/env python3
"""Regenerate ebay-queries.json — the exact set of eBay part-number
searches the live-pricing feed must cover — from the current Finder
catalog (repo index.html).

A query counts if it appears as the _nkw value of a live eBay row URL
(ebay.com/sch/i.html?_nkw=...). These _nkw values are the brand +
part-number + part-type strings the catalog's eBay rows already search
for, so the Browse API "from" price describes exactly what a customer
sees after clicking through. Output is in reuse-weight order (most rows
first), so a partial refresh covers the highest-traffic rows first.

Run this before each price refresh so queries added by growth batches
are picked up automatically and queries whose rows were removed drop
out.

Usage: python3 extract-ebay-queries.py [--index PATH] [--out PATH]
"""
import argparse
import json
import re
import sys
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import parse_qs, unquote_plus

HERE = Path(__file__).resolve().parent


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--index", default=str(HERE.parent / "index.html"))
    ap.add_argument("--out", default=str(HERE / "ebay-queries.json"))
    args = ap.parse_args()

    html = Path(args.index).read_text(encoding="utf-8", errors="replace")
    raw_urls = re.findall(r"ebay\.com/sch/i\.html\?([^\"'\s<>]+)", html)
    counts = Counter()
    for raw in raw_urls:
        qs = parse_qs(raw.replace("&amp;", "&"))
        for value in qs.get("_nkw", []):
            query = unquote_plus(value).strip()
            if query:
                counts[query] += 1
    if not counts:
        print("ERROR: no eBay _nkw queries found — wrong index file?", file=sys.stderr)
        return 1

    payload = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "source": "index.html ebay.com/sch/i.html _nkw values",
        "uniqueQueries": len(counts),
        "totalEbaySearchRowOccurrences": sum(counts.values()),
        "queries": [{"query": q, "rows": n} for q, n in counts.most_common()],
    }
    Path(args.out).write_text(json.dumps(payload, indent=1) + "\n", encoding="utf-8")
    print(f"{args.out}: {len(counts)} unique queries, {sum(counts.values())} row occurrences")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
