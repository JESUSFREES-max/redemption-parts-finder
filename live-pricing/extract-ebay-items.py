#!/usr/bin/env python3
"""Regenerate ebay-items.json — the exact set of specific eBay listings
(ebay.com/itm/<id> URLs) the live-pricing feed must price individually —
from the current Finder catalog.

Sibling of extract-ebay-queries.py (which covers the /sch/ search rows).
Since the 2026-12-17 page-weight split, the catalog lives in the
index.html shell PLUS data/*.js, so this extractor scans the same file
set (override with --data-dir; pass an empty --data-dir to scan the
index file only).

An item counts if its id appears in a live eBay row URL
(ebay.com/itm/<digits>). fetch-ebay-prices.mjs prices each one via the
Browse API getItem endpoints and publishes it in ebay-prices.json under
the key "itm:<id>" — the key the page's ebayPriceSpan emits as data-q
for /itm/ rows. Output is in reuse-weight order (most rows first), so a
quota-short refresh prices the highest-traffic listings first and the
fetcher carries the rest forward from the previous bake.

Built 2026-12-20 (De's go-ahead on the eBay item-price leg): at build
time the catalog carries 651 unique /itm/ ids over ~3,336 row
occurrences — until this leg existed, none of them had a price key.

Usage: python3 extract-ebay-items.py [--index PATH] [--data-dir PATH] [--out PATH]
"""
import argparse
import json
import re
import sys
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent


def catalog_files(index_path: Path, data_dir_arg: str | None) -> list[Path]:
    """The shell page plus, when present, the split catalog data files."""
    files = [index_path]
    if data_dir_arg is None:
        data_dir = index_path.resolve().parent / "data"
    elif data_dir_arg == "":
        data_dir = None
    else:
        data_dir = Path(data_dir_arg)
    if data_dir is not None and data_dir.is_dir():
        files += sorted(data_dir.glob("*.js"))
    return files


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--index", default=str(HERE.parent / "index.html"))
    ap.add_argument("--data-dir", default=None,
                    help="directory of split catalog data files "
                         "(default: 'data' next to the index file, if present; "
                         "'' scans the index file only)")
    ap.add_argument("--out", default=str(HERE / "ebay-items.json"))
    args = ap.parse_args()

    files = catalog_files(Path(args.index), args.data_dir)
    counts = Counter()
    for path in files:
        text = path.read_text(encoding="utf-8", errors="replace")
        for item_id in re.findall(r"ebay\.com/itm/(\d+)", text):
            counts[item_id] += 1
    if not counts:
        print("ERROR: no eBay /itm/ item ids found — wrong index file?", file=sys.stderr)
        return 1

    payload = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "source": "index.html + data/*.js ebay.com/itm/<id> row URLs "
                  f"({len(files)} files scanned)",
        "uniqueItems": len(counts),
        "totalEbayItemRowOccurrences": sum(counts.values()),
        "items": [{"itemId": i, "rows": n} for i, n in counts.most_common()],
    }
    Path(args.out).write_text(json.dumps(payload, indent=1) + "\n", encoding="utf-8")
    print(f"{args.out}: {len(counts)} unique items, {sum(counts.values())} row occurrences "
          f"from {len(files)} catalog files")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
