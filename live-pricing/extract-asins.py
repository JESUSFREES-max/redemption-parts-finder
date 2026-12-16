#!/usr/bin/env python3
"""Regenerate asins.json — the exact set of Amazon ASINs the live-pricing
feed must cover — from the current Finder catalog (../site/index.html).

An ASIN counts if it appears in a live Amazon row URL
(amazon.com/dp/<ASIN>). Output is in reuse-weight order (most rows first),
so a partial refresh covers the highest-traffic listings first.

Run this before each price refresh so ASINs added by growth batches are
picked up automatically and ASINs whose rows were greyed/removed drop out.

Usage: python3 extract-asins.py [--index PATH] [--out PATH]
"""
import argparse
import json
import re
import sys
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--index", default=str(HERE.parent / "site" / "index.html"))
    ap.add_argument("--out", default=str(HERE / "asins.json"))
    args = ap.parse_args()

    html = Path(args.index).read_text(encoding="utf-8", errors="replace")
    counts = Counter(re.findall(r"amazon\.com/dp/([A-Z0-9]{10})", html))
    if not counts:
        print("ERROR: no Amazon ASINs found — wrong index file?", file=sys.stderr)
        return 1

    payload = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "source": "site/index.html amazon.com/dp/ URLs",
        "uniqueAsins": len(counts),
        "totalAmazonRowOccurrences": sum(counts.values()),
        "asins": [{"asin": a, "rows": n} for a, n in counts.most_common()],
    }
    Path(args.out).write_text(json.dumps(payload, indent=1) + "\n", encoding="utf-8")
    print(f"{args.out}: {len(counts)} unique ASINs, {sum(counts.values())} row occurrences")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
