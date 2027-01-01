RPF_REGISTER("chevrolet|trax", [
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Trax', engine: '1.4L Turbo (LUV)', y0: 2015, y1: 2022,
title: 'Oil Filter — 2015–2022 Chevrolet Trax (1.4L Turbo LUV)',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF2257G (GM 55594651)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'PF2257G', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B002E51W06?tag=redemptionm06-20' },
{ brand: 'WIX', part: '57674', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/125645067700?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'CH10246', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/137775545068?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
qualifier: {
question: 'What does your oil filter cap look like?',
helpText: 'GM bulletin 17-NA-184 names the Trax for this split: two oil-filter housings, elements <b>NOT interchangeable</b>, and the VIN alone cannot tell which one your car has. The <b>Hengst</b> housing has a black, smooth cap marked HENGST; the <b>UFI</b> housing has a dark brown, ribbed cap marked UFI. Check the cap before ordering.',
options: [
{ label: 'Black smooth cap — Hengst housing', useEntry: true },
{ label: 'Dark brown ribbed cap — UFI housing', oemBrand: 'ACDelco (OEM)', oemPart: 'PF2263G (GM 25195785)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'PF2263G', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B01FRF81G2?tag=redemptionm06-20' },
{ brand: 'WIX', part: 'WL10283', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/198762817222?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'CH12246', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/137775910013?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
note: 'The UFI-housing element — ribbed element with O-ring seal and the bypass valve in the filter itself.' }
]
},
companion: 'Cartridge element — answer the cap question above first. The Hengst-housing element is ACDelco <b>PF2257G</b> (GM 55594651), with WIX 57674 and FRAM CH10246 as the maker crosses; GM bulletin 17-NA-184 names the Trax for this housing split. <b>Warning:</b> the two elements are not interchangeable and the wrong one can be bypassed entirely. This entry is for the LUV engine (VIN 8th digit B) only — the LE2 engine takes a spin-on filter.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Trax', engine: '1.4L Turbo (LE2)', y0: 2019, y1: 2022,
title: 'Oil Filter — 2019–2022 Chevrolet Trax (1.4L Turbo LE2)',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF64',
rows: [
{ brand: 'ACDelco (OEM)', part: 'PF64', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/236389891882?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: 'WL10290', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/375480534845?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'PH12060', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/357418715582?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter — ACDelco <b>PF64</b> from the genuine Trax manuals for the direct-injected LE2 engine (VIN 8th digit M); the GM number supersedes across the years (12683286, then 12696048, then 12706595) while the ACDelco number stays PF64. WIX WL10290 is WIX\'s own Trax application. <b>Traps:</b> FRAM PH10060 looks identical but bypasses at a much lower pressure — the LE2 takes PH12060; and the LUV engine\'s cartridge filters do not fit this engine at all. (The 2020 manual omits the LE2 row — this entry is keyed to the engine, so check your VIN digit.)'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Trax', y0: 2015, y1: 2022,
title: 'Engine Air Filter — 2015–2022 Chevrolet Trax',
oemBrand: 'GM (OEM)', oemPart: '95021102 / ACDelco A3184C',
rows: [
{ brand: 'GM (OEM)', part: '95021102', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/327336123759?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Panel filter — GM <b>95021102</b> / ACDelco <b>A3184C</b>, identical in every genuine Trax manual read (2016–2022), both engines. OEM row only: the FRAM and MANN numbers circulating for this filter rest on secondary sources, and no WIX number was verified for the Trax, so no aftermarket row is published yet.'
},
{
partId: 'cabin-air-filter', make: 'Chevrolet', model: 'Trax', y0: 2015, y1: 2022,
title: 'Cabin Air Filter — 2015–2022 Chevrolet Trax',
oemBrand: 'GM (OEM)', oemPart: '13271190 / ACDelco CF181',
rows: [
{ brand: 'GM (OEM)', part: '13271190', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/327155241201?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: 'WP9356', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=2015+Chevrolet+Trax+Cabin+Air+Filter+WP9356+WIX&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Behind the glove box. GM <b>13271190</b> / ACDelco <b>CF181</b> from the genuine Trax manuals, all years and both engines; WIX WP9356 is from WIX\'s own catalog page naming the Trax. <b>Trap:</b> FRAM CF11819 is not a Trax filter despite appearing in platform-sibling listings.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Trax', engine: '1.4L Turbo (LUV)', y0: 2015, y1: 2022,
title: 'Spark Plugs — 2015–2022 Chevrolet Trax (1.4L Turbo LUV)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-121',
rows: [
{ brand: 'NGK', part: '91039 (IFR7X7G)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/298665171372?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'ACDelco (OEM)', part: '41-121', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/145827928077?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 4, gap 0.024–0.028 in, preset — do not re-gap. ACDelco <b>41-121</b> from the Trax manuals (GM 55585517 in the early manuals, superseded to GM 55576026 — same ACDelco plug). NGK\'s own catalog names the Trax 1.4 for IFR7X7G / 91039. <b>Traps:</b> NGK BKR7EIX is a performance alternative, not the OE-equivalent plug, and the LE2 engine takes entirely different plugs.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Trax', engine: '1.4L Turbo (LE2)', y0: 2019, y1: 2019,
title: 'Spark Plugs — 2019 Chevrolet Trax (1.4L Turbo LE2)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-153 (GM 12673527)',
rows: [
{ brand: 'ACDelco (OEM)', part: '41-153', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 4, gap 0.024–0.028 in, preset — do not re-gap. ACDelco <b>41-153</b> (GM 12673527) from the genuine 2019 Trax manual for the LE2 engine. OEM row only — no NGK or DENSO number was verified for the Trax LE2 (the Cruze LE2 cross must not be copied without a Trax source). <b>Note:</b> the 2020 LE2 plug is not published yet — the 2020 manual omits the LE2 row, and the number changes to 41-156 by the 2021 manual.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Trax', engine: '1.4L Turbo (LE2)', y0: 2021, y1: 2022,
title: 'Spark Plugs — 2021–2022 Chevrolet Trax (1.4L Turbo LE2)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-156 (GM 12683541)',
rows: [
{ brand: 'ACDelco (OEM)', part: '41-156', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/237116256822?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 4, gap 0.024–0.028 in, preset — do not re-gap. ACDelco <b>41-156</b> (GM 12683541) from the genuine 2021 and 2022 Trax manuals for the LE2 engine. OEM row only. <b>Traps:</b> 41-153 is the 2019 LE2 plug, and 41-121 belongs to the LUV engine — the two 1.4L engines never share plugs.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Oil Filter — 2024–2026 Chevrolet Trax (1.2L Turbo)',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF64 (GM 12706595)',
rows: [
{ brand: "ACDelco (OEM)", part: "PF64", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B094YWQCNT?tag=redemptionm06-20" },
{ brand: "ACDelco (OEM)", part: "PF64", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/236389891882?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "WIX", part: "WL10290", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/375480534845?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "FRAM", part: "PH12060", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/357418715582?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter — ACDelco <b>PF64</b> (GM 12706595) from the genuine 2024 Trax manual (GMNA 17041293); WIX lists this car through 2027 and the engine is unchanged for 2025–2026 (oil grade changes to 0W-20 for 2025+ — the filter does not). This is the NEW-generation Trax — a different car from the 2013–2022 Trax. <b>Warning:</b> PF66 is the 1.3L sibling filter with a different thread — web guides naming PF66 for this car are wrong. FRAM PH10060 bypasses at a much lower pressure — never substitute.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Trax', y0: 2024, y1: 2026,
title: 'Engine Air Filter — 2024–2026 Chevrolet Trax',
oemBrand: 'ACDelco (OEM)', oemPart: 'A3251C (GM 42712666)',
rows: [
{ brand: "ECOGARD", part: "XA11899", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B08RGF1H7D?tag=redemptionm06-20" },
{ brand: "ACDelco (OEM)", part: "A3251C", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/377722220077?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Panel filter — ACDelco <b>A3251C</b> (GM 42712666) from the genuine 2024 Trax manual; the ECOGARD XA11899 listing names the 2024–2026 Trax and this exact GM number. <b>Traps:</b> the old-generation Trax filter (A3184C / GM 95021102) and the Blazer/Acadia A3212C do NOT fit this car.'
},
{
partId: 'cabin-air-filter', make: 'Chevrolet', model: 'Trax', y0: 2024, y1: 2026,
title: 'Cabin Air Filter — 2024–2026 Chevrolet Trax',
oemBrand: 'ACDelco (OEM)', oemPart: 'CF185 (GM 13508023)',
rows: [
{ brand: "ACDelco (OEM)", part: "CF185", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B00KUL71CE?tag=redemptionm06-20" },
{ brand: "FRAM", part: "CF11966", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/306776942129?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "WIX", part: "24211", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/257815507585?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Behind the glove box. ACDelco <b>CF185</b> (GM 13508023) from the genuine 2024 Trax manual; WIX lists 24211 for this car through 2027 and FRAM CF11966 is the maker cross for this GM number. <b>Traps:</b> the old-generation Trax cabin filter (CF181 family) and CF184 do NOT fit this car.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Spark Plugs — 2024–2026 Chevrolet Trax (1.2L Turbo)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-156 (GM 12683541)',
rows: [
{ brand: "NGK", part: "91970 (ILNAR8B7G)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/147300949412?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "ACDelco (OEM)", part: "41-156", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/237116256822?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 3 (three-cylinder engine), gap 0.024–0.028 in (0.6–0.7 mm), preset — do not re-gap; 60,000-mile interval. ACDelco <b>41-156</b> (GM 12683541) from the genuine 2024 Trax manual; NGK 91970 / ILNAR8B7G is the verified cross for this exact GM plug number (verified on the Encore GX 1.2L entry, which uses the identical plug). <b>Trap:</b> the 1.3L sibling plug (41-106-IP) does not interchange.'
},
// Batch 577: Chevrolet Trax 2024-2026 1.2L Turbo depth — built 2026-12-10.
{
partId: 'engine-specs', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Engine Specifications — 2024–2026 Chevrolet Trax 1.2L Turbo (L3 — LIH VIN 2 / LBP VIN P)',
oemBrand: 'GM spec', oemPart: '1.2L L3 gas engine — LIH (VIN 8th character 2); LBP (VIN 8th character P) added in the 2025/2026 books; automatic; spark plug gap 0.6–0.7 mm (0.024–0.028 in), preset',
rows: [
{ brand: 'GM spec', part: 'Engine specifications (1.2L L3 LIH/LBP)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine specifications (1.2L L3 LIH/LBP)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — confirm WHICH Trax you have before ordering anything. The 2024 manual (GMNA 17041293) lists one engine, the <b>1.2L L3 (LIH), VIN code 2, automatic</b>; the 2025 (GMNA 18021327) and 2026 (GMNA 19063896) books list <b>LIH (VIN 2) and LBP (VIN P)</b>, both 1.2L L3 automatics with plug gap <b>0.6–0.7 mm (0.024–0.028 in), preset — re-gapping is not recommended</b>. The eighth VIN character is the engine code. <b>Generation trap:</b> this is the second-generation, front-wheel-drive-only Trax; there was <b>no 2023 US Trax</b>, and the 2015–2022 US car (1.4L four-cylinder, AWD available) is a different vehicle whose parts do not cross — ignore the AWD/transfer-case boilerplate GM leaves in these manuals, it does not describe this car. The manuals print no horsepower, bore or compression figure, so none is printed here. No verified specific listing — grey rows.'
},
{
partId: 'fuel', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Fuel — 2024–2026 Chevrolet Trax 1.2L Turbo (87 AKI — 13.2 gal; E85 ONLY on Yellow-Sticker LBP Cars)',
oemBrand: 'GM spec', oemPart: 'Regular unleaded, ASTM D4814, posted octane (R+M)/2 of 87 or greater — tank 50 L (13.2 gal); E85/FlexFuel only if the fuel door has the yellow sticker (LBP)',
rows: [
{ brand: 'GM spec', part: 'Fuel (87 AKI; E85 yellow-sticker cars only)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel (87 AKI; E85 yellow-sticker cars only)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the Trax manuals recommend <b>regular unleaded meeting ASTM D4814 with a posted octane rating (R+M)/2 of 87 or greater</b> for BOTH engines, tank <b>50 L (13.2 gal)</b>, and warn against anything below 87. <b>The split that matters is ethanol:</b> <b>LIH cars must NOT use E85/FlexFuel or gasoline over 15% ethanol</b>; an <b>LBP car may use E85 only if it has the yellow sticker on the fuel door</b> — no yellow sticker, the same 15% ceiling applies. Prohibited in all of them: methanol, MMT and mid-level ethanol blends in a non-FlexFuel car. The system is <b>capless</b> (no fuel cap to replace; use the funnel adapter for a portable container). GM recommends TOP TIER detergent gasoline. No verified specific listing — grey rows.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Engine Oil — 2024–2026 Chevrolet Trax 1.2L Turbo (SPLIT: 2024 5W-30 / 2025–2026 0W-20, dexos1 — 4.2 qt)',
oemBrand: 'GM spec', oemPart: 'Full synthetic meeting dexos1 — 2024: SAE 5W-30; 2025–2026: SAE 0W-20; 4.0 L (4.2 qt) with filter',
rows: [
{ brand: 'GM spec', part: 'Engine oil (dexos1 — grade splits by year)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine oil (dexos1 — grade splits by year)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry with a VERIFIED YEAR SPLIT. All three books require <b>full synthetic oil meeting the dexos1 specification</b> and print the same <b>4.0 L (4.2 qt) with filter</b> — but the <b>2024 manual says SAE 5W-30</b> while the <b>2025 and 2026 manuals say SAE 0W-20</b>. Use the grade YOUR model year\'s book (and oil cap) calls for; a single-grade listing covering 2024–2026 is wrong for part of the run. Change by the Oil Life System / every 7,500 mi schedule line, at least once a year, and reset the system every time; GM says add no additives and do not flush. The filter is the spin-on PF64 — see the oil-filter entry, and never the 1.3L sibling\'s PF66. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Coolant / Antifreeze — 2024–2026 Chevrolet Trax 1.2L Turbo (DEX-COOL GMW3420 50/50 — 6.3 qt)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL coolant meeting GM Standard GMW3420, 50/50 with clean drinkable water — cooling system 6.0 L (6.3 qt)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL (GMW3420, 50/50)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL (GMW3420, 50/50)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — identical in the 2024, 2025 and 2026 manuals: <b>DEX-COOL only, meeting GM Standard GMW3420, mixed 50/50 with clean, drinkable water</b>, whole cooling system <b>6.0 L (6.3 qt)</b>. GM states the fill is designed to remain <b>6 years or 150,000 mi</b>, and the schedule says drain and fill at 150,000 mi or every six years, whichever comes first. <b>Traps:</b> \'universal\' or green coolant is not a substitute GM accepts here, plain water can boil without an overheat warning, and the old-generation Trax held 7.7 qt (1.4L) — do not carry that capacity across. Capacities are approximate: fill to the surge-tank level and recheck after a heat cycle. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Brake Fluid — 2024–2026 Chevrolet Trax 1.2L Turbo (GM-Approved DOT 4 — Replace Every Five Years)',
oemBrand: 'GM spec', oemPart: 'GM approved DOT 4 hydraulic brake fluid (as indicated on the reservoir cap)',
rows: [
{ brand: 'GM spec', part: 'DOT 4 brake fluid (GM approved)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DOT 4 brake fluid (GM approved)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the manuals state the master cylinder reservoir is filled with <b>GM approved DOT 4 brake fluid, as indicated on the reservoir cap</b>, and the schedule says <b>replace brake fluid every five years</b> because it absorbs water over time. <b>GM\'s own trap warning:</b> do not top off the brake fluid — a falling level means pad wear or a leak, adding fluid hides both and overfills the system when new linings go in; add fluid only when work is done on the hydraulic system, from a clean, sealed container. DOT 3, DOT 5 silicone and mineral oil are not what this cap calls for. No capacity is printed, so none is headlined. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Transmission Fluid — 2024–2026 Chevrolet Trax 1.2L Turbo (DEXRON VI — Fluid + Filter Every 45,000 mi)',
oemBrand: 'GM spec', oemPart: 'DEXRON VI Automatic Transmission Fluid — no capacity printed in the owner manuals; special check/change procedure',
rows: [
{ brand: 'GM spec', part: 'DEXRON VI ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON VI ATF', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the Recommended Fluids table names <b>DEXRON VI Automatic Transmission Fluid</b> for this car\'s automatic, and the 2025 schedule says <b>change automatic transmission fluid and filter every 72,000 km (45,000 mi)</b>. <b>Honest limits:</b> the manuals print <b>no capacity and no dipstick check</b> — GM says the level need not be checked, a leak is the only reason for fluid loss, and checking/changing takes a special procedure it directs to the dealer. So no quart figure is invented here, and a generic \'multi-vehicle ATF\' that does not state DEXRON VI is not the specified fluid. This car is front-wheel drive only — there is no transfer case or rear axle fluid to buy, whatever the manual\'s AWD boilerplate says. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Lug Nuts / Wheel Nuts — 2024–2026 Chevrolet Trax 1.2L Turbo (Torque 140 N·m / 100 lb ft)',
oemBrand: 'GM spec', oemPart: 'Wheel nut torque 140 N·m (100 lb ft)',
rows: [
{ brand: 'GM spec', part: 'Lug nuts (torque 140 N·m / 100 lb ft)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Lug nuts (torque 140 N·m / 100 lb ft)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the Capacities and Specifications table in all three manuals (2024, 2025, 2026) prints <b>wheel nut torque 140 N·m (100 lb ft)</b> for this car. Tighten evenly in the proper crisscross sequence with a torque wrench: GM warns improper tightening leads to brake pulsation and rotor damage, and says do not apply grease to the wheel nuts or studs. Accessory locking nuts follow their own maker\'s specification instead. The nut\'s GM part number, thread and seat are not published in the owner manuals, so none is printed — match the nut and wheel coming off the car, and note steel- and aluminum-wheel cars can take different nuts. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Key Fob Battery — 2024–2026 Chevrolet Trax 1.2L Turbo (CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2032 or equivalent (positive side facing the back cover)',
rows: [
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The remote-key battery section in the 2025 and 2026 Trax manuals says it plainly: <b>replace with a CR2032 or equivalent battery, positive side facing the back cover</b>, pushed down until it is held in place. Test lock/unlock and starting before you call it done. A fob that still will not work on a fresh, correctly-oriented cell is a transmitter, antenna or programming diagnosis — not a reason to keep feeding it batteries. Keep button cells away from children and dispose of the old one properly. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades-front', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2024,
title: 'Front Wiper Blades — 2024 Chevrolet Trax 1.2L Turbo (Driver 60.0 cm GM 42709511 / Passenger 45.0 cm GM 42709513)',
oemBrand: 'Chevrolet (OEM)', oemPart: 'Driver side 60.0 cm (23.6 in) — GM 42709511; passenger side 45.0 cm (17.7 in) — GM 42709513; no ACDelco number printed',
rows: [
{ brand: 'Chevrolet (OEM)', part: '42709511 / 42709513', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM)', part: '42709511 / 42709513', price: '—', where: 'eBay', nolisting: true },
],
companion: 'From the Maintenance Replacement Parts table in the genuine <b>2024</b> Trax manual (GMNA 17041293, p.292): <b>driver side 60.0 cm (23.6 in), GM 42709511; passenger side 45.0 cm (17.7 in), GM 42709513</b> — the ACDelco column prints a dash for wipers, so no ACDelco number is invented. <b>Scope honesty:</b> this entry is 2024 only because the 2025 and 2026 manuals contain NO parts table at all (read and confirmed) — confirm a later car by VIN or by measuring its blades rather than assuming. The two sides are different lengths; a matched pair of one size is wrong. Press the release button on top of the wiper and slide the blade out of the arm end; never let a bare arm snap onto the glass. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades-rear', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2024,
title: 'Rear Wiper Blade — 2024 Chevrolet Trax 1.2L Turbo (30.0 cm — GM 42709516)',
oemBrand: 'Chevrolet (OEM)', oemPart: 'Rear 30.0 cm (11.8 in) — GM 42709516; no ACDelco number printed',
rows: [
{ brand: 'Chevrolet (OEM)', part: '42709516', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM)', part: '42709516', price: '—', where: 'eBay', nolisting: true },
],
companion: 'From the Maintenance Replacement Parts table in the genuine <b>2024</b> Trax manual (GMNA 17041293, p.292): <b>rear blade 30.0 cm (11.8 in), GM 42709516</b>, with no ACDelco number printed. <b>Scope honesty:</b> 2024 only, because the 2025 and 2026 manuals contain no parts table — confirm a later car by VIN or measurement. Rear blades are their own fitting, not a shortened front blade, and this one is far shorter than either front blade (60.0 / 45.0 cm). Replace it when it streaks rather than letting a torn rubber score the rear glass and its defogger grid. No verified specific listing yet — grey rows.'
},
{
partId: 'headlight-bulb', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Headlight Bulb — 2024–2026 Chevrolet Trax 1.2L Turbo (LED High/Low Beam — No Serviceable Bulb)',
oemBrand: 'GM spec', oemPart: 'LED high-beam/low-beam headlamp with LED DRL and parking lamps; LED sidemarker — no replaceable headlamp bulb listed',
rows: [
{ brand: 'GM spec', part: 'LED headlamp (no serviceable bulb)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'LED headlamp (no serviceable bulb)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry that saves a wasted order: the Trax manuals describe an <b>LED high/low-beam headlamp and DRL in the headlamp assembly</b>, an <b>LED sidemarker</b>, and state that for replacement of any LED lighting assembly, contact your dealer. The Exterior Lamp Bulb Number table lists <b>no headlamp bulb at all</b> — only three incandescent positions on the whole car (see the exterior-light-bulbs entry). GM also cautions: <b>do not replace incandescent bulbs with aftermarket LED replacement bulbs</b>, it can damage the electrical system. A dead headlamp here is an assembly, driver or wiring diagnosis. Headlamp aim is preset; crash damage is the usual reason it needs attention. No verified specific listing — grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Exterior Light Bulbs — 2024–2026 Chevrolet Trax 1.2L Turbo (Only Three Bulbs Listed: W16W / WY28/8W / W21W LL)',
oemBrand: 'GM spec', oemPart: 'Back-up lamps W16W; front turn signal/parking lamps WY28/8W; tail/stop/turn W21W LL — everything else LED/dealer',
rows: [
{ brand: 'GM spec', part: 'W16W / WY28/8W / W21W LL', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'W16W / WY28/8W / W21W LL', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the complete Exterior Lamp Bulb Number table from the 2025 manual, identical in the 2026 book, is only three lines: <b>back-up lamps W16W; front turn signal/parking lamps WY28/8W; tail/stop/turn W21W LL</b>. That shortness is the point: the headlamps, DRLs, parking lamps in the headlamp and sidemarkers are LED, and GM directs any bulb-changing procedure not listed to the dealer — so a long aftermarket \'Trax bulb chart\' naming a bulb for every position is describing another car or inventing rows. Hold a new bulb by its base only, and do not substitute aftermarket LEDs for these incandescents (GM\'s caution). The turn-signal and brake-light entries break out the two common swaps. No verified specific listing yet — grey rows.'
},
{
partId: 'turn-signal-bulb', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Turn Signal Bulb — 2024–2026 Chevrolet Trax 1.2L Turbo (Front WY28/8W — Rear in the W21W LL Tail/Stop/Turn)',
oemBrand: 'GM spec', oemPart: 'Front turn signal/parking WY28/8W; rear turn shares the tail/stop/turn W21W LL',
rows: [
{ brand: 'GM spec', part: 'WY28/8W / W21W LL', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'WY28/8W / W21W LL', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the manuals\' bulb table gives the <b>front turn signal/parking lamp as WY28/8W</b> (amber, dual wattage) and puts the rear turn function in the <b>tail/stop/turn W21W LL</b>. <b>Traps:</b> front and rear are different bulbs, so a single \'Trax turn signal bulb\' with no position named is incomplete; the amber Y in WY28/8W matters in a clear lens; and a fast flash after a swap usually means the wrong wattage went in. Front access is the socket out of the headlamp assembly, bulb pulled straight out. The sidemarker beside it is LED — there is no sidemarker bulb to change. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-light-bulb', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Brake Light Bulb — 2024–2026 Chevrolet Trax 1.2L Turbo (Tail/Stop/Turn W21W LL — Back-Up W16W)',
oemBrand: 'GM spec', oemPart: 'Tail/stop/turn W21W LL; back-up lamps W16W',
rows: [
{ brand: 'GM spec', part: 'W21W LL / W16W', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'W21W LL / W16W', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the bulb table in the 2025 and 2026 manuals gives <b>tail/stop/turn as W21W LL</b> and the <b>back-up lamps as W16W</b>, the two serviceable bulbs in the taillamp. GM\'s caution is worth obeying: <b>do not remove the taillamp assembly to replace a bulb — use the liftgate opening to access it</b>, because improper removal causes leaks and water intrusion. Pull the old bulb straight out of its socket, keep fingers off the glass, and check tail, stop and turn functions before you close up. LL means long-life; a plain W21W fits the socket but is not the specified bulb. No verified specific listing yet — grey rows.'
},
{
partId: 'spare-tire-kit', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Spare Tire — 2024–2026 Chevrolet Trax 1.2L Turbo (Compact Spare If Equipped — 60 psi, 50 mph Limit)',
oemBrand: 'GM spec', oemPart: 'Compact spare tire (if equipped) — 420 kPa (60 psi); temporary use, speed limited to 80 km/h (50 mph); size on the tire/door label, not printed in the manual',
rows: [
{ brand: 'GM spec', part: 'Compact spare (60 psi, if equipped)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Compact spare (60 psi, if equipped)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified-context entry — the manuals cover a <b>compact spare tire, if this vehicle has one: check it regularly, it should be 420 kPa (60 psi)</b>, it is for temporary use only and <b>vehicle speed should be limited to 80 km/h (50 mph)</b> with it installed. Only one compact spare at a time, no tire chains on it, no automatic car wash with guide rails, and keep the spare tire and its wheel together — they will not mix with other wheels. <b>Honest limit:</b> the manuals print no spare SIZE, so read the size molded on your spare and the Tire and Loading Information label before ordering a replacement, and check the well first — equipment varies. No verified specific listing yet — grey rows.'
},
{
partId: 'fuses-relays', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Fuses & Relays — 2024–2026 Chevrolet Trax 1.2L Turbo (Micro + M-Case, Engine Compartment and Instrument Panel Blocks)',
oemBrand: 'GM spec', oemPart: 'Engine compartment fuse block (micro fuses, M-case fuses, micro/mini relays) + instrument panel fuse block under the driver side of the dash — replace with identical size and rating',
rows: [
{ brand: 'GM spec', part: 'Fuses and relays (match size + rating)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuses and relays (match size + rating)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified-context entry — the 2025 manual maps two blocks: the <b>engine compartment fuse block</b> (micro fuses such as F02 A/C clutch, F08 horn, F12 ignition coil, F44 wash pump; M-case fuses; micro and mini relays including K01 starter and K03 powertrain) and the <b>instrument panel fuse block</b> on the underside of the driver side of the dash, reached by removing the storage compartment. The fuse puller lives in the engine compartment block. <b>GM\'s hard rule:</b> replace a bad fuse with one of the <b>identical size and rating</b> — an oversized fuse can result in a vehicle fire, and fuses not meeting GM\'s original specifications are called dangerous. The car may not have every fuse shown. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Tires — 2024–2026 Chevrolet Trax 1.2L Turbo — HELD (No Sizes or Pressures in the Owner Manuals; Door Label Governs)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no tire size or inflation pressure is printed for this car, on purpose: GM\'s Trax owner manuals (2024, 2025 and 2026, read this pass) contain <b>no tire-size or pressure table</b> — they send you to the <b>Tire and Loading Information label</b> on the car for the original-equipment size and cold pressures, and wheel/tire fitment varies by trim, so a single size headlined for 2024–2026 would be wrong for part of the lineup. <b>Verified context:</b> adjust pressures cold to that label after every rotation, never include the compact spare in the rotation, and wheel nut torque is 140 N·m (100 lb ft). Read your door label and the sidewalls on the car before ordering. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'A/C Refrigerant — 2024–2026 Chevrolet Trax 1.2L Turbo — HELD (Manuals Defer to the Underhood Label)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no refrigerant type or charge weight is printed for this car, on purpose: the Capacities table in all three manuals says, in full, <b>for the air conditioning system refrigerant type and charge amount, see the refrigerant label under the hood</b> — GM publishes neither figure in the book, and borrowing a charge from a Trailblazer, Envista or an aggregator is exactly how a system gets over- or under-charged. <b>Verified context:</b> the schedule does require <b>air conditioning desiccant replacement every seven years</b>, and the headlamps carry their own separate desiccant for fogging. Read your car\'s underhood refrigerant label; charging is weighed, licensed work. Grey rows are placeholders only.'
},
{
partId: 'timing-belt-kit', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: 'Timing Belt — 2024–2026 Chevrolet Trax 1.2L Turbo — HELD (150,000 mi / 15-Year Interval Verified; No Belt Number)',
oemBrand: 'Chevrolet (OEM)', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet (OEM)', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM)', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no timing belt or kit number is printed for this car, on purpose: the owner manuals publish the service but no part number, and no GM catalog page naming this car\'s belt was verified this pass. <b>Verified context, and it is the important part:</b> this 1.2L three-cylinder has a <b>timing belt and an oil pump drive belt</b>, and the schedule says <b>replace the oil pump drive belt and timing belt at 240,000 km (150,000 mi) or every 15 years, whichever comes first</b> — this is not a timing-chain engine, whatever a listing claims, and the two belts are one job. Oil quality and interval are belt life on an engine like this; see the engine-oil entry\'s dexos1 and grade split. Confirm belt numbers by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2024, y1: 2026,
title: '12V Car Battery — 2024–2026 Chevrolet Trax 1.2L Turbo — HELD (No Group Size or CCA in the Owner Manuals)',
oemBrand: 'Chevrolet (OEM)', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet (OEM)', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM)', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no battery group size, CCA or part number is printed for this car, on purpose: the Trax manuals cover the 12-volt battery\'s care and jump starting but publish <b>no group, capacity or number</b>, and no GM or battery-maker primary source naming the 2024–2026 Trax was verified this pass. <b>Verified context:</b> the battery and its terminals are in the engine compartment on the driver side, the positive terminal under a trim cover; the car has stop/start and an electric parking brake that cannot be released without 12-volt power, so a weak battery strands this car more completely than most — and stop/start duty is why the fitted battery\'s type must be matched, not downgraded. Read the label on the battery in the car or confirm by VIN. Grey rows are placeholders only.'
},
// Batch 783: Chevrolet Trax 2025 — built 2026-12-11.
{
partId: 'complete-transmission', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Transmission — 2025 Chevrolet Trax 1.2L Turbo (Automatic, Speed Count Not Printed)',
oemBrand: 'GM spec', oemPart: 'Automatic transmission assembly (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Automatic transmission assembly (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Automatic transmission assembly (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Engine Specifications table p.295 lists both 2025 engines — <b>1.2L L3 LIH VIN code 2 and LBP VIN code P</b> — with Transmission shown only as <b>Automatic</b>: this book prints no speed count, so no gear count is headlined from it. Fluid is <b>DEXRON VI</b> p.291 and there is <b>no owner fluid-level check</b> p.226. Severe schedule changes fluid and filter every 45,000 mi p.288. Assembly, case and control integration HELD by VIN. Trailblazer, Encore GX and Envista sameness <b>NEEDS CONFIRMATION</b> — siblings are not this car. Grey rows.'
},
{
partId: 'transmission-filter', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Transmission Filter — 2025 Chevrolet Trax 1.2L Turbo (Severe Schedule Only)',
oemBrand: 'GM spec', oemPart: 'Transmission filter (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Transmission filter (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Transmission filter (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The only filter interval in this book is the <b>severe schedule p.288: change automatic transmission fluid and filter every 72,000 km (45,000 mi)</b>; the normal schedule pages read name no ATF or filter interval — that scoping is printed here exactly as the book prints it. No dipstick or owner check p.226 and DEXRON VI p.291 (live fluid entry). Pan, strainer or inline design and serviceability are not printed and are <b>NEEDS CONFIRMATION</b> from GM service info. Grey rows.'
},
{
partId: 'torque-converter', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Torque Converter — 2025 Chevrolet Trax 1.2L Turbo',
oemBrand: 'GM spec', oemPart: 'Torque converter (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Torque converter (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Torque converter (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Automatic transmission p.295 and DEXRON VI p.291; no converter, lockup or stall specification is printed in this book. Converter sameness between LIH and LBP cars is <b>NEEDS CONFIRMATION</b> — the book separates the engines only by VIN code and fuel capability. Front seal and one-time-use hardware audited with the job, HELD by VIN. Grey rows.'
},
{
partId: 'thermostat', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Thermostat — 2025 Chevrolet Trax 1.2L Turbo',
oemBrand: 'GM spec', oemPart: 'Thermostat/housing (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Thermostat/housing (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Thermostat/housing (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Cooling system pp.228-231: <b>DEX-COOL meeting GM Standard GMW3420, 50/50 with clean drinkable water, designed to remain 6 years or 150,000 mi</b> p.228; system capacity <b>6.0 L (6.3 qt)</b> p.294 (live coolant entry). Thermostat design, housing integration and opening temperature are not printed in this book and are HELD; older 1.4L Trax thermostat fitment is a different car and <b>NEEDS CONFIRMATION</b> never assumed. Seal and coolant with the job. Grey rows.'
},
{
partId: 'water-pump', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Water Pump — 2025 Chevrolet Trax 1.2L Turbo',
oemBrand: 'GM spec', oemPart: 'Water pump (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Water pump (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Water pump (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Cooling system pp.228-231 and compartment diagram p.228. The engine-compartment fuse list p.244 names an <b>F20 AUX WATER PUMP</b> fuse, so an auxiliary electric pump circuit exists on equipped cars — which pump a complaint needs, main or auxiliary, is <b>NEEDS CONFIRMATION</b> from GM service info, never built from the fuse label alone. Main pump drive and integration are not diagrammed in the owner pages read and are HELD. Gaskets, seals and DEX-COOL in the audit. Grey rows.'
},
{
partId: 'radiator', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Radiator — 2025 Chevrolet Trax 1.2L Turbo',
oemBrand: 'GM spec', oemPart: 'Radiator (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Radiator (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Radiator (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Cooling system pp.228-231, surge tank and pressure cap diagrammed p.228, overheating pp.231-232. Core size, fan and condenser integration and cap rating are not printed and are HELD by VIN. Sibling Trailblazer and Encore GX radiators are <b>NEEDS CONFIRMATION</b>, never sold as Trax parts on platform sameness. Grey rows.'
},
{
partId: 'cooling-fan', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Cooling Fan — 2025 Chevrolet Trax 1.2L Turbo',
oemBrand: 'GM spec', oemPart: 'Cooling fan assembly (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Cooling fan assembly (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Cooling fan assembly (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Compartment diagram p.228 item 2 is the <b>engine cooling fan, out of view</b>, and the overheating section p.231 says a running fan is the check when the warning shows. The fuse pages name <b>cooling fan low, mid and high circuits and relays</b> pp.245-246, so fan control is multi-stage — fan count, shroud, motor and module integration are not printed and are HELD. Never reach near an underhood electric fan, p.228 warning. Grey rows.'
},
{
partId: 'radiator-hoses', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Radiator / Coolant Hoses — 2025 Chevrolet Trax 1.2L Turbo',
oemBrand: 'GM spec', oemPart: 'Coolant hoses (each, by position/VIN) — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Coolant hoses (each, by position/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Coolant hoses (each, by position/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Coolant pp.228-231; the fill procedure p.231 uses the <b>upper radiator hose getting hot</b> as the warm-up check. The radiator pair is not the whole job: heater hoses, small bypass and surge-tank lines, clamps and every disturbed seal belong in the audit. Hose numbers, lengths and clamp types are not printed and are HELD by position and VIN. Grey rows.'
},
{
partId: 'alternator', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Alternator — 2025 Chevrolet Trax 1.2L Turbo (Output HELD)',
oemBrand: 'GM spec', oemPart: 'Alternator (each, by VIN) — number and output HELD',
rows: [
{ brand: 'GM spec', part: 'Alternator (each, by VIN) — number and output HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Alternator (each, by VIN) — number and output HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Battery section p.234: the car carries an <b>AGM 12-volt battery</b> and AGM charging is limited to <b>14.8 volts</b> where the charger offers an AGM setting. Alternator output, pulley design and part number are not printed in this book and are HELD — never a generic small-GM alternator by engine size. Stop/Start cycling p.178 makes charging-state diagnosis start at the battery. Grey rows.'
},
{
partId: 'starter', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Starter — 2025 Chevrolet Trax 1.2L Turbo (Stop/Start)',
oemBrand: 'GM spec', oemPart: 'Starter motor (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Starter motor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Starter motor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Stop/Start system p.178 and the starter switch check p.235 (the car should start only in P or N). A stop-start car cycles starting hardware far more than an old key-start Trax; starter rating and design are not printed and are HELD. AGM battery state p.234 is checked first — a weak battery imitates a bad starter. Grey rows.'
},
{
partId: 'drive-belt', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Drive Belt — 2025 Chevrolet Trax 1.2L Turbo (Routing Diagram Only)',
oemBrand: 'GM spec', oemPart: 'Accessory drive belt (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Accessory drive belt (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Accessory drive belt (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'P.295 prints the <b>Engine Drive Belt Routing for the 1.2L L3 Engine</b> as a diagram only — no belt number, length or rib count. <b>Trap:</b> this external belt is not the internal wet timing belt: the schedule p.287 separately orders the <b>oil pump drive belt and timing belt replaced at 150,000 mi or 15 years</b> (live timing entry). Routing is read off the p.295 diagram for this engine only; sibling routings <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'belt-tensioner', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Belt Tensioner — 2025 Chevrolet Trax 1.2L Turbo',
oemBrand: 'GM spec', oemPart: 'Drive belt tensioner (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Drive belt tensioner (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Drive belt tensioner (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The book prints the belt routing diagram p.295 and nothing about tensioner design — automatic versus manual tensioning is <b>NEEDS CONFIRMATION</b> from GM service info, never assumed from older Trax engines. Belt, tensioner and idlers are one audit; a noisy tensioner is not sold a belt alone on hope. Grey rows.'
},
{
partId: 'ignition-coils', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Ignition Coils — 2025 Chevrolet Trax 1.2L Turbo (Set Of 3)',
oemBrand: 'GM spec', oemPart: 'Ignition coils (set of 3 / each, by VIN) — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Ignition coils (set of 3 / each, by VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Ignition coils (set of 3 / each, by VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Three-cylinder L3 engine p.295, so the whole-job quantity is <b>three coils</b>, never a four-pack from the old 1.4L car. Spark plug gap <b>0.6-0.7 mm, preset, do not re-gap</b> p.295; plugs replaced every 60,000 mi p.287 (live plug entry); the fuse list p.244 names an <b>F12 IGNITION COIL</b> circuit. Coil design, boots and cylinder-position sameness are not printed and are HELD. Grey rows.'
},
{
partId: 'fuel-filter', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Fuel Filter — 2025 Chevrolet Trax 1.2L Turbo (Serviceability Not Printed)',
oemBrand: 'GM spec', oemPart: 'Fuel filter (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Fuel filter (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel filter (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Fuel section pp.210-212 and the maintenance schedule pp.286-288 name <b>no fuel filter, no location and no filter interval</b> in the pages read — in-tank integration and standalone serviceability are <b>NEEDS CONFIRMATION</b> from GM service info before any filter is sold. Do not sell an inline filter on schedule habit. Seals audited with any tank opening. Grey rows.'
},
{
partId: 'fuel-pump', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Fuel Pump — 2025 Chevrolet Trax 1.2L Turbo',
oemBrand: 'GM spec', oemPart: 'Fuel pump module (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Fuel pump module (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel pump module (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Fuel tank <b>50 L (13.2 gal)</b> p.294 and the capless filler p.213. The owner book does not diagram the in-tank module, sender, or any engine-side high-pressure hardware, so which pump a complaint needs is <b>NEEDS CONFIRMATION</b> from GM service info. Module, sender, seal and lock ring are one audit, HELD by VIN. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Fuel Filler Cap — 2025 Chevrolet Trax 1.2L Turbo (None — Capless)',
oemBrand: 'GM spec', oemPart: 'No fuel filler cap — capless refueling system',
rows: [
{ brand: 'GM spec', part: 'No fuel filler cap — capless refueling system', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'No fuel filler cap — capless refueling system', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Filling the Tank p.213: <b>the capless refueling system does not have a fuel cap</b> — push and release the rearward center edge of the fuel door, insert and latch the nozzle. A catalog cap for this car is a wrong part. Portable-container filling needs the <b>capless funnel adapter</b> p.214. The door, funnel and seal are the real service pieces, HELD by VIN. Grey placeholders.'
},
{
partId: 'catalytic-converter', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Catalytic Converter — 2025 Chevrolet Trax 1.2L Turbo',
oemBrand: 'GM spec', oemPart: 'Catalyst (each, by VIN/emissions) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Catalyst (each, by VIN/emissions) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Catalyst (each, by VIN/emissions) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Prohibited fuels p.211: fuels over the allowed ethanol level, methanol-bearing fuels and metal-bearing fuels <b>can damage the emissions control system and spark plugs</b>; E85 additives caution p.212. Catalyst count, position, manifold integration and emissions certification are not printed in this book — HELD by VIN, every position confirmed before selling one. Gaskets and hardware audited. Grey rows.'
},
{
partId: 'exhaust-pipe', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Exhaust Pipe — 2025 Chevrolet Trax 1.2L Turbo',
oemBrand: 'GM spec', oemPart: 'Exhaust pipe sections (each, by VIN) — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Exhaust pipe sections (each, by VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Exhaust pipe sections (each, by VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Engine exhaust section p.182 is safety and carbon-monoxide guidance only; the book prints no exhaust routing, section breaks or diameters. Front-wheel-drive packaging (task scope: US 2025 Trax is FWD) and the underfloor routing are confirmed on the car and in GM service info before selling a section. Gaskets, hangers and hardware audited, all HELD. Grey rows.'
},
{
partId: 'muffler', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Muffler — 2025 Chevrolet Trax 1.2L Turbo',
oemBrand: 'GM spec', oemPart: 'Muffler (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Muffler (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Muffler (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'No exhaust drawing, muffler position or trim split is printed in the owner pages read. Trim and rear-styling sameness across the 2025 Trax line is <b>NEEDS CONFIRMATION</b> by VIN before selling an assembly; hangers and gasket ride with the job. Grey rows.'
},
{
partId: 'cv-axle', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'CV Axles — 2025 Chevrolet Trax 1.2L Turbo (Front Corners)',
oemBrand: 'GM spec', oemPart: 'CV axle (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'CV axle (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CV axle (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'US 2025 Trax is front-wheel drive (task scope); the driven corners are the front pair. <b>Boilerplate trap:</b> the schedule pp.287-288 prints rear-axle-fluid and AWD lines worded <b>if equipped with AWD</b>, and the spare section p.270 mentions AWD if equipped — this book carries shared GM boilerplate and those lines do not create a rear driveline on this car; sell no rear axle, transfer or rear CV parts from them. Front axle lengths and joint sameness by side are HELD by VIN; boots, seals and one-time-use hardware per corner. Grey rows.'
},
{
partId: 'steering-rack', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Steering Rack — 2025 Chevrolet Trax 1.2L Turbo (Electric Power Steering)',
oemBrand: 'GM spec', oemPart: 'Electric steering rack/gear (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Electric steering rack/gear (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Electric steering rack/gear (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Electric Power Steering p.165: <b>the vehicle has electric power steering and no power steering fluid</b>; assist can reduce after extended holding at full lock and returns as the system cools. Rack ratio, motor and module integration and any trim tuning are not printed and are HELD. Never a hydraulic rack or pump. Alignment and driver-assistance camera checks ride with the job. Grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Power Steering Fluid — 2025 Chevrolet Trax (None — Electric Steering)',
oemBrand: 'GM spec', oemPart: 'No power steering fluid — electric power steering',
rows: [
{ brand: 'GM spec', part: 'No power steering fluid — electric power steering', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'No power steering fluid — electric power steering', price: '—', where: 'eBay', nolisting: true },
],
companion: 'P.165 verbatim in substance: <b>the vehicle has electric power steering, it does not have power steering fluid, and regular maintenance is not required</b>. The fluids table p.291 lists no steering fluid either. Nothing to buy or flush; a catalog pump, hose or fluid for this car is a wrong part. Grey placeholders.'
},
{
partId: 'front-brake-pads', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Front Brake Pads — 2025 Chevrolet Trax 1.2L Turbo (Axle Set)',
oemBrand: 'GM spec', oemPart: 'Front brake pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Front brake pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Front brake pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Brakes pp.233-234: disc brake linings carry <b>built-in wear indicators</b> that sound when linings are worn, and <b>brake pads are replaced as complete axle sets</b> p.233. GM-approved DOT 4 fluid p.233 (live fluid entry). Pad shape, wear-sensor style and any trim split are not printed in this book and are HELD by VIN — retailer diameter and shape charts do not settle them. Grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 Chevrolet Trax 1.2L Turbo (Axle Set, EPB)',
oemBrand: 'GM spec', oemPart: 'Rear brake pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Rear brake pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear brake pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Same axle-set and wear-indicator rules pp.233-234 as the front, plus the <b>Electric Parking Brake p.185</b> at the rear: rear pad service needs the EPB service procedure from GM service info — pistons are never forced. Pad number and sensor style HELD by VIN. Grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Front Brake Rotors — 2025 Chevrolet Trax 1.2L Turbo (Pair)',
oemBrand: 'GM spec', oemPart: 'Front rotors (pair, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Front rotors (pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Front rotors (pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disc brakes pp.233-234 with axle-set pad replacement. No rotor diameter, thickness or minimum-thickness figure is printed in this book, so no size is headlined from retailer data this pass — sizes are HELD by VIN and measured on the car. Properly torqued wheel nuts help prevent brake pulsation p.233; wheel nut torque <b>140 Nm (100 lb ft)</b> p.294. Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 Chevrolet Trax 1.2L Turbo (Pair, EPB)',
oemBrand: 'GM spec', oemPart: 'Rear rotors (pair, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Rear rotors (pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear rotors (pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disc brakes pp.233-234 and the Electric Parking Brake p.185. Rotor sizes are not printed and are HELD exactly as at the front; rear sameness with the front is never assumed. EPB service procedure from GM service info before the calipers come off. Grey rows.'
},
{
partId: 'brake-caliper', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Brake Calipers — 2025 Chevrolet Trax 1.2L Turbo (By Corner, EPB Rear)',
oemBrand: 'GM spec', oemPart: 'Caliper (each, by corner/VIN) — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Caliper (each, by corner/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Caliper (each, by corner/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Brakes pp.233-234 and EPB p.185. Caliper, bracket and piston designs are not printed; rear calipers integrate the parking brake function, so front and rear are never interchanged on shape alone. Seals, boots, pins and hardware per corner, HELD by VIN. Grey rows.'
},
{
partId: 'electric-parking-brake-actuator', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Electronic Parking Brake — 2025 Chevrolet Trax 1.2L Turbo',
oemBrand: 'GM spec', oemPart: 'EPB actuator/caliper (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'EPB actuator/caliper (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'EPB actuator/caliper (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Electric Parking Brake p.185: <b>the EPB can be applied when the vehicle is on or off, and if there is not enough electrical power the EPB cannot be applied or released</b> — a dead-battery car is a release problem before it is a brake job, and towing needs the EPB released pp.273-274. Actuator-to-caliper integration and the service retract procedure are HELD for GM service info. Grey rows.'
},
{
partId: 'front-suspension-strut', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Front Struts — 2025 Chevrolet Trax 1.2L Turbo',
oemBrand: 'GM spec', oemPart: 'Front strut (each / pair, by side/VIN) — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Front strut (each / pair, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Front strut (each / pair, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The Multi-Point Inspection p.289 lists <b>shocks and struts, steering components and axle boots</b> as inspection items, but this book prints no front suspension design, spring or trim split — design and numbers are HELD by VIN and trim, never copied from Trailblazer or Encore GX listings without verification (<b>NEEDS CONFIRMATION</b>). Mounts, bearings and boots audited; alignment with the job. Grey rows.'
},
{
partId: 'rear-shock-absorber', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Rear Shocks — 2025 Chevrolet Trax 1.2L Turbo',
oemBrand: 'GM spec', oemPart: 'Rear shock absorber (each / pair, by VIN) — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Rear shock absorber (each / pair, by VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear shock absorber (each / pair, by VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'MPVI shock and strut inspection p.289; no rear suspension design or damping split is printed in the owner pages read. Numbers HELD by VIN and trim. Mounts and hardware audited with the pair. Grey rows.'
},
{
partId: 'wheel-hub-assembly', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Wheel Hubs / Bearings — 2025 Chevrolet Trax 1.2L Turbo',
oemBrand: 'GM spec', oemPart: 'Hub assembly (each, by corner/VIN) — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Hub assembly (each, by corner/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Hub assembly (each, by corner/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Wheel nut torque <b>140 Nm (100 lb ft)</b> p.294 and TPMS sections pp.253-259. Driven front corners and undriven rear corners are different service problems; speed-sensor integration, axle nut and one-time-use hardware are not printed and are HELD by corner and VIN. No tire size is taken from this book — the book prints none, the door label governs (live tire entry). Grey rows.'
},
{
partId: 'wiper-blades-front', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Front Wiper Blades — 2025 Chevrolet Trax 1.2L Turbo (2025 Lengths HELD)',
oemBrand: 'GM spec', oemPart: 'Front wiper blades (pair, by VIN) — numbers and lengths HELD for 2025',
rows: [
{ brand: 'GM spec', part: 'Front wiper blades (pair, by VIN) — numbers and lengths HELD for 2025', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Front wiper blades (pair, by VIN) — numbers and lengths HELD for 2025', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Wiper Blade Replacement p.236: blades are replaced periodically per the schedule, the front blades release with the <b>button on the top side of the wiper</b>, and <b>for proper type and length, see your dealer</b> — this 2025 book prints no blade length or part number, so the 2024 manual table numbers are <b>not republished here as 2025-verified</b>; they stay on the live 2024-scoped entries until a 2025 primary source confirms them. Grey rows.'
},
{
partId: 'wiper-blades-rear', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Rear Wiper Blade — 2025 Chevrolet Trax 1.2L Turbo (2025 Length HELD)',
oemBrand: 'GM spec', oemPart: 'Rear wiper blade (each, by VIN) — number and length HELD for 2025',
rows: [
{ brand: 'GM spec', part: 'Rear wiper blade (each, by VIN) — number and length HELD for 2025', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear wiper blade (each, by VIN) — number and length HELD for 2025', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Rear Wiper Blade Replacement p.237: the rear blade and arm carry a <b>protective cover that must be removed first</b>, slid with a plastic tool, before the release lever frees the blade. Length and number are dealer-referred p.236 and not printed in this book — HELD for 2025 exactly as at the front, never copied forward silently. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Headlight Assemblies — 2025 Chevrolet Trax 1.2L Turbo (LED, Desiccant)',
oemBrand: 'GM spec', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'P.239: the car has an <b>LED high/low-beam headlamp and DRL in the headlamp assembly</b>, several LED lamps are dealer-replacement assemblies, and headlamp aim is preset p.238. The book also prints a <b>headlamp desiccant</b> note p.238 — lasting internal fogging is a desiccant/service issue, not a bulb. The only serviceable exterior bulbs in the chart p.239 are back-up <b>W16W</b>, front turn <b>WY28/8W</b> and tail/stop/turn <b>W21W LL</b> (live bulb entries). Base versus uplevel lamp splits HELD by side and VIN; never an aftermarket LED bulb swap, p.238 caution. Grey rows.'
},
// Batch 954: Chevrolet Trax 2026 layer — built 2026-12-13.
{
partId: 'complete-transmission', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Complete Transmission — 2026 Chevrolet Trax (Hydra-Matic 6T40 Six-Speed Automatic Verified for 2026 in Chevrolet Pressroom — Assembly Number HELD)',
oemBrand: 'GM spec', oemPart: 'Hydra-Matic 6T40 six-speed automatic (assembly, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Hydra-Matic 6T40 six-speed automatic (assembly, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Hydra-Matic 6T40 six-speed automatic (assembly, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Application <b>verified for 2026</b>: Chevrolet Pressroom\'s 2026 Trax specifications (read first-hand this run) name the transmission <b>Hydra-Matic 6T40 six-speed automatic</b> (final drive 3.53:1) behind the single ECOTEC 1.2L Turbo — there is no CVT, no manual and no AWD variant on this car. The genuine <b>2026 Owner\'s Manual (86527833 A) lists its fluid as <b>DEXRON VI</b> (Recommended Fluids, p.296) and severe service changes fluid AND filter every 45,000 mi. Assembly, TCM and calibration numbers are HELD — confirm by VIN. Grey rows.'
},
{
partId: 'transmission-filter', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Transmission Filter — 2026 Chevrolet Trax (Severe-Service Fluid and Filter Change at 45,000 mi Verified for 2026 — Number HELD)',
oemBrand: 'GM spec', oemPart: 'Transmission filter (each, by VIN) — number HELD; severe-service change verified',
rows: [
{ brand: 'GM spec', part: 'Transmission filter (each, by VIN) — number HELD; severe-service change verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Transmission filter (each, by VIN) — number HELD; severe-service change verified', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Service <b>verified for 2026, number held</b>: the genuine <b>2026 Owner\'s Manual (86527833 A) Severe Service schedule orders <b>change automatic transmission fluid and filter every 72,000 km (45,000 mi)</b>; the Normal schedule prints no routine filter interval. Fluid is <b>DEXRON VI</b> (p.296). Filter, pan gasket and seal numbers are HELD for GM catalog data — a seal audit is owed with the job. Grey rows are placeholders only.'
},
{
partId: 'drive-belt', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Drive Belt — 2026 Chevrolet Trax (1.2L L3 Routing Diagram Printed in the 2026 Manual — Number HELD)',
oemBrand: 'GM spec', oemPart: 'Accessory drive belt (each, by VIN) — number HELD; 1.2L L3 routing printed',
rows: [
{ brand: 'GM spec', part: 'Accessory drive belt (each, by VIN) — number HELD; 1.2L L3 routing printed', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Accessory drive belt (each, by VIN) — number HELD; 1.2L L3 routing printed', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Routing <b>verified for 2026, number held</b>: Technical Data (p.300) prints the <b>Engine Drive Belt Routing for the 1.2L L3 Engine</b> — one engine, one routing. Belt, tensioner and idler numbers and any inspection interval are HELD. This is the ACCESSORY belt — not the internal timing/oil-pump belts (150,000 mi / 15 years per the schedule, covered in the live timing-belt-kit entry). Grey rows are placeholders only.'
},
{
partId: 'fuel-filler-cap', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Fuel Filler Cap — 2026 Chevrolet Trax (NONE — Capless Refueling Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'No fuel filler cap — capless refueling system (funnel adapter for portable containers)',
rows: [
{ brand: 'GM spec', part: 'No fuel filler cap — capless refueling system (funnel adapter for portable containers)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'No fuel filler cap — capless refueling system (funnel adapter for portable containers)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified for 2026: the genuine <b>2026 Owner\'s Manual (86527833 A) Filling the Tank section (p.217-218) states <b>the capless refueling system does not have a fuel cap</b> — two internal flapper doors seal the filler, and portable-container filling requires the <b>capless funnel adapter</b> stored with the car. <b>Trap:</b> do NOT sell a screw-on cap for this car (the sibling Trailblazer takes a real cap — siblings are never this car\'s verification), and the E85 answer is read off the <b>yellow sticker on the fuel door</b>, not a cap color. Funnel/door numbers HELD. Grey rows mark honest absence.'
},
{
partId: 'power-steering-fluid', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Power Steering Fluid — 2026 Chevrolet Trax (NONE — Electric Power Steering, Verified for 2026 in the Manual and Chevrolet Pressroom)',
oemBrand: 'GM spec', oemPart: 'NONE — column-mounted electric power-assisted steering; no fluid, reservoir or pump',
rows: [
{ brand: 'GM spec', part: 'NONE — column-mounted electric power-assisted steering; no fluid, reservoir or pump', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'NONE — column-mounted electric power-assisted steering; no fluid, reservoir or pump', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified NONE for 2026</b>: the genuine <b>2026 Owner\'s Manual (86527833 A) states the vehicle has <b>electric power steering and does not have power steering fluid</b>, and Chevrolet Pressroom\'s 2026 Trax specifications (read first-hand this run) list <b>column-mounted electric power-assisted rack-and-pinion</b> steering; the fluids table (p.296) has no steering line. Nothing to buy, top up or flush — heavy steering is EPS, battery, tire or alignment diagnosis. Rack/motor numbers HELD in their own entry. Grey rows mark honest absence.'
},
{
partId: 'steering-rack', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Steering Rack — 2026 Chevrolet Trax (Column-Mounted Electric Rack-and-Pinion Verified for 2026 — Number HELD)',
oemBrand: 'GM spec', oemPart: 'Electric steering rack/gear (each, by VIN) — number HELD; EPS type verified',
rows: [
{ brand: 'GM spec', part: 'Electric steering rack/gear (each, by VIN) — number HELD; EPS type verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Electric steering rack/gear (each, by VIN) — number HELD; EPS type verified', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Type <b>verified for 2026, number held</b>: Chevrolet Pressroom\'s 2026 Trax specifications (read first-hand this run) list <b>column-mounted electric power-assisted rack-and-pinion</b> steering, and the manual\'s EPS section confirms there is no hydraulic assist and no fluid service. Rack, motor, tie-rod and boot numbers are HELD — confirm by VIN, and expect a steering-angle/learn procedure after replacement per GM service information (procedure HELD). Grey rows are placeholders only.'
},
{
partId: 'electric-parking-brake-actuator', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Electric Parking Brake — 2026 Chevrolet Trax (EPB Verified for 2026 in the 2026 Manual — Actuator Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'EPB actuator/caliper (each, by VIN) — number HELD; EPB system verified',
rows: [
{ brand: 'GM spec', part: 'EPB actuator/caliper (each, by VIN) — number HELD; EPB system verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'EPB actuator/caliper (each, by VIN) — number HELD; EPB system verified', price: '—', where: 'eBay', nolisting: true }
],
companion: 'System <b>verified for 2026, hardware held</b>: the genuine <b>2026 Owner\'s Manual (86527833 A) carries the <b>Electric Parking Brake</b> (instrument-panel overview and p.190 operation) — rear pad service on this car is EPB service-mode work; never force a rear caliper piston by hand. Actuator, caliper and switch numbers and the service procedure are HELD for GM service information. Grey rows are placeholders only.'
},
{
partId: 'front-suspension-strut', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Front Struts — 2026 Chevrolet Trax (MacPherson Strut Design Verified for 2026 in Chevrolet Pressroom — Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'Front strut (each / pair, by side/VIN) — numbers HELD; MacPherson design verified',
rows: [
{ brand: 'GM spec', part: 'Front strut (each / pair, by side/VIN) — numbers HELD; MacPherson design verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Front strut (each / pair, by side/VIN) — numbers HELD; MacPherson design verified', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Design <b>verified for 2026, numbers held</b>: Chevrolet Pressroom\'s 2026 Trax specifications (read first-hand this run) list the front suspension as <b>MacPherson strut with coil-over spring and direct-acting stabilizer bar</b>. Strut, mount, bearing and spring numbers are HELD — confirm by VIN and trim (wheel/tire packages differ by trim), service in axle pairs, and align after replacement. Grey rows are placeholders only.'
},
{
partId: 'rear-shock-absorber', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Rear Shocks — 2026 Chevrolet Trax (Compound Crank Rear With Twin-Tube Shocks Verified for 2026 — Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'Rear shock absorber (each / pair, by VIN) — numbers HELD; twin-tube design verified',
rows: [
{ brand: 'GM spec', part: 'Rear shock absorber (each / pair, by VIN) — numbers HELD; twin-tube design verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear shock absorber (each / pair, by VIN) — numbers HELD; twin-tube design verified', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Design <b>verified for 2026, numbers held</b>: Chevrolet Pressroom\'s 2026 Trax specifications (read first-hand this run) list the rear suspension as <b>compound crank (torsion beam) with coil springs and twin-tube shock absorbers</b> — there are no rear struts on this car. Shock and mount numbers are HELD; service in pairs and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'ac-desiccant', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'A/C Desiccant — 2026 Chevrolet Trax (Seven-Year Replacement Verified for 2026 in the 2026 Owner\'s Manual — Number HELD)',
oemBrand: 'GM spec', oemPart: 'Air Conditioning Desiccant — replace every seven years (2026 manual schedule); number HELD',
rows: [
{ brand: 'GM spec', part: 'Air Conditioning Desiccant — replace every seven years (2026 manual schedule); number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Air Conditioning Desiccant — replace every seven years (2026 manual schedule); number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Service <b>verified for 2026, number held</b>: the genuine <b>2026 Owner\'s Manual (86527833 A) Owner Checks order <b>Air Conditioning Desiccant replacement every seven years</b> — a complex dealer service the system requires for longevity and efficient operation. No desiccant number was printed in a 2026 source read this run. The headlamp desiccant, if fitted, is a DIFFERENT part — do not merge them. Grey rows are placeholders only.'
},
{
partId: 'tpms-sensor', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'TPMS Sensors — 2026 Chevrolet Trax (System With Tire Fill Alert Verified for 2026 in Chevrolet Pressroom — Sensor Number HELD)',
oemBrand: 'GM spec', oemPart: 'Tire Pressure Monitoring System with tire fill alert — sensor number HELD',
rows: [
{ brand: 'GM spec', part: 'Tire Pressure Monitoring System with tire fill alert — sensor number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Tire Pressure Monitoring System with tire fill alert — sensor number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'System <b>verified for 2026, number held</b>: Chevrolet Pressroom\'s 2026 Trax specifications (read first-hand this run) list a <b>standard Tire Pressure Monitor System including tire fill alert (excludes the spare tire, if equipped)</b> for 2026, and the manual carries the TPMS operation sections. No primary source read this run printed a sensor part number for the 2026 car, so none is printed rather than borrowed from a sibling. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'fuel-tank', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Fuel Tank — 2026 Chevrolet Trax (13.2 gal / 50 L, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: '13.2 gal (50 L) — tank/pump numbers HELD',
rows: [
{ brand: 'GM spec', part: '13.2 gal (50 L) — tank/pump numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '13.2 gal (50 L) — tank/pump numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Capacity <b>verified for 2026</b>: the genuine <b>2026 Owner\'s Manual (86527833 A) Capacities (p.299) print <b>Fuel Tank 50 L / 13.2 gal</b> — one size across all five trims (LS, 1RS, LT, 2RS, ACTIV). Tank, pump module and sender numbers are by VIN and HELD. Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Windshield Washer Fluid — 2026 Chevrolet Trax (Automotive Washer Fluid Meeting Regional Freeze Protection, Verified for 2026 — Capacity HELD)',
oemBrand: 'GM spec', oemPart: 'Automotive windshield washer fluid that meets regional freeze protection requirements — capacity HELD',
rows: [
{ brand: 'GM spec', part: 'Automotive windshield washer fluid that meets regional freeze protection requirements — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Automotive windshield washer fluid that meets regional freeze protection requirements — capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec <b>verified for 2026, capacity held</b>: the genuine <b>2026 Owner\'s Manual (86527833 A) Recommended Fluids (p.296) specify <b>automotive windshield washer fluid that meets regional freeze protection requirements</b> — the whole factory spec; no GM-branded fluid is required. Reservoir capacity was not read in a 2026 source and is not printed. Never engine coolant, never plain water where it can freeze. Grey rows.'
},
{
partId: 'alternator', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Alternator — 2026 Chevrolet Trax (130-Amp Rating CARRIED From 2026 GM Order Data — Part Number HELD)',
oemBrand: 'GM Genuine Parts', oemPart: 'Alternator (each, by VIN) — number HELD; 130-amp rating CARRIED (see companion)',
rows: [
{ brand: 'GM Genuine Parts', part: 'Alternator (each, by VIN) — number HELD; 130-amp rating CARRIED (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Alternator (each, by VIN) — number HELD; 130-amp rating CARRIED (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: the <b>130-amp</b> rating is <b>CARRIED</b> — it stands on 2026 GM order-guide data reproduced in the 2026 Trax specification coverage read first-hand this run (MotorTrend/dealer order data: \'Alternator, 130 amps\'), NOT on the owner\'s manual or Pressroom sheet, neither of which prints an output. The GM part number is HELD. Charging parts are Stop/Start-sensitive — rule out the AGM 12V battery first, then confirm rating and number by VIN. Grey rows.'
},
{
partId: 'torque-converter', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Torque Converter — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Torque converter (each, by VIN) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Torque converter (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Torque converter (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> The 6T40 application is verified for 2026 (complete-transmission entry), but no converter number, stall or clutch spec naming the 2026 Trax was verified in a primary source this run. Converter work is a transmission-out job — plan fluid (DEXRON VI), filter and seals with it, all by VIN. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Thermostat — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Thermostat/housing (each, by VIN) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Thermostat/housing (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Thermostat/housing (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> The 2026 manual verifies the coolant spec and 6.3 qt system capacity (live coolant entry) but prints no thermostat number, housing arrangement or opening temperature, so none is printed. Confirm whether the thermostat is serviced alone or as a housing assembly by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Water Pump — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Water pump (each, by VIN) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Water pump (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Water pump (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> The 2026 manual prints no water pump number and no drive arrangement, so none is guessed. On this wet-belt engine, plan the job alongside the timing/oil-pump belt scope (150,000 mi / 15 years, live timing entry) rather than discovering it mid-teardown. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'radiator', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Radiator — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Radiator (each, by VIN) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Radiator (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Radiator (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No radiator number, core size or fan-shroud arrangement for the 2026 Trax was verified in a primary source this run. Confirm by VIN and match the radiator removed; coolant is DEX-COOL 50/50, system 6.3 qt (live coolant entry). Grey rows are placeholders only.'
},
{
partId: 'cooling-fan', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Cooling Fan — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Cooling fan assembly (each, by VIN) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Cooling fan assembly (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Cooling fan assembly (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No fan, motor, module or shroud number naming the 2026 Trax was verified this run. Diagnose the fan circuit and module before condemning the assembly, and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'radiator-hoses', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Radiator / Coolant Hoses — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Coolant hoses (each, by position/VIN) — numbers HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Coolant hoses (each, by position/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Coolant hoses (each, by position/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No hose numbers or routing set for the 2026 Trax was verified in a primary source this run. Order by position and VIN and match each hose removed — upper, lower and heater hoses are separate lines, never a guessed universal. Grey rows are placeholders only.'
},
{
partId: 'starter', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Starter Motor — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Starter motor (each, by VIN) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Starter motor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Starter motor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No starter number naming the 2026 Trax was verified this run. This car is Stop/Start-equipped with an AGM battery — use only stop/start-duty hardware confirmed by VIN, and rule out the battery, cables and grounds first. Grey rows are placeholders only.'
},
{
partId: 'belt-tensioner', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Belt Tensioner — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Drive belt tensioner (each, by VIN) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Drive belt tensioner (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Drive belt tensioner (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> The 2026 manual prints the 1.2L L3 belt routing (drive-belt entry) but no tensioner or idler number, so none is printed. Replace by VIN and match the unit removed; a chirping belt is diagnosed, not assumed to be the tensioner. Grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Ignition Coils — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Ignition coils (set of 3 / each, by VIN) — numbers HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Ignition coils (set of 3 / each, by VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Ignition coils (set of 3 / each, by VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> Three-cylinder engine — the job quantity is a <b>set of 3</b> where coils are replaced as a set, and a single coil is never the headline for a full set job. No coil number was verified for 2026 in a primary source this run; plug gap is 0.6-0.7 mm for BOTH 2026 codes (LIH VIN 2 / LBP VIN P, manual p.299). Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'fuel-filter', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Fuel Filter — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Fuel filter (each, by VIN) — number and serviceability HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Fuel filter (each, by VIN) — number and serviceability HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Fuel filter (each, by VIN) — number and serviceability HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No 2026 primary source read this run prints a fuel filter number or a replacement interval, and whether the filter is separately serviceable or part of the in-tank module is NOT asserted — confirm by VIN in GM catalog data before selling a filter job. Grey rows are placeholders only.'
},
{
partId: 'fuel-pump', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Fuel Pump — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Fuel pump module (each, by VIN) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Fuel pump module (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Fuel pump module (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No pump module number naming the 2026 Trax was verified this run. E85-capable (yellow-sticker) and gasoline-only cars may not share a module — read the fuel-door sticker and confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'catalytic-converter', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Catalytic Converter — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Catalyst (each, by VIN/emissions) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Catalyst (each, by VIN/emissions) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Catalyst (each, by VIN/emissions) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No catalyst number was verified for 2026 this run. Converters are emissions-label parts — confirm by VIN and the underhood emissions label (federal vs California), never by engine size alone. Grey rows are placeholders only.'
},
{
partId: 'exhaust-pipe', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Exhaust Pipe — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Exhaust pipe sections (each, by VIN) — numbers HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Exhaust pipe sections (each, by VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Exhaust pipe sections (each, by VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No exhaust section, gasket or hanger numbers for the 2026 Trax were verified in a primary source this run. Order by section and VIN and match the pipes removed. Grey rows are placeholders only.'
},
{
partId: 'muffler', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Muffler — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Muffler (each, by VIN) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Muffler (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Muffler (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No muffler number naming the 2026 Trax was verified this run. Confirm by VIN and trim — rear fascia and tip treatment differ by trim even where the muffler may not. Grey rows are placeholders only.'
},
{
partId: 'cv-axle', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'CV Axles — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'CV axle (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'CV axle (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'CV axle (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> Front-wheel drive only — front corners only, and left/right are separate numbers. None was verified for 2026 in a primary source this run; confirm by side and VIN and match the axle removed, including tone-ring/ABS provision. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Front pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Front pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Front pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No GM/ACDelco front pad kit number for the 2026 Trax was verified in a primary source this run. Verified context only: <b>four-wheel disc brakes</b> (Pressroom 2026). Pads are serviced as complete axle sets; match the pads removed, keep wear hardware with the job, torque wheel nuts to 100 lb ft (manual p.299), confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Rear pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Rear pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Rear pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No rear pad kit number was verified for 2026 this run. Verified context: four-wheel disc with an <b>electric parking brake</b> — rear pad service is EPB service-mode work; never force a rear piston back by hand. Axle sets only; confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Front rotors (pair, by VIN) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Front rotors (pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Front rotors (pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> Pressroom verifies four-wheel disc brakes for 2026 but no primary source read this run prints a front rotor diameter, thickness or GM number — all HELD rather than borrowed from a sibling. Measure the disc removed and confirm by VIN. Rotors in axle pairs. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Rear rotors (pair, by VIN) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Rear rotors (pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Rear rotors (pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No rear rotor dimension or number was verified for the 2026 Trax in a primary source this run. The rear calipers work with the electric parking brake — use the service procedure, never force a piston. Measure and confirm by VIN. Axle pairs. Grey rows are placeholders only.'
},
{
partId: 'brake-caliper', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Brake Calipers — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Caliper (each, by corner/VIN) — numbers HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Caliper (each, by corner/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Caliper (each, by corner/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No caliper number for any corner of the 2026 Trax was verified this run. Rear calipers carry the EPB actuators (own entry). Confirm by corner and VIN; bleed with DOT 4 only (live brake-fluid entry). Grey rows are placeholders only.'
},
{
partId: 'wheel-hub-assembly', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Wheel Hubs / Bearings — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Hub assembly (each, by corner/VIN) — numbers HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Hub assembly (each, by corner/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Hub assembly (each, by corner/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No hub or bearing number for the 2026 Trax was verified in a primary source this run. Front and rear are different parts; confirm by corner and VIN and match the hub removed, including the ABS sensor provision. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades-front', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Front Wiper Blades — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Front wiper blades (pair, by VIN) — numbers and lengths HELD for 2026',
rows: [
{ brand: 'GM Genuine Parts', part: 'Front wiper blades (pair, by VIN) — numbers and lengths HELD for 2026', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Front wiper blades (pair, by VIN) — numbers and lengths HELD for 2026', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No wiper number or blade length for the 2026 Trax was printed in a 2026 primary source read this run, and the 2025 layer held them too — nothing is carried silently. Match lengths and attachments against the blades removed; if a length disagrees with the car, the car wins. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades-rear', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Rear Wiper Blade — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Rear wiper blade (each, by VIN) — number and length HELD for 2026',
rows: [
{ brand: 'GM Genuine Parts', part: 'Rear wiper blade (each, by VIN) — number and length HELD for 2026', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Rear wiper blade (each, by VIN) — number and length HELD for 2026', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No rear blade number or length was verified for 2026 this run. Match the blade removed — rear blades are model-specific in length and attachment. Grey rows are placeholders only.'
},
{
partId: 'headlight-assembly', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Headlight Assemblies — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No headlight assembly number naming the 2026 Trax was verified this run. Left and right are separate numbers; confirm by side, VIN and trim before ordering, and note the manual\'s headlamp desiccant is a separate service item from the A/C desiccant. Grey rows are placeholders only.'
},
{
partId: 'ac-compressor', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'A/C Compressor — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'A/C compressor (each, by VIN) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'A/C compressor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'A/C compressor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No compressor number for the 2026 Trax was verified in a primary source this run. Refrigerant type and charge live on the underhood label only (live ac-refrigerant entry) — this is weighed, licensed recover-and-charge work. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'ac-condenser', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'A/C Condenser — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'A/C condenser (each, by VIN) — number HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'A/C condenser (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'A/C condenser (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No condenser number naming the 2026 Trax was verified this run. Condenser work opens the A/C system — plan the desiccant (own entry, seven-year service) and seals with the job, all by VIN. Grey rows are placeholders only.'
},
{
partId: 'engine-mount', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Engine Mounts — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Engine mount (each, by position/VIN) — numbers HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Engine mount (each, by position/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Engine mount (each, by position/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No mount number or position set for the 2026 Trax was verified in a primary source this run. Order by position and VIN and match the mount removed; a sagging mount is confirmed on the car, not assumed from age. Grey rows are placeholders only.'
},
{
partId: 'sway-bar-link', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Sway Bar Links — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Sway bar link (each / pair, by VIN) — numbers HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Sway bar link (each / pair, by VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Sway bar link (each / pair, by VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> Pressroom verifies the front bar itself (direct-acting stabilizer bar, MacPherson entry), but no link number for the 2026 Trax was verified this run. Service in pairs where both sides are worn; confirm by VIN. Grey rows are placeholders only.'
},
// Batch 2706: Chevrolet Trax 2026 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-30
{
partId: 'engine-assembly', make: 'Chevrolet', model: 'Trax', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 Chevrolet Trax',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2702-2706). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV takes the 1.2L turbo I3 GAS only for 2026 - there is no larger gas, diesel or hybrid Trax this year, and its assembly does NOT interchange with the previous generation\'s 1.4L assembly. The 2026 pick is separate from the other Trax year entries. Order by the VIN engine code; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Chevrolet', model: 'Trax', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 Chevrolet Trax',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2702-2706). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: a 6-speed automatic only, FWD only - there is no AWD, CVT or manual Trax this year, and the unit does NOT interchange with the previous generation\'s units. Order by the unit actually fitted; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2782: Chevrolet Trax 2025 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-30
{
partId: 'engine-assembly', make: 'Chevrolet', model: 'Trax', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 Chevrolet Trax',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2782-2786). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV (second generation) takes ONE GAS engine for 2025, per Chevrolet\'s own 2025 Trax specifications: the ECOTEC 1.2L Turbo I-3 (137 hp at 5000 rpm, 162 lb-ft at 2500 rpm, direct injection, E85-compatible). No second engine, hybrid, diesel or electric version of this pick for 2025 in the US - front-wheel drive only, no all-wheel-drive version. Order by the VIN engine code and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Chevrolet', model: 'Trax', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 Chevrolet Trax',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2782-2786). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: the Hydra-Matic 6T40 six-speed automatic on every 2025 trim, per Chevrolet\'s own specifications - NOT a CVT (some secondary sources mislabel it; Chevrolet\'s pressroom sheet names the 6T40 six-speed). Front-wheel drive only. Order by the unit actually fitted; TCM programming and shift adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2978: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'engine-assembly', make: 'Chevrolet', model: 'Trax', y0: 2024, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2024-2026 Chevrolet Trax',
oemBrand: 'GM (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GM source read in this build (2027-01-01 engine/transmission assembly stocking, batches 2977-2981). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Every car in this scope takes ONE engine per this catalog\'s verified entries: the 1.2L Turbo three-cylinder (4.2 qt with filter, filter PF64, plugs 41-156 set of 3), with a verified year split on oil grade - 2024 takes SAE 5W-30 dexos1, 2025-2026 take SAE 0W-20 dexos1. Traps carried from the catalog: this is the NEW-generation Trax, a different car from the 2013-2022 Trax, and the 1.3L sibling plug 41-106-IP and filter PF66 do NOT interchange. Order by the VIN; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2978: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'transmission-assembly', make: 'Chevrolet', model: 'Trax', y0: 2024, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2024-2026 Chevrolet Trax',
oemBrand: 'GM (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GM source read in this build (2027-01-01 engine/transmission assembly stocking, batches 2977-2981). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this car actually takes, per this catalog\'s verified entries: an automatic on DEXRON VI, with fluid and filter change every 45,000 mi in the schedule; the owner manuals print no capacity and no dipstick check, so none is stated here. A generic multi-vehicle ATF that does not state DEXRON VI is not the specified fluid. Order by VIN; TCM programming / shift adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [758,759,760,761,762,763,764,812,813,814,815,8889,8890,8891,8892,8893,8894,8895,8896,8897,8898,8899,8900,8901,8902,8903,8904,8905,8906,8907,8908,14033,14034,14035,14036,14037,14038,14039,14040,14041,14042,14043,14044,14045,14046,14047,14048,14049,14050,14051,14052,14053,14054,14055,14056,14057,14058,14059,14060,14061,14062,14063,14064,14065,14066,20572,20573,20574,20575,20576,20577,20578,20579,20580,20581,20582,20583,20584,20585,20586,20587,20588,20589,20590,20591,20592,20593,20594,20595,20596,20597,20598,20599,20600,20601,20602,20603,20604,20605,20606,20607,20608,20609,20610,20611,20612,20613,54289,54290,54441,54442,54833,54834]);
