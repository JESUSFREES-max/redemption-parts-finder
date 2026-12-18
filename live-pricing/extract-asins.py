#!/usr/bin/env python3
"""Regenerate asins.json — the exact set of Amazon ASINs the live-pricing
feed must cover — from the current Finder catalog.

Since the 2026-12-17 page-weight split (commit ae5a44d), the catalog no
longer lives inline in index.html: index.html is a light shell and the
entries live in per-model data files (data/<make>-<model>.js), the
interchange bucket files (data/b0-b127.js), data/part-deps.js and
data/pn-index.js. This extractor therefore scans the shell PLUS every
data/*.js file next to it (override with --data-dir; pass an empty
--data-dir to scan the index file only, the pre-split behaviour).

An ASIN counts if it appears in a live Amazon row URL
(amazon.com/dp/<ASIN>). Output is in reuse-weight order (most rows first),
so a partial refresh covers the highest-traffic listings first.
Occurrence counts run higher than the old monolith counts because
interchange-group entries are stored in both a model file and a bucket
file; the unique ASIN set is unchanged.

Run this before each price refresh so ASINs added by growth batches are
picked up automatically and ASINs whose rows were greyed/removed drop out.

Usage: python3 extract-asins.py [--index PATH] [--data-dir PATH] [--out PATH]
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
    ap.add_argument("--index", default=str(HERE.parent / "site" / "index.html"))
    ap.add_argument("--data-dir", default=None,
                    help="directory of split catalog data files "
                         "(default: 'data' next to the index file, if present; "
                         "'' scans the index file only)")
    ap.add_argument("--out", default=str(HERE / "asins.json"))
    args = ap.parse_args()

    files = catalog_files(Path(args.index), args.data_dir)
    counts = Counter()
    for path in files:
        text = path.read_text(encoding="utf-8", errors="replace")
        counts.update(re.findall(r"amazon\.com/dp/([A-Z0-9]{10})", text))
    if not counts:
        print("ERROR: no Amazon ASINs found — wrong index file?", file=sys.stderr)
        return 1

    payload = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "source": "index.html + data/*.js amazon.com/dp/ URLs "
                  f"({len(files)} files scanned)",
        "uniqueAsins": len(counts),
        "totalAmazonRowOccurrences": sum(counts.values()),
        "asins": [{"asin": a, "rows": n} for a, n in counts.most_common()],
    }
    Path(args.out).write_text(json.dumps(payload, indent=1) + "\n", encoding="utf-8")
    print(f"{args.out}: {len(counts)} unique ASINs, {sum(counts.values())} row occurrences "
          f"from {len(files)} catalog files")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
