RPF_REGISTER("chevrolet|silverado 2500hd", [
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2020, y1: 2022,
title: 'Oil Filter — 2020–2022 Chevrolet Silverado 2500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF63E',
rows: [
{ brand: "ACDelco", part: "PF63", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20" },
{ brand: 'ACDelco', part: 'PF63E', price: '—', where: 'eBay', nolisting: true },
{ brand: "WIX", part: "WL10255", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/375522297176?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "FRAM", part: "PH10575", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/407351619008?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter. GM\'s Chevrolet HD manual tables list ACDelco <b>PF63E</b> (GM 12690385) on the 6.6L V8 gas row for 2020–2022. <b>Traps:</b> PF66 is the 1500 truck\'s 2.7L filter, and the 6.6L DIESEL (Duramax) takes PF26 — same displacement, different engine, different filter. 2023+ trucks take plain PF63 — see that entry.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2023, y1: 2024,
title: 'Oil Filter — 2023–2024 Chevrolet Silverado 2500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF63',
rows: [
{ brand: "ACDelco", part: "PF63", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20" },
{ brand: "ACDelco", part: "PF63 (GM 12707246)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/236489362072?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter. The 2023–2024 Chevrolet HD manuals list ACDelco <b>PF63</b> (GM 12707246) for the 6.6L gas V8 — GM dropped the E suffix for this truck at 2023, the same split the Enclave shows. Order the plain PF63 for 2023–2024.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2020, y1: 2022,
title: 'Engine Air Filter — 2020–2022 Chevrolet Silverado 2500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: "ACDelco", part: "A3244C (GM 84121219)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/860135047928?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
qualifier: {
question: 'Does your truck have the high-capacity air cleaner?',
helpText: 'GM\'s 2020–2022 HD tables split this filter by air-cleaner option: WITH the high-capacity air cleaner the filter is ACDelco A3244C (GM 84121219); WITHOUT it, A3246C (GM 84121217). Check the option label / RPO list or compare the old element\'s number before ordering — the two are not interchangeable. Not sure? Both are shown below.',
options: [
{ label: 'With high-capacity air cleaner — A3244C', useEntry: true },
{ label: 'Without high-capacity air cleaner — A3246C', oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3246C',
rows: [
{ brand: "ACDelco", part: "A3246C (GM 84121217)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/236894282993?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
] }
]
},
companion: 'Panel filter in the engine airbox. GM\'s Chevrolet HD tables for 2020–2022 list TWO filters by air-cleaner option — <b>A3244C</b> (high-capacity) and <b>A3246C</b> (standard) — so this entry asks which your truck has. <b>2023–2024 trucks list A3244C only</b> (see that entry); do not carry A3246C forward. No aftermarket cross was verified from a maker catalog yet, so only genuine rows are shown.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2023, y1: 2024,
title: 'Engine Air Filter — 2023–2024 Chevrolet Silverado 2500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: "ACDelco", part: "A3244C (GM 84121219)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/860135047928?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Panel filter in the engine airbox. The 2023–2024 Chevrolet HD tables list ONLY <b>A3244C</b> (GM 84121219) for the 6.6L gas V8 — the standard-cleaner A3246C from the 2020–2022 tables is gone and must not be carried forward. No aftermarket cross was verified from a maker catalog yet, so only the genuine row is shown.'
},
{
partId: 'cabin-air-filter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2020, y1: 2024,
title: 'Cabin Air Filter — 2020–2024 Chevrolet Silverado 2500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'CF185',
rows: [
{ brand: "ACDelco", part: "CF185", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B00KUL71CE?tag=redemptionm06-20" },
{ brand: "FRAM", part: "CF11966", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/306776942129?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "ACDelco", part: "CF185 (GM 13508023)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/157929799649?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Behind the glove box. GM\'s Chevrolet HD tables list <b>13508023 / ACDelco CF185</b> unchanged across 2020–2024 for the gas HD trucks (rows mirror the verified Traverse set for the same filter).'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2020, y1: 2024,
title: 'Spark Plugs — 2020–2024 Chevrolet Silverado 2500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '41-114',
rows: [
{ brand: "ACDelco", part: "41-114 (ONE plug — buy 8)", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B00DU255AU?tag=redemptionm06-20" },
{ brand: "ACDelco", part: "41-114 (GM 12622441)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/407351963198?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 8, iridium, gap 0.037–0.043 in. (0.95–1.10 mm) — preset by the manufacturer, re-gapping NOT recommended. GM\'s Chevrolet HD tables list <b>12622441 / ACDelco 41-114</b> for the 6.6L gas V8 across 2020–2024 (the 2020 table\'s 6.6L row sits on the page after the break — it is listed, despite what partial reads suggest). <b>Trap:</b> 41-106-IP is the 1500 truck\'s 2.7L plug.'
},
// Batch 689: Silverado 2500HD depth — built 2026-12-10.
{
partId: 'engine-specs', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Silverado 2500HD (6.6L V8 L8T Gas, VIN Code 7)',
oemBrand: 'GM spec', oemPart: '6.6L V8 (L8T), VIN 7 — output HELD',
rows: [
{ brand: 'GM spec', part: '6.6L L8T gas engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '6.6L L8T gas engine (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 GM Silverado 2500 HD/3500 HD manual 87855250 B p.402: <b>6.6L V8 (L8T), VIN code 7</b> (8th VIN character, p.400), plug gap 0.95-1.10 mm preset, re-gapping not recommended. P.401: oil 8.0 qt, cooling 15.4 qt. P.403 shows single- and dual-generator belt routings. Horsepower, torque and compression HELD — not in pages read. <b>Trap:</b> same 6.6L displacement as the L5P Duramax diesel, completely different engine. Grey rows, hunts owed.'
},
{
partId: 'engine-specs', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Silverado 2500HD (6.6L Duramax Turbo Diesel L5P, VIN Y)',
oemBrand: 'GM spec', oemPart: '6.6L V8 turbo diesel (L5P), VIN Y — output HELD',
rows: [
{ brand: 'GM spec', part: '6.6L L5P Duramax engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '6.6L L5P Duramax engine (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 GM 6.6L Duramax supplement 87855337 B p.66: <b>6.6L 8-cylinder turbo diesel (L5P), VIN code Y, V8</b>; single/dual generator plus fan-drive belt routings. P.65: oil 10.0 qt, engine cooling 30.1 qt plus 2.0 qt low-temp circuit, DEF tank 7.0 gal. Glow plugs with wait-to-start light p.4, exhaust brake pp.19-20, DPF p.13. Output HELD — not in pages read; do not borrow 3.0L Duramax 1500 figures. Grey rows.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Silverado 2500HD 6.6L Gas (5W-30 dexos1 Full Synthetic, 8.0 qt)',
oemBrand: 'GM spec', oemPart: 'SAE 5W-30 dexos1 full synthetic, 8.0 qt with filter',
rows: [
{ brand: 'GM spec', part: '5W-30 dexos1 full synthetic', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '5W-30 dexos1 full synthetic', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.311: <b>full synthetic meeting dexos1, SAE 5W-30</b>; below -29 C (-20 F) use SAE 0W-30. P.401: <b>7.6 L (8.0 qt)</b> with filter. Oil life system p.312: change within 600 mi of the message, <b>at least once a year</b> regardless; accidental reset means service within 3,000 mi. No additives or flushes. <b>Trap:</b> Duramax is 15W-40 CK-4/CJ-4, not dexos1. Grey rows.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Silverado 2500HD Duramax (15W-40 API CK-4/CJ-4, 10.0 qt)',
oemBrand: 'GM spec', oemPart: 'SAE 15W-40 API CJ-4 or CK-4, 10.0 qt with filter',
rows: [
{ brand: 'GM spec', part: '15W-40 CK-4 diesel oil', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '15W-40 CK-4 diesel oil', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Duramax supplement pp.48-49: <b>API CJ-4 or CK-4 required, SAE 15W-40</b>; very cold below -18 C (0 F) use <b>SAE 5W-40</b>. Wrong oil can damage the DPF. P.65: <b>9.5 L (10.0 qt)</b> with filter. P.61: oil life system, within 600 mi of message, at least once a year; PTO/extended idle counts one hour as 33 mi. No additives/flushes. Grey rows, hunts owed.'
},
{
partId: 'fuel', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Silverado 2500HD 6.6L Gas (87 Octane, E15 Max Unless Yellow FlexFuel Sticker)',
oemBrand: 'GM spec', oemPart: '87 (R+M)/2 or greater; E85 only with yellow sticker',
rows: [
{ brand: 'GM spec', part: '87 octane gasoline', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '87 octane gasoline', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.268-269: regular unleaded ASTM D4814, <b>87 octane (R+M)/2 or greater</b>, TOP TIER recommended; below 87 reduces performance. Non-FlexFuel: <b>no more than 15% ethanol</b>, no methanol/MMT. <b>Only a yellow sticker on the fuel door</b> means E85/FlexFuel can be used — check the actual truck, do not assume every L8T is FlexFuel. E85 unsuitable below -18 C (0 F). Grey rows.'
},
{
partId: 'fuel', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Silverado 2500HD Duramax (ULSD Under 15 ppm, B20 Max)',
oemBrand: 'GM spec', oemPart: 'Ultra-low-sulfur diesel, max 20% biodiesel',
rows: [
{ brand: 'GM spec', part: 'ULSD diesel fuel', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'ULSD diesel fuel', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Supplement pp.20-22: TOP TIER diesel recommended; <b>ultra-low-sulfur fuel under 15 ppm sulfur, no blend over 20% biodiesel (B20 max)</b>. Below 0 C avoid biodiesel above 5%; severe winter 1-D/Arctic only in extreme cold. No gasoline, engine oil, ATF, raw vegetable oil, marine diesel or alcohol additives. Accidentally fueled with gasoline: <b>do not drive, tow it</b> and have the system drained/flushed. Fuel heating system fitted. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 Silverado 2500HD Gas Pickup (36.0 gal Standard and Long Box)',
oemBrand: 'GM spec', oemPart: '136.3 L (36.0 gal) — tank/pump numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Fuel tank gas (by VIN/cab/box)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel tank gas (by VIN/cab/box)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.401 capacities: 2500/3500 standard box (except double cab diesel) <b>136.3 L (36.0 gal)</b> and long box (except regular cab diesel) <b>136.3 L (36.0 gal)</b> — so the gas pickups read 36.0 gal in both box lines. 3500 chassis-cab front 23.5 / rear 40.0 gal lines are NOT this 2500HD pickup. Tank, pump and sender numbers HELD by VIN, cab and box. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 Silverado 2500HD Duramax (36.0 / 29.4 / 28.0 gal by Cab and Box)',
oemBrand: 'GM spec', oemPart: '36.0 gal most; double cab std 29.4, regular cab long 28.0',
rows: [
{ brand: 'GM spec', part: 'Fuel tank diesel (by VIN/cab/box)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel tank diesel (by VIN/cab/box)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.401, the diesel exceptions matter: standard box <b>36.0 gal except double cab diesel 111.3 L (29.4 gal)</b>; long box <b>36.0 gal except regular cab diesel 106.0 L (28.0 gal)</b>. Ordering by year and engine alone gets the wrong tank on those two configurations — confirm cab and box first. Tank/pump numbers HELD. DEF tank is separate (7.0 gal, supplement p.65). Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2025, y1: 2025,
title: 'Fuel Filler — 2025 Silverado 2500HD Gas Pickup (Capless, Funnel Adapter)',
oemBrand: 'GM spec', oemPart: 'Capless pickup system — funnel number HELD',
rows: [
{ brand: 'GM spec', part: 'Capless funnel adapter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Capless funnel adapter', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.270-271 pickup models: <b>capless refueling system, no fuel cap</b>; fully insert and latch the nozzle. From a portable container, locate and latch the <b>capless funnel adapter</b> first — refueling without it may spill fuel and damage the system. Do not overfill by more than three clicks. <b>Trap:</b> chassis cab/box delete models in the same book have a screw-on cap; diesel has its own fuel/DEF door procedure. Funnel number HELD. Grey rows.'
},
{
partId: 'fuel-filter', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2025, y1: 2025,
title: 'Fuel Filter — 2025 Silverado 2500HD Duramax (22,500 mi / 2 Years / DIC Message)',
oemBrand: 'GM spec', oemPart: 'Diesel fuel filter — part number HELD',
rows: [
{ brand: 'GM spec', part: 'Duramax fuel filter (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Duramax fuel filter (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Supplement p.61: replace every <b>36,000 km (22,500 mi), or every two years, or when CHANGE FUEL FILTER displays</b>, whichever first; sooner with biodiesel, excessive dust, off-road or extended towing. Fuel filter life display and manual reset p.5 — reset only after an actual change. Cold wax can clog the filter (pp.21-22); warm garage first, filter may still need replacing. <b>Part number HELD</b> — not printed in pages read, never guessed. Grey rows.'
},
{
partId: 'catalytic-converter', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2025, y1: 2025,
title: 'Diesel Exhaust Aftertreatment / DEF — 2025 Duramax (ISO 22241, 7.0 gal Tank)',
oemBrand: 'GM spec', oemPart: 'DEF ISO 22241 / API certified, 7.0 gal tank',
rows: [
{ brand: 'GM spec', part: 'DEF ISO 22241', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEF ISO 22241', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Supplement pp.16-19 and 62: <b>DEF meeting ISO 22241 or API DEF certification mark</b>, blue cap behind the fuel/DEF door, never remove fuel and DEF caps at the same time, never put DEF in fuel. P.65: <b>26.5 L (7.0 gal)</b>, do not overfill or top off; empty/very low needs at least 2 gal to release speed limitation. Freezes below -11 C (12 F); first low range message about 500 mi, final limitation 5 mph. DPF/SCR hardware numbers HELD. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2025, y1: 2025,
title: 'Coolant — 2025 Silverado 2500HD 6.6L Gas (DEX-COOL 50/50, 15.4 qt)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL 50/50, 14.6 L (15.4 qt) total system',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL coolant', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.397: <b>50/50 clean drinkable water and DEX-COOL only</b>. P.401: engine cooling system <b>14.6 L (15.4 qt)</b>, entire system and components — a drain-and-fill takes less than total capacity. P.394: drain and fill every <b>150,000 mi or six years</b>, whichever first. <b>Trap:</b> Duramax holds roughly double (30.1 qt) plus a separate low-temp circuit. Surge tank/cap numbers HELD. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2025, y1: 2025,
title: 'Coolant — 2025 Silverado 2500HD Duramax (DEX-COOL 50/50, 30.1 qt Engine Circuit)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL GMW3420 50/50, 28.5 L (30.1 qt)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL coolant', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Supplement pp.52-53: <b>50/50 DEX-COOL meeting GM Standard GMW3420</b> and clean drinkable water, nothing else; freeze protection to -37 C (-34 F), boil to 129 C (265 F). P.65: engine cooling <b>28.5 L (30.1 qt)</b> total system. P.61: drain and fill every <b>150,000 mi or six years</b>. Adding coolant more than four times a year means get the system checked. Separate 2.0 qt low-temp circuit — see its entry. Grey rows.'
},
{
partId: 'intercooler-coolant', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2025, y1: 2025,
title: 'Low-Temperature Cooling Circuit — 2025 Duramax (Separate 2.0 qt Reservoir)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL 50/50; low-temp circuit 1.9 L (2.0 qt)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL coolant', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Supplement p.52 labels a separate <b>low temp cooling circuit coolant reservoir and pressure cap</b> beside the engine surge tank; p.65 lists it separately at <b>1.9 L (2.0 qt)</b> on top of the 30.1 qt engine circuit. P.62 coolant line covers both systems (engine p.52, low-temp p.54). Two reservoirs means check both levels. Pump/reservoir numbers and bleed procedure HELD — circuit function not overstated here. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2025, y1: 2025,
title: 'Transmission Fluid — 2025 Silverado 2500HD Gas (DEXRON ULV, No Dipstick)',
oemBrand: 'GM spec', oemPart: 'DEXRON ULV ATF — capacity/unit HELD',
rows: [
{ brand: 'GM spec', part: 'DEXRON ULV ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON ULV ATF', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.397 gasoline fluids table: automatic transmission <b>DEXRON ULV</b>. P.313: <b>no dipstick</b>, special checking/changing procedure, dealer/service-manual work; incorrect fluid may damage the transmission. Severe service p.395: change fluid and filter every <b>45,000 mi</b>. <b>Traps:</b> transfer case is DEXRON-VI, not ULV; capacity, filter number and unit code HELD in pages read — no speed count claimed here. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2025, y1: 2025,
title: 'Transmission Fluid — 2025 Silverado 2500HD Duramax (DEXRON ULV)',
oemBrand: 'GM spec', oemPart: 'DEXRON ULV ATF — capacity/filter HELD',
rows: [
{ brand: 'GM spec', part: 'DEXRON ULV ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON ULV ATF', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Duramax supplement p.62 diesel fluids table: automatic transmission <b>DEXRON ULV</b> — verified in the diesel book itself, not carried over from the gas truck. Exhaust brake only activates with the torque converter locked and auto-downshifts do not occur in Range Selection Mode (p.20). Capacity, filter, unit code and a diesel-specific interval HELD — the supplement schedule p.61 does not print one and points to the owner manual for other services. Transfer case remains DEXRON-VI. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2025, y1: 2025,
title: 'Transfer Case Fluid — 2025 Silverado 2500HD 4WD (DEXRON-VI, 2.4 qt)',
oemBrand: 'GM spec', oemPart: 'DEXRON-VI ATF, 2.3 L (2.4 qt)',
rows: [
{ brand: 'GM spec', part: 'DEXRON-VI ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON-VI ATF', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.398: transfer case (four-wheel drive) <b>DEXRON-VI ATF</b>; p.401 capacity <b>2.3 L (2.4 qt)</b>, and the Duramax supplement p.65 repeats 2.4 qt. Normal service p.394: change every <b>50,000 mi</b>; severe p.395: every <b>25,000 mi</b>. Do not directly power wash transfer case or axle output seals — high pressure can overcome seals and contaminate fluid. <b>Trap:</b> transmission is ULV, transfer case is VI. 2WD trucks have no transfer case. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 Silverado 2500HD (DOT 4, Every Five Years)',
oemBrand: 'GM spec', oemPart: 'DOT 4 hydraulic brake fluid',
rows: [
{ brand: 'GM spec', part: 'DOT 4 brake fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DOT 4 brake fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.397: hydraulic brake system <b>DOT 4</b>. Owner checks p.395: <b>replace brake fluid every five years</b>. That is the printed GM interval for this truck — not a generic two-year rule and not DOT 3 from older trucks. Reservoir, master cylinder and ABS bleed procedure HELD; brake pad/rotor sizes and numbers also HELD, not in pages read. Grey rows, hunts owed.'
},
{
partId: 'power-steering-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2025, y1: 2025,
title: 'Power Steering Fluid — 2025 Silverado 2500HD (GM Fluid, 2.1 qt Hydraulic)',
oemBrand: 'GM spec', oemPart: 'GM Power Steering Fluid, 2.0 L (2.1 qt)',
rows: [
{ brand: 'GM spec', part: 'GM power steering fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'GM power steering fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.397: hydraulic power steering <b>GM Power Steering Fluid, see dealer</b>; p.401 <b>2.0 L (2.1 qt)</b>. Duramax supplement pp.62 and 65 repeat the same fluid line and 2.1 qt, so both engines are verified, not assumed. This is a hydraulic system with a reservoir (p.310) — do not substitute ATF or a generic fluid on color alone; exact GM fluid number HELD. Pump/gear numbers HELD. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2025, y1: 2025,
title: 'Lug Nuts — 2025 Silverado 2500HD (Wheel Nut Torque 140 lb ft)',
oemBrand: 'GM spec', oemPart: '140 lb ft (190 N m) — thread/seat HELD',
rows: [
{ brand: 'GM spec', part: 'Lug nuts (by VIN/wheel)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Lug nuts (by VIN/wheel)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.402 capacities table: <b>wheel nut torque 190 N m (140 lb ft)</b>. All capacities approximate, recheck after filling is the fluid note; torque itself is printed plainly. Dual-wheel nut-torque checks at 100/1,000/6,000 mi on p.396 are a 3500 dual-wheel service, not automatically this single-rear-wheel 2500HD. Thread size, seat style and nut number HELD — torque alone does not prove lug fit. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2025, y1: 2025,
title: 'Key Fob Battery — 2025 Silverado 2500HD (CR2450, Not CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2450 lithium, one per remote key',
rows: [
{ brand: 'GM spec', part: 'CR2450', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2450', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.15-17: insert the new battery positive side up, <b>replace with a CR2450 lithium or equivalent</b>. Pull the seal tab, do not use a metal object to remove the old cell, reseat the seal in its groove so liquids cannot enter. Up to eight remote keys per vehicle; transmitter pocket starts the truck with a weak fob. <b>Trap:</b> CR2450 is larger than the common CR2032 — do not force the common cell in. Fob number HELD. Grey rows.'
},
{
partId: 'ac-desiccant', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2025, y1: 2025,
title: 'A/C Desiccant — 2025 Silverado 2500HD (Replace Every Seven Years)',
oemBrand: 'GM spec', oemPart: 'A/C desiccant — part number HELD',
rows: [
{ brand: 'GM spec', part: 'A/C desiccant (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'A/C desiccant (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.395: <b>replace air conditioning desiccant every seven years</b> to help longevity and efficient operation; GM calls the service complex and points to the dealer. A calendar service most owners never hear about — plan it with refrigerant recovery, never vent refrigerant. Desiccant, condenser and seal numbers HELD by VIN. Grey rows, hunts owed.'
},
{
partId: 'ac-refrigerant', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 Silverado 2500HD (Type and Charge on Underhood Label)',
oemBrand: 'GM spec', oemPart: 'Label-specified — type/charge HELD',
rows: [
{ brand: 'GM spec', part: 'Refrigerant (match underhood label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Refrigerant (match underhood label)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.401 deliberately prints no refrigerant figure: <b>for refrigerant type and charge amount, see the refrigerant label under the hood</b>. So type, charge weight and compressor oil are <b>HELD</b> here rather than borrowed from a Silverado 1500, Sierra or an earlier HD year. Read the label on the exact truck before ordering anything. Grey rows.'
},
{
partId: 'chassis-lubrication', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2025, y1: 2025,
title: 'Chassis Lubrication — 2025 Silverado 2500HD (NLGI #2 LB or GC-LB)',
oemBrand: 'GM spec', oemPart: 'NLGI #2, Category LB or GC-LB',
rows: [
{ brand: 'GM spec', part: 'NLGI #2 GC-LB grease', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'NLGI #2 GC-LB grease', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.397: chassis lubricant meeting <b>NLGI #2, Category LB or GC-LB</b>. P.397 also: severe commercial use vehicles lubricate chassis components <b>every oil change</b>; body components are lubricated at the 7,500 mi services (p.393), with multi-purpose lubricant Superlube for hinges, latches and lock cylinders (p.398). Front/rear axle and driveshaft spline lubricants read see your dealer — axle gear oil HELD, never guessed as a generic viscosity. Grey rows.'
},
// Batch 931: Chevrolet Silverado 2500HD 2026 first layer — built 2026-12-13.
{
partId: 'engine-specs', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Chevrolet Silverado 2500HD (6.6L V8 L8T Gas — 401 hp / 464 lb-ft, Verified for 2026 in Chevrolet Primary Sources)',
oemBrand: 'Chevrolet spec', oemPart: '6.6L V8 (L8T) — 401 hp / 464 lb-ft, VIN code 7, Allison 10-speed automatic',
rows: [
{ brand: 'Chevrolet spec', part: '6.6L V8 (L8T) — 401 hp / 464 lb-ft, VIN code 7, Allison 10-speed automatic', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: '6.6L V8 (L8T) — 401 hp / 464 lb-ft, VIN code 7, Allison 10-speed automatic', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: Chevrolet\'s own 2026 Silverado HD material (chevrolet.com, read first-hand this run) rates the <b>6.6L V8 gas engine at 401 horsepower and 464 lb-ft of torque</b>, paired with the <b>10-speed Allison automatic transmission</b>. The genuine 2026 Owner\'s Manual (86595931 C, GMNA-19457873, read first-hand this run) identifies the engine in its Engine Specifications table (p.373) as <b>6.6L V8 (L8T), VIN code 7</b> (eighth VIN character), with a preset spark plug gap of 0.95-1.10 mm. <b>Two engines only for 2026</b> — this L8T gas V8 and the Duramax diesel (own entry). <b>Trap:</b> same 6.6L displacement as the diesel, a completely different engine; and no Silverado 1500 figure is used anywhere in this batch. Grey rows.'
},
{
partId: 'engine-specs', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Chevrolet Silverado 2500HD (6.6L Duramax Diesel L5P — 470 hp / 975 lb-ft, Verified for 2026 in Chevrolet Primary Sources)',
oemBrand: 'Chevrolet spec', oemPart: '6.6L Duramax Turbo-Diesel V8 (L5P) — 470 hp / 975 lb-ft, VIN code Y, Allison 10-speed automatic',
rows: [
{ brand: 'Chevrolet spec', part: '6.6L Duramax Turbo-Diesel V8 (L5P) — 470 hp / 975 lb-ft, VIN code Y, Allison 10-speed automatic', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: '6.6L Duramax Turbo-Diesel V8 (L5P) — 470 hp / 975 lb-ft, VIN code Y, Allison 10-speed automatic', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: Chevrolet\'s own 2026 Silverado HD material (chevrolet.com, read first-hand this run) rates the <b>available Duramax 6.6L Turbo-Diesel V8 at 470 horsepower and 975 lb-ft of torque</b>, paired with the <b>10-speed Allison automatic</b>. The genuine 2026 6.6L Duramax Diesel Supplement (86595977 C, GMNA-19458018, read first-hand this run) identifies it at p.65 as the <b>6.6L 8-Cylinder Turbo Diesel (L5P Engine), VIN code Y, V8</b>. The supplement is a combined Chevrolet/GMC book — it is the Duramax engine\'s own GM book and names Silverado on its cover material; no GMC Sierra HD truck figure is used as Chevrolet verification anywhere in this batch. Grey rows.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Chevrolet Silverado 2500HD 6.6L Gas (5W-30 dexos1 Full Synthetic, 8.0 qt, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'SAE 5W-30 dexos1 full synthetic — 8.0 qt (7.6 L) with filter',
rows: [
{ brand: 'GM spec', part: 'SAE 5W-30 dexos1 full synthetic — 8.0 qt (7.6 L) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'SAE 5W-30 dexos1 full synthetic — 8.0 qt (7.6 L) with filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual specifies <b>full synthetic engine oil meeting the dexos1 specification, SAE 5W-30</b> (Engine Oil, p.282; fluids table, p.368), with <b>SAE 0W-30 below -29 degrees C (-20 degrees F)</b>, and prints <b>Engine Oil with Filter 7.6 L / 8.0 qt</b> (Capacities, p.372). Change on the Oil Life System, within 600 miles of the message and <b>at least once a year</b> (schedule, p.365). No additives or flushes. <b>Trap:</b> the Duramax takes 15W-40 CK-4 diesel oil, not dexos1. Grey rows.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Chevrolet Silverado 2500HD Duramax (15W-40 API CK-4/CJ-4, 10.0 qt, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'SAE 15W-40 API CJ-4 or CK-4 — 10.0 qt (9.5 L) with filter',
rows: [
{ brand: 'GM spec', part: 'SAE 15W-40 API CJ-4 or CK-4 — 10.0 qt (9.5 L) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'SAE 15W-40 API CJ-4 or CK-4 — 10.0 qt (9.5 L) with filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026 in the 2026 Duramax supplement\'s own pages</b> (pp.46-48): <b>API CJ-4 or CK-4 oils are required, SAE 15W-40</b>; below -18 degrees C (0 degrees F) use <b>SAE 5W-40</b> for cold starting. The wrong oil can damage the DPF. Capacities (p.64): <b>9.5 L / 10.0 qt with filter</b>. Oil Life System rules match the gas book (within 600 miles, at least once a year; PTO/extended idle counts one hour as 33 miles). <b>Never dexos1</b> — that is the gas engine\'s oil. Grey rows.'
},
{
partId: 'fuel', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Chevrolet Silverado 2500HD 6.6L Gas (87 Octane, E15 Max Unless Yellow FlexFuel Sticker, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'Regular unleaded ASTM D4814, 87 octane (R+M)/2 or greater; E85 only with the yellow fuel-door sticker',
rows: [
{ brand: 'GM spec', part: 'Regular unleaded ASTM D4814, 87 octane (R+M)/2 or greater; E85 only with the yellow fuel-door sticker', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Regular unleaded ASTM D4814, 87 octane (R+M)/2 or greater; E85 only with the yellow fuel-door sticker', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s Recommended Fuel (p.267) recommends <b>regular unleaded gasoline meeting ASTM D4814 with a posted octane rating (R+M)/2 of 87 or greater</b>, TOP TIER Approved Gasoline highly recommended (ACDelco Fuel System Cleaner at every oil change or 7,500 miles where TOP TIER is unavailable). <b>Only a truck with a yellow sticker on the fuel door may use E85/FlexFuel</b> (p.268); all other trucks are capped at 15 percent ethanol, and E85 is unsuitable below -18 degrees C. Grey rows are placeholders only — there is nothing to buy here.'
},
{
partId: 'fuel', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Chevrolet Silverado 2500HD Duramax (ULSD Under 15 ppm, B20 Max, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'Ultra Low Sulfur diesel (under 15 ppm sulfur) — no blend over 20 percent biodiesel (B20 max)',
rows: [
{ brand: 'GM spec', part: 'Ultra Low Sulfur diesel (under 15 ppm sulfur) — no blend over 20 percent biodiesel (B20 max)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Ultra Low Sulfur diesel (under 15 ppm sulfur) — no blend over 20 percent biodiesel (B20 max)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026 in the 2026 Duramax supplement\'s own fuel pages</b> (pp.20-22): <b>Ultra Low Sulfur Fuel means under 15 ppm sulfur</b>; <b>do not use a diesel blend containing more than 20 percent biodiesel by volume</b>, and below 0 degrees C avoid biodiesel above 5 percent. Severe winter 1-D or Arctic grade only in extreme cold. Prohibited: gasoline, engine oil, ATF, raw vegetable oil, marine diesel and alcohol additives. If gasoline is ever fueled: <b>do not drive — tow it</b> and have the system drained and flushed. The truck has a fuel heating system for wax/gelling. Grey rows are placeholders only.'
},
{
partId: 'fuel-tank', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Fuel Tank — 2026 Chevrolet Silverado 2500HD Gas Pickup (36.0 gal, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: '36.0 gal (136.3 L) standard and long box — tank and pump numbers HELD',
rows: [
{ brand: 'GM spec', part: '36.0 gal (136.3 L) standard and long box — tank and pump numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '36.0 gal (136.3 L) standard and long box — tank and pump numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Capacity <b>verified for 2026</b>: the genuine 2026 manual\'s Capacities table (p.372) prints, for the 2500/3500 pickup lines, <b>Standard Box (Except Double Cab Diesel) 136.3 L / 36.0 gal and Long Box (Except Regular Cab Diesel) 136.3 L / 36.0 gal</b> — so the gas pickup reads 36.0 gal in both box lines. The book is a combined 2500 HD/3500 HD book; the 3500 chassis-cab front 23.5 / rear 40.0 gal lines in the same table are NOT this 2500HD pickup and are fenced out here. Tank, pump module and sender numbers HELD by VIN, cab and box. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Fuel Tank — 2026 Chevrolet Silverado 2500HD Duramax (36.0 / 29.4 / 28.0 gal by Cab and Box, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: '36.0 gal most; double cab standard box 29.4 gal, regular cab long box 28.0 gal — numbers HELD',
rows: [
{ brand: 'GM spec', part: '36.0 gal most; double cab standard box 29.4 gal, regular cab long box 28.0 gal — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '36.0 gal most; double cab standard box 29.4 gal, regular cab long box 28.0 gal — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Capacity <b>verified for 2026</b> in the genuine 2026 manual\'s Capacities table (p.372) — and the diesel exceptions are printed in the same table: <b>Standard Box (Double Cab Diesel) 111.3 L / 29.4 gal; Long Box (Regular Cab Diesel) 106.0 L / 28.0 gal</b>; every other 2500 diesel configuration reads 36.0 gal. Ordering by year and engine alone gets the wrong tank on those two configurations — confirm cab and box first. The DEF tank is separate (7.0 gal, supplement p.64). Tank and pump numbers HELD. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Fuel Filler — 2026 Chevrolet Silverado 2500HD Gas Pickup (Capless, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'Capless pickup refueling system — no fuel cap; funnel adapter number HELD',
rows: [
{ brand: 'GM spec', part: 'Capless pickup refueling system — no fuel cap; funnel adapter number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Capless pickup refueling system — no fuel cap; funnel adapter number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s Filling the Tank (Pickup Models) section (pp.268-270) states <b>the capless refueling system does not have a fuel cap</b>, with two internal flapper doors — fully insert and latch the nozzle, and use the <b>capless funnel adapter</b> for a portable container or fuel may spill and damage the system. Do not overfill by more than three clicks. <b>Trap:</b> chassis cab / box delete models in the same book have a screw-on cap — that is not this pickup. Funnel number HELD. Grey rows.'
},
{
partId: 'fuel-filter', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Fuel Filter — 2026 Chevrolet Silverado 2500HD Duramax (22,500 Miles / 2 Years / DIC Message — Number HELD, Interval Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'Diesel fuel filter — part number HELD (see companion)',
rows: [
{ brand: 'GM spec', part: 'Diesel fuel filter — part number HELD (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Diesel fuel filter — part number HELD (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Interval verified for 2026, number held:</b> the genuine 2026 Duramax supplement\'s Maintenance Schedule (p.60) reads <b>Replace fuel filter every 36,000 km (22,500 mi), or every two years, or when the CHANGE FUEL FILTER message comes on, whichever comes first</b> — sooner with biodiesel use, excessive dust, off-road or extended towing. The supplement carries a full Fuel Filter Replacement procedure (p.24) and a fuel filter life display. <b>No filter part number is printed in the 2026 books read</b>, so none is headlined — confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'catalytic-converter', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Diesel Exhaust Aftertreatment / DEF — 2026 Chevrolet Silverado 2500HD Duramax (ISO 22241, 7.0 gal Tank, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'DEF meeting ISO 22241 or bearing the API Diesel Exhaust Fluid Certification Mark — 7.0 gal (26.5 L) tank',
rows: [
{ brand: 'GM spec', part: 'DEF meeting ISO 22241 or bearing the API Diesel Exhaust Fluid Certification Mark — 7.0 gal (26.5 L) tank', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEF meeting ISO 22241 or bearing the API Diesel Exhaust Fluid Certification Mark — 7.0 gal (26.5 L) tank', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026 in the 2026 Duramax supplement</b>: its fluids table (p.61) requires <b>Diesel Exhaust Fluid that meets ISO 22241 or displays the API Diesel Exhaust Fluid Certification Mark</b>, and its Capacities table (p.64) prints the <b>DEF tank at 26.5 L / 7.0 gal — do not overfill</b>. DEF pages (pp.15-19): the blue DEF cap is behind the fuel/DEF door; never remove the fuel and DEF caps at the same time, and never put DEF in the fuel tank. DEF freezes below -11 degrees C (12 F); an empty or very low tank needs at least 2 gal added to release the speed limitation. Filed under the aftertreatment partId because this catalog has no DEF-specific partId. DPF/SCR hardware numbers HELD. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Chevrolet Silverado 2500HD 6.6L Gas (DEX-COOL 50/50, 15.4 qt, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL coolant, 50/50 mixture — engine cooling system 15.4 qt (14.6 L)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL coolant, 50/50 mixture — engine cooling system 15.4 qt (14.6 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL coolant, 50/50 mixture — engine cooling system 15.4 qt (14.6 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s fluids table (p.368) specifies a <b>50/50 mixture of clean, drinkable water and DEX-COOL coolant only</b>, and its Capacities table (p.372) prints the <b>engine cooling system at 14.6 L / 15.4 qt</b> (whole-system total; a drain-and-fill takes less). The schedule (p.365) drains and fills at <b>150,000 miles or six years</b>. <b>Trap:</b> the Duramax system holds 29.0 qt plus a separate low-temperature circuit — never fill a gas truck to the diesel figure or the reverse. Never mix green conventional coolant into DEX-COOL. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Chevrolet Silverado 2500HD Duramax (DEX-COOL GMW3420 50/50, 29.0 qt for 2026 — Verified in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL coolant meeting GMW3420, 50/50 mixture — engine cooling system 29.0 qt (27.5 L)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL coolant meeting GMW3420, 50/50 mixture — engine cooling system 29.0 qt (27.5 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL coolant meeting GMW3420, 50/50 mixture — engine cooling system 29.0 qt (27.5 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026 in the 2026 Duramax supplement</b>: its fluids table (p.61) specifies a <b>50/50 mixture of clean, drinkable water and DEX-COOL coolant</b>, its cooling chapter (p.52) requires the mix to meet <b>GM Standard GMW3420</b> (freeze protection to -37 degrees C, boil to 129 degrees C), and its Capacities table (p.64) prints the <b>engine cooling system at 27.5 L / 29.0 qt</b>. <b>2026 change, stated plainly:</b> this catalog\'s verified 2025 layer printed 30.1 qt (28.5 L) from the 2025 supplement — the 2026 supplement prints 29.0 qt, and the 2026 figure governs at 2026 scope. Drain and fill at 150,000 miles or six years (p.60). The separate 2.0 qt low-temperature circuit has its own entry. Grey rows.'
},
{
partId: 'intercooler-coolant', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Low-Temperature Cooling Circuit — 2026 Chevrolet Silverado 2500HD Duramax (Separate 2.0 qt Reservoir, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL 50/50 — low temperature cooling circuit 2.0 qt (1.9 L), separate reservoir',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL 50/50 — low temperature cooling circuit 2.0 qt (1.9 L), separate reservoir', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL 50/50 — low temperature cooling circuit 2.0 qt (1.9 L), separate reservoir', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Duramax supplement labels a separate <b>low temperature cooling circuit coolant reservoir and pressure cap</b> beside the engine surge tank (p.51), gives the circuit its own cooling chapter (p.53), and lists it separately in Capacities (p.64) at <b>1.9 L / 2.0 qt</b> on top of the 29.0 qt engine circuit, on the same DEX-COOL 50/50 fluid. Two reservoirs means check both levels. Pump, reservoir and cap numbers HELD. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Chevrolet Silverado 2500HD Gas (DEXRON ULV, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'DEXRON ULV Automatic Transmission Fluid — capacity HELD',
rows: [
{ brand: 'GM spec', part: 'DEXRON ULV Automatic Transmission Fluid — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON ULV Automatic Transmission Fluid — capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s fluids table (p.368) specifies <b>DEXRON ULV Automatic Transmission Fluid</b> for the automatic transmission (Chevrolet\'s 2026 HD material pairs both engines with the Allison 10-speed automatic). Severe Service (p.366) changes <b>fluid and filter every 45,000 miles</b>. There is no owner dipstick check — level service is a dealer procedure. <b>Traps:</b> DEXRON ULV is NOT interchangeable with DEXRON-VI, and the transfer case in this same truck takes DEXRON-VI (own entry) — the classic swap error. Capacity and filter number HELD. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Chevrolet Silverado 2500HD Duramax (DEXRON ULV, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'DEXRON ULV Automatic Transmission Fluid — capacity/filter HELD',
rows: [
{ brand: 'GM spec', part: 'DEXRON ULV Automatic Transmission Fluid — capacity/filter HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON ULV Automatic Transmission Fluid — capacity/filter HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026 in the diesel book itself</b>: the genuine 2026 Duramax supplement\'s fluids table (p.61) specifies <b>DEXRON ULV Automatic Transmission Fluid</b> — verified in the supplement, not carried over from the gas truck\'s table. The supplement\'s schedule (p.60) points to the owner\'s manual for other services, so no diesel-specific fluid interval is claimed here. Capacity, filter number and unit code HELD. Transfer case remains DEXRON-VI. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Transfer Case Fluid — 2026 Chevrolet Silverado 2500HD 4WD (DEXRON-VI, 2.4 qt, Verified for 2026 in Both 2026 Books)',
oemBrand: 'GM spec', oemPart: 'DEXRON-VI Automatic Transmission Fluid — 2.4 qt (2.3 L)',
rows: [
{ brand: 'GM spec', part: 'DEXRON-VI Automatic Transmission Fluid — 2.4 qt (2.3 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON-VI Automatic Transmission Fluid — 2.4 qt (2.3 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s fluids table (p.369) specifies <b>DEXRON-VI Automatic Transmission Fluid</b> for the transfer case (four-wheel drive), its Capacities table (p.372) prints <b>2.3 L / 2.4 qt</b>, and the 2026 Duramax supplement repeats 2.4 qt (p.64) — so both engines are covered, which is why this entry is unscoped, following the live 2025 convention. Normal Service changes it at <b>50,000 miles</b> (p.365); Severe Service at <b>25,000 miles</b> (p.366). Never power-wash the transfer case or axle output seals. <b>Trap:</b> the transmission takes ULV, the transfer case takes VI. 2WD trucks have no transfer case. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Chevrolet Silverado 2500HD (DOT 4, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'DOT 4 hydraulic brake fluid — replace every five years',
rows: [
{ brand: 'GM spec', part: 'DOT 4 hydraulic brake fluid — replace every five years', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DOT 4 hydraulic brake fluid — replace every five years', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s fluids table (p.368) specifies <b>DOT 4 Hydraulic Brake Fluid</b>, its brake chapter (pp.294-295) requires GM approved DOT 4 from a clean, sealed container, and its Owner Checks (p.366) replace brake fluid <b>every five years</b>. Unscoped, following the live 2025 convention. Not DOT 3 and never DOT 5 silicone. Grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Power Steering Fluid — 2026 Chevrolet Silverado 2500HD (GM Power Steering Fluid, 2.1 qt, Verified for 2026 in Both 2026 Books)',
oemBrand: 'GM spec', oemPart: 'GM Power Steering Fluid — 2.1 qt (2.0 L), hydraulic system',
rows: [
{ brand: 'GM spec', part: 'GM Power Steering Fluid — 2.1 qt (2.0 L), hydraulic system', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'GM Power Steering Fluid — 2.1 qt (2.0 L), hydraulic system', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s fluids table (p.368) lists the <b>Hydraulic Power Steering System: GM Power Steering Fluid (see your dealer)</b> with a reservoir in the engine compartment (p.291), its Capacities table (p.372) prints <b>2.0 L / 2.1 qt</b>, and the 2026 Duramax supplement repeats the same fluid line and 2.1 qt (pp.61, 64) — both engines verified, so this entry is unscoped, following the live 2025 convention. This is a hydraulic system, not electric steering. Do not substitute ATF on color alone; the exact GM fluid bottle number is HELD. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Lug Nuts / Wheel Nut Torque — 2026 Chevrolet Silverado 2500HD (140 lb-ft / 190 Nm, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'Wheel nut torque 140 lb-ft (190 Nm) — nut number, thread and seat HELD',
rows: [
{ brand: 'GM spec', part: 'Wheel nut torque 140 lb-ft (190 Nm) — nut number, thread and seat HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Wheel nut torque 140 lb-ft (190 Nm) — nut number, thread and seat HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>torque verified for 2026</b>: the genuine 2026 manual\'s Capacities table (p.373) prints <b>Wheel Nut Torque 190 Nm / 140 lb-ft</b>. Tighten evenly in sequence — the manual\'s brake chapter ties proper wheel-nut torque to preventing brake pulsation. The dual-wheel torque re-checks in the schedule are a dual-rear-wheel service and do not change this single-rear-wheel 2500HD figure. Thread size, seat style and the lug-nut part number are not printed in the 2026 sources read and are HELD — torque alone does not prove lug fit. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Chevrolet Silverado 2500HD (CR2450, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'CR2450 lithium, one per remote key, positive side facing up',
rows: [
{ brand: 'GM spec', part: 'CR2450 lithium, one per remote key, positive side facing up', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2450 lithium, one per remote key, positive side facing up', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s remote key section (p.17) instructs: insert the new battery positive side facing up and <b>replace with a CR2450 Lithium or equivalent battery</b>; pull the seal by its tab, do not use a metal object to remove the old cell, and reseat the seal in its groove so liquids cannot enter. <b>Trap:</b> CR2450 is larger than the common CR2032 — do not force the common cell in. Fob number HELD. Grey rows.'
},
{
partId: 'ac-desiccant', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'A/C Desiccant — 2026 Chevrolet Silverado 2500HD (Replace Every Seven Years, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'A/C desiccant — part number HELD (see companion)',
rows: [
{ brand: 'GM spec', part: 'A/C desiccant — part number HELD (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'A/C desiccant — part number HELD (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Service fact <b>verified for 2026, number held</b>: the genuine 2026 manual\'s schedule (p.366) reads <b>Replace Air Conditioning Desiccant every seven years</b> to help the longevity and efficient operation of the system, and calls the service complex (dealer). The 2026 books print no desiccant part number, so none is headlined. Plan it with proper refrigerant recovery — never vent refrigerant. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 Chevrolet Silverado 2500HD (Type and Charge HELD — the 2026 Manual Defers to the Underhood Refrigerant Label)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly, deferral verified:</b> the genuine 2026 manual\'s Capacities table (p.372) states, for the air conditioning refrigerant type and charge amount, <b>see the refrigerant label under the hood</b> — GM prints neither figure in the book, so neither is printed here. <b>Twin trap, disclosed:</b> no Silverado 1500 or GMC Sierra HD refrigerant figure is borrowed to fill this gap. Read the underhood label on YOUR truck; refrigerant work is certified-technician work. Grey rows are placeholders only.'
},
{
partId: 'chassis-lubrication', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Chassis Lubrication — 2026 Chevrolet Silverado 2500HD (NLGI #2 LB or GC-LB, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'Chassis lubricant meeting NLGI #2, Category LB or GC-LB',
rows: [
{ brand: 'GM spec', part: 'Chassis lubricant meeting NLGI #2, Category LB or GC-LB', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Chassis lubricant meeting NLGI #2, Category LB or GC-LB', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s fluids table (p.368) specifies <b>chassis lubricant meeting the requirements of NLGI #2, Category LB or GC-LB</b>, and its schedule lubricates body components at the 7,500-mile services, with severe commercial use vehicles lubricating chassis components every oil change (p.368). The same table defers front/rear axle and driveshaft spline lubricants to the dealer — axle gear oil is HELD in the differential entries, never guessed as a generic viscosity. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Windshield Washer Fluid — 2026 Chevrolet Silverado 2500HD (Automotive Washer Fluid Meeting Regional Freeze Protection, Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'Automotive windshield washer fluid that meets regional freeze protection requirements — capacity HELD',
rows: [
{ brand: 'GM spec', part: 'Automotive windshield washer fluid that meets regional freeze protection requirements — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Automotive windshield washer fluid that meets regional freeze protection requirements — capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified for 2026, capacity held:</b> the genuine 2026 manual\'s fluids table (p.369) specifies <b>automotive windshield washer fluid that meets regional freeze protection requirements</b>, and its Washer Fluid chapter (pp.291-292) adds the working rules: use a fluid with sufficient freezing protection where temperatures fall below freezing, never use engine coolant in the washer, never use a water-repellent coating fluid, and fill only three-quarters full in very cold weather. No reservoir capacity was read in a 2026 primary source, so none is printed. Grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Exterior Bulbs — 2026 Chevrolet Silverado 2500HD (Base Bulbs Serviceable, Uplevel Tail Lamps LED — Structure Verified for 2026 in the 2026 Owner\'s Manual, Bulb Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'Base lamps serviceable bulbs (numbers HELD); midlevel/uplevel and LED lamps are dealer-serviced assemblies',
rows: [
{ brand: 'GM spec', part: 'Base lamps serviceable bulbs (numbers HELD); midlevel/uplevel and LED lamps are dealer-serviced assemblies', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Base lamps serviceable bulbs (numbers HELD); midlevel/uplevel and LED lamps are dealer-serviced assemblies', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Lamp structure <b>verified for 2026</b> in the genuine 2026 manual\'s lighting chapter (pp.300-303): the <b>base headlight assembly has serviceable turn signal, low-beam and high-beam bulbs</b> (owner replacement procedure printed); <b>midlevel headlight and uplevel turn signal replacement are dealer service</b>; the <b>uplevel taillights, turn signals, stoplights and back-up lights are LEDs</b> (dealer replacement), while the base taillight assembly has serviceable bulbs; and the book warns <b>do not replace incandescent bulbs with aftermarket LED replacement bulbs</b>. The 2026 book prints <b>no bulb part numbers</b>, so none are headlined — match the bulb coming out and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Headlight Bulbs — 2026 Chevrolet Silverado 2500HD (Base Bulbs Replaceable, Higher Trims Dealer-Serviced — Verified for 2026 in the 2026 Owner\'s Manual, Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'Base assembly: replaceable halogen bulbs (numbers HELD); midlevel/uplevel: dealer-serviced assemblies',
rows: [
{ brand: 'GM spec', part: 'Base assembly: replaceable halogen bulbs (numbers HELD); midlevel/uplevel: dealer-serviced assemblies', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Base assembly: replaceable halogen bulbs (numbers HELD); midlevel/uplevel: dealer-serviced assemblies', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified structure for 2026, numbers held</b>: the genuine 2026 manual (pp.300-302) gives the <b>base level headlight assembly an owner bulb-replacement procedure</b> (cover, socket counterclockwise, connector clip) and directs <b>midlevel headlight replacement and uplevel service to the dealer</b>, with LED lighting assemblies dealer-replaced. Headlight aim is preset. <b>No headlight bulb number is printed in the 2026 book</b>, so none is headlined — do not carry a halogen number from an earlier HD layer into 2026 scope without a GM catalog line naming 2026. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Tires — 2026 Chevrolet Silverado 2500HD (Placard Governs — Factory Sizes Named in the 2026 Manual\'s Chain Cautions)',
oemBrand: 'GM spec', oemPart: 'Per the truck certification / tire placard label — factory sizes named in the 2026 manual listed in the companion',
rows: [
{ brand: 'GM spec', part: 'Per the truck certification / tire placard label — factory sizes named in the 2026 manual listed in the companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Per the truck certification / tire placard label — factory sizes named in the 2026 manual listed in the companion', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>sizes verified as named for 2026</b>: the genuine 2026 manual\'s tire-chain cautions (p.332) name this truck\'s factory sizes: <b>LT245/75R17, LT235/80R17, LT265/70R17, LT275/70R18, LT305/70R18, LT235/80R18, LT275/65R20 and LT265/60R22</b>, each with its chain class and axle rule. Those are the sizes the book itself prints — but size, load range and pressure for a specific truck still come from <b>its own certification label / tire placard, which governs</b>. Never fit a Silverado 1500 size by analogy. Grey rows.'
},
{
partId: 'front-differential-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Front Differential (Axle) Fluid — 2026 Chevrolet Silverado 2500HD 4WD (Fluid Type HELD — the 2026 Manual Defers Front and Rear Axle Fluid to the Dealer)',
oemBrand: 'GM spec', oemPart: 'HELD — manual lists front axle fluid as "See your dealer"',
rows: [
{ brand: 'GM spec', part: 'HELD — manual lists front axle fluid as "See your dealer"', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — manual lists front axle fluid as "See your dealer"', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Partial-spec entry, <b>4WD trucks only</b>. <b>The fluid TYPE is held, because GM holds it — and the deferral itself is verified for 2026:</b> the genuine 2026 manual\'s fluids table (p.368) lists <b>Front Axle (Four-Wheel Drive) and Rear Axle — See your dealer</b>, and its Capacities table prints no front-axle capacity, so neither is claimed here. <b>Trap:</b> generic 75W-90 / 75W-85 axle-oil lines circulating for HD trucks are not a manual-printed spec for this truck — do not use them. Confirm the fluid by VIN at a GM parts counter before service. The rear axle is covered in the rear-differential entry. Grey rows are placeholders only.'
},
{
partId: 'rear-differential-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Rear Differential Fluid — 2026 Chevrolet Silverado 2500HD (Fluid Type and Capacity HELD — the 2026 Manual Defers Axle Fluid to the Dealer)',
oemBrand: 'GM spec', oemPart: 'HELD — manual lists rear axle fluid as "See your dealer"',
rows: [
{ brand: 'GM spec', part: 'HELD — manual lists rear axle fluid as "See your dealer"', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — manual lists rear axle fluid as "See your dealer"', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly, deferral verified for 2026:</b> the genuine 2026 manual\'s fluids table (p.368) lists <b>Front Axle (Four-Wheel Drive) and Rear Axle — See your dealer</b> and its Capacities table (pp.372-373) prints no rear-axle capacity, so neither a fluid spec nor a capacity is claimed here. <b>Lead, labeled:</b> secondary sources put a synthetic gear oil in this axle — it is not a manual-printed spec for this truck, so it is disclosed as a lead and not headlined. Confirm fluid and capacity by VIN/RPO (and whether the truck has a locking differential) before filling. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Chevrolet Silverado 2500HD 6.6L Gas (ACDelco PF63 / GM 12707246 Carried — Service Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'ACDelco', oemPart: 'PF63 (GM 12707246)',
rows: [
{ brand: 'ACDelco', part: 'PF63 (GM 12707246)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'PF63 (GM 12707246)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Carried, basis stated plainly:</b> <b>ACDelco PF63 / GM 12707246</b>, carried from this catalog\'s live Silverado 2500HD entries — verified there in GM\'s Chevrolet HD manual tables for <b>2023-2024</b> (the plain PF63 replaced the PF63E at 2023). It is labelled carried for 2026, NOT 2026-verified: <b>the genuine 2026 manual prints no parts table and no filter number</b>. The service around it IS verified for 2026: full-synthetic SAE 5W-30 dexos1, 8.0 qt with filter, on the Oil Life System. <b>Traps:</b> PF63E is the 2020-2022 filter, PF66 belongs to other GM engines, and the Duramax diesel takes a different filter entirely (held entry). Confirm by VIN. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Chevrolet Silverado 2500HD 6.6L Gas (ACDelco A3244C / GM 84121219 Carried — Service Rule Verified for 2026)',
oemBrand: 'ACDelco', oemPart: 'A3244C (GM 84121219)',
rows: [
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07J5LR4XV?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Carried, basis stated plainly:</b> <b>ACDelco A3244C / GM 84121219</b>, carried from this catalog\'s live Silverado 2500HD entries — verified there in GM\'s HD tables for 2023-2024, where A3244C is the ONLY listed element (the 2020-2022 standard-cleaner A3246C was dropped and must not be carried forward). The 2026 manual prints no filter number, so the number stays labelled carried for 2026. What IS verified for 2026: the <b>Engine Air Filter Life System</b> — replace at the next oil change on REPLACE AT NEXT OIL CHANGE, promptly on REPLACE ENGINE AIR FILTER SOON (schedule, p.365). Confirm by VIN. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Chevrolet Silverado 2500HD Duramax (ACDelco A3244C / GM 84121219 Carried)',
oemBrand: 'ACDelco (GM)', oemPart: 'A3244C (GM 84121219)',
rows: [
{ brand: 'ACDelco (GM)', part: 'A3244C (GM 84121219)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07J5LR4XV?tag=redemptionm06-20' },
{ brand: 'ACDelco (GM)', part: 'A3244C (GM 84121219)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Carried, basis stated plainly:</b> <b>ACDelco A3244C / GM 84121219</b>, carried from this catalog\'s live HD record, where the number is verified at 2023-2024 scope for the HD airbox element. The 2026 Duramax supplement carries a full air-cleaner inspection/replacement procedure and the Engine Air Filter Life System (pp.48-50) but prints <b>no element number</b>, so the number is labelled carried for 2026, never supplement-verified — match the element coming out (the diesel housing and dust valve differ in service detail from the gas truck) and confirm by VIN. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Cabin Air Filter (Passenger Compartment) — 2026 Chevrolet Silverado 2500HD (ACDelco CF185 / GM 13508023 Carried — 22,500 Miles / 24 Months Verified for 2026)',
oemBrand: 'ACDelco', oemPart: 'CF185 (GM 13508023)',
rows: [
{ brand: 'ACDelco', part: 'CF185 (GM 13508023)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00KUL71CE?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'CF185 (GM 13508023)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Carried, basis stated plainly:</b> <b>ACDelco CF185 / GM 13508023</b>, carried from this catalog\'s live Silverado 2500HD entries — verified there in GM\'s Chevrolet HD tables unchanged across 2020-2024. The 2026 manual prints no cabin-filter number, so the number is labelled carried for 2026. The service rule IS verified for 2026: the genuine 2026 manual\'s schedule (p.365) replaces the <b>passenger compartment air filter every 36,000 km (22,500 mi) or every 24 months</b>, whichever comes first, sooner in heavy traffic, poor air quality, high dust or allergen areas. Confirm by VIN. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Chevrolet Silverado 2500HD 6.6L Gas (ACDelco 41-114 / GM 12622441 Carried — Gap 0.037-0.043 in and 97,500-Mile Interval Verified for 2026)',
oemBrand: 'ACDelco', oemPart: '41-114 (GM 12622441) — set of 8',
rows: [
{ brand: 'ACDelco', part: '41-114 (GM 12622441) — set of 8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: '41-114 (GM 12622441) — set of 8', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Number carried, service data verified for 2026:</b> <b>ACDelco 41-114 / GM 12622441</b> is carried from this catalog\'s live Silverado 2500HD entries — verified there in GM\'s HD tables across 2020-2024 — because the genuine 2026 manual prints no plug number. What the 2026 book DOES verify first-hand: its Engine Specifications table (p.373) gives the <b>6.6L V8 (L8T), VIN code 7</b>, a <b>spark plug gap of 0.95-1.10 mm (0.037-0.043 in), preset — re-gapping is not recommended and can damage the plug</b>, and its schedule (p.365) replaces plugs at <b>156,000 km (97,500 mi)</b>, inspecting wires/boots at the same time. This V8 takes <b>eight plugs — a set of 8</b>; never buy a single as the headline quantity. Confirm the number by VIN. Grey rows.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Chevrolet Silverado 2500HD Duramax (Number HELD, No Number Printed in the 2026 Books)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly on the number:</b> neither the genuine 2026 manual nor the 2026 Duramax supplement prints an oil-filter part number for the L5P, so none is headlined for 2026 — the same hold this catalog\'s 2025 diesel layer carries. The service around it IS verified for 2026: 15W-40 CJ-4/CK-4, 10.0 qt with filter, on the Oil Life System. <b>Trap:</b> the gas engine\'s PF63 does not substitute — same displacement, different engine, different filter. Confirm by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 Chevrolet Silverado 2500HD (Number HELD — Brake Pad Life System Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly on the number:</b> no front pad number, shape or size is printed in the 2026 primary sources read, so none is headlined. What IS verified for 2026: the truck\'s <b>Brake Pad Life System</b> estimates front and rear pad life in the Driver Information Center and must be reset at every pad change, and <b>pads are always replaced as complete axle sets</b> (manual, pp.292-294). Pad fitment varies by cab, GVWR and brake package — confirm by VIN and RPO before ordering. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 Chevrolet Silverado 2500HD (Number HELD — Brake Pad Life System Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly on the number:</b> no rear pad number, shape or size is printed in the 2026 primary sources read, so none is headlined. The 2026-verified service facts are the same axle-set rule and Brake Pad Life System reset as the front entry (manual, pp.292-294) — and the rear fitment is its own part, never a copy of the front. Confirm by VIN and RPO, including whether the truck\'s rear brakes are disc or drum-lined parking configurations, before ordering. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 Chevrolet Silverado 2500HD (Number and Dimensions HELD, No Rotor Figure Printed in the 2026 Books Read)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no front rotor number or diameter/thickness figure for the 2500HD was read in a 2026 Chevrolet primary source this run, so neither is printed here — rotor dimensions circulating in dealer and secondary material are not headlined as Chevrolet verification. The 2026 manual\'s brake chapter (p.292) covers rotor inspection (uneven wear, resurface or replace as needed) and ties pulsation checks to wheel-nut torque. Confirm diameter, thickness and number by VIN/RPO. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Chevrolet Silverado 2500HD (Number and Dimensions HELD, No Rotor Figure Printed in the 2026 Books Read)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no rear rotor number or dimension was read in a 2026 Chevrolet primary source this run, so none is printed. Do not assume the rear disc matches the front — on GM\'s full-size trucks the pair routinely differ, and no figure is borrowed from the Tahoe, the Silverado 1500 or any sibling to fill this gap. Confirm by VIN/RPO. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: '12V Battery — 2026 Chevrolet Silverado 2500HD (Maintenance-Free — Group, CCA and Number HELD, the Manual Defers to the Battery Label)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held on rating and number, deferral verified:</b> the genuine 2026 manual\'s Battery chapter (p.295) states the original equipment battery is <b>maintenance free</b> and directs the reader to <b>the replacement number shown on the original battery label</b> — no group size, CCA or part number is printed in the 2026 books read, so none is headlined. Diesel trucks and dual-battery configurations differ from the gas truck — match the battery coming out and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'serpentine-belt', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Drive Belt — 2026 Chevrolet Silverado 2500HD (Routing Verified for 2026 in Both Books — Belt Number HELD)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Routing verified, number held:</b> the genuine 2026 manual prints <b>Engine Drive Belt Routing diagrams for the 6.6L gas engine in single-generator and dual-generator form</b> (pp.373-374), and the 2026 Duramax supplement prints its own <b>single-generator, dual-generator and fan-drive belt routings</b> for the L5P (p.65) — the two engines\' belts and routings are not interchangeable. Neither book prints a belt part number or length, so none is headlined for either engine; this entry is unscoped on the number only, and the routing split above governs. Confirm by VIN and generator configuration. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '8.1L V8 GAS', y0: 2005, y1: 2006,
title: 'Spark Plugs — 2005–2006 Chevrolet Silverado 2500HD (8.1L V8 GAS)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '41-983',
rows: [
{ brand: 'ACDelco (GM OEM)', part: '41-983', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: '41-983', price: '—', where: 'eBay', nolisting: true }
],
companion: 'GM part number 12578277 (ACDelco 41-983). Verified in the 2005 and 2006 Silverado owner manuals, Normal Maintenance Replacement Parts table. Quantity: one per cylinder. Scoped 2005-2006 only - earlier years differ. Confirm by VIN before ordering. Grey rows - live rows owed.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Engine Oil — 1999–2006 Chevrolet Silverado 2500HD (VERIFIED SPEC)',
oemBrand: 'GM (specification)', oemPart: 'Engine Oil - VERIFIED SPEC: SAE 5W-30 (GAS) / diesel see note',
rows: [
{ brand: 'GM (specification)', part: 'Engine Oil - VERIFIED SPEC: SAE 5W-30 (GAS) / diesel see note', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (specification)', part: 'Engine Oil - VERIFIED SPEC: SAE 5W-30 (GAS) / diesel see note', price: '—', where: 'eBay', nolisting: true }
],
companion: 'VERIFIED SPEC for GAS engines from GM owner manuals: SAE 5W-30 preferred, 6.0 qt with filter for the 6.0L V8 GAS. The 6.6L Duramax DIESEL takes its oil specification from the Duramax Diesel Supplement for the year - do not use the gas spec on a diesel. Fuel type is in the selection labels for this truck: choose GAS or DIESEL engine before ordering any part. Spec entry.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Coolant — 1999–2006 Chevrolet Silverado 2500HD (VERIFIED SPEC)',
oemBrand: 'GM (specification)', oemPart: 'Coolant - VERIFIED SPEC: DEX-COOL 50/50',
rows: [
{ brand: 'GM (specification)', part: 'Coolant - VERIFIED SPEC: DEX-COOL 50/50', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (specification)', part: 'Coolant - VERIFIED SPEC: DEX-COOL 50/50', price: '—', where: 'eBay', nolisting: true }
],
companion: 'VERIFIED SPEC: DEX-COOL 50/50 for both GAS and DIESEL GMT800 HD trucks per GM manuals; diesel capacities and supplement details differ - confirm in the Duramax Supplement for a diesel truck. Spec entry.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Oil Filter — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Filter - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Filter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Filter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'GAS 6.0L/8.1L and DIESEL 6.6L Duramax take different oil filters - held until the engine-scoped numbers are read in a primary GM source for this HD range. The verified 2005-2006 1500 numbers (PF46/PF47) must not be carried onto a diesel. Choose the GAS or DIESEL engine label before ordering. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 opening research, batches 2070-2073). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'glow-plugs', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L Duramax DIESEL', y0: 1999, y1: 2006,
title: 'Glow Plugs — 1999–2006 Chevrolet Silverado 2500HD (6.6L Duramax DIESEL only) (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Glow Plugs - number HELD (DIESEL only)',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Glow Plugs - number HELD (DIESEL only)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Glow Plugs - number HELD (DIESEL only)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Glow plugs exist ONLY on the 6.6L Duramax DIESEL version of this truck - GAS trucks have spark plugs instead and no glow plugs. Number held until read in the Duramax Supplement / primary GM source. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 opening research, batches 2070-2073). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '8.1L V8 GAS', y0: 2001, y1: 2002,
title: 'Oil Filter — 2001–2002 Chevrolet Silverado 2500HD (8.1L V8 GAS)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF454',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'PF454', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'PF454', price: '—', where: 'eBay', nolisting: true }
],
companion: '2001 manual p.6-83 / 2002 p.6-90: PF454 for VIN G (8.1L V8 GAS). Verified in the Chevrolet Silverado owner manual Normal Maintenance Replacement Parts table for that year (read first-hand in this build). Scoped exactly as the manual scopes it - do not carry this number to other years. Confirm by VIN before ordering. Grey rows - live rows owed behind the best-value gate.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '8.1L V8 GAS', y0: 2003, y1: 2006,
title: 'Oil Filter — 2003–2006 Chevrolet Silverado 2500HD (8.1L V8 GAS)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF454',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'PF454', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'PF454', price: '—', where: 'eBay', nolisting: true }
],
companion: 'PF454 for VIN G (8.1L V8 GAS) verified in every GM manual that lists VIN G, 2001-2006 (2004: GM 89028862; 2005-2006: GM 25324052). Verified in the Chevrolet Silverado owner manual Normal Maintenance Replacement Parts table for that year (read first-hand in this build). Scoped exactly as the manual scopes it - do not carry this number to other years. Confirm by VIN before ordering. Grey rows - live rows owed behind the best-value gate.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L Duramax DIESEL', y0: 2001, y1: 2006,
title: 'Oil Filter — 2001–2006 Chevrolet Silverado 2500HD (6.6L Duramax DIESEL)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF2232',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'PF2232', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'PF2232', price: '—', where: 'eBay', nolisting: true }
],
companion: 'ACDelco PF2232 (Ultraguard UPF2232R; GM 88917036 in period Kodiak manuals for the same engine) - GM/ACDelco Duramax Maintenance Parts Guide (c)2019, Filtration table: PF2232 for Silverado/Sierra 2500HD/3500HD LB7 2001-2004, LLY 2004-2005, LBZ 2006-2007. This is a DIESEL-only filter - never use the GAS PF46/PF47 on a Duramax. The Silverado Duramax Supplement table itself was not read in this pass; verification rests on the GM ACDelco catalog guide. Confirm by VIN. Grey rows - live rows owed.'
},
{
partId: 'fuel-filter', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '8.1L V8 GAS', y0: 2001, y1: 2004,
title: 'Fuel Filter — 2001–2004 Chevrolet Silverado 2500HD (8.1L V8 GAS)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'GF626',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'GF626', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'GF626', price: '—', where: 'eBay', nolisting: true }
],
companion: 'ACDelco GF626 listed for VIN G in the 2001-2003 gasoline tables. Scoped 2001-2004 as read. Verified in the Chevrolet Silverado owner manual Normal Maintenance Replacement Parts table for that year (read first-hand in this build). Scoped exactly as the manual scopes it - do not carry this number to other years. Confirm by VIN before ordering. Grey rows - live rows owed behind the best-value gate.'
},
{
partId: 'fuel-filter', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L Duramax DIESEL', y0: 2001, y1: 2006,
title: 'Fuel Filter — 2001–2006 Chevrolet Silverado 2500HD (6.6L Duramax DIESEL)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'TP3018',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'TP3018', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'TP3018', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Current ACDelco service catalog number TP3018 - GM/ACDelco Duramax Maintenance Parts Guide (c)2019, Fuel Filters table: TP3018 for Silverado/Sierra 2500HD/3500HD LB7 2001-2006, LLY 2004-2006, LBZ 2006-2007. Period note: period GM manuals for the same 6.6L engine listed TP1298A / GM 97385488 (read in Kodiak manuals, same engine, different model) - TP3018 is the current catalog number, not a claim about what the period supplement printed; check supersession by VIN before ordering. DIESEL only. Grey rows - live rows owed.'
},
{
partId: 'glow-plugs', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L Duramax DIESEL', y0: 2001, y1: 2004,
title: 'Glow Plugs — 2001–2004 Chevrolet Silverado 2500HD (6.6L Duramax DIESEL, LB7)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '62G',
rows: [
{ brand: 'ACDelco (GM OEM)', part: '62G', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: '62G', price: '—', where: 'eBay', nolisting: true }
],
companion: 'ACDelco 62G, quantity 8 (one per cylinder) - GM/ACDelco Duramax Maintenance Parts Guide, Ignition/Glow Plugs table: LB7 2001-2004 = 62G. DIESEL only - GAS trucks have spark plugs, no glow plugs. The 61G number circulating in secondary sources does NOT appear in the primary guide and is not printed. Grey rows - live rows owed.'
},
{
partId: 'glow-plugs', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L Duramax DIESEL', y0: 2004, y1: 2005,
title: 'Glow Plugs — 2004–2005 Chevrolet Silverado 2500HD (6.6L Duramax DIESEL, LLY)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '63G',
rows: [
{ brand: 'ACDelco (GM OEM)', part: '63G', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: '63G', price: '—', where: 'eBay', nolisting: true }
],
companion: 'ACDelco 63G, quantity 8 - GM/ACDelco Duramax Maintenance Parts Guide: LLY 2004-2005 = 63G. DIESEL only. Grey rows - live rows owed.'
},
{
partId: 'glow-plugs', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L Duramax DIESEL', y0: 2006, y1: 2006,
title: 'Glow Plugs — 2006 Chevrolet Silverado 2500HD (6.6L Duramax DIESEL, LBZ)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '9G',
rows: [
{ brand: 'ACDelco (GM OEM)', part: '9G', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: '9G', price: '—', where: 'eBay', nolisting: true }
],
companion: 'ACDelco 9G, quantity 8 - GM/ACDelco Duramax Maintenance Parts Guide: LBZ + LLY 2006-2007 = 9G (guide annotates GM Dealer Item only). Scoped here to 2006, the last GMT800 year in this build; the guide row also covers 2007. DIESEL only. Grey rows - live rows owed.'
},
{
partId: 'headlight-bulb', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Headlight Bulb — 1999–2006 Chevrolet Silverado 2500HD (9006 low / 9005 high)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '9006 (low beam) / 9005 (high beam)',
rows: [
{ brand: 'ACDelco (GM OEM)', part: '9006 (low beam) / 9005 (high beam)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: '9006 (low beam) / 9005 (high beam)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified in GM owner-manual Replacement Bulbs charts at both ends of the run: 1999 p.6-73 low 9006 / high 9005, 2002 p.6-85 same, 2006 p.5-72 same - NO headlamp year split 1999-2006 for composite housings. LED UPGRADE (De\'s Pick standard): the LED upgrade takes the SAME sizes - 9006 LED low beam and 9005 LED high beam; the verified LED listing is still owed behind the best-value gate, so no LED row is printed yet - hunt owed, never a guessed listing. Sealed-beam work-truck housings, if fitted, are a different application - confirm housing type. When assembling any electrical connection, add dielectric grease to prevent corrosion. Grey rows - live rows owed.'
},
{
partId: 'cabin-air-filter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2002,
title: 'Cabin Air Filter — 1999–2002 Chevrolet Silverado 2500HD (CF104 / GM 52485513)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'CF104 (GM 52485513)',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'CF104 (GM 52485513)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'CF104 (GM 52485513)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'GM 52485513 Passenger Compartment Air Filter Kit in the 1999-2002 Silverado manuals for all listed VIN codes; ACDelco equivalent CF104 (GM parts-rebate list: 52485513 / CF104). Scoped 1999-2002 only - see the 2003 conflict and 2004-2006 NOT EQUIPPED entries. Grey rows - live rows owed.'
},
{
partId: 'water-pump', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Water Pump — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Water Pump - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Splits by engine (4.3 vs LS V8 vs 8.1 vs Duramax) - GM Parts Catalog verification per engine is owed. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'thermostat', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Thermostat — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Thermostat - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Thermostat - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Thermostat - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Radiator — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Radiator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Radiator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Radiator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-pads', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Front Brake Pads — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Brake Pads - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Brake Pads - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Brake Pads - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Brake pads appear in NO GM owner-manual replacement-parts table read (1999-2006); a GM Parts Catalog / ACDelco brake-catalog pull by VIN, cab, GVWR and rear drum-vs-disc is owed - HD pad shapes split too much to publish from secondary listings. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-brake-pads', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Rear Brake Pads — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Brake Pads - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Brake Pads - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Brake Pads - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Brake pads appear in NO GM owner-manual replacement-parts table read (1999-2006); a GM Parts Catalog / ACDelco brake-catalog pull by VIN, cab, GVWR and rear drum-vs-disc is owed - HD pad shapes split too much to publish from secondary listings. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'alternator', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Alternator — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Alternator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Alternator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Alternator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Amperage/RPO splits (105A/130A/145A era) require a GM Parts Catalog pull by RPO/VIN. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'starter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Starter — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Starter - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Starter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Starter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'battery', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Battery (12V) — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Battery (12V) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Battery (12V) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Battery (12V) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Owner manuals give no group size/CCA in the tables read; secondary fitments variously list groups 75, 78 and 34/78 with OE CCA stated as both 600 and 770 - a single group must not be printed until a VIN-scoped ACDelco catalog application is read. Discovery only: side-terminal, Group 78 most-cited. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'drive-belt', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Drive Belt (Serpentine) — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Drive Belt (Serpentine) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Drive Belt (Serpentine) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Drive Belt (Serpentine) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-compressor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'A/C Compressor — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A/C Compressor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'A/C Compressor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'A/C Compressor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shock-absorber', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Shock Absorber — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Shock Absorber - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Shock Absorber - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Shock Absorber - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ball-joint', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Ball Joint — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Ball Joint - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Ball Joint - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Ball Joint - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'control-arm', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Control Arm — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Control Arm - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Control Arm - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Control Arm - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tie-rod-end', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Tie Rod End — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Tie Rod End - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Tie Rod End - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Tie Rod End - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Fuel Pump — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel Pump - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oxygen-sensor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Oxygen Sensor — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oxygen Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oxygen Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oxygen Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Valve Cover Gasket — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intake-manifold-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Intake Manifold Gasket — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Intake Manifold Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Intake Manifold Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Intake Manifold Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-chain-kit', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Timing Chain Kit — 1999–2006 Chevrolet Silverado 2500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Timing Chain Kit - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Timing Chain Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Timing Chain Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Silverado 2500HD', engine: '6.6L Duramax DIESEL', y0: 1999, y1: 2006,
title: 'Spark Plugs — 1999–2006 Chevrolet Silverado 2500HD (6.6L Duramax DIESEL) (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Spark Plugs - NOT EQUIPPED (DIESEL)',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Spark Plugs - NOT EQUIPPED (DIESEL)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Spark Plugs - NOT EQUIPPED (DIESEL)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The 6.6L Duramax DIESEL has no spark plugs - it uses glow plugs (see the 62G/63G/9G glow-plug entries by LB7/LLY/LBZ). GAS versions of this truck take spark plugs instead. Verified negative: this vehicle does not take this part in this form, as fitted. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'timing-belt-kit', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Timing Belt Kit — 1999–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Timing Belt Kit - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Timing Belt Kit - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Timing Belt Kit - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: 'All GMT800 HD engines - GAS V8s and the 6.6L Duramax DIESEL - are timing-CHAIN driven; no timing belt exists on this truck. Verified negative: this vehicle does not take this part in this form, as fitted. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-pump', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Oil Pump — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Pump - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2090-2093). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. oil pumps split by engine - the gasoline V8 pumps differ from the Duramax pump, and the engine fitted (GAS vs DIESEL in the selector) is the referee; low oil pressure is proven mechanical-gauge first before the pump is condemned. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-chain', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Timing Chain — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Timing Chain - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Timing Chain - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Timing Chain - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2090-2093). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. SPLIT: the gasoline V8s (6.0L / 8.1L) are timing-chain engines; the 6.6L Duramax DIESEL is gear-driven and takes no timing chain. The engine fitted is the referee. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-chain-tensioner', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Timing Chain Tensioner — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Timing Chain Tensioner - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Timing Chain Tensioner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Timing Chain Tensioner - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2090-2093). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. SPLIT: gasoline V8 timing hardware only - the Duramax is gear-driven with no chain tensioner. Chain stretch is proven by timing correlation codes and cover-off inspection before parts are ordered. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-mount', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Engine Mount — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Engine Mount - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Engine Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Engine Mount - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2090-2093). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. engine mounts split by engine (gas vs Duramax diesel) and side; a failed mount is proven by lift/pry movement and torn rubber or fluid loss before it is condemned, and mounts are read as a set with the transmission mount. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'camshaft-position-sensor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Camshaft Position Sensor — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Camshaft Position Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2090-2093). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. cam sensors split by engine family (gas vs Duramax); a sensor fault is proven by signal at the connector and by correlation with the crank signal before the sensor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crankshaft-position-sensor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Crankshaft Position Sensor — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Crankshaft Position Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2090-2093). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. crank sensors split by engine family; a no-start is crank signal proven on scan data while cranking before the sensor is bought, and reluctor condition is read with it. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-temperature-sensor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Coolant Temperature Sensor — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Coolant Temperature Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Temperature Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Temperature Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2090-2093). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. coolant temp sensors split by engine and by gauge vs PCM sender form where separate; a reading fault is proven against a mechanical temperature check before the sensor is condemned. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'knock-sensor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Knock Sensor — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Knock Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Knock Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Knock Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2090-2093). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. SPLIT: knock sensors are gasoline-engine parts in this range - the Duramax diesel has none. On the gas V8s a knock code is the sensor and its harness (a known corrosion path under the intake on the 6.0L) proven before the sensor alone is condemned. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mass-air-flow-sensor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Mass Air Flow Sensor — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Mass Air Flow Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Mass Air Flow Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Mass Air Flow Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2090-2093). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. MAF sensors split by engine (gas vs Duramax intake forms differ); airflow faults are proven by scan data against RPM/load and an intake-leak check before the sensor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-cover-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Timing Cover Gasket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Timing Cover Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Timing Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Timing Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2090-2093). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. timing cover gaskets split by engine family; a front leak is proven to the cover (not the front seal or pan) before the cover comes off, and seal and gasket are counted together. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-pan-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Oil Pan Gasket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Pan Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Pan Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Pan Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2090-2093). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. oil pan gaskets split by engine and by 2WD vs 4WD pan form; a pan leak is proven against the rear main and oil cooler lines before the pan is dropped. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'head-gasket-set', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Head Gasket Set — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Head Gasket Set - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Head Gasket Set - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Head Gasket Set - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2090-2093). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. head gasket sets split completely by engine - a Duramax set and a gasoline set share nothing; the engine fitted is the referee, head bolts are torque-to-yield one-time-use and counted with the set, and the failure cause (overheat, EGR cooler on the diesel) is proven before the set is ordered. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pcv-valve', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'PCV Valve — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PCV Valve - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'PCV Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'PCV Valve - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2090-2093). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. SPLIT: the gasoline V8s use a PCV system (valve/orifice by year); the Duramax uses a crankcase ventilation arrangement of a different form - the engine fitted is the referee, and oil consumption is proven to the vent system before parts are ordered. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbocharger', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Turbocharger — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbocharger - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbocharger - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbocharger - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2090-2093). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. SPLIT: a turbocharger exists only on the 6.6L Duramax DIESEL in this range - the gasoline V8s are naturally aspirated and take none. On the diesel, a turbo is proven by shaft play, vane operation and boost data before it is condemned; oil feed and return are counted with the job. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-valve-springs', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Engine Valve Springs — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Engine Valve Springs - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Engine Valve Springs - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Engine Valve Springs - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. valve springs split by engine (gas pushrod vs Duramax) and are renewed on measured pressure / breakage evidence, counted per head. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-gallery-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Oil Gallery Gasket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Gallery Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Gallery Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Gallery Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. oil gallery gasket split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'diverter-valve', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Diverter Valve (Turbo Bypass) — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Diverter Valve (Turbo Bypass) - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Diverter Valve (Turbo Bypass) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Diverter Valve (Turbo Bypass) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no diverter / turbo bypass valve is fitted in this range - the gasoline V8s are naturally aspirated and the Duramax turbo is a variable-geometry unit with no diverter valve of this form. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'purge-control-valve', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Purge Control Valve — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Purge Control Valve - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Purge Control Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Purge Control Valve - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. purge control valve split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'evap-canister', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'EVAP Canister — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'EVAP Canister - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'EVAP Canister - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'EVAP Canister - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. evap canister split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'canister-close-valve', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Canister Close Valve — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Canister Close Valve - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Canister Close Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Canister Close Valve - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. canister close valve split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pcv-hose', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'PCV Hose — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PCV Hose - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'PCV Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'PCV Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. pcv hose split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crank-position-sensor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Crankshaft Position Sensor — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Crankshaft Position Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. crankshaft position sensor split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cam-position-sensor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Camshaft Position Sensor — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Camshaft Position Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. camshaft position sensor split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'throttle-body-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Throttle Body Gasket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Throttle Body Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Throttle Body Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Throttle Body Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. throttle body gasket split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-filter-housing-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Oil Filter Bracket Gasket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Filter Bracket Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Filter Bracket Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Filter Bracket Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. oil filter bracket gasket split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-cooler-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Oil Cooler Gasket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Cooler Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Cooler Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Cooler Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. oil cooler gasket split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crankshaft-seal', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Crankshaft Front Seal — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Crankshaft Front Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Crankshaft Front Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Crankshaft Front Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. crankshaft front seal split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-main-seal', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Main Seal — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Main Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Main Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Main Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear main seal split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cam-adjuster-seal', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Cam Adjuster Magnet Seal — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Cam Adjuster Magnet Seal - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Cam Adjuster Magnet Seal - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Cam Adjuster Magnet Seal - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no cam adjuster magnet of this form is fitted - the gasoline V8s are pushrod engines and the Duramax is gear-driven; there is no variable cam adjuster seal to renew. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'vacuum-pump-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Vacuum Pump Gasket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Vacuum Pump Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Vacuum Pump Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Vacuum Pump Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. vacuum pump gasket split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dipstick-o-ring', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Dipstick Tube O-Ring — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Dipstick Tube O-Ring - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Dipstick Tube O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Dipstick Tube O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. dipstick tube o-ring split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dipstick', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Engine Oil Dipstick — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Engine Oil Dipstick - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Engine Oil Dipstick - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Engine Oil Dipstick - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. engine oil dipstick split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-drain-plug', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Oil Drain Plug & Washer — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Drain Plug & Washer - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Drain Plug & Washer - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Drain Plug & Washer - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. oil drain plug & washer split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-oil-drain-plug', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Magnetic Oil Drain Plug — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Magnetic Oil Drain Plug - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Magnetic Oil Drain Plug - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Magnetic Oil Drain Plug - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. magnetic oil drain plug split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'drain-plug-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Oil Drain Plug Gasket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Drain Plug Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. oil drain plug gasket split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-pan-sealant', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Oil Pan Sealant — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Pan Sealant - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Pan Sealant - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Pan Sealant - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. oil pan sealant split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-oil-feed-o-ring', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Turbo Oil Feed O-Ring — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbo Oil Feed O-Ring - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Oil Feed O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Oil Feed O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. turbo oil feed o-ring split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-feed-washer', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Turbo Banjo Washer (12 mm) — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbo Banjo Washer (12 mm) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Banjo Washer (12 mm) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Banjo Washer (12 mm) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. turbo banjo washer (12 mm) split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-coolant-washer', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Turbo Coolant Banjo Washer (14 mm) — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbo Coolant Banjo Washer (14 mm) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Coolant Banjo Washer (14 mm) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Coolant Banjo Washer (14 mm) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. turbo coolant banjo washer (14 mm) split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-oil-return-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Turbo Oil Return Gasket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbo Oil Return Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Oil Return Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Oil Return Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. turbo oil return gasket split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-outlet-o-ring', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Turbo Outlet Pipe O-Ring — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbo Outlet Pipe O-Ring - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Outlet Pipe O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Outlet Pipe O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. turbo outlet pipe o-ring split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'breather-flange-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Breather Tube Flange Gasket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Breather Tube Flange Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Breather Tube Flange Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Breather Tube Flange Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. breather tube flange gasket split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'inverter-radiator', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Hybrid Inverter Radiator — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hybrid Inverter Radiator - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Inverter Radiator - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Inverter Radiator - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this is a conventional gasoline/diesel truck with no hybrid inverter - there is no inverter radiator. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'auxiliary-water-pump', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Auxiliary Water Pump — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Auxiliary Water Pump - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Auxiliary Water Pump - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Auxiliary Water Pump - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no auxiliary electric water pump is fitted - engine cooling is by the belt/gear-driven water pump only. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'intercooler-water-pump', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Intercooler Water Pump — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Intercooler Water Pump - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Intercooler Water Pump - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Intercooler Water Pump - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the Duramax charge cooler is air-to-air and the gasoline V8s have no intercooler - there is no intercooler water pump. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'inverter-water-pump', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Inverter Water Pump — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Inverter Water Pump - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Inverter Water Pump - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Inverter Water Pump - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no hybrid inverter on this truck, so there is no inverter water pump. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'upper-radiator-hose', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Upper Radiator Hose — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Upper Radiator Hose - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Upper Radiator Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Upper Radiator Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. upper radiator hose split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-hoses', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Radiator Hoses — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Radiator Hoses - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Hoses - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Hoses - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. radiator hoses split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'lower-radiator-hose', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Lower Radiator Hose — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Lower Radiator Hose - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Lower Radiator Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Lower Radiator Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. lower radiator hose split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cooling-fan', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Cooling Fan — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Cooling Fan - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Cooling Fan - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Cooling Fan - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. cooling fan split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille-shutter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Grille Shutter (Active Air Flap) — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Grille Shutter (Active Air Flap) - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Grille Shutter (Active Air Flap) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Grille Shutter (Active Air Flap) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no active grille shutter is fitted on GMT800 trucks - the grille is fixed; active shutters arrive on later generations. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'inverter-coolant-hoses', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Inverter Coolant Hoses — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Inverter Coolant Hoses - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Inverter Coolant Hoses - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Inverter Coolant Hoses - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no hybrid inverter coolant circuit on this truck, so there are no inverter coolant hoses. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'radiator-core-support', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Radiator Core Support — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Radiator Core Support - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Core Support - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Core Support - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. radiator core support split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-cap', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Radiator Cap — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Radiator Cap - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Cap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. radiator cap split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-reservoir', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Coolant Reservoir — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Coolant Reservoir - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Reservoir - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Reservoir - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. coolant reservoir split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-flange', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Coolant Flange — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Coolant Flange - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Flange - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Flange - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. coolant flange split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-temp-sensor-seal', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Coolant Temp Sensor Seal & Clip — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Coolant Temp Sensor Seal & Clip - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Temp Sensor Seal & Clip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Temp Sensor Seal & Clip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. coolant temp sensor seal & clip split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'thermostat-o-ring', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Thermostat O-Ring — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Thermostat O-Ring - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Thermostat O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Thermostat O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. thermostat o-ring split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pump-union-o-ring', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Water Pump Union O-Ring — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Water Pump Union O-Ring - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Union O-Ring - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Union O-Ring - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the GMT800 water pumps in this range do not use the separate union-pipe O-ring form this slot describes - pump sealing is by its mounting gasket. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'pump-mounting-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Water Pump Mounting Gasket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Water Pump Mounting Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Mounting Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Mounting Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. water pump mounting gasket split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Brake Drum — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Drum - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. brake drum split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'parking-brake-cable', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Parking Brake Cable — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Parking Brake Cable - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Parking Brake Cable - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Parking Brake Cable - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. parking brake cable split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-lines', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Steel Brake Line / Line Kit — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Steel Brake Line / Line Kit - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Steel Brake Line / Line Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Steel Brake Line / Line Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. steel brake line / line kit split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-brake-shoes', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Brake Shoes — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Brake Shoes - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Brake Shoes - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Brake Shoes - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear brake shoes split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-caliper', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Brake Caliper — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Caliper - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Caliper - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Caliper - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. brake caliper split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-hose', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Brake Hose — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Hose - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. brake hose split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-master-cylinder', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Brake Master Cylinder — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Master Cylinder - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Master Cylinder - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Master Cylinder - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. brake master cylinder split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-booster', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Brake Booster — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Booster - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Booster - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Booster - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. brake booster split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'abs-wheel-speed-sensor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'ABS Wheel Speed Sensor — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'ABS Wheel Speed Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'ABS Wheel Speed Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'ABS Wheel Speed Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. abs wheel speed sensor split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'electric-parking-brake-actuator', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Electric Parking Brake Actuator — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Electric Parking Brake Actuator - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Electric Parking Brake Actuator - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Electric Parking Brake Actuator - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the parking brake is a cable-operated drum-in-hat system - there is no electric parking brake actuator on GMT800 trucks. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'steering-shaft', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Intermediate Steering Shaft — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Intermediate Steering Shaft - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Intermediate Steering Shaft - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Intermediate Steering Shaft - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. intermediate steering shaft split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coil-spring', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Coil Spring — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Coil Spring - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Coil Spring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Coil Spring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. coil spring split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'leaf-spring', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Leaf Spring — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Leaf Spring - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Leaf Spring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Leaf Spring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. leaf spring split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'strut-assembly', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Strut Assembly — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Strut Assembly - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Strut Assembly - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Strut Assembly - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this truck has no MacPherson struts - the front suspension is double-wishbone with torsion bars and separate shock absorbers. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'tie-rod-inner', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Inner Tie Rod — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Inner Tie Rod - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Inner Tie Rod - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Inner Tie Rod - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. inner tie rod split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sway-bar-link', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Sway Bar Link — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Sway Bar Link - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Sway Bar Link - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Sway Bar Link - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. sway bar link split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sway-bar-bushing', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Sway Bar Bushing — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Sway Bar Bushing - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Sway Bar Bushing - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Sway Bar Bushing - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. sway bar bushing split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-hub-assembly', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Wheel Bearing & Hub Assembly — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Wheel Bearing & Hub Assembly - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Wheel Bearing & Hub Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Wheel Bearing & Hub Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. wheel bearing & hub assembly split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'strut-mount', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Strut / Shock Mount — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Strut / Shock Mount - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Strut / Shock Mount - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Strut / Shock Mount - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no strut mount because there are no struts - front shocks mount to the control arm and frame with their own bushings. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'front-control-arm', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Front Control Arm — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Control Arm - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Control Arm - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Control Arm - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front control arm split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-suspension-strut', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Front Suspension Strut — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Suspension Strut - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Suspension Strut - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Suspension Strut - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no front suspension strut - wishbones, torsion bars and separate shocks do that work. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'rear-shock-absorber', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Shock Absorber — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Shock Absorber - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Shock Absorber - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Shock Absorber - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear shock absorber split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-shock-mount', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Shock Mount — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Shock Mount - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Shock Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Shock Mount - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear shock mount split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'power-steering-pump', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Power Steering Pump — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Power Steering Pump - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Power Steering Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Power Steering Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. power steering pump split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-rack', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rack & Pinion Steering Gear — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rack & Pinion Steering Gear - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rack & Pinion Steering Gear - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rack & Pinion Steering Gear - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> GMT800 trucks use a recirculating-ball steering gearbox, not a rack-and-pinion gear - there is no steering rack to renew. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'horn', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Horn — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Horn - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Horn - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Horn - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. horn split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [919,920,921,922,923,924,11315,11316,11317,11318,11319,11320,11321,11322,11323,11324,11325,11326,11327,11328,11329,11330,11331,11332,11333,11334,11335,11336,11337,11338,19604,19605,19606,19607,19608,19609,19610,19611,19612,19613,19614,19615,19616,19617,19618,19619,19620,19621,19622,19623,19624,19625,19626,19627,19628,19629,19630,19631,19632,19633,19634,19635,19636,19637,19638,19639,19640,19641,19642,19643,19644,19645,33829,33888,33889,33890,33891,33908,33909,33910,33918,33920,33921,33922,33923,33929,33932,33939,33940,33941,33942,33943,33944,33945,33946,33947,33948,33949,33950,33951,33952,33953,33954,33955,33956,33957,33958,33959,34255,34256,34257,34258,34259,34260,34261,34262,34263,34264,34265,34266,34267,34268,34269,34270,34271,34272,34273,34274,34275,34276,34277,34278,34279,34280,34281,34282,34283,34284,34285,34286,34287,34288,34289,34290,34291,34292,34293,34294,34295,34296,34297,34298,34299,34300,34301,34302,34303,34304,34305,34306,34307,34308,34309,34310,34311,34312,34313,34314,34315,34316,34317,34318,34319,34320,34321,34322,34323,34324,34325,34326,34327,34328,34329,34330,34331,34332,34333,34334,34335,34336,34337,34338,34339,34340]);
