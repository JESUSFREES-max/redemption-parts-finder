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
},
{
partId: 'backup-camera', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear View Camera — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear View Camera - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear View Camera - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear View Camera - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no factory rear view camera on GMT800 trucks of this era - the camera systems arrived on the next generation, so there is no factory camera to buy for this slot; an aftermarket camera is an accessory choice, not this entry. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'park-assist-sensor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Park Assist Sensor — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Park Assist Sensor - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Park Assist Sensor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Park Assist Sensor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no factory ultrasonic park-assist system on the 2001-2006 Silverado 2500HD pickup - park assist of this form was not fitted to these trucks, so there are no factory sensors to buy. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'battery-cable-set', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Battery Cables — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Battery Cables - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Battery Cables - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Battery Cables - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. battery cables split by engine and by side/position - the DIESEL trucks carry dual batteries with a crossover cable set that is completely different from the single-battery GAS set, and corroded ends inside the insulation are the classic no-crank proof: voltage-drop test under load before condemning a starter. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ignition-switch', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Ignition Switch — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Ignition Switch - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Ignition Switch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Ignition Switch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the ignition switch (electrical section, in the column) splits across the run; a no-crank or a dash that dies with key movement is the switch, its connector and the lock cylinder proven separately - the electrical switch and the mechanical cylinder are two different parts. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-lock-actuator', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Door Lock Actuator — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Door Lock Actuator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Door Lock Actuator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Door Lock Actuator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. lock actuators split by door (front/rear, left/right) and cab form; a lazy or dead lock is power at the actuator proven before the actuator is condemned, and the latch and actuator are serviced together on these doors. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuses-relays', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Fuses & Relays — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuses & Relays - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuses & Relays - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuses & Relays - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. fuse and relay calls are read from the underhood and dash fuse-block covers fitted to the truck - ratings and relay positions differ by engine and year, so the cover fitted is the referee and no rating is printed here from memory. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'electrical-connector', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Electrical Connector / Housing — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Electrical Connector / Housing - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Electrical Connector / Housing - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Electrical Connector / Housing - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. connector housings and terminals are matched by cavity count, keying and the connector fitted - a melted or green terminal is the connector and its seal proven together, and the repair is a sealed connector/terminal form, never a twisted splice. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ground-strap', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Ground Strap — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Ground Strap - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Ground Strap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Ground Strap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. ground straps split by location (engine-to-frame, cab, battery) and the strap is judged by voltage-drop under load, not looks - a shiny strap can still drop a volt; clean, tight and drop-tested is the standard. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ignition-coils', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Ignition Coils — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Ignition Coils - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Ignition Coils - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Ignition Coils - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. GAS engines only: the 6.0L and 8.1L use coil-near-plug ignition (one coil per cylinder, coils split by form across the run). The 6.6L Duramax DIESEL has no ignition coils at all - it is compression ignition. A misfire is the coil, plug and wire proven by swapping cylinders before parts are bought. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spark-plug-wires', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Spark Plug Wire Set — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Spark Plug Wire Set - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Spark Plug Wire Set - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Spark Plug Wire Set - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. GAS engines only: the coil-near-plug leads are short and split by engine/coil form. The Duramax DIESEL has no spark plug wires. A lead is judged by resistance and by a misfire that moves with the lead, never by age alone. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'distributor-cap-rotor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Distributor Cap & Rotor — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Distributor Cap & Rotor - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Distributor Cap & Rotor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Distributor Cap & Rotor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no distributor on this vehicle - GAS engines use coil-near-plug ignition driven from the crank/cam sensors, and the DIESEL has no ignition distributor either, so there is no cap or rotor to buy. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'ignition-control-module', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Ignition Control Module — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Ignition Control Module - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Ignition Control Module - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Ignition Control Module - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no separate ignition control module of this form on this vehicle - coil control lives in the powertrain control module and the coils themselves on GAS engines, and the DIESEL has no ignition module, so there is no standalone module to buy for this slot. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-injector', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Fuel Injector — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel Injector - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Injector - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Injector - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. injectors are completely different by engine: GAS engines use port fuel injectors in the intake rails, while the Duramax DIESEL uses high-pressure common-rail injectors (LB7 injectors sit under the valve covers - the known service-heavy form). An injector is proven by balance/flow and electrical tests for its engine before it is condemned. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pressure-regulator', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Fuel Pressure Regulator — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel Pressure Regulator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Pressure Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Pressure Regulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the regulator form splits by engine and year: GAS trucks regulate at the rail/regulator form fitted for that year (later GAS forms moved regulation into the fuel module), and the DIESEL regulates rail pressure in the high-pressure system - the engine and year fitted are the referee, and pressure is measured before any regulator is bought. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'throttle-body', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Throttle Body — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Throttle Body - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Throttle Body - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Throttle Body - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. GAS engines only in this form: the throttle body splits by cable vs electronic throttle across the run. The Duramax DIESEL has no throttle body of this kind (air is unthrottled; any intake air valve fitted is a different part) - the engine fitted is the referee. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'maf-sensor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Mass Air Flow (MAF) Sensor — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Mass Air Flow (MAF) Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Mass Air Flow (MAF) Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Mass Air Flow (MAF) Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the MAF sensor splits by engine and intake form; a MAF fault is the sensor reading, the intake leaks and the wiring proven together - a dirty sensor is cleaned and retested before it is replaced. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-level-sending-unit', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Fuel Level Sending Unit — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel Level Sending Unit - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Level Sending Unit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Level Sending Unit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the level sender is part of the in-tank fuel module form and splits by tank/cab/bed form; a lying gauge is the sender, its ground and the cluster proven in that order before the tank is dropped. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'high-pressure-fuel-pump', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'High-Pressure Fuel Pump — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'High-Pressure Fuel Pump - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'High-Pressure Fuel Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'High-Pressure Fuel Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. split by engine in kind, not just number: GAS engines in this range are port-injected and have NO gasoline-direct-injection high-pressure pump (they are fed by the in-tank pump - the fuel-pump entry). The Duramax DIESEL does use a high-pressure injection pump (CP3 form) feeding the common rail - a completely different part. The engine fitted is the referee; no number is printed unverified for either. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cam-follower', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'HPFP Cam Follower — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'HPFP Cam Follower - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'HPFP Cam Follower - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'HPFP Cam Follower - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no gasoline-direct-injection high-pressure pump and therefore no HPFP cam follower on this vehicle - GAS engines are port-injected, and the DIESEL high-pressure pump is not driven by a follower of this form, so there is no follower to buy. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'injector-seal-kit', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Fuel Injector Seal Kit — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel Injector Seal Kit - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Injector Seal Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Injector Seal Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. seal kits split by engine in kind: GAS port injectors seal with O-rings renewed every time an injector is pulled (a reused seal is a vacuum leak and a fire risk), while Duramax DIESEL injectors seal with copper washers/O-rings of their own form - the engine fitted is the referee. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hpfp-seal', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'HPFP Mounting Seal — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'HPFP Mounting Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'HPFP Mounting Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'HPFP Mounting Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. held rather than called not-equipped, because the seal story splits by engine: GAS engines have no GDI high-pressure pump or mounting seal, while the Duramax DIESEL high-pressure pump mounts and seals in its own form in the valley - the engine fitted is the referee and no seal number is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Fuel Pump Flange Seal — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the in-tank fuel module seals to the tank with a flange/O-ring seal that is renewed every time the module comes out - a reused seal is an EVAP leak and a fuel smell; the seal form splits by tank form fitted. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-hanger', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Exhaust Hanger / Insulator — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Exhaust Hanger / Insulator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Exhaust Hanger / Insulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Exhaust Hanger / Insulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. exhaust hangers/insulators split by position and exhaust form (GAS vs DIESEL systems route differently); a torn insulator lets the system knock and stress the manifold joints, so hangers are proven with any exhaust leak hunt. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oxygen-sensor-upstream', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Oxygen Sensor - Upstream (Air/Fuel) — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oxygen Sensor - Upstream (Air/Fuel) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oxygen Sensor - Upstream (Air/Fuel) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oxygen Sensor - Upstream (Air/Fuel) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. GAS engines only: upstream sensors sit in the manifolds/Y-pipe before the catalysts and split by bank and engine. The 2001-2006 Duramax DIESEL in this range has no oxygen sensors (pre-DPF/SCR era). A sensor is proven by its switching/lazy pattern and heater circuit before it is replaced. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oxygen-sensor-downstream', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Oxygen Sensor - Downstream — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oxygen Sensor - Downstream - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oxygen Sensor - Downstream - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oxygen Sensor - Downstream - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. GAS engines only: downstream sensors sit after the catalysts and monitor catalyst efficiency, split by bank. The Duramax DIESEL in this range has no downstream oxygen sensor. A catalyst code is the sensor pattern and the catalyst proven together, never the sensor alone on a guess. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'muffler', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Muffler — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Muffler - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Muffler - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Muffler - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mufflers split by engine and exhaust form - GAS and DIESEL systems differ in pipe size and muffler form, and cab/bed length changes the pipe run; a muffler is judged by rust-through and internal baffle rattle, and the hangers are counted with the job. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-manifold', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Exhaust Manifold — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Exhaust Manifold - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Exhaust Manifold - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Exhaust Manifold - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. manifolds are completely different by engine: GAS cast manifolds (broken rear bolts are the known GMT800 fault - the leak tick is the bolt/manifold proven before the gasket alone) and Duramax DIESEL manifolds in their own form; side (left/right) splits apply on every engine. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-pipe', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Exhaust Pipe / Resonator — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Exhaust Pipe / Resonator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Exhaust Pipe / Resonator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Exhaust Pipe / Resonator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. pipes split by engine, cab/bed length and side of the system they serve; GAS and DIESEL pipe sizes differ, and a pipe section is matched to the form fitted - the truck measured is the referee. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'egr-valve', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'EGR Valve — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'EGR Valve - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'EGR Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'EGR Valve - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. EGR fitment splits by engine and emissions form: Duramax trucks and some GAS/emissions forms carry EGR of different designs, and other GAS forms have none - the emissions label and the engine fitted are the referee, and a flow fault is the valve, cooler/passages and control proven together. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-manifold-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Exhaust Manifold Gasket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Exhaust Manifold Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Exhaust Manifold Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Exhaust Manifold Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. gaskets split by engine and side - GAS manifold gaskets and Duramax DIESEL manifold/up-pipe gaskets are different forms; broken GAS manifold bolts are extracted and renewed with the gasket, never clamped over. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-outlet-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Turbo-to-Catalyst Gasket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbo-to-Catalyst Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbo-to-Catalyst Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbo-to-Catalyst Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. split by engine in kind: GAS engines have no turbocharger and no such gasket (their manifold-to-pipe joint is the exhaust-manifold-gasket entry). The Duramax DIESEL turbo exhaust outlet/downpipe joint seals in its own form - the engine fitted is the referee and no number is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'flywheel-flexplate', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Flywheel / Flexplate — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Flywheel / Flexplate - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Flywheel / Flexplate - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Flywheel / Flexplate - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the rotating plate splits by transmission and engine: manual trucks take a flywheel (dual-mass forms on some DIESEL manuals), automatic trucks take a flexplate, and GAS vs DIESEL plates are not interchangeable - ring-gear teeth are counted/inspected with any starter fault. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'driveshaft', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Driveshaft / Prop Shaft — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Driveshaft / Prop Shaft - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Driveshaft / Prop Shaft - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Driveshaft / Prop Shaft - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. driveshafts split by drive (2WD/4WD front and rear shafts), cab/bed length and engine; a vibration is the U-joints, carrier bearing (two-piece shafts) and the shaft itself proven in that order before a shaft is bought. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cv-axle', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'CV Axle — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'CV Axle - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'CV Axle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'CV Axle - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. 4WD trucks only in this slot: the front drive uses CV half-shafts that split by side; 2WD trucks have no front CV axles. A clicking/torn-boot shaft is the boot, joint and the shaft proven together - the side fitted is the referee. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'half-shaft-drive-axle', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Half Shaft / Drive Axle — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Half Shaft / Drive Axle - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Half Shaft / Drive Axle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Half Shaft / Drive Axle - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this is the same buy as the cv-axle entry on 4WD trucks (the front half-shaft IS the CV drive axle) - the entries are kept together so no one buys the same shaft twice; 2WD trucks have none. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'clutch-kit', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Clutch Kit — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Clutch Kit - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Clutch Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Clutch Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. manual-transmission trucks only: clutch kits split by engine and gearbox (the DIESEL manual form is the heavy form), and the kit is the disc, pressure plate and release bearing bought together with the flywheel surface judged at the same teardown. Automatic trucks have no clutch kit. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-filter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Transmission Filter — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Transmission Filter - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Filter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Filter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. automatic-transmission filters split by gearbox and pan form (shallow vs deep pan forms differ on these automatics); the filter and pan gasket are renewed together at a fluid service, and the gearbox fitted is the referee. Manual gearboxes have no such filter. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-transmission-drain-plug', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Magnetic Transmission Drain Plug — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Magnetic Transmission Drain Plug - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. held: a magnetic drain plug is only a buy where the transmission/pan form fitted actually carries a drain plug of a known thread - many GMT800 automatic pans have no drain plug at all, so the pan form fitted is proven before any plug is listed, and no thread size is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-differential-drain-plug', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Magnetic Differential Drain Plug — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Magnetic Differential Drain Plug - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Magnetic Differential Drain Plug - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Magnetic Differential Drain Plug - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. held: axle drain/fill plug forms split by axle fitted (front vs rear, axle size), and a magnetic plug is listed only for the axle/plug thread actually fitted - the axle fitted is the referee and no thread size is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-dipstick', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Transmission Dipstick — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Transmission Dipstick - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Dipstick - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Dipstick - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. automatic trucks in this range carry a transmission dipstick and tube (the stick is matched to the gearbox/pan form); manual-gearbox trucks check level at the fill plug and have no dipstick - the gearbox fitted is the referee. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'torque-converter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Torque Converter — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Torque Converter - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Torque Converter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Torque Converter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. converters split by gearbox and engine - GAS and DIESEL converters have different stall and lockup forms and are not interchangeable; a converter is proven by shudder/lockup tests and fluid condition before the transmission is condemned, and it is never bought on a code alone. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'complete-transmission', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Complete Transmission — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Complete Transmission - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Complete Transmission - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Complete Transmission - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a complete transmission is matched by gearbox model, engine, drive and year - GAS and DIESEL automatics and the manual gearboxes are all different units; the unit tag and the truck are the referee, and this entry is the record slot, not a casual buy. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'u-joint', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Universal Joint (U-Joint) — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Universal Joint (U-Joint) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Universal Joint (U-Joint) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Universal Joint (U-Joint) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. U-joints split by shaft position and joint series/size, which differ by drive, cab/bed and engine; a joint is judged by play and rust dust at the caps, and joints on one shaft are renewed together with the carrier bearing judged at the same time. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'differential-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Differential Fluid — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Differential Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Differential Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Differential Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the differential fluid call splits by front vs rear axle and by locker form - the axle-specific entries carry the specific calls; this entry is the umbrella record and the axle fitted is the referee. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-differential-fluid-lsd', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Differential Fluid - LSD — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Differential Fluid - LSD - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Differential Fluid - LSD - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Differential Fluid - LSD - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a true clutch-type limited-slip was not the standard GMT800 rear axle - most trucks carry the G80 automatic locker, serviced with the standard rear-axle fluid and NO friction modifier; if a clutch LSD is actually fitted, its fluid call is read from that unit record, never assumed. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-transaxle-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Transaxle / e-Motor Fluid — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Transaxle / e-Motor Fluid - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Transaxle / e-Motor Fluid - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Transaxle / e-Motor Fluid - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this vehicle has no transaxle and no e-motor - it is a front-engine rear-drive/4WD truck with a separate transmission, transfer case and axles, each with its own fluid entry. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'front-axle-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Front Axle Fluid — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Axle Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this is the same service point as the front-differential-fluid entry on 4WD trucks (the front axle IS the front differential housing) - 2WD trucks have no front axle fluid; the entries are kept together so no one buys the same fluid twice. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Axle Fluid — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this is the same service point as the rear-differential-fluid entry (the rear axle IS the rear differential housing); the entries are kept together so no one buys the same fluid twice - spec and locker notes are on the differential entry. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'e-LSD Fluid — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'e-LSD Fluid - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'e-LSD Fluid - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'e-LSD Fluid - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this vehicle has no electronic limited-slip differential and no e-LSD fluid - the rear locker fitted to these trucks (where fitted) is a mechanical automatic locker serviced with the standard rear-axle fluid. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'transmission-mount', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Transmission Mount — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Transmission Mount - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Mount - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mounts split by gearbox, drive and engine; a clunk on throttle on/off or a vibration under load is the mount rubber and the crossmember proven together, and engine mounts are judged at the same visit. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shift-cable', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Shift Cable — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Shift Cable - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Shift Cable - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Shift Cable - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. automatic column-shift cables split across the run (manual trucks use linkage/shifter forms of their own); a no-start in gear or a pointer that lies is the cable adjustment and its clips proven before the cable is condemned. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-axle-seal', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Transmission Axle Seal (Front Diff) — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Transmission Axle Seal (Front Diff) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Axle Seal (Front Diff) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Axle Seal (Front Diff) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. on 4WD trucks the front differential input/output seals live where the CV shafts and pinion meet the housing - seals split by position, and a seal is renewed with the shaft/flange surface judged at the same teardown; the seal fitted is the referee. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-output-seal', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Transmission Output Shaft Seal — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Transmission Output Shaft Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Output Shaft Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Output Shaft Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. output seals split by gearbox and drive (2WD tailshaft vs 4WD transfer-case mating form); a rear leak is the seal and the yoke/flange surface and vent proven together - a grooved yoke defeats a new seal. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-pump-seal', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Transmission Front Pump Seal — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Transmission Front Pump Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Front Pump Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Front Pump Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the front pump seal is the torque-converter-hub seal - it is renewed whenever the transmission is out for converter or pump work, and a front leak is the seal, the converter hub and the pump bushing proven together, never the seal alone on hope. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-support-strut', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Hood Support Strut — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hood Support Strut - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hood Support Strut - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hood Support Strut - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no gas hood strut on this vehicle - the GMT800 hood is held by its hinge springs/prop form as built, so there is no strut to buy; a hood that will not stay up is the hinge springs proven, not a strut. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-drain-plug-gasket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Oil Drain Plug Gasket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Drain Plug Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this is the same service point as the drain-plug-gasket entry (the plug washer/seal for the engine fitted - GAS and Duramax pans take different plug forms) - the entries are kept together so no one buys the same gasket twice, and the washer is renewed at every oil change. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-cabin-air-filter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Cabin Air Filter — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Cabin Air Filter - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Cabin Air Filter - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Cabin Air Filter - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no rear cabin air filter on this vehicle - GMT800 cabin filtration, where fitted at all, is a front HVAC form only; that is the cabin-air-filter entry. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'ev-system-coolant', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'EV System Coolant — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'EV System Coolant - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'EV System Coolant - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'EV System Coolant - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this vehicle has no electric-vehicle system and no EV coolant circuit - it is a gasoline/diesel truck with one engine cooling system; that coolant is the coolant-antifreeze entry. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid-manual', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Manual Transmission Fluid — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Manual Transmission Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Manual Transmission Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Manual Transmission Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. manual-gearbox trucks take the synchromesh fluid specified for the gearbox fitted - the manual gearboxes in this range do NOT share one fluid call, so the gearbox fitted is the referee; automatics take their own ATF entry, never this one. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Reduction Gear Fluid — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Reduction Gear Fluid - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Reduction Gear Fluid - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Reduction Gear Fluid - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this vehicle has no reduction gearbox of the EV/hybrid kind - the low-range reduction on 4WD trucks lives in the transfer case and is serviced with the transfer-case fluid entry. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'clutch-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Clutch Fluid — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Clutch Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Clutch Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Clutch Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. manual trucks only: the hydraulic clutch fluid is DOT 3 brake fluid in its own reservoir form (DOT 4 is the preferred upgrade per the house one-way rule - never DOT 3 where DOT 4 is specified in reverse); a sinking pedal is the master, slave and fluid proven in that order. Automatic trucks have no clutch fluid. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-reservoir', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Washer Reservoir — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Washer Reservoir - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Washer Reservoir - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Washer Reservoir - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the reservoir splits by form across the run; a cracked bottle is renewed whole - sealants do not hold on this plastic - and the pump and level sensor grommets are renewed with it. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'liftgate-support-strut', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Liftgate Support Strut — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Liftgate Support Strut - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Liftgate Support Strut - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Liftgate Support Strut - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this vehicle has no liftgate and no liftgate strut - it is a pickup with a tailgate; tailgate assist, where seen, is an accessory torsion form, not a factory gas strut for this slot. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'water-pump-drive-belt', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Water Pump Drive Belt — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Water Pump Drive Belt - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Drive Belt - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Drive Belt - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no separate water-pump drive belt on this vehicle - the single serpentine belt drives the pump along with the other accessories (DIESEL forms add their own accessory drive arrangement, still no separate pump belt); that belt is the serpentine-belt entry. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'belt-tensioner', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Belt Tensioner — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Belt Tensioner - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Belt Tensioner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Belt Tensioner - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. tensioners split by engine - GAS serpentine tensioners and the Duramax DIESEL accessory-drive tensioner forms differ; a chirp or a wandering belt is the tensioner spring, its pulley and the belt proven together, and a weak tensioner is never shimmed. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'drive-belt-tensioner', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Drive Belt Tensioner — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Drive Belt Tensioner - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Drive Belt Tensioner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Drive Belt Tensioner - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this is the same buy as the belt-tensioner entry on this truck (one accessory-drive tensioner system per engine) - the entries are kept together so no one buys the same tensioner twice; form splits by engine fitted. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'idler-pulley', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Idler Pulley — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Idler Pulley - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Idler Pulley - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Idler Pulley - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. idler pulleys split by engine and by position on the drive; a noisy pulley is proven by spin/belt-off testing cylinder by cylinder of the drive - pulleys, tensioner and belt are judged as one system. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-hose', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Heater Hose — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Heater Hose - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Heater Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Heater Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. heater hoses split by inlet vs outlet and by engine - the plastic quick-connect tees/connectors are the known brittle point on these trucks, and DIESEL heater plumbing routes in its own form; hoses and connectors are proven together and renewed in pairs where age is even. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'vacuum-hose', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Vacuum Hose — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Vacuum Hose - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Vacuum Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Vacuum Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. vacuum hose is matched by inside diameter and duty from the hose fitted - GAS engines carry the vacuum network (brake boost on vacuum-booster forms, HVAC and emissions), while hydroboost/DIESEL trucks carry far less; the hose fitted is measured, never guessed. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'interior-light-bulb', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Interior Light Bulbs — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Interior Light Bulbs - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Interior Light Bulbs - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Interior Light Bulbs - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. interior bulbs split by position (dome, map, courtesy, glovebox) and the LED-everything standard applies: a verified LED upgrade in the correct bulb size is De\'s Pick once a gate-passing listing is verified - until then this slot is HELD and the stock bulb size is matched from the bulb chart for the position fitted. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headlight-assembly', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Headlight Assembly — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Headlight Assembly - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Headlight Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Headlight Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. headlight assemblies split by side and by 2001-2002 vs 2003-2006 facelift form (the later trucks split the lamp and park/turn lamp differently); a hazed lens is polished or the assembly renewed - the assembly form fitted is the referee. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tail-light-assembly', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Tail Light Assembly — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Tail Light Assembly - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Tail Light Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Tail Light Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. tail assemblies split by side and by bed form; a dead lamp is the bulb, socket and ground proven before the assembly is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turn-signal-bulb', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Turn Signal Bulb — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turn Signal Bulb - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turn Signal Bulb - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turn Signal Bulb - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. turn-signal bulbs split by front vs rear position and by the lamp form fitted (2001-2002 vs 2003-2006 facelift lamps differ). The LED-everything standard applies: a verified LED upgrade in the correct bulb size is De\'s Pick once a gate-passing listing is verified - until then this slot is HELD and the stock bulb size is matched from the bulb chart for the position fitted. An LED swap on a signal position can hyperflash - an LED-rated flasher or load resistors are the fix, stated here factually, never as a scare. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-light-bulb', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Brake Light Bulb — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Light Bulb - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Light Bulb - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Light Bulb - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. brake bulbs live in the tail-lamp assemblies and split by side/form; a dead brake light is the bulb, socket, ground and the brake switch proven in that order before parts are bought. The LED-everything standard applies: a verified LED upgrade in the correct bulb size is De\'s Pick once a gate-passing listing is verified - until then this slot is HELD and the stock bulb size is matched from the bulb chart for the position fitted. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fog-light', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Fog Light — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fog Light - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fog Light - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fog Light - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. fog lamps were a factory option form on these trucks, not universal fitment - trucks without the option have no lamp to buy for this slot; where fitted, the lamp and bulb split by the bumper/lamp form, and a dead lamp is power and ground at the lamp proven first. The LED-everything standard applies: a verified LED upgrade in the correct bulb size is De\'s Pick once a gate-passing listing is verified - until then this slot is HELD and the stock bulb size is matched from the bulb chart for the position fitted. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'license-plate-bulb', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'License Plate Bulb — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'License Plate Bulb - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'License Plate Bulb - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'License Plate Bulb - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the plate lamp sits in the rear bumper step pad area and splits by bumper form; a dead plate light is the bulb and its socket corrosion proven together - the socket is the usual failure, not the bulb alone. The LED-everything standard applies: a verified LED upgrade in the correct bulb size is De\'s Pick once a gate-passing listing is verified - until then this slot is HELD and the stock bulb size is matched from the bulb chart for the position fitted. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-arm', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Wiper Arm — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Wiper Arm - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Wiper Arm - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Wiper Arm - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. wiper arms split by side and by the spline/hook form fitted; a chattering or lifting blade is the arm spring tension and the blade proven together before an arm is bought. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-blades', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Wiper Blades — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Wiper Blades - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Wiper Blades - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Wiper Blades - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this is the umbrella blade slot for this truck - the front-blades entry carries the front pair call; blade length is matched to the arm fitted, never guessed from another truck. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-blades-front', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Front Wiper Blades — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Wiper Blades - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Wiper Blades - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Wiper Blades - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front blades are bought as a matched pair in the length fitted to this truck\'s arms; a streak is the blade, the arm tension and a dirty or pitted windshield proven in that order. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-blades-rear', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Wiper Blade — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Wiper Blade - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Wiper Blade - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Wiper Blade - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no rear wiper on this vehicle - it is a pickup with a fixed rear window in the cab, so there is no rear blade, arm or motor to buy for this slot. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'wiper-motor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Wiper Motor — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Wiper Motor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Wiper Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Wiper Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the wiper motor splits across the run; a dead wiper is the motor, its park switch, the linkage and power/ground proven in that order - a seized linkage kills motors, so both are judged together. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-linkage', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Wiper Linkage — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Wiper Linkage - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Wiper Linkage - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Wiper Linkage - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the linkage (transmission) splits across the run and wears at its bushings - a blade that parks wrong or clunks is the linkage bushings and the motor proven together. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Windshield Washer Pump — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the washer pump sits in the reservoir and splits by form; a silent pump is power at the pump proven before it is condemned, and the reservoir grommet is renewed with it. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'windshield', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Windshield — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Windshield - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Windshield - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Windshield - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. windshields split by the options bonded into the glass form fitted (antenna/shade band forms differ); glass is matched to the truck in person by the glass shop\'s own catalog against the VIN - no glass number is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-mirror', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Side Mirror — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Side Mirror - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Side Mirror - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Side Mirror - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mirrors split heavily on these trucks: manual vs power, heated, turn-signal, and the extendable camper/tow mirror forms, by side - the mirror fitted is the referee, and a dead power function is power at the door jamb boot proven first. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'key-fob', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Key Fob / Smart Key — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Key Fob / Smart Key - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Key Fob / Smart Key - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Key Fob / Smart Key - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. these trucks use a keyless-entry fob (not a smart key) that splits by the receiver/option form fitted; a dead fob is its battery, its programming and the receiver proven in that order, and a replacement fob must be programmed to the truck. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'iccu', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'ICCU (Integrated Charging Control Unit) — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no ICCU on this vehicle - that is a Hyundai/Kia EV charge-control unit; this truck is a gasoline/diesel pickup with a conventional alternator charging system, so there is no such unit to buy. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'battery-terminal-ends', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Battery Terminal Ends — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Battery Terminal Ends - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Battery Terminal Ends - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Battery Terminal Ends - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. terminal ends split by cable and position, and DIESEL trucks carry dual batteries with more ends in the set; a corroded end is cut back to clean copper and a proper end crimped/sealed - a bolt-on clamp over rot is a comeback, not a repair. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hybrid-battery-pack', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Hybrid Battery Pack — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hybrid Battery Pack - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Battery Pack - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Battery Pack - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no hybrid battery pack on this vehicle - the 2001-2006 Silverado 2500HD was never built as a hybrid in this range (the later mild-hybrid was a 1500 form), so there is no pack to buy. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'hybrid-battery-fan', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Hybrid Battery Cooling Fan — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hybrid Battery Cooling Fan - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Battery Cooling Fan - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Battery Cooling Fan - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no hybrid battery and therefore no hybrid battery cooling fan on this vehicle - see the hybrid-battery-pack entry. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'hybrid-battery-fan-filter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Hybrid Battery Fan Filter — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hybrid Battery Fan Filter - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Battery Fan Filter - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Battery Fan Filter - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no hybrid battery fan and no fan filter on this vehicle - see the hybrid-battery-pack entry. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'battery-charger', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Battery Charger / Maintainer — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Battery Charger / Maintainer - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Battery Charger / Maintainer - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Battery Charger / Maintainer - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a charger/maintainer is an accessory buy, not a fitted part: the pick is a quality name-brand smart maintainer sized for a truck battery (dual batteries on DIESEL trucks charge as a pair or are separated per the charger maker\'s own instruction) - no no-name charger is listed, and the gate record is owed before any row goes live. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-evaporator', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'A/C Evaporator Core — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A/C Evaporator Core - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'A/C Evaporator Core - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'A/C Evaporator Core - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the evaporator splits by HVAC form (manual vs automatic climate) and sits in the dash case - it is a dash-out job, so the expansion device, seals and the heater core are judged at the same teardown, never the core alone on hope. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-expansion-valve', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'A/C Expansion Valve / Orifice Tube — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A/C Expansion Valve / Orifice Tube - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. these trucks meter refrigerant with an orifice tube form rather than a thermostatic expansion valve in most forms - the tube is cheap, lives in the liquid line, and is renewed whenever the system is opened; the form fitted is the referee. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-condenser', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'A/C Condenser — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A/C Condenser - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'A/C Condenser - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'A/C Condenser - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. condensers split by engine (the DIESEL form works around the intercooler stack) and by year; a leak is proven with dye/pressure before the condenser is condemned, and the receiver/drier is renewed with any open-system repair. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Blower Motor — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the blower motor splits by HVAC form; a dead or noisy blower is the motor, its resistor/module and the cabin filter proven in that order - a plugged filter starves and overheats motors. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-core', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Heater Core — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Heater Core - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Heater Core - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Heater Core - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the heater core splits by HVAC form and is a dash-out job on these trucks; a sweet smell or fogged glass is the core proven by pressure test, and the plastic quick-connect heater fittings are renewed with it - they are the brittle point. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blend-door-actuator', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Blend Door Actuator — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Blend Door Actuator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Blend Door Actuator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Blend Door Actuator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. actuators split by function (blend, mode, recirculation) and by HVAC form (dual-zone trucks carry more); a clicking dash or a stuck temperature is the actuator proven by its sweep, and calibration follows replacement per the service procedure. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-compressor-oil', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'A/C Compressor Oil — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A/C Compressor Oil - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'A/C Compressor Oil - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'A/C Compressor Oil - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. compressor oil is the PAG oil specified for this system in the quantity the service data states for the component replaced - oil is balanced on any compressor/condenser job, never topped by guess; the quantity call is read from the service data for the job, not printed here from memory. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-o-ring', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'A/C O-Ring (by Size) — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A/C O-Ring (by Size) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'A/C O-Ring (by Size) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'A/C O-Ring (by Size) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. A/C O-rings are matched by the size of the joint opened - every joint opened in a repair gets a new HNBR O-ring of that joint\'s size, oiled on assembly; a mixed size kit from a quality brand is the shop answer, and no single size is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-center-cap', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Wheel Center Cap — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Wheel Center Cap - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Wheel Center Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Wheel Center Cap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. center caps split by the wheel fitted (steel vs alloy forms and lug-cover styles differ); the cap is matched to the wheel on the truck, never to the model name alone. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Wheel / Rim — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. wheels split by size, material and load rating - an HD truck wheel is a load-rated part, matched by the placard size and the wheel fitted; a car-rated wheel never substitutes on a 2500HD. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tpms-sensor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'TPMS Sensor — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'TPMS Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'TPMS Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'TPMS Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. tire-pressure monitoring arrived on these trucks across this range and was not universal on 2500HD forms - whether a given truck carries sensors at all is read from the truck fitted (valve form and the dash telltale), and no sensor is listed for a truck that never had the system. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spare-tire-kit', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Spare Tire & Jack Kit — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Spare Tire & Jack Kit - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Spare Tire & Jack Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Spare Tire & Jack Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the jack and tool kit split by cab form (stowage differs); a missing kit is completed as the jack, handle/extensions and lug wrench for this truck\'s wheel form - the winch and the kit are judged together. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spare-tire', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Spare Tire — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Spare Tire - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Spare Tire - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Spare Tire - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the spare is a full-size tire on a steel wheel carried under the bed on a winch - the size matches the placard, and the winch is exercised and the spare\'s age/pressure checked at every service, because a seized winch or a flat spare is no spare at all. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-repair-kit', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Tire Repair Kit — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Tire Repair Kit - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Tire Repair Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Tire Repair Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a plug/repair kit is an accessory buy, not a fitted part: the pick is a quality name-brand kit, and a repaired tire is a temporary fix to reach a tire shop - sidewall damage is never plugged. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-mobility-kit', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Tire Mobility Kit — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Tire Mobility Kit - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Tire Mobility Kit - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Tire Mobility Kit - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no factory tire-mobility (sealant/compressor) kit on this vehicle - these trucks carry a real full-size spare tire (the spare-tire entry), so there is no mobility kit to buy for this slot. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'hood', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Hood — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hood - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hood - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hood - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the hood is a steel panel that splits by year form across the run (the 2003-2006 facelift front end differs from 2001-2002); panels are matched in person against the truck and its paint code - no panel number is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-hinges', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Hood Hinges — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hood Hinges - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hood Hinges - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hood Hinges - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hood hinges split by side and year form; a hood that sits crooked or binds is the hinges and the latch adjustment proven together before a hinge is bought. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-latch', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Hood Latch — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hood Latch - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hood Latch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hood Latch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the latch and its cable split across the run; a hood that will not latch or release is the latch, cable and striker adjustment proven in that order, and a sticking latch is serviced before it strands the hood shut. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-cover', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Front Bumper Cover — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Bumper Cover - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Bumper Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Bumper Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the front bumper on these trucks is a steel bumper with trim/valance forms rather than a full plastic cover in most forms - the valance and trim split by year and trim; the bumper form fitted is the referee and no cover is listed for a steel-bumper form that never wore one. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-cover', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Bumper Cover — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Bumper Cover - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Bumper Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Bumper Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the rear bumper is a steel step bumper form on these trucks, not a plastic cover - the step pad and trim split by form; the bumper fitted is the referee. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-reinforcement', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Front Bumper Reinforcement — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Bumper Reinforcement - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Bumper Reinforcement - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Bumper Reinforcement - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the front reinforcement is the steel bumper structure itself on these trucks and splits by year form; crash parts are matched in person against the truck - no number is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-bracket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Front Bumper Bracket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Bumper Bracket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Bumper Bracket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Bumper Bracket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. bumper brackets split by side, position and year form; brackets are matched in person against the truck at teardown - no number is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-reinforcement', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Bumper Reinforcement — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Bumper Reinforcement - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Bumper Reinforcement - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Bumper Reinforcement - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the rear reinforcement is part of the steel step-bumper structure and splits by form; crash parts are matched in person against the truck - no number is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-fender', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Front Fender — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Fender - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Fender - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Fender - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front fenders split by side and by year form (2001-2002 vs the 2003-2006 facelift front end); panels are matched in person against the truck and its paint code. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-quarter-panel', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Quarter Panel — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Quarter Panel - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Quarter Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Quarter Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. on a pickup this slot is the bed side panel - it splits by side, bed length and dually form (3500 dually bedsides differ; this 2500HD form is the single-rear-wheel bedside); panels are matched in person against the truck. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-door', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Front Door Shell — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Door Shell - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Door Shell - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Door Shell - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front door shells split by side, cab form and year; a shell is a crash/rot part matched in person against the truck - the regulator, latch and glass transfer or renew at the same job. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-door', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Door Shell — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Door Shell - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Door Shell - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Door Shell - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear doors exist on extended-cab (suicide form) and crew-cab trucks and split by cab form and side; regular-cab trucks have no rear door - the cab fitted is the referee. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-handle-exterior', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Exterior Door Handle — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Exterior Door Handle - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Exterior Door Handle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Exterior Door Handle - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. exterior handles split by door, side and finish form; a broken handle is the handle and its linkage clips proven together - the clips are renewed with it, never reused brittle. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-latch', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Door Latch — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Door Latch - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Door Latch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Door Latch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door latches split by door and cab form and carry the lock actuator story with them on these doors; a door that will not latch is the latch, striker and hinge sag proven in that order. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-hinge', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Door Hinge — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Door Hinge - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Door Hinge - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Door Hinge - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door hinges split by door and position (upper/lower) - hinge pin and bushing wear is the classic GMT800 door sag, and the pin/bushing service is proven before a whole hinge is bought. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-check', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Door Check Strap — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Door Check Strap - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Door Check Strap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Door Check Strap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door checks split by door and cab form; a door that pops or will not hold its detent is the check and its mounting proven together. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Grille — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. grilles split by year form (2001-2002 vs the 2003-2006 facelift, whose grille and lamp forms changed together) and by trim finish; the grille fitted is the referee. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'trunk-lid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Trunk Lid — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Trunk Lid - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Trunk Lid - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Trunk Lid - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no trunk lid on this vehicle - it is a pickup; the bed closes with a tailgate (the tailgate entry), so there is no trunk lid to buy. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'liftgate', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Liftgate / Hatch — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Liftgate / Hatch - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Liftgate / Hatch - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Liftgate / Hatch - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no liftgate or hatch on this vehicle - it is a pickup with a tailgate (the tailgate entry), so there is no liftgate to buy for this slot. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'tailgate', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Tailgate (Truck) — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Tailgate (Truck) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Tailgate (Truck) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Tailgate (Truck) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. tailgates split by bed form and year trim; the handle, latches, cables/straps and hinges are serviced as one system with the gate - a gate that drops is its support cables proven first, they rust inside their sleeves. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rocker-panel', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rocker Panel — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rocker Panel - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rocker Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rocker Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rocker panels split by side and cab form and are the known rust zone on these trucks; a rocker is a body-shop panel matched in person - the cab corners are judged with it, they rust as a set. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'emblems', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Emblems & Nameplates — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Emblems & Nameplates - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Emblems & Nameplates - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Emblems & Nameplates - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. emblems split by position and trim level (door, tailgate and grille badges differ); an emblem is matched to the badge fitted - no badge number is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-door', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Fuel Filler Door — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel Filler Door - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Filler Door - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Filler Door - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the filler door splits by bed form and side of the filler fitment; a door that will not stay shut is its spring/hinge proven before the door is bought. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cowl-panel', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Cowl Panel — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Cowl Panel - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Cowl Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Cowl Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the cowl panel splits by year form; a cowl is removed for wiper-linkage and HVAC intake work, its clips are renewed on refit, and leaf debris in the cowl is cleared whenever it is off. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-window-glass', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Window Glass (Backlite) — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Window Glass (Backlite) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Window Glass (Backlite) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Window Glass (Backlite) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the rear window splits by form (fixed vs sliding) and defroster fitment; glass is matched to the truck in person by the glass shop against the VIN - no glass number is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-glass', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Door Window Glass — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Door Window Glass - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Door Window Glass - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Door Window Glass - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door glass splits by door, side and cab form; glass is matched in person by the glass shop against the truck - a regulator job is when chipped glass edges and run channels are judged. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'quarter-window-glass', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Quarter Window Glass — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Quarter Window Glass - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Quarter Window Glass - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Quarter Window Glass - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. quarter glass exists on extended-cab forms (the rear door/quarter glass) and splits by cab form and side; crew and regular cabs differ - the cab fitted is the referee, and glass is matched in person. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Window Regulator — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. regulators split by door and by manual vs power form - the cable-driven power regulators on these trucks fail by frayed cable, and the regulator and motor are judged together at the same teardown. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-motor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Window Motor — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Window Motor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Window Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Window Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. window motors split by door and regulator form; a dead window is power at the door jamb boot and the switch proven before the motor is condemned - broken jamb wires are the classic false motor call. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-switch', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Power Window Switch — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Power Window Switch - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Power Window Switch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Power Window Switch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. switches split by door position and cab form (the master switch is the driver-door form); a single dead window is the switch, jamb wiring and motor proven in that order. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-mirror-glass', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Side Mirror Glass — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Side Mirror Glass - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Side Mirror Glass - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Side Mirror Glass - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mirror glass splits by side and by the mirror form fitted (heated/signal forms differ); glass alone is the buy when the housing survives - the mirror form fitted is the referee. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rearview-mirror', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Interior Rearview Mirror — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Interior Rearview Mirror - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Interior Rearview Mirror - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Interior Rearview Mirror - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the interior mirror splits by its option form (plain, compass/temperature, OnStar-button forms); a mirror that falls is its mount button adhesive proven before the mirror is condemned. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-glass', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Sunroof Glass Panel — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Sunroof Glass Panel - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Sunroof Glass Panel - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Sunroof Glass Panel - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no factory sunroof on the 2001-2006 Silverado 2500HD pickup - the sunroof of this era was an SUV fitment, so there is no sunroof glass to buy for this slot; an aftermarket roof is an accessory choice, not this entry. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'sunroof-motor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Sunroof Motor — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Sunroof Motor - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Sunroof Motor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Sunroof Motor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no factory sunroof and therefore no sunroof motor on this vehicle - see the sunroof-glass entry. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'washer-nozzles', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Windshield Washer Nozzles — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Windshield Washer Nozzles - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Washer Nozzles - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Washer Nozzles - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. washer nozzles split by their mount form (hood vs cowl vs arm forms differ across the run); a weak spray is the nozzles, hose check valves and pump proven in that order - a pin-cleared nozzle is retested before it is replaced. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Seat Belt Assembly — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Seat Belt Assembly - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Seat Belt Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Seat Belt Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. seat belts split by seating position, cab form and belt colour, and they are a safety part matched by VIN in person - a belt that has been through a crash or that frays/locks wrong is renewed, never repaired; no belt number is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt-buckle', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Seat Belt Buckle — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Seat Belt Buckle - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Seat Belt Buckle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Seat Belt Buckle - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. buckles split by seating position and cab form; a buckle that will not latch is cleaned and proven before it is condemned, and buckles are matched by VIN in person as a safety part. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-track', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Seat Track / Adjuster — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Seat Track / Adjuster - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Seat Track / Adjuster - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Seat Track / Adjuster - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. seat tracks split by side, cab form and manual vs power form; a seat that rocks or will not slide is the track, its mounts and floor proven together before a track is bought. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-motor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Power Seat Motor — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Power Seat Motor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Power Seat Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Power Seat Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. power seat motors split by function and seat form and were an option form, not universal fitment - manual-seat trucks have no motor to buy for this slot; a dead function is power at the seat and the switch proven before the motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headrest', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Headrest — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Headrest - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Headrest - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Headrest - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. headrests split by seat form, trim and colour; a headrest is matched to the seat fitted in person - no number is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dashboard', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Dashboard / Instrument Panel — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Dashboard / Instrument Panel - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Dashboard / Instrument Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Dashboard / Instrument Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the dash panel splits by cab/HVAC form and colour and is a major teardown part matched in person against the truck; cracks at the speaker/defrost areas are the known GMT800 dash wear. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'instrument-cluster', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Instrument Cluster — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Instrument Cluster - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Instrument Cluster - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Instrument Cluster - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. clusters split by engine (GAS vs DIESEL faces and gauges differ), transmission and option form, and the stepper-motor failure is the known GMT800 cluster fault - a dead gauge is the cluster\'s steppers proven before the whole cluster is condemned; mileage/odometer handling follows the service procedure. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'center-console', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Center Console — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Center Console - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Center Console - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Center Console - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. consoles split by seat form (bench vs bucket/console trucks differ entirely) and cab form; the console fitted is the referee, matched in person. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-panel', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Interior Door Panel — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Interior Door Panel - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Interior Door Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Interior Door Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door panels split by door, cab form, trim and colour; a panel is matched in person, and its clips are renewed on refit - brittle reused clips are the rattle comeback. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'carpet', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Carpet / Floor Liner — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Carpet / Floor Liner - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Carpet / Floor Liner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Carpet / Floor Liner - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. carpet splits by cab form, colour and floor form (transmission tunnel and 4WD lever forms differ); carpet is matched in person against the cab fitted. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headliner', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Headliner — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Headliner - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Headliner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Headliner - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. headliners split by cab form and option form (overhead console/sunroof forms differ - this truck range has no factory sunroof, see sunroof entries); a sagging liner is the board and fabric judged together. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sun-visor', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Sun Visor — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Sun Visor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Sun Visor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Sun Visor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. visors split by side, trim/colour and option form (lighted mirror forms differ); a visor that will not stay up is its pivot proven before the visor is condemned. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'glove-box', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Glove Box Door / Assembly — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Glove Box Door / Assembly - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Glove Box Door / Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Glove Box Door / Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the glove box door splits by dash form and colour; a door that drops is its latch and damper proven before the door is bought. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Steering Wheel — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Steering Wheel - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Steering Wheel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Steering Wheel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. steering wheels split by option form (wheel controls / airbag form) and trim; wheel work is airbag work - the battery is disconnected and the SRS procedure followed, and the wheel fitted is the referee. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'airbag-module', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Airbag Module — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Airbag Module - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Airbag Module - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Airbag Module - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. airbag modules are a safety part matched by VIN in person only - a deployed or faulted module is never repaired or bought on an unverified number; no module number is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'clock-spring', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Clock Spring (SRS) — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Clock Spring (SRS) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Clock Spring (SRS) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Clock Spring (SRS) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the clock spring splits by wheel/option form; a dead horn or wheel control with an airbag light is the clock spring proven by its continuity sweep, and it is centred on refit per the SRS procedure - a spring installed off-centre tears on the first lock turn. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shift-knob', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Shift Knob — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Shift Knob - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Shift Knob - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Shift Knob - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. shift knobs split by transmission form - the automatic column-shift lever knob/lever form vs the manual floor-shift knob differ entirely; the transmission fitted is the referee. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pedal-pads', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Pedal Pads — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Pedal Pads - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Pedal Pads - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Pedal Pads - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. pedal pads split by transmission (automatic brake pad is wide, manual clutch/brake pads are narrow) and are a wear-and-grip safety item - a worn-smooth pad is renewed, never driven on metal. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'body-side-molding', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Body Side Molding — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Body Side Molding - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Body Side Molding - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Body Side Molding - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. side moldings split by position, cab/bed form and trim finish; moldings are matched in person against the truck and its trim level. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-trim-molding', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Window Surround / Belt Molding — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Window Surround / Belt Molding - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Window Surround / Belt Molding - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Window Surround / Belt Molding - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. belt moldings split by door and cab form; a molding that leaks wind noise is its clips and the run channel judged with it. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-arch-molding', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Fender / Wheel Arch Molding — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fender / Wheel Arch Molding - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fender / Wheel Arch Molding - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fender / Wheel Arch Molding - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. arch moldings (flares) split by position and by single vs dually form - this 2500HD form is single-rear-wheel; moldings are matched in person against the truck. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mud-guards', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Mud Guards / Splash Guards — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Mud Guards / Splash Guards - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Mud Guards / Splash Guards - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Mud Guards / Splash Guards - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mud guards split by position and wheel/bed form and were commonly a dealer accessory form; guards are matched to the wheel opening fitted. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-step', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Running Boards / Side Steps — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Running Boards / Side Steps - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Running Boards / Side Steps - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Running Boards / Side Steps - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. steps split by cab form and mount form and were commonly an accessory fitment; a step is a load part - its brackets and body mounts are proven with it, never the board alone on rusted brackets. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'roof-rack', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Roof Rails & Cross Bars — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Roof Rails & Cross Bars - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Roof Rails & Cross Bars - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Roof Rails & Cross Bars - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. these pickups carry no factory roof-rail system in this range - any rails/bars on a given truck are an aftermarket accessory form matched to that fitment; there is no factory number to print for this slot. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'license-plate-bracket', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'License Plate Bracket — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'License Plate Bracket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'License Plate Bracket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'License Plate Bracket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. plate brackets split by bumper form (front bracket was state/dealer fitment, rear is in the step bumper); the bracket fitted is the referee. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'antenna', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Antenna Mast — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Antenna Mast - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Antenna Mast - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Antenna Mast - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the antenna mast splits by its mount form (fixed mast vs the later forms) and includes the radio antenna story; a dead radio is the mast, its cable and the ground at its base proven in that order. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mirror-cap', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Side Mirror Cover / Cap — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Side Mirror Cover / Cap - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Side Mirror Cover / Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Side Mirror Cover / Cap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mirror caps split by side and by the mirror form fitted (manual/power/heated/signal and tow-mirror forms differ); the cap is matched to the mirror on the truck. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spoiler', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Spoiler — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Spoiler - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Spoiler - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Spoiler - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no factory rear spoiler on this vehicle - it is a pickup truck; a tailgate spoiler on a given truck is an aftermarket accessory, not a factory part for this slot. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'door-weatherstrip', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Door Weatherstrip Seal — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Door Weatherstrip Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Door Weatherstrip Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Door Weatherstrip Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door weatherstrips split by door and cab form; wind noise and water leaks are the strip, door sag (hinge pins) and latch adjustment proven together - a new strip on a sagging door still leaks. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'trunk-weatherstrip', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Trunk / Liftgate / Tailgate Weatherstrip — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. on a pickup this slot is the tailgate/bed sealing form - there is no trunk or liftgate seal; any tailgate seal on a given truck is an accessory form, and the bed itself is open by design. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-channel-seal', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Window Run Channel Seal — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Window Run Channel Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Window Run Channel Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Window Run Channel Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. run channels split by door and cab form; a slow or crooked window is the channel, regulator and glass proven together - a dry-rotted channel drags motors to death. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'windshield-weatherstrip', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Windshield Seal / Weatherstrip — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Windshield Seal / Weatherstrip - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the windshield is bonded (urethane) on these trucks - the reveal molding/weatherstrip form splits by year; glass work is done with the glass shop against the VIN, no seal number printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-seal', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Hood Seal — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hood Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hood Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hood Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hood seals split by position/form across the run; a seal is matched to the hood and cowl form fitted. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-seal', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Sunroof Seal — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Sunroof Seal - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Sunroof Seal - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Sunroof Seal - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no factory sunroof and therefore no sunroof seal on this vehicle - see the sunroof-glass entry. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'floor-mats', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Floor Mats — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Floor Mats - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Floor Mats - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Floor Mats - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. floor mats are a worthwhile accessory: mats are ordered by the exact cab/floor form, and the driver mat must anchor so it can never slide under the pedals - a mat that can reach the pedals is never fitted. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-covers', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Seat Covers — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Seat Covers - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Seat Covers - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Seat Covers - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. seat covers must be seat-airbag compatible - these front seats can carry seat airbag forms, so only covers with airbag seams for this seat are fitted; a cover that blocks an airbag seam is never fitted. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunshade', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Windshield Sunshade — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Windshield Sunshade - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Sunshade - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Sunshade - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a sunshade is an accessory buy matched to this windshield\'s size/form - a quality name-brand shade sized for a full-size truck cab is the pick; no no-name shade is listed. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'phone-mount', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Phone Mount — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Phone Mount - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Phone Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Phone Mount - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a phone mount is an accessory buy - the pick is a quality name-brand mount that never blocks the driver\'s view or an airbag deployment path; no no-name mount is listed. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'jump-starter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Portable Jump Starter — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Portable Jump Starter - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Portable Jump Starter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Portable Jump Starter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a jump starter is an accessory buy: the pick is a quality name-brand pack sized for a big V8 / DIESEL truck engine (dual-battery diesel cranking is the hard case) - no no-name pack is listed, and the gate record is owed before any row goes live. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-inflator', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Portable Tire Inflator — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Portable Tire Inflator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Portable Tire Inflator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Portable Tire Inflator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a tire inflator is an accessory buy: the pick is a quality name-brand compressor rated for full-size truck tires - no no-name inflator is listed. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cargo-organizer', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Cargo Organizer / Net — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Cargo Organizer / Net - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Cargo Organizer / Net - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Cargo Organizer / Net - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. cargo organizers/nets for a pickup are bed-form accessories matched to the bed length fitted; there is no factory number to print for this slot. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel-cover', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Steering Wheel Cover — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Steering Wheel Cover - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Steering Wheel Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Steering Wheel Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a wheel cover is an accessory buy matched to this wheel\'s diameter and must never slip on the wheel - a loose cover is never fitted. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'key-fob-cover', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Key Fob Cover / Case — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Key Fob Cover / Case - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Key Fob Cover / Case - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Key Fob Cover / Case - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. fob covers are an accessory buy matched to this truck\'s keyless-entry fob form (see the key-fob entry) - the cover must not block the fob buttons in use. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'roadside-kit', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Roadside Emergency Kit — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Roadside Emergency Kit - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Roadside Emergency Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Roadside Emergency Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a roadside kit is an accessory buy: the pick is a quality name-brand kit - no no-name kit is listed, and a kit never substitutes for a real full-size spare (the spare-tire entry). (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'car-cover', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Car Cover — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Car Cover - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Car Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Car Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2106-2109). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a car/truck cover is an accessory buy matched to cab + bed length form - a cover sized for the wrong cab/bed form is no cover at all; no no-name cover is listed. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intercooler-coolant', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Intercooler Coolant — 2001–2006 Chevrolet Silverado 2500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Intercooler Coolant - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Intercooler Coolant - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Intercooler Coolant - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no liquid intercooler coolant circuit on this truck - the Duramax charge-air cooler is air-to-air and the gasoline engines have no intercooler at all, so there is no intercooler coolant to buy or top up. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'coolant-flange-seal', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Coolant Flange O-Ring — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Coolant Flange O-Ring - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Flange O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Flange O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative as a separate part:</b> this GMT800 cooling system does not use the European-style separate coolant flange with a replaceable O-ring as a service part - its outlets and housings seal with gaskets / formed seals that ride with their parent part entries (thermostat, water pump, coolant pipe joints); no separate flange seal number is printed unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative as a separate service part - counts as covered for this slot: there is no separate part to buy here. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'coolant-pipe', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Coolant Pipe — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Coolant Pipe - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Pipe - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Pipe - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. coolant crossover / bypass pipes split by engine - the gasoline V8s and the Duramax use different pipework, and a pipe is matched to the engine fitted in person before ordering; corrosion at the joints is proven before a pipe is condemned. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'water-pump-union', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Water Pump Union Pipe — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Water Pump Union Pipe - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Union Pipe - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Union Pipe - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative as a separate part:</b> there is no separate water-pump union pipe on this truck - the GMT800 water pump is a single housing assembly (gasoline) / gear-driven pump (Duramax) with its own gasket, and no small separate union connector like the Toyota/Audi design exists to buy for this slot. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative as a separate service part - counts as covered for this slot: there is no separate part to buy here. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'radiator-hose-seal', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Radiator Hose O-Ring — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Radiator Hose O-Ring - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Hose O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Hose O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative as a separate part:</b> GMT800 radiator hoses seal on barbed / beaded necks with clamps - there is no separate replaceable radiator-hose O-ring sold as a service part for this truck; a weeping joint is the hose, the neck and the clamp proven together. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative as a separate service part - counts as covered for this slot: there is no separate part to buy here. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'heater-hose-connector', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Heater Hose Connector & Clip — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Heater Hose Connector & Clip - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Heater Hose Connector & Clip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Heater Hose Connector & Clip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the heater hoses meet the heater core with quick-connect fittings - the plastic connectors are the known brittle failure on GMT800 trucks and metal replacements are the house-preferred direction where one is verified; the connector is matched to the hose and core stub fitted before ordering, and both sides are proven before one side is bought. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Front Brake Rotors — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front rotors split by GVWR, drive (2WD / 4WD) and rotor diameter / thickness - the rotor fitted is measured (diameter, thickness, hat form) before ordering, and rotors are replaced as an axle pair with pads; a rotor under minimum thickness is never machined back into service. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-brake-rotors', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Brake Rotors — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Brake Rotors - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear rotors split by GVWR and axle, and the parking brake is a drum-in-hat inside the rear rotor - a scored inner drum surface condemns the rotor even when the disc faces look serviceable; rotors are replaced as an axle pair with pads and the parking-brake shoes inspected at the same time. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Fuel (Spec) — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel (Spec) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel (Spec) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel (Spec) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. fuel is a specification, not a part number: gasoline engines run regular unleaded gasoline; the 6.6L Duramax DIESEL runs ultra-low-sulfur diesel fuel (seasonally blended / winterized where sold) - never gasoline in the diesel and never diesel in the gasoline truck; the fuel cap and the VIN engine digit are the referees. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-tank', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Fuel Tank — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel Tank - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Tank - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Tank - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. fuel tanks split by cab / bed length and capacity form, and by gasoline vs DIESEL filler and sender provisions - the tank fitted is matched by bed length and VIN before ordering; a leak is the tank, the sender seal and the lines proven together before a tank is bought. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'catalytic-converter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Catalytic Converter — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Catalytic Converter - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Catalytic Converter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Catalytic Converter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. converters are fitted to the gasoline engines; the Duramax DIESEL uses a different oxidation-catalyst form on the years and markets that fitted one - gasoline and diesel catalysts never interchange, converters split by engine, bank and emissions market (federal vs California), and a converter is never condemned on a code alone - the misfire / mixture fault that killed it is found first. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-differential-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Front Differential Fluid — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Differential Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Differential Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Differential Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front differential fluid is a specification for 4WD trucks only (2WD trucks have no front differential): the weight and capacity follow the axle fitted and the owner-manual specification for that axle - the spec is read off the truck, not assumed, and this slot carries no printed fluid number. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-differential-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Differential Fluid — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Differential Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Differential Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Differential Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear differential fluid is a specification: the weight and capacity follow the axle fitted (including the G80 mechanical locking rear where fitted - a mechanical locker, not a clutch pack, so friction-modifier decisions follow the axle specification, never habit); the axle is identified before fluid is bought. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transfer-case-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Transfer Case Fluid — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Transfer Case Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Transfer Case Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Transfer Case Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. transfer case fluid is a specification and splits by the case fitted (manual-shift vs electric-shift cases take the fluid their own specification calls for) - the case is identified by its tag / RPO before fluid is bought, and ATF is never poured on assumption. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Engine Air Filter — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Engine Air Filter - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Engine Air Filter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Engine Air Filter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the air filter form splits by engine and year - gasoline trucks and Duramax trucks use different elements and housings, and the Duramax housing form changed inside the generation; the element fitted is matched by shape in hand before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-specs', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Engine Specifications — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Engine Specifications - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Engine Specifications - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Engine Specifications - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. engine specifications are a reference slot, not a part: capacities, torque figures and clearances split by the exact engine fitted (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL, and by Duramax code LB7 / LLY / LBZ) - a figure is only used when it is verified for that engine code, and no figure is printed here unverified. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Transmission Fluid — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Transmission Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. transmission fluid is a specification and splits hard by the transmission fitted: the gasoline trucks’ 4-speed automatic and the Duramax trucks’ Allison 1000 follow different fluid specifications - the Allison follows its own TES specification list; the transmission is identified first and the fluid bought to its specification, never the other way round. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Brake Fluid — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this truck specifies DOT 3 brake fluid. Redemption’s preferred pick on a DOT 3 vehicle is DOT 4 (one-way rule: DOT 4 may replace DOT 3, DOT 3 never goes where DOT 4 is specified) - fresh sealed fluid only, and dark fluid is a flush-and-inspect finding, not just a top-up. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'chassis-lubrication', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Chassis Lubrication (Spec) — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Chassis Lubrication (Spec) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Chassis Lubrication (Spec) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Chassis Lubrication (Spec) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. chassis lubrication is a specification and a service, not a part number: greaseable joints (where the truck’s steering / suspension form fitted them) take chassis grease at service; sealed joints take none and are replaced when dry or loose - the joint is proven by hand before it is condemned. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'power-steering-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Power Steering Fluid — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Power Steering Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Power Steering Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Power Steering Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. power steering fluid is a specification: these trucks run a hydroboost brake booster off the steering pump, so low or aerated fluid shows up in the steering AND the brake pedal together - the pump, hoses and hydroboost are proven for leaks before fluid loss is blamed on consumption. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Windshield Washer Fluid — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Windshield Washer Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Washer Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Washer Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. washer fluid is a specification, not a part number: a winter-rated fluid is the pick in freezing markets; a dead wash is the pump, nozzles and reservoir proven before parts are bought (the washer pump and reservoir carry their own entries). (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-filler-cap', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Fuel Filler Cap — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel Filler Cap - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Filler Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Filler Cap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the filler cap splits by gasoline vs DIESEL filler neck and by emissions form - a loose / failed cap is an EVAP leak finding, and the cap fitted is matched to the neck in hand; a cap is never bought to chase an EVAP code before the system is smoke-proven. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'serpentine-belt', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Serpentine Belt — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Serpentine Belt - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Serpentine Belt - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Serpentine Belt - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the drive belt splits by engine and by accessory form (A/C, vacuum-pump and alternator provisions change the routing and length, most of all on the Duramax) - the routing diagram under the hood and the belt in hand are the referees, and a belt is replaced with its tensioner / idler condition proven at the same time. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exterior-light-bulbs', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Exterior Light Bulbs — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Exterior Light Bulbs - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Exterior Light Bulbs - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Exterior Light Bulbs - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. exterior bulbs are covered position-by-position in this catalog (headlight, turn signal, brake, fog and license entries carry their own slots, each with the LED upgrade as De’s Pick where a verified LED row exists) - this summary slot prints no bulb number of its own rather than guess one number for every position. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'car-battery-12v', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: '12V Car Battery — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: '12V Car Battery - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: '12V Car Battery - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: '12V Car Battery - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. battery fitment splits by engine: gasoline trucks run a single side-terminal battery; Duramax DIESEL trucks run a matched dual-battery pair - a diesel pair is replaced and load-tested as a pair, never one new battery against one old one. Group size and cranking amps are matched to the tray and cables fitted, and both cable ends are cleaned and protected at fitting. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'key-fob-battery', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Key Fob Battery — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Key Fob Battery - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Key Fob Battery - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Key Fob Battery - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the fob cell is matched to the cell printed inside the fob fitted - fobs changed inside this generation, so the old cell in hand is the referee and no cell number is printed for every fob form; a fob that stays dead on a fresh cell is proven for its board and buttons before a fob is bought. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-desiccant', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'A/C Desiccant / Receiver-Drier — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A/C Desiccant / Receiver-Drier - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'A/C Desiccant / Receiver-Drier - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'A/C Desiccant / Receiver-Drier - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the desiccant lives in the receiver-drier / accumulator form fitted to this system - any time the A/C system is opened, the drier element is renewed as part of the job, and the part fitted is matched to the system form in hand before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-refrigerant', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'A/C Refrigerant — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A/C Refrigerant - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'A/C Refrigerant - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'A/C Refrigerant - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. refrigerant is a specification: this generation uses R-134a, and the charge amount is the underhood label on the truck being serviced - no charge figure is printed here for every cab / system form, and refrigerant is recovered and weighed, never vented or guessed. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Tire — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Tire - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Tire - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Tire - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. tire size, load range and pressure are read off the driver-door placard of the truck being serviced - a 2500HD works on load-rated (LT, load range E class) tires matched to its GVWR, never passenger tires substituted for load rating; the placard and the axle weights are the referees, so no single size is printed for every cab / wheel form. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'lug-nuts', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Lug Nuts — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Lug Nuts - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Lug Nuts - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Lug Nuts - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2110-2113). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. these are 8-lug wheels: the nut form (cone seat, thread and hex) is matched to the wheel fitted - steel and alloy wheels and any aftermarket wheel take their own seat form, a nut is never mixed across seat forms, and torque is set with a wrench to the specification for the truck, in a star pattern, and re-checked after the first miles. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batch 2588: Chevrolet Silverado 2500HD 2001-2006 engine/transmission assemblies (340-tree reopen) - 2026-12-29
{
partId: 'engine-assembly', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Engine Assembly (Complete / Long Block) \u2014 2001\u20132006 Chevrolet Silverado 2500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2586-2590). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This truck takes the 6.0L V8 GAS, the 8.1L V8 GAS, or the 6.6L V8 DIESEL (Duramax - LB7 2001-2004, LLY 2004.5-2005, LBZ 2006; the diesel builds do NOT interchange freely) - the assemblies do NOT interchange between them, and GAS and DIESEL assemblies are never interchangeable. Order by the VIN engine code (8th digit) and model year; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Transmission Assembly (Complete) \u2014 2001\u20132006 Chevrolet Silverado 2500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2586-2590). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this truck actually takes: an Allison 1000 5-speed automatic behind the diesel and 8.1L cars, a 4-speed automatic (4L80-E family) behind most 6.0L cars, or a rare 6-speed manual - the units do NOT interchange. 2WD and 4WD units differ - order by the unit actually fitted and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2780: Chevrolet Silverado 2500HD 2026 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-30
{
partId: 'engine-assembly', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 Chevrolet Silverado 2500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2777-2781). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This heavy-duty truck takes TWO 6.6L V8 engines for 2026 that do NOT interchange, per Chevrolet\'s own 2026 Silverado HD specifications - fuelling is the split, so the lanes are labelled: GAS - the 6.6L V8 gasoline / E85 FlexFuel engine (401 hp at 5200 rpm, 464 lb-ft); DIESEL - the Duramax 6.6L V8 turbo-diesel (470 hp at 2800 rpm, 975 lb-ft, common-rail direct injection). A GAS assembly never substitutes for the DIESEL or the other way round. Order by the VIN engine code and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 Chevrolet Silverado 2500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2777-2781). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this truck actually takes: the Allison 10L1000 10-speed automatic behind BOTH engines, per Chevrolet\'s own specifications (final drive 3.73 with the GAS engine, 3.42 with the DIESEL) - no manual version. Two-wheel-drive and four-wheel-drive units do NOT interchange, and transfer-case configuration must match. Order by the unit actually fitted, engine and drivetrain; TCM programming and shift adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2908: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'engine-assembly', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Engine Assembly (Complete / Long Block) \u2014 1999-2006 Chevrolet Silverado 2500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GM source read in this build (2027-01-01 engine/transmission assembly stocking, batches 2907-2911). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This catalog scopes this pick to GAS engines on SAE 5W-30 and to the 6.6L Duramax DIESEL (glow plugs are diesel-only in this catalog and spark plugs are NOT EQUIPPED on the diesel variant) - beyond that split, this catalog holds no verified engine list, displacement or output for this pick, and none is borrowed from other years or models. Gas and diesel assemblies are never interchangeable. Order by the VIN and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2908: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'transmission-assembly', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 1999, y1: 2006,
title: 'Transmission Assembly (Complete) \u2014 1999-2006 Chevrolet Silverado 2500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GM source read in this build (2027-01-01 engine/transmission assembly stocking, batches 2907-2911). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This catalog carries no verified transmission type, gear count, fluid or capacity for this pick, so none is claimed here until a primary GM source printing them for this pick is read - do not borrow a unit or fluid from the 1500 or any other model. Gas-engine and diesel-engine trucks may take different units; confirm the unit actually fitted by VIN before ordering, and TCM programming / shift adaptation relearn with a capable scan tool after install on automatic units. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 3054: engine/transmission assemblies (340-tree reopen) - 2027-01-02
{
partId: 'engine-assembly', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025 Chevrolet Silverado 2500HD',
oemBrand: 'GM / Chevrolet (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'GM / Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM / Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GM source read in this build (2027-01-02 engine/transmission assembly stocking, batches 3052-3056). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Two engines are verified in this pick and they do NOT interchange: the 6.6L V8 gas L8T, VIN code 7 (5W-30 dexos1 full synthetic, 8.0 qt, DEX-COOL 15.4 qt) and the 6.6L Duramax turbo diesel L5P, VIN Y (15W-40 API CK-4/CJ-4, 10.0 qt, DEX-COOL 30.1 qt engine circuit, plus its separate low-temperature circuit and DEF aftertreatment). Never order a 2500HD assembly off the other fuel\'s line. Order by the VIN and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 3054: engine/transmission assemblies (340-tree reopen) - 2027-01-02
{
partId: 'transmission-assembly', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025 Chevrolet Silverado 2500HD',
oemBrand: 'GM / Chevrolet (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'GM / Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM / Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GM source read in this build (2027-01-02 engine/transmission assembly stocking, batches 3052-3056). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this truck actually takes per its own verified entries: the automatic on DEXRON ULV for BOTH the gas and Duramax cars (verified in the gas manual and in the Duramax supplement itself), with no dipstick - level service is a dealer / service-manual procedure, and severe service changes fluid and filter every 45,000 miles on the gas schedule. Trap: the transfer case takes DEXRON-VI, not ULV - never swap the two fluids. Capacity, filter number and unit code are HELD in this catalog, so none is printed. Order by VIN, engine and drivetrain (2WD vs 4WD); TCM programming / adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [919,920,921,922,923,924,11317,11318,11319,11320,11321,11322,11323,11324,11325,11326,11327,11328,11329,11330,11331,11332,11333,11334,11335,11336,11337,11338,11339,11340,19606,19607,19608,19609,19610,19611,19612,19613,19614,19615,19616,19617,19618,19619,19620,19621,19622,19623,19624,19625,19626,19627,19628,19629,19630,19631,19632,19633,19634,19635,19636,19637,19638,19639,19640,19641,19642,19643,19644,19645,19646,19647,33823,33882,33883,33884,33885,33902,33903,33904,33912,33914,33915,33916,33917,33923,33926,33933,33934,33935,33936,33937,33938,33939,33940,33941,33942,33943,33944,33945,33946,33947,33948,33949,33950,33951,33952,33953,34249,34250,34251,34252,34253,34254,34255,34256,34257,34258,34259,34260,34261,34262,34263,34264,34265,34266,34267,34268,34269,34270,34271,34272,34273,34274,34275,34276,34277,34278,34279,34280,34281,34282,34283,34284,34285,34286,34287,34288,34289,34290,34291,34292,34293,34294,34295,34296,34297,34298,34299,34300,34301,34302,34303,34304,34305,34306,34307,34308,34309,34310,34311,34312,34313,34314,34315,34316,34317,34318,34319,34320,34321,34322,34323,34324,34325,34326,34327,34328,34329,34330,34331,34332,34333,34334,34335,34336,34337,34338,34339,34340,34341,34342,34343,34344,34345,34346,34347,34348,34349,34350,34351,34352,34353,34354,34355,34356,34357,34358,34359,34360,34361,34362,34363,34364,34365,34366,34367,34368,34369,34370,34371,34372,34373,34374,34375,34376,34377,34378,34379,34380,34381,34382,34383,34384,34385,34386,34387,34388,34389,34390,34391,34392,34393,34394,34395,34396,34397,34398,34399,34400,34401,34402,34403,34404,34405,34406,34407,34408,34409,34410,34411,34412,34413,34414,34415,34416,34417,34418,34419,34420,34421,34422,34423,34424,34425,34426,34427,34428,34429,34430,34431,34432,34433,34434,34435,34436,34437,34438,34439,34440,34441,34442,34443,34444,34445,34446,34447,34448,34449,34450,34451,34452,34453,34454,34455,34456,34457,34458,34459,34460,34461,34462,34463,34464,34465,34466,34467,34468,34469,34470,34471,34472,34473,34474,34475,34476,34477,34478,34479,34480,34481,34482,34483,34484,34485,34486,34487,34488,34489,34490,34491,34492,34493,34494,34495,34496,34497,34498,34499,34500,34501,34502,34503,34504,34505,34506,34507,34508,34509,34510,34511,34512,34513,34514,34515,34516,34517,34518,34519,34520,34521,34522,34523,34524,34525,34526,34527,34528,34529,34530,34531,34532,34533,34534,34535,34536,34537,34538,34539,34540,34541,34542,34543,34544,34545,34546,34547,34548,34549,34550,34551,54055,54056,54437,54438,54693,54694,54985,54986]);
