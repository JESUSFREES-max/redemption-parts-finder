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

Output JSON: { extractedAt, queries: [...], items: [...], keys: [...],
               querySpecs: { <query>: {...} } }
where keys = queries + ["itm:<id>", ...] in stable order.

querySpecs (2026-12-16 fix): a Shop card's price must be for the card's
OWN product. Loose search queries priced accessories instead — the
Fluke 87V card showed $12.29 (a hanging strap) and the NOCO GBX155
card $12.20 (an AC adapter). Each known query therefore carries a
spec, emitted here so the workflow's per-run regeneration keeps it:
  * "search"  — the tightened query actually sent to the Browse API
    (the card's own `q` stays the feed KEY, so the pages' loader,
    which looks prices up by the card's query, is unchanged);
  * "must"    — groups of alternative terms; a listing's title must
    contain at least one term from EVERY group (the model identifier
    is always its own group) before its price may attach to the card;
  * "exclude" — terms that mark the listing as an accessory, a
    compatibility/"fits" listing, or a sibling product; any hit
    rejects the listing.
A query with no spec gets a derived guard in the fetch script
(first token + every model-like token must appear in the title).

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


QUERY_SPECS = {
    "16pt business cards 200 full color both sides": {
        "search": "16pt business cards 200 full color both sides",
        "must": [["business card", "business cards"], ["16pt", "16 pt"]],
        "exclude": ["template", "logo design", "design service", "digital file"],
    },
    "XTOOL D7 bidirectional scan tool OBD2 scanner": {
        "search": "XTOOL D7 bidirectional scan tool",
        "minTotal": 150,
        "must": [["xtool"], ["d7"]],
        "exclude": ["screen protector", "replacement screen", "stylus pen",
                    "cable", "charger", "cord", "adapter", "compatible"],
    },
    "TOPDON BT200 battery tester alternator": {
        "search": "TOPDON BT200 battery tester",
        "minTotal": 40,
        "must": [["topdon"], ["bt200"]],
        "exclude": ["case only", "case for", "carrying", "storage case", "compatible"],
    },
    "Fluke 87V industrial multimeter": {
        "search": "Fluke 87V multimeter",
        "minTotal": 150,
        "must": [["fluke"], ["87v"]],
        "mustPhrase": ["fluke 87v"],
        "exclude": ["strap", "hanging", "magnet", "tpaak", "holster",
                    "test leads", "lead set", "thermocouple", "carrying",
                    "soft case", "case only", "case for", "compatible",
                    "screw", "door", "knob", "replacement", "kickstand",
                    "kick stand", "tilt bail", "fuse", "probe", "lcd",
                    "display", "repair"],
    },
    "NOCO Boost X GBX155 4250A jump starter": {
        "search": "NOCO Boost X GBX155 jump starter",
        "minTotal": 100,
        "must": [["noco"], ["gbx155"]],
        "exclude": ["adapter", "cable", "charger", "usb", "holder",
                    "wall mount", "mount", "compatible", "case only", "case for",
                    "carrying", "hard case", "case", "fit for"],
    },
    "Hercules 20V cordless inflator Harbor Freight": {
        "search": "Hercules 20V cordless inflator",
        "must": [["hercules"], ["inflator"]],
        "exclude": ["adapter", "nozzle"],
    },
    "Hercules 20V LED work light Harbor Freight": {
        "search": "Hercules 20V LED work light",
        "must": [["hercules"], ["work light"]],
        "exclude": ["dewalt", "bauer", "milwaukee", "ryobi", "makita", "adapter",
                    "e27", "bulb", "lamp", "compatible", "for hercules", "with usb"],
    },
    "Hercules 20V brushless high torque impact wrench 1/2 inch Harbor Freight": {
        "search": "Hercules 20V brushless impact wrench 1/2 inch",
        "must": [["hercules"], ["impact wrench"]],
        "exclude": ["socket", "adapter"],
    },
    "Daytona 3 ton low profile super duty floor jack": {
        "search": "Daytona 3 ton low profile super duty floor jack",
        "minTotal": 150,
        "must": [["daytona"], ["floor jack"]],
        "exclude": ["jack stand", "seal kit", "caster", "saddle", "handle"],
    },
    "GearWrench 80944 master mechanics tool set": {
        "search": "GearWrench 80944 tool set",
        "minTotal": 200,
        "must": [["gearwrench", "gear wrench"], ["80944"]],
        "exclude": [],
    },
    "Mityvac MV8000 vacuum brake bleeder kit": {
        "search": "Mityvac MV8000",
        "minTotal": 40,
        "must": [["mityvac"], ["mv8000"]],
        "exclude": ["duratech", "fits", "compatible", "replacement",
                    "jar", "accessory", "accessories", "gauge", "for mv8000"],
    },
    "Gloveworks HD 8 mil nitrile gloves": {
        "search": "Gloveworks HD 8 mil nitrile gloves",
        "must": [["gloveworks"], ["nitrile"], ["8 mil", "8mil"]],
        "exclude": ["vinyl", "latex"],
    },
}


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

    query_specs = {}
    for q in queries:
        if q in QUERY_SPECS:
            query_specs[q] = QUERY_SPECS[q]
        else:
            print(f"WARNING: no title-guard spec for query {q!r} — "
                  "fetch script will apply its derived guard", file=sys.stderr)
    for q in QUERY_SPECS:
        if q not in queries:
            print(f"WARNING: spec for {q!r} matches no extracted query "
                  "(card changed or removed?)", file=sys.stderr)

    payload = {
        "extractedAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
        "source": "main-site index.html SHOP_ITEMS + toolbox.html /itm/ links",
        "queryCount": len(queries),
        "itemCount": len(items),
        "queries": queries,
        "items": items,
        "keys": keys,
        "querySpecs": query_specs,
    }
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=1)
        f.write("\n")
    print(f"{len(queries)} shop queries, {len(items)} toolbox items -> {args.out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
