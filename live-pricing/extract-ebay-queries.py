#!/usr/bin/env python3
"""Regenerate ebay-queries.json — the exact set of eBay part-number
searches the live-pricing feed must cover — from the current Finder
catalog.

Since the 2026-12-17 page-weight split (commit ae5a44d), the catalog no
longer lives inline in the repo index.html: index.html is a light shell
and the entries live in per-model data files (data/<make>-<model>.js),
the interchange bucket files (data/b0-b127.js), data/part-deps.js and
data/pn-index.js. This extractor therefore scans the shell PLUS every
data/*.js file next to it (override with --data-dir; pass an empty
--data-dir to scan the index file only, the pre-split behaviour).

A query counts if it appears as the _nkw value of a live eBay row URL
(ebay.com/sch/i.html?_nkw=...). These _nkw values are the brand +
part-number + part-type strings the catalog's eBay rows already search
for, so the Browse API "from" price describes exactly what a customer
sees after clicking through. Output is in reuse-weight order (most rows
first), so a partial refresh covers the highest-traffic rows first.
Occurrence counts run higher than the old monolith counts because
interchange-group entries are stored in both a model file and a bucket
file; the unique query set is unchanged.

Run this before each price refresh so queries added by growth batches
are picked up automatically and queries whose rows were removed drop
out.

Usage: python3 extract-ebay-queries.py [--index PATH] [--data-dir PATH] [--out PATH]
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
    ap.add_argument("--out", default=str(HERE / "ebay-queries.json"))
    args = ap.parse_args()

    files = catalog_files(Path(args.index), args.data_dir)
    counts = Counter()
    for path in files:
        text = path.read_text(encoding="utf-8", errors="replace")
        raw_urls = re.findall(r"ebay\.com/sch/i\.html\?([^\"'\s<>]+)", text)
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
        "source": "index.html + data/*.js ebay.com/sch/i.html _nkw values "
                  f"({len(files)} files scanned)",
        "uniqueQueries": len(counts),
        "totalEbaySearchRowOccurrences": sum(counts.values()),
        "queries": [{"query": q, "rows": n} for q, n in counts.most_common()],
    }
    Path(args.out).write_text(json.dumps(payload, indent=1) + "\n", encoding="utf-8")
    print(f"{args.out}: {len(counts)} unique queries, {sum(counts.values())} row occurrences "
          f"from {len(files)} catalog files")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
