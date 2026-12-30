RPF_REGISTER("cadillac|escalade", [
// Batch 176 (Cadillac Escalade 2021-2025 6.2L L87 x6 — NEW MAKE 'Cadillac' + Lincoln Navigator 2018-2024 3.5L EcoBoost x9 — NEW MAKE 'Lincoln'; research in batch176-research-escalade.md / batch176-research-navigator.md: every Escalade number verified BY NAME in the Escalade's own GM owner's-manual Maintenance Replacement Parts tables (2023 p.420, 2024, 2025 identical) — oil PF63/GM 12707246 all years (dexos1 0W-20, 8.0 qt; recall 25V-274 0W-40 dexosR cap note on entry), air QUALIFIER A3244C high-capacity vs A3246C standard (both designs listed per De's both-designs rule), cabin CF206C/GM 13540923 all years (CF185/CF11966/WIX 24211 are the same physical filter per GM interchange group — one entry, not two), plugs 41-114/GM 12622441 gap 0.037-0.043 preset (NGK OE-equivalent HELD — NGK's own chart lists 41-110, not 41-114), coolant DEX-COOL 50/50 only (15.1 qt), brake fluid DOT 4 (NOT DOT 3). Navigator numbers verified BY NAME in Navigator manuals year by year — oil FL-500-S + air FA-1883 all years, cabin SPLIT FP-79 2018-21 vs FP-92 2022-24, plugs SPLIT THREE WAYS SP-550 2018-19 / SP-578 2020-21 / SP-596 2022-24, gap 0.028-0.031, coolant Motorcraft Yellow VC-13DL-G WSS-M97B57-A2, brake fluid DOT 4 LV PM-20 WSS-M6C65-A2. HELD: Navigator SP-542 (no manual names it), Navigator NGK crosses, Escalade ACDelco DEX-COOL SKU. Live rows reuse ONLY verified listings already carried for these exact numbers (PF63 Amazon B00TL5Y8YE, A3244C Amazon B07J5LR4XV, A3246C Amazon B07JBBDFSV, 41-114 Amazon B00DU255AU + eBay itm/407351963198 + itm/227166129087, FL-500-S Amazon B001KR1BQE, FA-1883 Amazon B000V53VR8, SP-578 Amazon B07TZTW6DW); all other rows grey nolisting, ZERO new search links) built 2026-12-07.
{
partId: 'oil-filter', make: 'Cadillac', model: 'Escalade', y0: 2021, y1: 2025,
title: 'Oil Filter — 2021–2025 Cadillac Escalade (6.2L V8, L87)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF63 (GM 12707246)',
rows: [
{ brand: 'ACDelco', part: 'PF63', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20' },
{ brand: 'WIX', part: 'WL10255', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'PH10575', price: '—', where: 'eBay', nolisting: true },
{ brand: 'GM (OEM)', part: '12707246', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on filter — <b>ACDelco PF63 / GM 12707246</b>, verified FOR THE ESCALADE BY NAME in its own owner\'s-manual parts table (2023 manual p.420, identical in 2024/2025): "Oil Filter — 6.2L V8 Engine (L87) — 12707246 — PF63". <b>2021 note:</b> the 2021 owner\'s manual (GM 84266974 B, verified on Cadillac\'s own site in the 2026-12-07 check rotation) prints this filter as <b>PF63E / GM 12690385</b> — the original factory number for 2021; GM superseded it to the PF63 / 12707246 above, which is the current service filter for the whole 2021–2025 run. Maker crosses verified against the Escalade 6.2L by name: <b>WIX WL10255</b> (WIX 57502 is the older number for the same filter), <b>FRAM PH10575</b>. Oil: <b>dexos1 0W-20, 8.0 qt with filter</b>. <b>Recall note:</b> 2021–2024 trucks remedied under GM recall 25V-274 get a new fill cap calling for <b>0W-40 dexosR</b> — the cap on your engine is the record of which grade to use; the filter does not change. <b>Trap:</b> PF64 listings for this truck are wrong (that is a Corvette-family filter).'
},
{
partId: 'engine-air-filter', make: 'Cadillac', model: 'Escalade', y0: 2021, y1: 2025,
title: 'Engine Air Filter — 2021–2025 Cadillac Escalade (6.2L V8, L87)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C (GM 84121219)',
rows: [
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07J5LR4XV?tag=redemptionm06-20' },
{ brand: 'WIX', part: 'WA10942', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CA12405', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Does your Escalade have the high-capacity air cleaner?',
helpText: 'The Escalade manual lists TWO filters by air-cleaner option: WITH the high-capacity air cleaner the filter is ACDelco A3244C (GM 84121219); WITHOUT it, A3246C (GM 84121217). Check the option label / RPO list or compare the old element\'s number before ordering — the two are not interchangeable. Not sure? Both are shown below.',
options: [
{ label: 'With high-capacity air cleaner — A3244C', useEntry: true },
{ label: 'Without high-capacity air cleaner — A3246C', oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3246C (GM 84121217)',
rows: [
{ brand: 'ACDelco', part: 'A3246C (GM 84121217)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07JBBDFSV?tag=redemptionm06-20' }
] }
]
},
companion: 'Panel filter. The Escalade\'s own manual (2023 p.420, same 2024/2025) lists both designs for the L87 — <b>A3244C</b> with the high-capacity air cleaner, <b>A3246C</b> without — so this entry asks which your truck has and shows both. Maker crosses for the high-capacity element: <b>WIX WA10942</b>, <b>FRAM CA12405</b> (the FRAM cross for A3246C is held — retailer data only). <b>Trap:</b> A3295C / GM 84989107 on the same manual page is the Escalade-V (LT4) filter — not for the regular 6.2L.'
},
{
partId: 'cabin-air-filter', make: 'Cadillac', model: 'Escalade', y0: 2021, y1: 2025,
title: 'Cabin Air Filter — 2021–2025 Cadillac Escalade',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'CF206C (GM 13540923)',
rows: [
{ brand: 'ACDelco', part: 'CF206C', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'CF206C', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CF11966', price: '—', where: 'eBay', nolisting: true },
{ brand: 'WIX', part: '24211', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Behind the glove box — <b>ACDelco CF206C / GM 13540923</b>, the current service number in the Escalade manual\'s parts table (2023 p.420; same 2024/2025). <b>2021 note:</b> the 2021 manual (GM 84266974 B) prints this filter as <b>CF185 / GM 13508023</b> — the original 2021 number for this same filter (see the interchange note below). <b>Why other catalogs show different numbers:</b> GM\'s own interchange data puts 13540923 in the same group as 13508023 (ACDelco CF185) — <b>FRAM CF11966</b> (whose fitment names the 2021–2025 Escalade by name) and <b>WIX 24211</b> are that same physical filter, not a competing part. One entry on purpose: order by any of these numbers and you get the filter this truck takes.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'Escalade', y0: 2021, y1: 2025,
title: 'Spark Plugs — 2021–2025 Cadillac Escalade (6.2L V8, L87)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '41-114 (GM 12622441)',
rows: [
{ brand: 'ACDelco', part: '41-114 (ONE plug — buy 8)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00DU255AU?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: '41-114', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/407351963198?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'GM (OEM)', part: '12622441', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/227166129087?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Iridium plugs, set of 8 — <b>ACDelco 41-114 / GM 12622441</b>, verified FOR THE ESCALADE BY NAME in the 2024/2025 manual parts tables ("Spark Plugs — 6.2L V8 Engine (L87) — 12622441 — 41-114"). Gap <b>0.037–0.043 in</b>, preset at the factory — the manual says do NOT re-gap. Replacement interval 97,500 miles. <b>Traps:</b> 41-110 is the older L86-era plug some sites mislist for this truck, and 41-128 / GM 12642722 is the Escalade-V (LT4) plug. The NGK OE-equivalent cross is held — NGK\'s own cross chart lists 41-110, not 41-114, so no NGK row is published rather than guessed.'
},
{
partId: 'coolant-antifreeze', make: 'Cadillac', model: 'Escalade', y0: 2021, y1: 2025,
title: 'Coolant / Antifreeze — 2021–2025 Cadillac Escalade (6.2L V8, L87)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'DEX-COOL (50/50)',
rows: [
{ brand: 'ACDelco', part: 'DEX-COOL 50/50', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'DEX-COOL 50/50', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Escalade manual\'s fluids table says: "Engine Coolant — 50/50 mixture of clean, drinkable water and use only <b>DEX-COOL</b> Coolant." Nothing else goes in this truck: no green, no universal, no other OAT color. Cooling system capacity for the L87: <b>15.1 qt</b>. DEX-COOL service life is about 150,000 miles / 5 years. (No specific ACDelco jug SKU is pinned here — none was verified by name for this vehicle, so both store slots stay grey rather than link a guessed jug.)'
},
{
partId: 'brake-fluid', make: 'Cadillac', model: 'Escalade', y0: 2021, y1: 2025,
title: 'Brake Fluid — 2021–2025 Cadillac Escalade',
oemBrand: 'GM (OEM)', oemPart: 'DOT 4',
rows: [
{ brand: 'GM (OEM)', part: 'DOT 4 Brake Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'DOT 4 Brake Fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>GM-approved DOT 4</b> hydraulic brake fluid, verified in the Escalade\'s own manuals: the 2022 manual states the reservoir "is filled with GM approved DOT 4 brake fluid as indicated on the reservoir cap", and the 2024 fluids table lists "Hydraulic Brake System — DOT 4". Replace every 5 years per the manual. <b>Trap:</b> older GM trucks take DOT 3 — this generation of Escalade does NOT; do not carry a DOT 3 spec over from an older truck.'
},
// Batch 184 (Cadillac Escalade depth x9 + Lincoln Corsair 2.3L/PHEV x8; research batch184-research-escalade-corsair.md, building on batch176-research-escalade.md + batch178-research-corsair.md: Escalade battery SPLIT by Interstate application data — 2021 gas 94R/H7 vs 2021 diesel + 2022-25 Group 49/H8, wipers from the 2021 Escalade manual itself (GM 84278338 22in BOTH sides + rear 84215609 12in; the Bosch 24XT page conflicts with the GM table and is HELD), transmission fluid DEXRON ULV GM 19352619 for the 10-speed with the DEXRON-VI trap, LM2 Duramax 2021-2024 ONLY (dropped 2025; 5.3L L84 verified NEVER offered in the Escalade) — oil PF66 with the GM 55495105 -> 12727115 progression, air A3244C single-number per the Duramax supplement, fuel TP1015 with the 2023 supplement GM 13539108 second design disclosed; Corsair 2.3L plugs SPLIT BY YEAR from the Corsair manuals (SP-550 2021 -> SP-594 2022; 2020 HELD, manual table garbled), 2.3L oil/air FL-910S + FA-1939, PHEV set FL-910S all years (the FL-2127 thread change is gas-only) / FA-1948 / SP-530-X with the wide hybrid gap / two-circuit VC-13DL-G coolant; PHEV cabin NOT duplicated — same FP-89/FP-103 as gas, already covered. PHEV engine field uses the picker label '2.5L Hybrid (Grand Touring)' so the matcher finds it. Live rows reuse ONLY verified catalog listings for the exact numbers; all other rows grey, ZERO new search links) built 2026-12-07.
{
partId: 'car-battery-12v', make: 'Cadillac', model: 'Escalade', y0: 2021, y1: 2021,
title: '12V Battery — 2021 Cadillac Escalade (6.2L V8)',
oemBrand: 'BCI Group', oemPart: '94R (H7) AGM',
rows: [
{ brand: 'Weize', part: 'Platinum AGM — Group 94R (H7)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0CBQ4GR6T?tag=redemptionm06-20' },
{ brand: 'ACDelco (OEM)', part: '94RAGM', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/177422051200?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Interstate', part: 'MTX-94R-H7', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/188138619852?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'The 2021 gasoline Escalade takes a <b>Group 94R (H7) AGM</b> battery (OE rating 730 CCA, 80 Ah) per Interstate application data and the GM OE battery ratings. Interstate AGM in this size: <b>MTX-94R/H7</b>; the GM-line battery is ACDelco <b>94RAGM</b>. <b>Split warning:</b> the 2021 DIESEL Escalade and every 2022–2025 Escalade take the larger Group 49 (H8) — see those entries. The label on the battery in the truck is the decider.'
},
{
partId: 'car-battery-12v', make: 'Cadillac', model: 'Escalade', motor: 'Diesel', y0: 2021, y1: 2021,
title: '12V Battery — 2021 Cadillac Escalade (3.0L Duramax Diesel)',
oemBrand: 'BCI Group', oemPart: '49 (H8) AGM',
rows: [
{ brand: 'Interstate', part: 'MTX-49/H8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Interstate', part: 'MTX-49/H8', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The 2021 DIESEL Escalade takes a <b>Group 49 (H8) AGM</b> battery (OE rating 850 CCA, 95 Ah, 160 RC) per Interstate application data and the GM OE battery ratings — the bigger case, not the 94R the 2021 gasoline truck takes. Interstate AGM in this size: <b>MTX-49/H8</b> (900 CCA, 95 Ah). No verified listing for this size exists in this catalog yet, so the rows are grey — the label on the battery in the truck is the decider.'
},
{
partId: 'car-battery-12v', make: 'Cadillac', model: 'Escalade', y0: 2022, y1: 2025,
title: '12V Battery — 2022–2025 Cadillac Escalade',
oemBrand: 'BCI Group', oemPart: '49 (H8) AGM',
rows: [
{ brand: 'Interstate', part: 'MTX-49/H8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Interstate', part: 'MTX-49/H8', price: '—', where: 'eBay', nolisting: true }
],
companion: 'From 2022 the Escalade takes a <b>Group 49 (H8) AGM</b> battery on every engine (GM OE spec 850 CCA, 95 Ah, 160 RC) per Interstate application data and the GM OE battery ratings. Interstate AGM in this size: <b>MTX-49/H8</b> (900 CCA, 95 Ah). No verified listing for this size exists in this catalog yet, so the rows are grey. <b>Note:</b> the 2021 gasoline truck is the exception — it takes a 94R (H7); the label on the battery in the truck is the decider.'
},
{
partId: 'wiper-blades', make: 'Cadillac', model: 'Escalade', y0: 2021, y1: 2025,
title: 'Wiper Blades (Front Pair) — 2021–2025 Cadillac Escalade',
oemBrand: 'GM (OEM)', oemPart: '84278338 (22 in, both sides)',
rows: [
{ brand: 'GM (OEM)', part: '84278338 (driver, 22 in)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: '84278338 (passenger, 22 in)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front pair — the Escalade manual (2021, Maintenance Replacement Parts) lists <b>GM 84278338, 55 cm (22 in)</b> for BOTH the driver and passenger sides: one part number, two blades. The manual prints no ACDelco number for the blades. Any quality 22 in + 22 in beam pair matches the factory sizes. <b>Disclosed conflict:</b> one Bosch catalog page shows a 24 in driver blade for this truck — that contradicts the GM manual table for the Escalade itself, so the manual governs and no Bosch row is published. The rear blade is a separate entry (GM 84215609, 12 in).'
},
{
partId: 'wiper-blades', make: 'Cadillac', model: 'Escalade', y0: 2021, y1: 2025,
title: 'Rear Wiper Blade — 2021–2025 Cadillac Escalade',
oemBrand: 'GM (OEM)', oemPart: '84215609 (12 in)',
rows: [
{ brand: 'GM (OEM)', part: '84215609 (rear, 12 in)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: '84215609 (rear, 12 in)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Rear blade — the Escalade manual (2021, Maintenance Replacement Parts) lists <b>GM 84215609, 30 cm (12 in)</b> for the liftgate wiper, with no ACDelco number printed. Any quality 12 in rear blade matching the factory arm matches. Front blades are the separate entry above (GM 84278338, 22 in both sides).'
},
{
partId: 'transmission-fluid', make: 'Cadillac', model: 'Escalade', y0: 2021, y1: 2025,
title: 'Transmission Fluid (DEXRON ULV) — 2021–2025 Cadillac Escalade (10-Speed Automatic)',
oemBrand: 'GM (OEM)', oemPart: 'DEXRON ULV (GM 19352619)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'DEXRON ULV', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: 'DEXRON ULV', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — every 2021–2025 Escalade (gas and diesel) runs the GM 10-speed automatic, and the Escalade manuals name one fluid for it: <b>DEXRON ULV</b> Automatic Transmission Fluid (quart bottle GM 19352619, the number the Escalade manuals print against this spec). <b>Serious trap:</b> DEXRON-VI is NOT a substitute — ULV is a different, lower-viscosity fluid family, and the wrong fluid can damage this transmission. Follow the manual maintenance schedule for change intervals; fluid and filter service on this unit is normally dealer-level work. No verified listing exists in this catalog yet, so the rows are grey.'
},
{
partId: 'oil-filter', make: 'Cadillac', model: 'Escalade', motor: 'Diesel', y0: 2021, y1: 2024,
title: 'Oil Filter — 2021–2024 Cadillac Escalade (3.0L Duramax Diesel, LM2)',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF66 (GM 55495105, later 12727115)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'PF66', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0F4WSV2J1?tag=redemptionm06-20' },
{ brand: 'ACDelco (OEM)', part: 'PF66', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on — the Cadillac Duramax supplement for the Escalade names <b>ACDelco PF66</b> for the 3.0L diesel: GM 55495105 in the 2021 supplement, GM 12727115 in the 2023 supplement — the GM number progressed, the ACDelco number never changed. Oil: <b>dexosD SAE 0W-20, 7.0 qt with filter</b> (diesel oil spec — NOT the dexos1 the gasoline truck takes). <b>Trap:</b> PF66 never interchanges with PF64 (different thread family). No verified PF66 listing exists in this catalog yet — grey rows, logged as a demand gap. The diesel was dropped for 2025, so this entry ends at 2024.'
},
{
partId: 'engine-air-filter', make: 'Cadillac', model: 'Escalade', motor: 'Diesel', y0: 2021, y1: 2024,
title: 'Engine Air Filter — 2021–2024 Cadillac Escalade (3.0L Duramax Diesel, LM2)',
oemBrand: 'ACDelco (OEM)', oemPart: 'A3244C (GM 84121219)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'A3244C (GM 84121219)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07J5LR4XV?tag=redemptionm06-20' },
{ brand: 'WIX', part: 'WA10942', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CA12405', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter — the Cadillac Duramax supplement lists ONE air filter for the diesel Escalade: <b>ACDelco A3244C / GM 84121219</b> (2021 and 2023 supplements agree). Unlike the 6.2L, the diesel table shows no with/without high-capacity split — the diesel takes this element. Maker crosses for A3244C: <b>WIX WA10942</b>, <b>FRAM CA12405</b> (verified on the 6.2L Escalade entry for this same element). The diesel was dropped for 2025, so this entry ends at 2024.'
},
{
partId: 'fuel-filter', make: 'Cadillac', model: 'Escalade', motor: 'Diesel', y0: 2021, y1: 2024,
title: 'Fuel Filter — 2021–2024 Cadillac Escalade (3.0L Duramax Diesel, LM2)',
oemBrand: 'ACDelco (OEM)', oemPart: 'TP1015 (GM 23304096)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'TP1015', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B01MTYKPJF?tag=redemptionm06-20' },
{ brand: 'ACDelco (OEM)', part: 'TP1015', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Diesel fuel filter — the Cadillac Duramax supplement names <b>ACDelco TP1015 / GM 23304096</b> in the 2021 supplement. <b>Second design, disclosed:</b> the 2023 supplement prints a new GM number, <b>13539108</b>, with no ACDelco number beside it — check the number on the filter or the dealer listing by year before ordering. Replace every <b>30,000 miles / 2 years</b>, or when the CHANGE FUEL FILTER message appears (2023 supplement schedule). No verified listing exists in this catalog yet, so the rows are grey.'
},
// Batch 617: Cadillac Escalade 2019+2023 depth — built 2026-12-10.
{
partId: 'oil-filter', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Oil Filter — 2019 Cadillac Escalade 6.2L V8 (PF63E)',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF63E — GM 19330000',
rows: [
{ brand: 'ACDelco', part: 'PF63E', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'PF63E', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 GM manual 84161699 A p.373 parts table, read directly. <b>Trap:</b> a mislabeled online 2019 manual prints PF48/41-985 — that is an older-generation book, NOT this truck. Later PF63 supersession is in the 2021-2025 entry; confirm current GM number at order. Oil 8.0 qt with filter. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Engine Air Filter — 2019 Cadillac Escalade 6.2L V8 (A3181C)',
oemBrand: 'ACDelco (OEM)', oemPart: 'A3181C — GM 22845992',
rows: [
{ brand: 'ACDelco', part: 'A3181C', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00PM374FO?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'A3181C', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 manual p.373. One element listed, no high-capacity split like the 2021-on L87 (A3244C/A3246C do NOT carry back). No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Cabin Air Filter — 2019 Cadillac Escalade (CF188)',
oemBrand: 'ACDelco (OEM)', oemPart: 'CF188 — GM 23281440',
rows: [
{ brand: 'ACDelco', part: 'CF188', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'CF188', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 manual p.373 passenger compartment filter. Not CF206C — that is the 2021-on truck. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Spark Plugs — 2019 Cadillac Escalade 6.2L V8 (41-114, VIN J)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-114 — GM 12622441, gap 0.95-1.10 mm (0.037-0.043 in), set of 8',
rows: [
{ brand: 'ACDelco', part: '41-114 (ONE plug — buy 8)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00DU255AU?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: '41-114', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 manual pp.373,377: 6.2L VIN code <b>J</b>. Same plug number as later L87, but this entry is scoped to the 2019 book read. 41-985 in mislabeled older manual is wrong here. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Wiper Blades — 2019 Cadillac Escalade (21.7 in Front Both Sides, 13.0 in Rear)',
oemBrand: 'GM (OEM)', oemPart: 'Front driver+passenger GM 23360288, 55 cm (21.7 in) each; rear GM 22956295, 33 cm (13.0 in)',
rows: [
{ brand: 'GM', part: '23360288 / 22956295', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM', part: '23360288 / 22956295', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 manual p.373, no ACDelco number printed. <b>Different from 2021-on</b> (22 in front 84278338, 12 in rear 84215609) — do not carry sizes across generations. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Fuel — 2019 Cadillac Escalade 6.2L V8 (93 Highly Recommended, E15 Max)',
oemBrand: 'GM spec', oemPart: 'Premium 93 octane highly recommended, 87 minimum; no E85/FlexFuel, max 15% ethanol — 26.0 gal short / 31.5 gal long wheelbase',
rows: [
{ brand: 'GM spec', part: 'Fuel (93 highly recommended)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel (93 highly recommended)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 manual pp.253,376: below 93 reduces acceleration/economy; if knocking, use 93 as soon as possible. Capless filler, no fuel cap. <b>Year trap:</b> 2023 book says 91 or greater — see that entry. Tank: pressroom guide rounded ESV to 31 gal; manual 31.5 governs. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Engine Oil — 2019 Cadillac Escalade 6.2L V8 (dexos1 0W-20, 8.0 qt)',
oemBrand: 'GM spec', oemPart: 'Full synthetic meeting dexos1, SAE 0W-20 — 7.6 L (8.0 qt) with filter',
rows: [
{ brand: 'GM spec', part: 'dexos1 0W-20', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'dexos1 0W-20', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 manual pp.284,372,376. No additives/flushes per GM; oil-life system, at least yearly. This is the pre-2021 engine — the 2021-2024 L87 recall cap story does not apply here. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Coolant — 2019 Cadillac Escalade 6.2L V8 (DEX-COOL 50/50, 17.8 qt)',
oemBrand: 'GM spec', oemPart: '50/50 clean drinkable water + DEX-COOL only — 16.8 L (17.8 qt)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL 50/50', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL 50/50', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 manual pp.288,372,376: 5 years/150,000 mi design life. Capacity is LARGER than 2023 L87 15.1 qt — generation matters. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Brake Fluid — 2019 Cadillac Escalade (DOT 3 — NOT the Later DOT 4)',
oemBrand: 'GM (OEM)', oemPart: 'DOT 3 hydraulic brake fluid — GM 19353126 (Canada 19353127)',
rows: [
{ brand: 'GM', part: 'DOT 3 / 19353126', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM', part: 'DOT 3 / 19353126', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 manual p.372. <b>Generation trap, verified both books:</b> 2019 = DOT 3, 2021-on = DOT 4. Do not carry either spec across. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Transmission Fluid — 2019 Cadillac Escalade (DEXRON ULV)',
oemBrand: 'GM (OEM)', oemPart: 'DEXRON ULV automatic transmission fluid — GM 19352619 (Canada 19352620)',
rows: [
{ brand: 'GM', part: 'DEXRON ULV / 19352619', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM', part: 'DEXRON ULV / 19352619', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 manual p.372; no dipstick, special check procedure (pp.285-286). Scoped to 2019 only — earlier years of this generation ran different transmissions and were NOT read, do not assume ULV for them. <b>Transfer case takes DEXRON-VI, a different fluid</b> — see next entry. No verified specific listing yet — grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Transfer Case Fluid — 2019 Cadillac Escalade 4WD (DEXRON-VI, 1.6 qt)',
oemBrand: 'GM spec', oemPart: 'DEXRON-VI automatic transmission fluid — 1.5 L (1.6 qt)',
rows: [
{ brand: 'GM spec', part: 'DEXRON-VI', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON-VI', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 manual pp.373,376. <b>Same truck, two ATF families:</b> transmission ULV, transfer case VI — never swap bottles. No verified specific listing yet — grey rows.'
},
{
partId: 'front-axle-fluid', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Front Axle Fluid — 2019 Cadillac Escalade 4WD (75W-90 Synthetic)',
oemBrand: 'GM (OEM)', oemPart: 'SAE 75W-90 synthetic axle lubricant — GM 88900401 (Canada 89021678)',
rows: [
{ brand: 'GM', part: '75W-90 / 88900401', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM', part: '75W-90 / 88900401', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 manual p.372, 4WD only. Capacity not printed in owner capacities table — held, fill to level per service data. Rear axle is 75W-85, different. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-axle-fluid', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Rear Axle Fluid — 2019 Cadillac Escalade (75W-85 Synthetic)',
oemBrand: 'GM (OEM)', oemPart: 'SAE 75W-85 synthetic axle lubricant — GM 19300457 (Canada 19300458)',
rows: [
{ brand: 'GM', part: '75W-85 / 19300457', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM', part: '75W-85 / 19300457', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 manual p.372. No limited-slip additive named in the owner table — none claimed here; capacity not printed, held. Front is 75W-90. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Remote Key Battery — 2019 Cadillac Escalade (CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 manual battery replacement section. <b>2023 ICE Escalade changed to CR2450</b> (verified in its own book) — year matters, check the old cell. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Wheel Nut Torque — 2019 Cadillac Escalade (190 Nm / 140 lb-ft)',
oemBrand: 'GM spec', oemPart: 'Wheel nut torque 190 Nm (140 lb-ft); nut part number not in owner manual',
rows: [
{ brand: 'GM spec', part: '140 lb-ft torque', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '140 lb-ft torque', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 manual p.376 capacities table. Finish with a torque wrench in sequence. Tire sizes held to door label (pressroom listed P275/55R20 and P285/45R22 fitments — confirm your truck). No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'Cadillac', model: 'Escalade', y0: 2023, y1: 2023,
title: 'Fuel — 2023 Cadillac Escalade Gasoline (91 or Greater, E15 Max)',
oemBrand: 'GM spec', oemPart: 'Premium 91 octane or greater recommended, 87 if unavailable; no E85, max 15% ethanol — 24.0 gal short / 28.0 gal long wheelbase',
rows: [
{ brand: 'GM spec', part: 'Fuel (91 or greater)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel (91 or greater)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 GM manual 85619197 C pp.307-308,436 (2025 revision read on GM site). Diesel is in the Duramax supplement, not this entry. 2019 book said 93 highly recommended and bigger tanks — do not mix generations. Capless. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Cadillac', model: 'Escalade', y0: 2023, y1: 2023,
title: 'Engine Oil — 2023 Cadillac Escalade-V 6.2L Supercharged LT4 (dexosR 0W-40)',
oemBrand: 'GM spec', oemPart: 'Mobil 1 ESP Formula dexosR SAE 0W-40 full synthetic — 7.6 L (8.0 qt) with filter',
rows: [
{ brand: 'GM spec', part: 'dexosR 0W-40', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'dexosR 0W-40', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 manual p.350, LT4 section read directly. <b>Not the L87 oil:</b> regular 6.2L L87 is dexos1 with viscosity per the fill cap (p.349, revised book) — cap governs after recall work. V-Series only. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Cadillac', model: 'Escalade', y0: 2023, y1: 2023,
title: 'Engine Air Filter — 2023 Cadillac Escalade-V 6.2L LT4 (A3295C)',
oemBrand: 'ACDelco (OEM)', oemPart: 'A3295C — GM 84989107',
rows: [
{ brand: 'ACDelco', part: 'A3295C', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'A3295C', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 manual p.432. <b>V-Series LT4 only</b> — regular L87 takes A3244C/A3246C by air-cleaner option (existing entry). If both show in search, the supercharged truck takes this one. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'Escalade', y0: 2023, y1: 2023,
title: 'Spark Plugs — 2023 Cadillac Escalade-V 6.2L LT4 (41-128, VIN 9)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-128 — GM 12642722, gap 0.725-0.875 mm (0.028-0.034 in), preset, set of 8',
rows: [
{ brand: 'ACDelco', part: '41-128', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: '41-128', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 manual pp.432,437: LT4 VIN code <b>9</b>, much tighter gap than L87 41-114 (0.037-0.043). GM says re-gapping not recommended. V-Series only. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Cadillac', model: 'Escalade', y0: 2023, y1: 2023,
title: 'Coolant — 2023 Cadillac Escalade-V LT4 Engine Circuit (DEX-COOL, 15.4 qt)',
oemBrand: 'GM spec', oemPart: '50/50 clean drinkable water + DEX-COOL only — engine cooling 14.6 L (15.4 qt)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL 50/50', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL 50/50', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 manual pp.430,436. LT4 engine circuit is 15.4 qt vs L87 15.1 qt, and the supercharger low-temperature circuit is separate (next entry). No verified specific listing yet — grey rows.'
},
{
partId: 'intercooler-coolant', make: 'Cadillac', model: 'Escalade', y0: 2023, y1: 2023,
title: 'Low-Temperature (Intercooler) Coolant — 2023 Cadillac Escalade-V LT4 (5.6 qt)',
oemBrand: 'GM spec', oemPart: 'Low temperature coolant system 5.3 L (5.6 qt) — DEX-COOL family per fluids table; bleed procedure in service data',
rows: [
{ brand: 'GM spec', part: 'Low-temp coolant (5.6 qt)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Low-temp coolant (5.6 qt)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 manual p.436 lists this as its own capacity, separate from the 15.4 qt engine circuit. Owner book gives no separate fluid part number or bleed steps — held, do not guess a procedure. V-Series only. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Cadillac', model: 'Escalade', y0: 2023, y1: 2023,
title: 'Remote Key Battery — 2023 Cadillac Escalade (CR2450 — Not CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2450 or equivalent, positive side toward back cover',
rows: [
{ brand: 'GM spec', part: 'CR2450', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2450', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 manual pp.12-13 read directly: replace with CR2450, reseat seal in groove. <b>Correction flag:</b> 2019 ICE was CR2032, but this 2023 ICE book is CR2450 — any catalog note saying ICE Escalade is CR2032 across the board is wrong for 2023. No verified specific listing yet — grey rows.'
},
// Batch 761: Cadillac Escalade 2025 — built 2026-12-11.
{
partId: 'engine-specs', make: 'Cadillac', model: 'Escalade', engine: '6.2L V8', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Cadillac Escalade 6.2L V8 L87 (VIN L)',
oemBrand: 'GM spec', oemPart: '6.2L V8 (L87), VIN code L',
rows: [
{ brand: 'GM spec', part: '6.2L V8 (L87), VIN code L', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '6.2L V8 (L87), VIN code L', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 GM Escalade Owner Manual 17942216B (GMNA-17942216, 2024 GM LLC, 2024DEC10 second printing, GM contentdelivery) p.420: <b>6.2L V8 L87, VIN code L (8th VIN character, p.418), plug gap 0.95-1.10 mm</b>; compartment p.330. The book covers Escalade and ESV, L87 plus supercharged LT4 only in specs, capacities and compartments — <b>no Duramax engine, supplement reference or diesel capacity</b>, despite leftover diesel break-in and DEF fuse boilerplate; a 2025 diesel Escalade is <b>NEEDS CONFIRMATION</b> and no diesel part is built here. 4WD if equipped, except V-Series systems p.216. Escalade IQ is a separate EV. Tahoe/Yukon and 2021-2024 interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'engine-specs', make: 'Cadillac', model: 'Escalade', engine: '6.2L Supercharged V8 (V-Series)', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Cadillac Escalade-V 6.2L Supercharged LT4 (VIN 9)',
oemBrand: 'GM spec', oemPart: '6.2L V8 Supercharged (LT4), VIN code 9',
rows: [
{ brand: 'GM spec', part: '6.2L V8 Supercharged (LT4), VIN code 9', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '6.2L V8 Supercharged (LT4), VIN code 9', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.420: <b>6.2L V8 Supercharged LT4, VIN code 9, plug gap 0.725-0.875 mm</b> — not the L87 gap. Separate compartment p.332 with charge-air coolant tank, V-Series manual mode and full-time four-wheel drive p.216 (always sends power to all four wheels), Lowered Height V-Series only p.230. Supercharger, intercooler pump and hardware numbers HELD by VIN; L87/CT5-V/Corvette LT4 interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'engine-oil', make: 'Cadillac', model: 'Escalade', engine: '6.2L V8', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Cadillac Escalade L87 (dexos1 SAE 0W-20, 8.0 qt)',
oemBrand: 'GM spec', oemPart: 'dexos1 full synthetic SAE 0W-20 — 8.0 qt (7.6 L) with filter',
rows: [
{ brand: 'GM spec', part: 'dexos1 full synthetic SAE 0W-20 — 8.0 qt (7.6 L) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'dexos1 full synthetic SAE 0W-20 — 8.0 qt (7.6 L) with filter', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.334: <b>full synthetic dexos1, SAE 0W-20 for the L87</b>; p.419 <b>8.0 qt (7.6 L) with filter</b> (one row, both V8s). Check pp.333-334 every 400 mi, best cold after two hours off, else 15 minutes warm / 30 minutes cold; oil life p.335, within 600 mi, at least yearly, accidental reset 3,000 mi; no additives/flushes p.335. Do not use this dexos1/0W-20 entry for the LT4. Grey rows.'
},
{
partId: 'engine-oil', make: 'Cadillac', model: 'Escalade', engine: '6.2L Supercharged V8 (V-Series)', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Cadillac Escalade-V LT4 (dexosR, 8.0 qt; Viscosity Not Printed)',
oemBrand: 'GM spec', oemPart: 'dexosR full synthetic — 8.0 qt (7.6 L) with filter, viscosity HELD',
rows: [
{ brand: 'GM spec', part: 'dexosR full synthetic — 8.0 qt (7.6 L) with filter, viscosity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'dexosR full synthetic — 8.0 qt (7.6 L) with filter, viscosity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.334-335: <b>full synthetic meeting dexosR; GM recommends Mobil 1 oils showing the dexosR logo</b> — and the viscosity paragraph prints <b>no SAE grade</b> (0W-40 appears nowhere in this book), while fluids table p.416 generically says dexos1. Engine-specific section governs the spec; grade is HELD for GM service info, never imported from the 2023 catalog car. P.419 8.0 qt with filter. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'Escalade', engine: '6.2L Supercharged V8 (V-Series)', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Cadillac Escalade-V LT4 (Set of 8, 60,000 mi, Do Not Re-Gap)',
oemBrand: 'GM spec', oemPart: 'Spark plugs (set of 8) — number HELD, gap 0.725-0.875 mm',
rows: [
{ brand: 'GM spec', part: 'Spark plugs (set of 8) — number HELD, gap 0.725-0.875 mm', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Spark plugs (set of 8) — number HELD, gap 0.725-0.875 mm', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.420: <b>LT4 gap 0.725-0.875 mm (0.028-0.034 in), preset, re-gapping not recommended</b>; p.412 <b>replace every 60,000 mi, inspect wires and/or boots</b> — versus 97,500 mi for the L87, so the live L87 plug entry must not serve the V. Set of 8. No replacement-parts table in this book; number HELD, 2023 41-128 interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Cadillac', model: 'Escalade', engine: '6.2L Supercharged V8 (V-Series)', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 Cadillac Escalade-V LT4 (Seven-Screw Housing)',
oemBrand: 'GM spec', oemPart: 'Engine air filter (each, LT4) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Engine air filter (each, LT4) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine air filter (each, LT4) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.338: LT4 cover secured by <b>seven screws</b>, versus three screws for the L87 p.337 — housings visibly differ, filters are not assumed same. Driver side p.336, air filter life system if equipped (Performance Air Intake cars do not use the monitor), no water/compressed-air cleaning. Number HELD; L87 and 2023 A3295C interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Cadillac', model: 'Escalade', engine: '6.2L Supercharged V8 (V-Series)', y0: 2025, y1: 2025,
title: 'Coolant — 2025 Cadillac Escalade-V LT4 Engine Circuit (DEX-COOL, 15.4 qt)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL 50/50 (GMW3420) — engine circuit 15.4 qt (14.6 L)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL 50/50 (GMW3420) — engine circuit 15.4 qt (14.6 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL 50/50 (GMW3420) — engine circuit 15.4 qt (14.6 L)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.419: <b>LT4 engine cooling 15.4 qt (14.6 L)</b>, separate from L87 15.1 qt and from the low-temperature circuit. Pp.338-339 DEX-COOL GMW3420 50/50, -34 F / 265 F protection. Interval conflict shown, not resolved: p.338 says 5 years or 150,000 mi, schedule p.412 says drain/fill 150,000 mi or six years. Grey rows.'
},
{
partId: 'intercooler-coolant', make: 'Cadillac', model: 'Escalade', engine: '6.2L Supercharged V8 (V-Series)', y0: 2025, y1: 2025,
title: 'Low-Temperature (Charge Air) Coolant — 2025 Cadillac Escalade-V LT4 (5.6 qt)',
oemBrand: 'GM spec', oemPart: 'Low-temperature coolant circuit — 5.6 qt (5.3 L), fluid by GM service info',
rows: [
{ brand: 'GM spec', part: 'Low-temperature coolant circuit — 5.6 qt (5.3 L), fluid by GM service info', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Low-temperature coolant circuit — 5.6 qt (5.3 L), fluid by GM service info', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.419: <b>LT4 low-temperature coolant system 5.6 qt (5.3 L)</b>, its own charge air coolant surge tank and pressure cap p.332 item 9, beside the engine tank. Two tanks, two circuits — do not top one from the other or assume fill procedure; pump, hoses, seals and exact fluid instruction HELD. Grey rows.'
},
{
partId: 'fuel', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Cadillac Escalade (Premium 91+ Recommended, E15 Max)',
oemBrand: 'GM spec', oemPart: 'Premium unleaded 91+ (ASTM D4814); 87 only if unavailable',
rows: [
{ brand: 'GM spec', part: 'Premium unleaded 91+ (ASTM D4814); 87 only if unavailable', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Premium unleaded 91+ (ASTM D4814); 87 only if unavailable', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.292, one fuel section with no L87/LT4 split printed: <b>premium 91 or greater recommended; if unavailable 87 may be used with reduced performance and driveability</b>; heavy knocking on 91+ needs service. No E85/FlexFuel, nothing over 15% ethanol, no methanol/MMT. TOP TIER, or ACDelco Fuel System Treatment Plus every oil change or 9,000 mi p.293. A V-specific octane rule beyond this page is <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Fuel Filler — 2025 Cadillac Escalade (Capless — No Fuel Cap)',
oemBrand: 'GM spec', oemPart: 'Capless system / funnel adapter — number HELD',
rows: [
{ brand: 'GM spec', part: 'Capless system / funnel adapter — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Capless system / funnel adapter — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.294: <b>capless refueling system does not have a fuel cap</b>; funnel adapter must be inserted and latched for portable containers (storage spot not stated in pages read). Overfilling past three clicks can stall/damage. Fuel door unlocks with the doors. Funnel number HELD. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 Cadillac Escalade (Short 24.0 gal / Long ESV 28.0 gal)',
oemBrand: 'GM spec', oemPart: 'Fuel tank (each, by wheelbase/VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Fuel tank (each, by wheelbase/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel tank (each, by wheelbase/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.419: <b>short wheelbase 24.0 gal (90.8 L), long wheelbase 28.0 gal (106.0 L)</b> — wheelbase decides capacity, so tank, pump, sender and seals are by VIN and HELD. Short/long and L87/LT4 interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'complete-transmission', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Transmission — 2025 Cadillac Escalade (Automatic; Speed Count Not Printed)',
oemBrand: 'GM spec', oemPart: 'Automatic transmission assembly (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Automatic transmission assembly (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Automatic transmission assembly (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'This book says automatic (p.211) and prints <b>no speed count, RPO or capacity</b> (searched 10-speed/tenth: zero), so none is claimed here even though the live fluid title says 10-speed. P.336: no dipstick, dealer check/change procedure, leak or overheating only reason for loss; DEXRON ULV p.416 is the live fluid entry. V-Series manual mode differs p.214. Assembly by VIN; L87/LT4 and 2WD/4WD interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'transmission-filter', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Transmission Filter — 2025 Cadillac Escalade (Severe Service 45,000 mi With Fluid)',
oemBrand: 'GM spec', oemPart: 'Transmission filter (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Transmission filter (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Transmission filter (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.413 severe service: <b>change automatic transmission fluid and filter every 45,000 mi</b>; no normal-service ATF interval and no capacity printed in pp.412-413/419. Filter, pan gasket/seal and hardware are one job audit, all HELD by VIN — never a filter alone with seals assumed. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Transfer Case Fluid — 2025 Cadillac Escalade (1.6 qt; V-Series Interval Differs)',
oemBrand: 'GM spec', oemPart: 'Transfer case fluid — 1.6 qt (1.5 L), spec see dealer',
rows: [
{ brand: 'GM spec', part: 'Transfer case fluid — 1.6 qt (1.5 L), spec see dealer', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Transfer case fluid — 1.6 qt (1.5 L), spec see dealer', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.419 <b>1.6 qt (1.5 L)</b> one row; p.416 spec simply <b>see your dealer</b>, never substituted with ATF by habit. Intervals split: normal <b>V-Series 50,000 mi, 4WD except V-Series 97,500 mi</b> p.412; severe <b>V 25,000, except V 45,000</b> pp.412-413. Fill to bottom of fill plug p.346; do not power-wash seals. Two-speed, single-speed and V full-time cases pp.216-220 — fluid/case interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'front-axle-fluid', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Front Axle Fluid (4WD) — 2025 Cadillac Escalade (Dealer Fluid)',
oemBrand: 'GM spec', oemPart: 'Front axle fluid — see dealer, spec/capacity HELD',
rows: [
{ brand: 'GM spec', part: 'Front axle fluid — see dealer, spec/capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Front axle fluid — see dealer, spec/capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '4WD only. Manual p.416 front axle (4WD only) and rear axle <b>see your dealer</b> — no viscosity, spec, capacity or change interval in pp.412-413/419, none invented from the 2019 car. P.346 check only if leak or unusual noise; high-pressure water can overcome seals. Grey rows.'
},
{
partId: 'rear-axle-fluid', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Rear Axle Fluid — 2025 Cadillac Escalade (Dealer Fluid; Locking Axle If Equipped)',
oemBrand: 'GM spec', oemPart: 'Rear axle fluid — see dealer, spec/capacity HELD',
rows: [
{ brand: 'GM spec', part: 'Rear axle fluid — see dealer, spec/capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear axle fluid — see dealer, spec/capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.416 see your dealer; p.346 leak/noise check only. Locking rear axle described p.228 (vehicles with it) — additive need, ratio, spec and capacity are not printed and HELD by VIN/RPO; open/locking and L87/LT4 interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'front-brake-pads', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Front Brake Pads — 2025 Cadillac Escalade (Axle Set With Wear Sensors)',
oemBrand: 'GM spec', oemPart: 'Front pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Front pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Front pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.343-344: <b>complete axle sets, audible wear indicators, Brake Pad Life System percentage per axle</b>; auto-detects new pads and wear sensors or manual reset per axle; aftermarket pads without sensors may require turning the system off. New approved parts only. Brake RPO, sizes and any V-Series brake split not printed — HELD by VIN, L87/LT4 interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 Cadillac Escalade (Axle Set, EPB, Wear Sensors)',
oemBrand: 'GM spec', oemPart: 'Rear pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Rear pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Same pp.343-344 axle-set, sensor and pad-life rules, reset separately for the rear, plus electric parking brake. Service mode from GM service info, not this book. Numbers and V split HELD. Grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Front Brake Rotors — 2025 Cadillac Escalade (Pair, By VIN)',
oemBrand: 'GM spec', oemPart: 'Front rotors (pair) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Front rotors (pair) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Front rotors (pair) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disc brakes p.343; properly torqued wheel nuts help prevent pulsation — <b>140 lb ft (190 Nm)</b> p.420, even sequence. No diameter, thickness, brake RPO or V-Series difference printed, so none claimed. Numbers HELD by VIN. Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 Cadillac Escalade (Pair, EPB)',
oemBrand: 'GM spec', oemPart: 'Rear rotors (pair) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Rear rotors (pair) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear rotors (pair) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'P.343 disc-brake and torque cautions; EPB holding check p.347. Front/rear, L87/LT4 and prior-year interchange <b>NEEDS CONFIRMATION</b>. Sizes, minimum thickness and numbers HELD. Grey rows.'
},
{
partId: 'electric-parking-brake-actuator', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Electric Parking Brake — 2025 Cadillac Escalade',
oemBrand: 'GM spec', oemPart: 'EPB actuator/caliper (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'EPB actuator/caliper (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'EPB actuator/caliper (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPB p.221, holding check p.347 (steep hill, Neutral, parking brake only; P mechanism separate). P.396: with dead 12V the EPB cannot be released and the vehicle cannot shift to Neutral — tire skates/dollies, never drag it. Electric brake boost runs off battery voltage p.191. Service mode and numbers HELD. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Key Fob Battery — 2025 Cadillac Escalade (CR2450, Not CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2450 lithium (each)',
rows: [
{ brand: 'GM spec', part: 'CR2450 lithium (each)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2450 lithium (each)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.13-14: <b>CR2450 lithium or equivalent, positive side toward the back cover</b> — not the 2019 catalog car CR2032. Pull seal tab, no metal object, reseat seal in its groove, do not touch circuitry. Weak-key backup is the rear cupholder p.12; up to eight keys. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 Cadillac Escalade (Underhood Label)',
oemBrand: 'GM spec', oemPart: 'Refrigerant type/charge HELD — read label',
rows: [
{ brand: 'GM spec', part: 'Refrigerant type/charge HELD — read label', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Refrigerant type/charge HELD — read label', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.419: type and charge on the refrigerant label under the hood, see dealer. No refrigerant name or weight claimed from Tahoe/Yukon or earlier Escalades. Oil and seals HELD. Grey rows.'
},
{
partId: 'ac-desiccant', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'A/C Desiccant — 2025 Cadillac Escalade (Every Seven Years)',
oemBrand: 'GM spec', oemPart: 'A/C desiccant (each) — number HELD',
rows: [
{ brand: 'GM spec', part: 'A/C desiccant (each) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'A/C desiccant (each) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.413: <b>replace air conditioning desiccant every seven years</b>; complex service, see dealer. Location (separate vs condenser-integrated), seals and number HELD — integrated assembly confirmed by VIN before selling a loose part. Grey rows.'
},
{
partId: 'drive-belt', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Drive Belt — 2025 Cadillac Escalade (L87 And LT4 Routings Printed, By Engine)',
oemBrand: 'GM spec', oemPart: 'Drive belt (each, by engine/VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Drive belt (each, by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Drive belt (each, by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.421 prints <b>separate 6.2L LT4 supercharged and 6.2L L87 routings</b> only — no length, rib count, tensioner, supercharger belt count or interval. Two diagrams do not prove one belt; L87/LT4 interchange <b>NEEDS CONFIRMATION</b>. Numbers HELD. Grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Power Steering Fluid — 2025 Cadillac Escalade (NONE: Electric EPS)',
oemBrand: 'GM spec', oemPart: 'No power steering fluid — nothing to buy',
rows: [
{ brand: 'GM spec', part: 'No power steering fluid — nothing to buy', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'No power steering fluid — nothing to buy', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.191: electric power steering, <b>it does not have power steering fluid, regular maintenance is not required</b>. Assist may reduce if held at full lock. Rack numbers HELD. Grey placeholders.'
},
{
partId: 'exterior-light-bulbs', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Exterior Lamps — 2025 Cadillac Escalade (ALL Exterior LED, No Bulbs)',
oemBrand: 'GM spec', oemPart: 'LED lamp assemblies by VIN — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'LED lamp assemblies by VIN — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'LED lamp assemblies by VIN — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.349, stronger than most GM books: <b>LED light sources for all exterior lamps; assemblies contain no serviceable light sources such as incandescent bulbs</b>; dealer for any assembly. Headlamp aim preset p.349. Never sell a bulb list for this year. Assembly numbers by VIN/trim HELD. Grey rows.'
},
{
partId: 'fuses-relays', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Fuses and Relays — 2025 Cadillac Escalade (Three Blocks)',
oemBrand: 'GM spec', oemPart: 'Fuses/relays (each, by position) — ratings by label',
rows: [
{ brand: 'GM spec', part: 'Fuses/relays (each, by position) — ratings by label', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuses/relays (each, by position) — ratings by label', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.349-362: <b>engine compartment block driver side p.351, instrument panel p.356, rear compartment p.360</b>; identical size and rating, GM original fuse specifications, puller and spares on instrument panel end cap. DEF-labelled fuse positions remain in the chart despite no diesel in specs — boilerplate, not a diesel part claim. Ratings read from blocks. Grey rows.'
},
{
partId: 'front-suspension-strut', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Air Suspension / Magnetic Ride — 2025 Cadillac Escalade (If Equipped, Service Mode)',
oemBrand: 'GM spec', oemPart: 'Air strut / damper (each, by VIN/equipment) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Air strut / damper (each, by VIN/equipment) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Air strut / damper (each, by VIN/equipment) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.228-230: air suspension full-time load leveling if equipped — Entry/Exit 50 mm lower, Aerodynamic 20 mm lower over 105 km/h, Increased 25 mm and Maximum 50 mm higher with specific content, V Lowered 20 mm. <b>Service mode disables all air suspension including compressor</b> for hoist/jack/flatbed; Alignment mode at Normal Height in Neutral. Magnetic Ride Control may be fitted p.228. Coil/air/magnetic and corner splits HELD by VIN; IQ suspension never borrowed. Grey rows.'
},
{
partId: 'tire', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Tires — 2025 Cadillac Escalade (Placard Sizes; All-Season Or Low-Profile)',
oemBrand: 'GM spec', oemPart: 'Tires (set of 4, by placard) — sizes HELD',
rows: [
{ brand: 'GM spec', part: 'Tires (set of 4, by placard) — sizes HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Tires (set of 4, by placard) — sizes HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.363 may come with all-season tires, low-profile p.364, pressures/sizes by placard and certification label; rotation and required services every 7,500 mi p.411, first rotation most important. No trim size table in pages read, so no wheel diameter claimed and 2021-2024 sizes not carried over. Matched-set discipline on 4WD. Grey rows.'
},
{
partId: 'spare-tire', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Spare Tire — 2025 Cadillac Escalade (Full-Size If Equipped, 70 mph Temporary)',
oemBrand: 'GM spec', oemPart: 'Full-size spare (each, if equipped) — size HELD',
rows: [
{ brand: 'GM spec', part: 'Full-size spare (each, if equipped) — size HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Full-size spare (each, if equipped) — size HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.393: <b>if this vehicle came with a full-size spare</b>; may differ in size from road tires, exclude mismatched spare from rotation, and with a different-size spare on 4WD <b>drive only in two-wheel drive</b>. Temporary-use full-size: <b>70 mph max, 55 mph towing</b>, proper pressure. Sealant expiration checked if equipped p.414, so equipment split <b>NEEDS CONFIRMATION</b> by VIN. Size HELD. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'TPMS Sensors — 2025 Cadillac Escalade',
oemBrand: 'GM spec', oemPart: 'TPMS sensor (each / set of 4, by VIN) — number/frequency HELD',
rows: [
{ brand: 'GM spec', part: 'TPMS sensor (each / set of 4, by VIN) — number/frequency HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'TPMS sensor (each / set of 4, by VIN) — number/frequency HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'TPMS pp.370-371, high-speed pressure p.369; reset monitor at rotation in MPVI p.414. Vehicle sensors are not trailer tire sensors. Number, frequency and relearn detail HELD — never assumed 315/433 MHz. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Lug Nuts / Wheel Nuts — 2025 Cadillac Escalade (140 lb ft / 190 Nm)',
oemBrand: 'GM spec', oemPart: 'Wheel nuts (each / set) — thread/seat HELD',
rows: [
{ brand: 'GM spec', part: 'Wheel nuts (each / set) — thread/seat HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Wheel nuts (each / set) — thread/seat HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.420: <b>wheel nut torque 140 lb ft (190 Nm)</b>; p.343 even tightening in proper sequence helps prevent brake pulsation. Thread, seat and count not stated in pages read — HELD. Grey rows.'
},
{
partId: 'liftgate-support-strut', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Gas Struts — 2025 Cadillac Escalade (100,000 mi Or 10 Years)',
oemBrand: 'GM spec', oemPart: 'Hood/body lift support gas struts (each, by position) — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Hood/body lift support gas struts (each, by position) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Hood/body lift support gas struts (each, by position) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.348 gas struts may assist hood/liftgate; p.412 <b>replace hood and/or body lift support gas struts every 100,000 mi or 10 years</b>. Hood gas strut lifts and holds it p.328. Inspect wear/cracks; failing struts are a serious-injury warning. Positions and numbers HELD. Grey rows.'
},
// Batch 926: Cadillac Escalade 2026 first layer — built 2026-12-13.
{
partId: 'engine-specs', make: 'Cadillac', model: 'Escalade', engine: '6.2L V8', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Cadillac Escalade 6.2L V8 L87 (VIN L — 420 hp / 460 lb-ft, Verified for 2026)',
oemBrand: 'GM spec', oemPart: '6.2L V8 (L87), VIN code L — 420 hp / 460 lb-ft',
rows: [
{ brand: 'GM spec', part: '6.2L V8 (L87), VIN code L — 420 hp / 460 lb-ft', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '6.2L V8 (L87), VIN code L — 420 hp / 460 lb-ft', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Escalade Owner Manual (26Escalade_enUS_19436546C) Engine Specifications table (p.399) identifies this engine as <b>6.2L V8 (L87), VIN code L</b> (eighth VIN character), plug gap <b>0.95–1.10 mm (0.037–0.043 in)</b>, preset. Cadillac Pressroom 2026 Escalade specifications print <b>420 hp / 313 kW @ 5,600 rpm and 460 lb-ft / 624 Nm @ 4,100 rpm</b>, VVT DI with Dynamic Fuel Management, Hydra-Matic 10-speed automatic, final drive 3.23. <b>No diesel, no V6 and no hybrid in the 2026 book</b> — the Escalade IQ is a separate electric model with its own book and nothing from it is used here. Tahoe/Yukon figures were never used as Escalade verification. Grey rows.'
},
{
partId: 'engine-specs', make: 'Cadillac', model: 'Escalade', engine: '6.2L Supercharged V8 (V-Series)', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Cadillac Escalade-V 6.2L Supercharged LT4 (VIN 9 — 682 hp / 653 lb-ft, Verified for 2026)',
oemBrand: 'GM spec', oemPart: '6.2L V8 Supercharged (LT4), VIN code 9 — 682 hp / 653 lb-ft',
rows: [
{ brand: 'GM spec', part: '6.2L V8 Supercharged (LT4), VIN code 9 — 682 hp / 653 lb-ft', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '6.2L V8 Supercharged (LT4), VIN code 9 — 682 hp / 653 lb-ft', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual (p.399) identifies the V-Series engine as <b>6.2L V8 Supercharged (LT4), VIN code 9</b>, plug gap <b>0.725–0.875 mm (0.028–0.034 in)</b> — not the L87 gap. Cadillac Pressroom 2026 Escalade-V specifications and cadillac.com print <b>682 hp and 653 lb-ft</b> from the hand-built supercharged 6.2L V8; GM pressroom editions disagree on the torque-peak rpm (4,400 vs 3,600 rpm), so no torque rpm is headlined here. Supercharger, intercooler pump and hardware numbers HELD by VIN. Grey rows.'
},
{
partId: 'engine-oil', make: 'Cadillac', model: 'Escalade', engine: '6.2L V8', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Cadillac Escalade L87 (dexos1 SAE 0W-20, 8.0 qt — Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'dexos1 full synthetic SAE 0W-20 — 8.0 qt (7.6 L) with filter',
rows: [
{ brand: 'GM spec', part: 'dexos1 full synthetic SAE 0W-20 — 8.0 qt (7.6 L) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'dexos1 full synthetic SAE 0W-20 — 8.0 qt (7.6 L) with filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual (p.313) prints <b>Use SAE 0W-20 viscosity grade engine oil for the 6.2L L87 Engine</b> with full synthetic oils meeting the <b>dexos1</b> specification, and its Capacities table (p.398) prints <b>engine oil with filter 7.6 L / 8.0 qt</b> (one row, both V8s). Check the level every 400 mi; change on the Oil Life System, at least once a year; no additives or flushes. Do not use this dexos1/0W-20 entry for the LT4 — the V takes dexosR 0W-40 (separate entry). Grey rows.'
},
{
partId: 'engine-oil', make: 'Cadillac', model: 'Escalade', engine: '6.2L Supercharged V8 (V-Series)', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Cadillac Escalade-V LT4 (dexosR SAE 0W-40, 8.0 qt — Viscosity NOW PRINTED for 2026)',
oemBrand: 'GM spec', oemPart: 'dexosR full synthetic SAE 0W-40 (Mobil 1 ESP Formula dexosR) — 8.0 qt (7.6 L) with filter',
rows: [
{ brand: 'GM spec', part: 'dexosR full synthetic SAE 0W-40 (Mobil 1 ESP Formula dexosR) — 8.0 qt (7.6 L) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'dexosR full synthetic SAE 0W-40 (Mobil 1 ESP Formula dexosR) — 8.0 qt (7.6 L) with filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026, and CHANGED from 2025</b>: the 2025 book printed no LT4 viscosity and this catalog held it; the 2026 manual (p.314) now prints it outright — <b>Use Mobil1 ESP Formula dexosR SAE 0W-40 viscosity grade engine oil for the 6.2L LT4 Supercharged Engine</b>, full synthetic meeting the <b>dexosR</b> specification, GM recommends Mobil 1 oils showing the dexosR logo. Capacity 8.0 qt (7.6 L) with filter (p.398, one row both V8s). The fluids table (p.395) generically says dexos1 — the engine-specific LT4 section governs for the V. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Cadillac', model: 'Escalade', engine: '6.2L Supercharged V8 (V-Series)', y0: 2026, y1: 2026,
title: 'Coolant — 2026 Cadillac Escalade-V LT4 Engine Circuit (DEX-COOL 50/50 — 15.4 qt, Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL coolant, 50/50 mixture — LT4 engine cooling system 15.4 qt (14.6 L)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL coolant, 50/50 mixture — LT4 engine cooling system 15.4 qt (14.6 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL coolant, 50/50 mixture — LT4 engine cooling system 15.4 qt (14.6 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual Capacities table (p.398) prints the <b>LT4 engine cooling system at 14.6 L / 15.4 qt</b>, separate from the L87 15.1 qt and from the LT4 low-temperature circuit (separate entry). Recommended Fluids (p.395): <b>50/50 mixture of clean, drinkable water and DEX-COOL coolant only</b>. Schedule (p.391): drain and fill at <b>150,000 mi or six years</b>. Never mix green conventional coolant into DEX-COOL. Grey rows.'
},
{
partId: 'intercooler-coolant', make: 'Cadillac', model: 'Escalade', engine: '6.2L Supercharged V8 (V-Series)', y0: 2026, y1: 2026,
title: 'Low-Temperature (Charge Air) Coolant — 2026 Cadillac Escalade-V LT4 (5.6 qt, Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'Low-temperature coolant circuit — 5.6 qt (5.3 L), fluid by GM service info',
rows: [
{ brand: 'GM spec', part: 'Low-temperature coolant circuit — 5.6 qt (5.3 L), fluid by GM service info', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Low-temperature coolant circuit — 5.6 qt (5.3 L), fluid by GM service info', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual (p.398) prints the <b>LT4 low-temperature coolant system at 5.3 L / 5.6 qt</b>, with its own charge air coolant surge tank and pressure cap in the compartment overview, beside the engine tank. Two tanks, two circuits — do not top one from the other. Pump, hoses, seals and the exact fluid instruction are HELD by VIN / GM service info. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Cadillac Escalade L87 (DEX-COOL 50/50 — 15.1 qt, Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL coolant, 50/50 mixture — L87 cooling system 15.1 qt (14.3 L)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL coolant, 50/50 mixture — L87 cooling system 15.1 qt (14.3 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL coolant, 50/50 mixture — L87 cooling system 15.1 qt (14.3 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual Recommended Fluids table (p.395) specifies a <b>50/50 mixture of clean, drinkable water and DEX-COOL coolant only</b>, and Capacities (p.398) prints the <b>L87 engine cooling system at 14.3 L / 15.1 qt</b> — the LT4 engine circuit is the larger 15.4 qt (separate entry). Drain and fill at <b>150,000 mi or six years</b> (p.391). Capacities are whole-system totals; a drain-and-fill takes less. Grey rows.'
},
{
partId: 'oil-filter', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Cadillac Escalade 6.2L V8 L87 (PF63 / GM 12707246 — CARRIED From the Verified 2025 Escalade Layer)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF63 (GM 12707246)',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'PF63 (GM 12707246)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20' },
{ brand: 'ACDelco (GM OEM)', part: 'PF63 (GM 12707246)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on filter — <b>ACDelco PF63 / GM 12707246, CARRIED</b>: verified FOR THE ESCALADE BY NAME in its own owner manual parts table at 2023–2025 scope in this catalog (2025 book p.420 line). <b>The 2026 book prints NO Maintenance Replacement Parts table</b> (full-text search this run: no PF63 or hardware part numbers anywhere), so the number is carried from the verified 2025 Escalade layer, not claimed as 2026-verified. The 2026-verified service facts: oil and filter change on the Oil Life System, at least once a year, with dexos1 SAE 0W-20, 8.0 qt with filter. <b>2021 note in the live record:</b> the 2021 book printed PF63E / GM 12690385, superseded to PF63 / 12707246. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Cadillac Escalade L87 (A3244C High-Capacity / A3246C — CARRIED From the Verified 2025 Escalade Layer)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C (GM 84121219) with high-capacity air cleaner; A3246C without — see qualifier in companion',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'A3244C (GM 84121219) with high-capacity air cleaner; A3246C without — see qualifier in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'A3244C (GM 84121219) with high-capacity air cleaner; A3246C without — see qualifier in companion', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter — <b>CARRIED</b>: the Escalade own manual parts table at 2023–2025 scope in this catalog lists both designs for the L87 — <b>A3244C</b> with the high-capacity air cleaner, <b>A3246C</b> without — so confirm which housing your truck has before ordering. <b>The 2026 book prints no filter number</b>; its 2026-verified facts are the Engine Air Filter Life System, the driver-side housing and the <b>three-screw</b> L87 cover procedure (p.316) — versus seven screws for the LT4. <b>Trap:</b> A3295C / GM 84989107 in the older book is the Escalade-V (LT4) filter — not for the regular 6.2L. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Cadillac Escalade (CF206C / GM 13540923 — CARRIED; 22,500 mi / 24 mo Interval Verified for 2026)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'CF206C (GM 13540923)',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'CF206C (GM 13540923)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'CF206C (GM 13540923)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Behind the glove box — <b>ACDelco CF206C / GM 13540923, CARRIED</b> from the verified 2025 Escalade layer (the Escalade manual parts table number at 2023–2025 scope in this catalog; the 2026 book prints no cabin-filter number). The <b>interval IS 2026-verified</b>: the 2026 schedule (p.391) prints <b>replace passenger compartment air filter every 22,500 mi or 24 months</b>, sooner in heavy-traffic, poor-air-quality or high-dust use. <b>2021 note in the live record:</b> the 2021 book printed CF185 / GM 13508023 for this same filter position. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Cadillac Escalade L87 (41-114 / GM 12622441, Set of 8 — CARRIED; Gap + 97,500 mi Interval Verified for 2026)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '41-114 (GM 12622441) — set of 8',
rows: [
{ brand: 'ACDelco (GM OEM)', part: '41-114 (GM 12622441) — set of 8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: '41-114 (GM 12622441) — set of 8', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Iridium plugs, set of 8 — <b>ACDelco 41-114 / GM 12622441, CARRIED</b> from the verified 2025 Escalade layer (Escalade manual parts table at 2024/2025 scope in this catalog; the 2026 book prints no plug number). <b>2026-verified in-field:</b> gap <b>0.95–1.10 mm (0.037–0.043 in)</b>, preset, re-gapping not recommended (p.399), and replacement at <b>97,500 mi</b> for the L87 (p.391). <b>Traps:</b> 41-110 is the older L86-era plug; 41-128 / GM 12642722 is the Escalade-V (LT4) plug from the 2023 book. A job takes a set of 8 — never a single plug as the headline. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'Escalade', engine: '6.2L Supercharged V8 (V-Series)', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Cadillac Escalade-V LT4 (Set of 8, 60,000 mi, Do Not Re-Gap — Number HELD)',
oemBrand: 'GM spec', oemPart: 'Spark plugs (set of 8) — number HELD, gap 0.725–0.875 mm',
rows: [
{ brand: 'GM spec', part: 'Spark plugs (set of 8) — number HELD, gap 0.725–0.875 mm', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Spark plugs (set of 8) — number HELD, gap 0.725–0.875 mm', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held entry — <b>no number printed</b>: the 2026 manual (p.399) verifies the <b>LT4 gap 0.725–0.875 mm (0.028–0.034 in)</b>, preset, re-gapping not recommended, and the schedule (p.391) verifies <b>replace spark plugs, inspect wires and/or boots, every 60,000 mi</b> for the LT4 — versus 97,500 mi for the L87, so the L87 plug entry must not serve the V. Set of 8. The 2026 book prints no plug number; the 2023 book 41-128 interchange is <b>NEEDS CONFIRMATION</b> and is not carried into 2026 scope. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Cadillac', model: 'Escalade', engine: '6.2L Supercharged V8 (V-Series)', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Cadillac Escalade-V LT4 (Seven-Screw Housing — Number HELD)',
oemBrand: 'GM spec', oemPart: 'Engine air filter (each, LT4) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Engine air filter (each, LT4) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine air filter (each, LT4) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held entry — <b>no number printed</b>: the 2026 manual verifies the LT4 cover is secured by <b>seven screws</b> (p.316 area procedure), versus three screws for the L87 — the housings visibly differ, so the filters are not assumed the same. Driver side; air filter life system if equipped (Performance Air Intake cars do not use the monitor); no water or compressed-air cleaning. The 2026 book prints no number; L87 A3244C/A3246C and 2023 A3295C interchange are <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'fuel', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Cadillac Escalade (Premium 91+ Recommended, E15 Max — Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'Premium unleaded 91+ (ASTM D4814); 87 only if unavailable',
rows: [
{ brand: 'GM spec', part: 'Premium unleaded 91+ (ASTM D4814); 87 only if unavailable', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Premium unleaded 91+ (ASTM D4814); 87 only if unavailable', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual Recommended Fuel section (p.300) prints one fuel rule with no L87/LT4 split: <b>premium unleaded gasoline meeting ASTM D4814, (R+M)/2 of 91 or greater is recommended; if unavailable, 87 may be used with reduced performance and driveability</b>; heavy knocking on 91+ needs service. No E85/FlexFuel, nothing over 15% ethanol, no methanol/MMT. TOP TIER Approved Gasoline recommended; where unavailable, ACDelco Fuel System Treatment per the book. A V-specific octane rule beyond this page is <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Fuel Filler — 2026 Cadillac Escalade (Capless — No Fuel Cap, Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'Capless system / funnel adapter — number HELD',
rows: [
{ brand: 'GM spec', part: 'Capless system / funnel adapter — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Capless system / funnel adapter — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual states <b>the capless refueling system does not have a fuel cap</b>; the capless funnel adapter must be inserted and latched for portable containers. Overfilling past the clicks can stall or damage the system. There is no cap to buy for this truck — the funnel adapter number is HELD. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Fuel Tank — 2026 Cadillac Escalade (Short 24.0 gal / Long ESV 28.0 gal — Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'Fuel tank (each, by wheelbase/VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Fuel tank (each, by wheelbase/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel tank (each, by wheelbase/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual Capacities table (p.398) prints <b>short wheelbase 90.8 L / 24.0 gal, long wheelbase 106.0 L / 28.0 gal</b> — this one book covers Escalade and Escalade ESV, and wheelbase decides capacity, so tank, pump, sender and seals are by VIN and HELD. <b>Disclosed:</b> Cadillac Pressroom Arabia prints the ESV tank as 28.3 gal — the Escalade own manual 28.0 gal governs here and the pressroom figure is not scoped. Short/long and L87/LT4 interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'complete-transmission', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Transmission — 2026 Cadillac Escalade (Hydra-Matic 10-Speed Automatic, 3.23 — Verified for 2026 in Cadillac Pressroom)',
oemBrand: 'GM spec', oemPart: 'Automatic transmission assembly (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Automatic transmission assembly (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Automatic transmission assembly (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: Cadillac Pressroom 2026 Escalade specifications print the <b>Hydra-Matic 10-speed automatic</b> with final drive ratio <b>3.23</b> for the 6.2L (the V pressroom page prints the same 10-speed for the LT4). The 2026 owner manual itself says automatic and prints no speed count — the count here rests on Pressroom, stated openly. No dipstick; dealer check/change procedure. Assembly by VIN; L87/LT4 and 2WD/4WD interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Cadillac Escalade (DEXRON ULV — Verified for 2026; DEXRON-VI Is NOT a Substitute)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'DEXRON ULV Automatic Transmission Fluid',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'DEXRON ULV Automatic Transmission Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'DEXRON ULV Automatic Transmission Fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual Recommended Fluids table (p.395) names <b>DEXRON ULV Automatic Transmission Fluid</b> — the fluid for the 10-speed. <b>Serious trap:</b> DEXRON-VI is NOT a substitute; ULV is a different, lower-viscosity fluid family and the wrong fluid can damage this transmission. No owner dipstick check — dealer procedure. Severe service: change fluid AND filter every 45,000 mi (p.392). Grey rows.'
},
{
partId: 'transmission-filter', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Transmission Filter — 2026 Cadillac Escalade (Severe Service 45,000 mi With Fluid — Number HELD)',
oemBrand: 'GM spec', oemPart: 'Transmission filter (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Transmission filter (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Transmission filter (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held entry — <b>no number printed</b>: the 2026-verified service fact is the schedule (p.392, Severe): <b>change automatic transmission fluid and filter every 45,000 mi</b>; no normal-service ATF interval and no capacity are printed. Filter, pan gasket/seal and hardware are one job audit, all HELD by VIN — never a filter alone with seals assumed. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Transfer Case Fluid — 2026 Cadillac Escalade (1.6 qt; Spec See Dealer — Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'Transfer case fluid — 1.6 qt (1.5 L), spec see dealer',
rows: [
{ brand: 'GM spec', part: 'Transfer case fluid — 1.6 qt (1.5 L), spec see dealer', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Transfer case fluid — 1.6 qt (1.5 L), spec see dealer', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual Capacities table (p.398) prints <b>transfer case fluid 1.5 L / 1.6 qt</b> (one row), and Recommended Fluids (p.395) gives the spec as <b>See your dealer</b> — never substituted with ATF by habit. Intervals split (pp.391-392): Normal <b>V-Series 50,000 mi, 4WD except V-Series 97,500 mi</b>; Severe <b>V 25,000 mi, except V 45,000 mi</b>. Do not power-wash the case or axle output seals. Case/fluid interchange across the two-speed, single-speed and V full-time cases is <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'front-axle-fluid', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Front Axle Fluid (4WD) — 2026 Cadillac Escalade (Dealer Fluid — Deferral Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'Front axle fluid — see dealer, spec/capacity HELD',
rows: [
{ brand: 'GM spec', part: 'Front axle fluid — see dealer, spec/capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Front axle fluid — see dealer, spec/capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026 as a deferral</b>: the 2026 manual Recommended Fluids table (p.395) lists <b>Front Axle (4WD Only) and Rear Axle — See your dealer</b>. No viscosity, spec, capacity or change interval is printed, and none is invented from Tahoe/Yukon or earlier Escalades. Check only if there is a leak or unusual noise; high-pressure water can overcome the seals. Grey rows.'
},
{
partId: 'rear-axle-fluid', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Rear Axle Fluid — 2026 Cadillac Escalade (Dealer Fluid; Locking Axle If Equipped — Deferral Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'Rear axle fluid — see dealer, spec/capacity HELD',
rows: [
{ brand: 'GM spec', part: 'Rear axle fluid — see dealer, spec/capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear axle fluid — see dealer, spec/capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026 as a deferral</b>: same p.395 line as the front axle — <b>See your dealer</b>. Additive need for the locking rear axle (if equipped), ratio, spec and capacity are not printed and are HELD by VIN/RPO. Open/locking and L87/LT4 interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Cadillac Escalade (DOT 4, Replace Every Five Years — Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'DOT 4 Hydraulic Brake Fluid',
rows: [
{ brand: 'GM spec', part: 'DOT 4 Hydraulic Brake Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DOT 4 Hydraulic Brake Fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual Recommended Fluids table (p.395) lists <b>Hydraulic Brake System — DOT 4</b>, the reservoir is filled with GM approved DOT 4, and Owner Checks (p.392) print <b>replace brake fluid every five years</b>. <b>Generation trap:</b> the 2019 Escalade book in this catalog is DOT 3 — do not carry either spec across generations. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Windshield Washer Fluid — 2026 Cadillac Escalade (Regional Freeze Protection — Verified for 2026; Capacity HELD)',
oemBrand: 'GM spec', oemPart: 'Automotive windshield washer fluid meeting regional freeze protection requirements — capacity HELD',
rows: [
{ brand: 'GM spec', part: 'Automotive windshield washer fluid meeting regional freeze protection requirements — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Automotive windshield washer fluid meeting regional freeze protection requirements — capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual Recommended Fluids table (p.395) specifies <b>automotive windshield washer fluid that meets regional freeze protection requirements</b>. No reservoir capacity is printed in the pages read, so the capacity is HELD — never borrowed from Tahoe/Yukon. Grey rows.'
},
{
partId: 'front-brake-pads', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 Cadillac Escalade (Axle Set With Wear Sensors — Number HELD)',
oemBrand: 'GM spec', oemPart: 'Front pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Front pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Front pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held entry — <b>no number printed</b>: the 2026 manual verifies the service rules — <b>complete axle sets, Brake Pad Life System percentage per axle</b> with reset after pad replacement, and audible wear indicators; aftermarket pads without sensors may require turning the system off. Brake RPO, sizes and any V-Series brake split are not printed — HELD by VIN; L87/LT4 interchange <b>NEEDS CONFIRMATION</b>. Tahoe/Yukon pad numbers were never borrowed. Grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 Cadillac Escalade (Axle Set, EPB, Wear Sensors — Number HELD)',
oemBrand: 'GM spec', oemPart: 'Rear pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Rear pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held entry — <b>no number printed</b>: same 2026-verified axle-set, sensor and pad-life rules as the front, reset separately for the rear, plus the electric parking brake — service mode comes from GM service info, not this book. Numbers and any V-Series split HELD by VIN. Grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 Cadillac Escalade (Pair, By VIN — Number HELD)',
oemBrand: 'GM spec', oemPart: 'Front rotors (pair) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Front rotors (pair) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Front rotors (pair) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held entry — <b>no number printed</b>: the 2026 Escalade sources read print four-wheel disc brakes with Duralife rotors (Cadillac Pressroom) but <b>no Escalade rotor diameter or thickness</b> — the Tahoe Pressroom 343 mm figure belongs to the Chevrolet and is NOT borrowed here (twin trap). Properly torqued wheel nuts help prevent pulsation — <b>140 lb-ft (190 Nm)</b>, even sequence (p.399). Numbers HELD by VIN. Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Cadillac Escalade (Pair, EPB — Number HELD)',
oemBrand: 'GM spec', oemPart: 'Rear rotors (pair) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Rear rotors (pair) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear rotors (pair) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held entry — <b>no number printed</b>: same position as the front — no Escalade-specific rear rotor size is printed in the 2026 sources read, and no sibling figure is borrowed. EPB holding check per the book. Front/rear, L87/LT4 and prior-year interchange <b>NEEDS CONFIRMATION</b>. Sizes, minimum thickness and numbers HELD. Grey rows.'
},
{
partId: 'electric-parking-brake-actuator', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Electric Parking Brake — 2026 Cadillac Escalade (Actuator/Caliper By VIN — Number HELD)',
oemBrand: 'GM spec', oemPart: 'EPB actuator/caliper (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'EPB actuator/caliper (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'EPB actuator/caliper (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held entry — <b>no number printed</b>: the 2026 book verifies the EPB operation and holding check, and the dead-12V caution — with a dead battery the EPB cannot be released and the vehicle cannot shift to Neutral, so use tire skates/dollies, never drag it. Service mode and numbers HELD by VIN / GM service info. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Cadillac Escalade (CR2450, Not CR2032 — Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'CR2450 lithium (each)',
rows: [
{ brand: 'GM spec', part: 'CR2450 lithium (each)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2450 lithium (each)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual Remote Key battery procedure (p.12) prints <b>insert the new battery, positive side facing up; replace with a CR2450 Lithium or equivalent battery</b>; remove the seal by its tab, use no metal object on the old battery, reseat the seal in its groove, do not touch the circuitry. <b>Not CR2032</b> — that is the older catalog car cell. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 Cadillac Escalade (Underhood Label — Type/Charge HELD)',
oemBrand: 'GM spec', oemPart: 'Refrigerant type/charge HELD — read label',
rows: [
{ brand: 'GM spec', part: 'Refrigerant type/charge HELD — read label', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Refrigerant type/charge HELD — read label', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held entry — <b>no type or charge printed</b>: the 2026 manual Capacities table (p.398) defers outright — <b>for the air conditioning system refrigerant type and charge amount, see the refrigerant label under the hood; see your dealer</b>. No refrigerant name or weight is claimed from Tahoe/Yukon or earlier Escalades. Oil and seals HELD. Grey rows.'
},
{
partId: 'ac-desiccant', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'A/C Desiccant — 2026 Cadillac Escalade (Every Seven Years — Verified for 2026; Number HELD)',
oemBrand: 'GM spec', oemPart: 'A/C desiccant (each) — number HELD',
rows: [
{ brand: 'GM spec', part: 'A/C desiccant (each) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'A/C desiccant (each) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: Owner Checks in the 2026 book (p.392) print <b>replace Air Conditioning Desiccant every seven years</b> — a complex service, see dealer. Location (separate vs condenser-integrated), seals and number HELD — confirm the integrated assembly by VIN before selling a loose part. Grey rows.'
},
{
partId: 'drive-belt', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Drive Belt — 2026 Cadillac Escalade (L87 And LT4 Routings Printed, By Engine — Number HELD)',
oemBrand: 'GM spec', oemPart: 'Drive belt (each, by engine/VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Drive belt (each, by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Drive belt (each, by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held entry — <b>no number printed</b>: the 2026 manual (p.400) prints <b>separate Engine Drive Belt Routing diagrams for the 6.2L (L87) and the 6.2L Supercharged (LT4)</b> only — no length, rib count, tensioner, supercharger belt count or interval. Two diagrams do not prove one belt; L87/LT4 interchange <b>NEEDS CONFIRMATION</b>. Numbers HELD. Grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Power Steering Fluid — 2026 Cadillac Escalade (NONE: Electric EPS — Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'No power steering fluid — nothing to buy',
rows: [
{ brand: 'GM spec', part: 'No power steering fluid — nothing to buy', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'No power steering fluid — nothing to buy', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual states the electric power steering <b>does not have power steering fluid; regular maintenance is not required</b>, and Cadillac Pressroom prints electric power-assisted rack-and-pinion steering. There is no fluid to buy for this truck. Rack numbers HELD. Grey placeholders.'
},
{
partId: 'exterior-light-bulbs', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Exterior Lamps — 2026 Cadillac Escalade (ALL Exterior LED, No Bulbs — Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'LED lamp assemblies by VIN — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'LED lamp assemblies by VIN — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'LED lamp assemblies by VIN — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held entry — <b>no bulb numbers exist for this year</b>: the 2026 manual LED Lighting section states <b>this vehicle is equipped with LED light sources for all exterior lights; the light assemblies do not contain any serviceable light sources (e.g., incandescent bulbs); for replacement of any LED lighting assembly, contact your dealer</b>. Never sell a bulb list for this year. Assembly numbers by VIN/trim HELD. Grey rows.'
},
{
partId: 'fuses-relays', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Fuses and Relays — 2026 Cadillac Escalade (By Position, Ratings By Label — Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'Fuses/relays (each, by position) — ratings by label',
rows: [
{ brand: 'GM spec', part: 'Fuses/relays (each, by position) — ratings by label', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuses/relays (each, by position) — ratings by label', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 book covers the engine compartment, instrument panel and rear compartment fuse blocks; replace with the <b>identical size and rating</b> to GM original fuse specifications, using the puller and spares provided. Ratings are read from the blocks and covers on YOUR truck — no chart figure is headlined here. Grey rows.'
},
{
partId: 'front-suspension-strut', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Air Suspension / Magnetic Ride — 2026 Cadillac Escalade (If Equipped, Service Mode — Number HELD)',
oemBrand: 'GM spec', oemPart: 'Air strut / damper (each, by VIN/equipment) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Air strut / damper (each, by VIN/equipment) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Air strut / damper (each, by VIN/equipment) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held entry — <b>no number printed</b>: the 2026 book verifies air suspension (if equipped) with <b>Service Mode, which disables all air suspension including the compressor</b> for hoist/jack/flatbed work, and Magnetic Ride Control coverage. Coil/air/magnetic and corner splits HELD by VIN and equipment. Escalade IQ suspension is never borrowed. Grey rows.'
},
{
partId: 'tire', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Tires — 2026 Cadillac Escalade (275/50R22 + 285/40R24 Named in the 2026 Book; Placard Governs)',
oemBrand: 'GM spec', oemPart: 'Tires (set of 4, by placard) — 275/50R22 and 285/40R24 named in the 2026 book; full size list by placard',
rows: [
{ brand: 'GM spec', part: 'Tires (set of 4, by placard) — 275/50R22 and 285/40R24 named in the 2026 book; full size list by placard', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Tires (set of 4, by placard) — 275/50R22 and 285/40R24 named in the 2026 book; full size list by placard', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual High Speed Operation Inflation Pressures table names <b>275/50R22 111H (39 psi at speed) and 285/40R24 112H (42 psi at speed)</b>, and its chain cautions name the same two sizes; Cadillac Pressroom prints <b>22-in aluminum wheels standard, P275/50R22 all-season, 24-in available</b>. Rotation and required services every 7,500 mi; first rotation most important. No other size is headlined — the placard and certification label on YOUR truck govern. Matched-set discipline on 4WD. Grey rows.'
},
{
partId: 'spare-tire', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Spare Tire — 2026 Cadillac Escalade (Full-Size If Equipped, 70 mph Temporary — Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'Full-size spare (each, if equipped) — size HELD',
rows: [
{ brand: 'GM spec', part: 'Full-size spare (each, if equipped) — size HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Full-size spare (each, if equipped) — size HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 book Full-Size Spare Tire section (p.372) covers the <b>temporary-use full-size spare: 70 mph max, 55 mph towing</b>; a spare that differs in size is excluded from rotation and, on 4WD, drive only in two-wheel drive with a different-size spare fitted. Check the tire sealant expiration date if equipped (MPVI, p.393) — so the equipment split is <b>NEEDS CONFIRMATION</b> by VIN. Size HELD. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'TPMS Sensors — 2026 Cadillac Escalade (System Verified for 2026 — Number/Frequency HELD)',
oemBrand: 'GM spec', oemPart: 'TPMS sensor (each / set of 4, by VIN) — number/frequency HELD',
rows: [
{ brand: 'GM spec', part: 'TPMS sensor (each / set of 4, by VIN) — number/frequency HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'TPMS sensor (each / set of 4, by VIN) — number/frequency HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held entry — <b>no number printed</b>: the 2026 book verifies the Tire Pressure Monitor System, its reset at rotation, and its instruction to replace sensors with GM original equipment parts. Vehicle sensors are not trailer tire sensors. Number, frequency and relearn detail HELD — never assumed 315/433 MHz. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Lug Nuts / Wheel Nuts — 2026 Cadillac Escalade (140 lb-ft / 190 Nm — Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'Wheel nuts (each / set) — thread/seat HELD',
rows: [
{ brand: 'GM spec', part: 'Wheel nuts (each / set) — thread/seat HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Wheel nuts (each / set) — thread/seat HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 manual Capacities table (p.399) prints <b>wheel nut torque 190 Nm / 140 lb-ft</b>; tighten evenly in the proper sequence (also helps prevent brake pulsation). Thread, seat and count are not stated in the pages read — HELD. Grey rows.'
},
{
partId: 'liftgate-support-strut', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Gas Struts — 2026 Cadillac Escalade (100,000 mi Or 10 Years — Verified for 2026; Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'Hood/body lift support gas struts (each, by position) — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Hood/body lift support gas struts (each, by position) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Hood/body lift support gas struts (each, by position) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the 2026 schedule (p.391) prints <b>replace hood and/or body lift support gas struts every 100,000 mi or 10 years</b>, and the Vehicle Care section covers the hood/liftgate gas struts that lift and hold those panels open. Inspect for wear/cracks; a failing strut is a serious-injury warning. Positions and numbers HELD. Grey rows.'
},
// Batch 1225: Cadillac Escalade 2020 GAP layer — built 2026-12-16.
{
partId: 'engine-specs', make: 'Cadillac', model: 'Escalade', y0: 2020, y1: 2020,
title: 'Engine Specifications — 2020 Cadillac Escalade 6.2L V8 (420 hp / 460 lb-ft, VIN Code J — Verified For 2020)',
oemBrand: 'GM spec', oemPart: '6.2L V8 VVT DI with Active Fuel Management, 420 hp (313 kW) @ 5,600 rpm / 460 lb-ft (621 Nm) @ 4,100 rpm (SAE certified), VIN code J, Hydra-Matic 10L80 10-speed automatic, 2WD or 4WD (EPA-certified for 2020 as 6.2 L, 8 cyl, Automatic 10-spd, Premium Gasoline)',
rows: [
{ brand: 'GM spec', part: '6.2L V8 VVT DI with Active Fuel Management, 420 hp (313 kW) @ 5,600 rpm / 460 lb-ft (621 Nm) @ 4,100 rpm (SAE certified), VIN code J, Hydra-Matic 10L80 10-speed automatic, 2WD or 4WD (EPA-certified for 2020 as 6.2 L, 8 cyl, Automatic 10-spd, Premium Gasoline)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '6.2L V8 VVT DI with Active Fuel Management, 420 hp (313 kW) @ 5,600 rpm / 460 lb-ft (621 Nm) @ 4,100 rpm (SAE certified), VIN code J, Hydra-Matic 10L80 10-speed automatic, 2WD or 4WD (EPA-certified for 2020 as 6.2 L, 8 cyl, Automatic 10-spd, Premium Gasoline)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2020 from primary sources read first-hand this run. Cadillac\'s own <b>pressroom</b> 2020 Escalade / Escalade ESV specifications (maker\'s media site, read first-hand in full): <b>6.2L V-8 VVT DI with Active Fuel Management, SAE-certified 420 hp (313 kW) @ 5,600 rpm and 460 lb-ft (621 Nm) @ 4,100 rpm</b>, cast aluminum block and heads, direct high-pressure fuel injection, paired with the <b>Hydra-Matic 10L80 10-speed automatic</b> (final drive 3.23), offered in <b>2WD and available 4WD</b>, standard Escalade and extended-length Escalade ESV (14-inch-longer wheelbase) on the same powertrain. The <b>EPA</b> certifies exactly the same configuration for 2020 — <b>6.2 L, 8 cyl, Automatic 10-spd, Premium Gasoline</b>, Engine Descriptor <b>SIDI</b>, Cylinder Deactivation Yes, no turbocharger, no supercharger, no stop-start — see the fuel entry. The <b>2020 owner\'s manual</b> (GMNA 13566588, p.354) gives the service identity: <b>6.2L V8, VIN code J</b> (eighth VIN character), spark plug gap 0.95-1.10 mm (0.037-0.043 in). <b>Generation fence:</b> this is the final K2-generation truck — the 2021-on Escalade is a redesign whose 6.2L is the L87 (VIN code L in its books) with an added 3.0L diesel this generation never offered in the US; no 2021-on figure is used here, and the mislabelled older-generation manuals circulating as \'2020\' (VIN code F, 6.0 qt oil) are not this truck. Grey rows.'
},
{
partId: 'engine-oil', make: 'Cadillac', model: 'Escalade', y0: 2020, y1: 2020,
title: 'Engine Oil — 2020 Cadillac Escalade 6.2L V8 (dexos1 0W-20, 8.0 qt — Verified For 2020)',
oemBrand: 'GM spec', oemPart: 'Full synthetic meeting dexos1, SAE 0W-20 — 7.6 L (8.0 qt) with filter',
rows: [
{ brand: 'GM spec', part: 'Full synthetic meeting dexos1, SAE 0W-20 — 7.6 L (8.0 qt) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Full synthetic meeting dexos1, SAE 0W-20 — 7.6 L (8.0 qt) with filter', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2020 from the truck\'s own book, read first-hand this run: the <b>2020 owner\'s manual</b> (GMNA 13566588) prints <b>use full synthetic engine oils that meet the dexos1 specification</b> (p.262), <b>use SAE 0W-20 viscosity grade engine oil</b> (p.263), the fluids table\'s <b>ACDelco dexos1 full synthetic is recommended</b> (p.349), and the capacities table\'s <b>engine oil with filter 7.6 L (8.0 qt)</b> (p.353). <b>Do not add anything to the oil</b> — no additives, no engine oil flushes (p.263). Service is by the <b>Engine Oil Life System</b>: change when the system calls for it, at least once a year, and reset the system at every change (pp.263-264). The figures agree with the live 2019 layer\'s book because both were read from their own books — neither is carried from the other. <b>Fences:</b> the 2021-on L87 truck\'s recall-era 0W-40 dexosR fill-cap story does not exist on this generation and is not imported; the older-generation manuals mislabelled as 2020 print 6.0 qt — that is not this truck. Grey rows.'
},
{
partId: 'oil-filter', make: 'Cadillac', model: 'Escalade', y0: 2020, y1: 2020,
title: 'Oil Filter — 2020 Cadillac Escalade 6.2L V8 (PF63E — GM 12690385 For 2020)',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF63E — GM 12690385',
rows: [
{ brand: 'ACDelco (OEM)', part: 'PF63E — GM 12690385', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: 'PF63E — GM 12690385', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2020 from the truck\'s own book, read first-hand this run: the <b>2020 owner\'s manual</b> Maintenance Replacement Parts table (GMNA 13566588, p.350) prints <b>Oil Filter — GM 12690385 — ACDelco PF63E</b>. <b>The trap on this exact part, disclosed:</b> the live 2019 layer\'s book prints the same ACDelco <b>PF63E</b> under a different GM number, <b>19330000</b> — the ACDelco number never changed, the GM number did, so order by PF63E and expect either GM number on the box depending on stock. <b>Generation fence:</b> the 2021-on truck takes <b>PF63 / GM 12707246</b> (its own entry) — a different service filter, not carried back; and <b>PF64 listings for this truck are wrong</b> (that is a Corvette-family filter). Oil is 8.0 qt with filter — see the engine-oil entry. The filter is changed with the oil on the Oil Life System. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Cadillac', model: 'Escalade', y0: 2020, y1: 2020,
title: 'Engine Air Filter — 2020 Cadillac Escalade 6.2L V8 (A3181C)',
oemBrand: 'ACDelco (OEM)', oemPart: 'A3181C — GM 22845992',
rows: [
{ brand: 'ACDelco (OEM)', part: 'A3181C — GM 22845992', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: 'A3181C — GM 22845992', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2020 from the truck\'s own book, read first-hand this run: the <b>2020 owner\'s manual</b> Maintenance Replacement Parts table (GMNA 13566588, p.350) prints <b>Engine Air Cleaner/Filter — GM 22845992 — ACDelco A3181C</b>. One element listed, no high-capacity split on this generation. <b>Generation fence:</b> the 2021-on truck\'s <b>A3244C / A3246C</b> elements (split by air-cleaner option, in their own entry) do NOT carry back to the K2 truck, and its Escalade-V <b>A3295C</b> is a supercharged-truck part that never existed for 2020. The schedule (footnote 3) replaces the element on the grid and inspects it at each oil change in dusty conditions. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Cadillac', model: 'Escalade', y0: 2020, y1: 2020,
title: 'Cabin Air Filter — 2020 Cadillac Escalade (CF188)',
oemBrand: 'ACDelco (OEM)', oemPart: 'CF188 — GM 23281440',
rows: [
{ brand: 'ACDelco (OEM)', part: 'CF188 — GM 23281440', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: 'CF188 — GM 23281440', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2020 from the truck\'s own book, read first-hand this run: the <b>2020 owner\'s manual</b> Maintenance Replacement Parts table (GMNA 13566588, p.350) prints <b>Passenger Compartment Air Filter — GM 23281440 — ACDelco CF188</b>. The schedule replaces it on the grid (footnote 1: more often in heavy traffic, poor air quality, high dust or allergen areas, or if airflow drops, windows fog or odors appear). <b>Generation fence:</b> not <b>CF206C</b> — that is the 2021-on truck\'s filter (its own entry); the two generations\' cabin filters do not interchange on this catalog\'s record. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'Escalade', y0: 2020, y1: 2020,
title: 'Spark Plugs — 2020 Cadillac Escalade 6.2L V8 (41-114, VIN J, Set Of 8)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-114 — GM 12622441, gap 0.95-1.10 mm (0.037-0.043 in), set of 8',
rows: [
{ brand: 'ACDelco (OEM)', part: '41-114 — GM 12622441, gap 0.95-1.10 mm (0.037-0.043 in), set of 8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: '41-114 — GM 12622441, gap 0.95-1.10 mm (0.037-0.043 in), set of 8', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2020 from the truck\'s own book, read first-hand this run: the <b>2020 owner\'s manual</b> prints <b>Spark Plugs — GM 12622441 — ACDelco 41-114</b> in the Maintenance Replacement Parts table (p.350) and, in Engine Specifications (p.354), <b>6.2L V8, VIN code J, gap 0.95-1.10 mm (0.037-0.043 in)</b> — gaps are preset by the manufacturer and <b>re-gapping is not recommended</b>. The job quantity is a <b>set of 8</b> — a single plug or a six-pack is never the headline for this V8. The same number appears in the live 2019 layer and the live 2021-2025 L87 entry because each book was read for its own year — it is verified here from the 2020 book, not carried. <b>Traps:</b> the older-generation mislabelled manuals\' plug context and the 41-985 number the live 2019 entry flags from a mislabeled older book are wrong here; the Escalade-V <b>41-128</b> is a later supercharged truck that did not exist for 2020. Buy genuine — counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Cadillac', model: 'Escalade', y0: 2020, y1: 2020,
title: 'Coolant / Antifreeze — 2020 Cadillac Escalade 6.2L V8 (DEX-COOL 50/50, 17.8 qt)',
oemBrand: 'GM spec', oemPart: '50/50 clean drinkable water + DEX-COOL only — 16.8 L (17.8 qt)',
rows: [
{ brand: 'GM spec', part: '50/50 clean drinkable water + DEX-COOL only — 16.8 L (17.8 qt)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '50/50 clean drinkable water + DEX-COOL only — 16.8 L (17.8 qt)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2020 from the truck\'s own book, read first-hand this run: the <b>2020 owner\'s manual</b> fluids table (GMNA 13566588, p.349) prints <b>Engine Coolant — 50/50 mixture of clean, drinkable water and use only DEX-COOL Coolant</b>, and the capacities table (p.353) prints <b>engine cooling system 16.8 L (17.8 qt)</b>, total system — a drain-and-fill takes less. Nothing else goes in this truck: no green, no universal, no other OAT color. The schedule drains and fills the system on the grid (footnote 5, or every five years). <b>Generation note, disclosed:</b> the capacity is LARGER than the 2021-on L87 truck\'s 15.1 qt in this catalog — generation matters, and neither figure scopes onto the other truck. No specific jug SKU is pinned here — none was verified by name for this vehicle in a primary source this run, so both store slots stay grey rather than link a guessed jug. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Cadillac', model: 'Escalade', y0: 2020, y1: 2020,
title: 'Brake Fluid — 2020 Cadillac Escalade (DOT 3 — NOT The Later DOT 4)',
oemBrand: 'GM (OEM)', oemPart: 'DOT 3 hydraulic brake fluid — GM bottle number HELD for 2020, see companion',
rows: [
{ brand: 'GM (OEM)', part: 'DOT 3 hydraulic brake fluid — GM bottle number HELD for 2020, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'DOT 3 hydraulic brake fluid — GM bottle number HELD for 2020, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2020 from the truck\'s own book, read first-hand this run: the <b>2020 owner\'s manual</b> fluids table (GMNA 13566588, p.349) prints <b>Hydraulic Brake System — DOT 3 Hydraulic Brake Fluid</b>, and the maintenance schedule (footnote 7) prints <b>replace brake fluid every five years</b>. <b>Generation trap, verified in both generations\' books:</b> this K2 truck is <b>DOT 3</b>; the 2021-on Escalade is <b>DOT 4</b> — do not carry either spec across the redesign in either direction. <b>Held honestly:</b> the 2020 book\'s fluids table read this run prints no GM bottle number against the DOT 3 line, so none is headlined — the live 2019 layer records GM 19353126 from the 2019 book, and that number is NOT carried forward as 2020 verification; order GM-approved DOT 3 by the spec. Only new fluid from a sealed container. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Cadillac', model: 'Escalade', y0: 2020, y1: 2020,
title: 'Transmission Fluid — 2020 Cadillac Escalade (DEXRON ULV, 10-Speed Automatic Verified For 2020)',
oemBrand: 'GM (OEM)', oemPart: 'DEXRON ULV automatic transmission fluid — GM bottle number HELD for 2020, see companion',
rows: [
{ brand: 'GM (OEM)', part: 'DEXRON ULV automatic transmission fluid — GM bottle number HELD for 2020, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'DEXRON ULV automatic transmission fluid — GM bottle number HELD for 2020, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2020 from primary sources read first-hand this run: the <b>2020 owner\'s manual</b> fluids table (GMNA 13566588, p.349) prints <b>Automatic Transmission — DEXRON ULV Automatic Transmission Fluid</b>; the <b>EPA</b> certifies both 2020 cars <b>Automatic 10-spd</b> and Cadillac\'s <b>pressroom</b> names the box <b>Hydra-Matic 10L80 10-speed automatic</b>. <b>Serious trap:</b> DEXRON-VI is NOT a substitute — ULV is a different, lower-viscosity fluid family, and the wrong fluid can damage this transmission; note this same truck\'s <b>transfer case takes DEXRON-VI</b> (2020 manual p.349, 1.6 qt) — same truck, two ATF families, never swap bottles. <b>Held honestly:</b> the 2020 book\'s fluids table read this run prints no GM bottle number against the ULV line, so none is headlined — the neighbouring Escalade books in this catalog print GM 19352619 against this spec, and that number is labelled context here, NOT carried forward as 2020 verification. There is no dipstick; fluid check and severe-service fluid-and-filter changes follow the book\'s dealer-level procedure (severe schedule, pp.344-345). No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'Cadillac', model: 'Escalade', y0: 2020, y1: 2020,
title: 'Fuel — 2020 Cadillac Escalade 6.2L V8 (93 Highly Recommended, E15 Max — EPA: 17 Combined, 442 Miles)',
oemBrand: 'GM spec', oemPart: 'Premium 93 octane highly recommended, 87 minimum; no E85/FlexFuel, max 15% ethanol — 26.0 gal short / 31.5 gal long wheelbase; EPA 17 MPG combined (2WD 14/23, 4WD 14/21), 442 miles total range',
rows: [
{ brand: 'GM spec', part: 'Premium 93 octane highly recommended, 87 minimum; no E85/FlexFuel, max 15% ethanol — 26.0 gal short / 31.5 gal long wheelbase; EPA 17 MPG combined (2WD 14/23, 4WD 14/21), 442 miles total range', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Premium 93 octane highly recommended, 87 minimum; no E85/FlexFuel, max 15% ethanol — 26.0 gal short / 31.5 gal long wheelbase; EPA 17 MPG combined (2WD 14/23, 4WD 14/21), 442 miles total range', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2020 from primary sources read first-hand this run. The <b>2020 owner\'s manual</b> (GMNA 13566588, p.234) governs the octane headline: <b>premium unleaded gasoline meeting ASTM D4814 with a posted octane rating of 93 (R+M)/2 is HIGHLY RECOMMENDED</b> for best performance and fuel economy; <b>87 can be used</b>, but below 93 expect reduced acceleration and fuel economy, and if knocking occurs use 93 as soon as possible; <b>do not use E85 or FlexFuel, and no gasoline over 15% ethanol</b>; GM recommends <b>TOP TIER</b> Detergent Gasoline. The <b>EPA</b> record agrees on the fuel family and adds the ratings: both cars <b>Premium Gasoline</b> (vehicle pages print Fuel Type <b>Premium Gasoline Required</b>) — <b>2WD 17 MPG combined (14 city / 23 hwy), 4WD 17 MPG combined (14 / 21), both 442 miles total range, 5.9 gal/100 mi</b>; tailpipe 517 grams/mile (2WD) / 537 (4WD). <b>Tank sizes are the book\'s, split by wheelbase:</b> the manual\'s capacities table (p.353) prints <b>short wheelbase 26.0 gal (98.4 L), long wheelbase (ESV) 31.5 gal (119.2 L)</b> — Cadillac\'s pressroom rounds the ESV figure to 31 gal, disclosed, and the book governs. The EPA prints a 26.0-gallon tank (Edmunds-provided per its footnote) for both its listings, so its <b>442-mile range is the short-wheelbase figure — no ESV range is stated or computed here</b>, because the EPA lists no separate ESV. <b>Generation fences:</b> the 2021-on truck\'s book softens the octane line to 91-or-greater and its tanks shrink to 24.0 / 28.0 gal with 16 MPG ratings — none of that scopes back onto this K2 truck, and this truck\'s 93-highly-recommended line does not scope forward. Annual-cost figures move with EPA fuel-price dates ($3,950 on the PowerSearch crawl for both cars, $4,550 on the 2WD vehicle page\'s crawl), so only the MPG / range figures are treated as stable. Capless filler, no fuel cap. This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
},
// Batch 2662: Cadillac Escalade 2025 engine/transmission assemblies (340-tree reopen, 35 part types) - 2026-12-29
{
partId: 'engine-assembly', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 Cadillac Escalade',
oemBrand: 'Cadillac (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Cadillac (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Cadillac (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Cadillac source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2662-2666). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV takes the 6.2L V8 GAS (including the supercharged V-series version, distinguished where fitted) or the 3.0L Duramax turbo I6 DIESEL for 2025 - GAS and DIESEL assemblies are never interchangeable, and the supercharged assembly does NOT interchange with the naturally aspirated gas assembly. Order by the VIN engine code and fuel; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 Cadillac Escalade',
oemBrand: 'Cadillac (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Cadillac (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Cadillac (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Cadillac source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2662-2666). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: a 10-speed automatic only - units differ by engine and by RWD vs 4WD and they do NOT interchange. Order by the unit actually fitted and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2665: Cadillac Escalade 2026 engine/transmission assemblies (340-tree reopen, 34 part types) - 2026-12-29
{
partId: 'engine-assembly', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 Cadillac Escalade',
oemBrand: 'Cadillac (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Cadillac (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Cadillac (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Cadillac source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2662-2666). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV takes the 6.2L V8 GAS (including the supercharged V-series version, distinguished where fitted) or the 3.0L Duramax turbo I6 DIESEL for 2026 - GAS and DIESEL assemblies are never interchangeable, and the supercharged assembly does NOT interchange with the naturally aspirated gas assembly. This 2026 entry does NOT cover the 2025 pick, which carries its own assembly entries. Order by the VIN engine code and fuel; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Cadillac', model: 'Escalade', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 Cadillac Escalade',
oemBrand: 'Cadillac (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Cadillac (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Cadillac (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Cadillac source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2662-2666). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: a 10-speed automatic only - units differ by engine and by RWD vs 4WD and they do NOT interchange, and they do NOT interchange with earlier-generation units. Order by the unit actually fitted and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [1656,1657,1658,1659,1660,1661,1787,1788,1789,1790,1791,1792,1793,1794,1795,9698,9699,9700,9701,9702,9703,9704,9705,9706,9707,9708,9709,9710,9711,9712,9713,9714,9715,9716,9717,9718,9719,13293,13294,13295,13296,13297,13298,13299,13300,13301,13302,13303,13304,13305,13306,13307,13308,13309,13310,13311,13312,13313,13314,13315,13316,13317,13318,13319,13320,13321,13322,13323,13324,13325,13326,19396,19397,19398,19399,19400,19401,19402,19403,19404,19405,19406,19407,19408,19409,19410,19411,19412,19413,19414,19415,19416,19417,19418,19419,19420,19421,19422,19423,19424,19425,19426,19427,19428,19429,19430,19431,19432,19433,19434,19435,19436,19437,24701,24702,24703,24704,24705,24706,24707,24708,24709,24710,54201,54202,54207,54208]);
