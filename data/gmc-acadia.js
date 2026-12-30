RPF_REGISTER("gmc|acadia", [
{
partId: 'oil-filter', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2019,
title: 'Oil Filter — 2017–2019 GMC Acadia (3.6L V6)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF63E',
rows: [
{ brand: 'ACDelco', part: 'PF63 (current service filter)', price: 'See today’s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'PF63E (GM 19330000)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'GM’s Acadia manuals list <b>19330000 / ACDelco PF63E</b> for the 3.6L; GM’s current service filter is the PF63 (the Amazon row). <b>Do NOT use PF64</b> — that is the 2.5L 4-cylinder filter — and do not use a PF48-class filter: this engine needs the PF63 family’s higher bypass pressure (GM bulletin 15-00-90-002A). 2020+ Acadia 3.6L takes UPF63R — see that entry. Acadia Limited (old body) is a different vehicle.'
},
{
partId: 'oil-filter', make: 'GMC', model: 'Acadia', y0: 2020, y1: 2023,
title: 'Oil Filter — 2020–2023 GMC Acadia (3.6L V6)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'UPF63R',
rows: [
{ brand: 'ACDelco', part: 'UPF63R (GM 12693541)', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/itm/820376338080?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'GM’s 2020–2023 Acadia manuals list <b>12693541 / ACDelco UPF63R</b> for the 3.6L — a spec change from the PF63E the 2017–2019 trucks use. <b>Do NOT use PF64</b> (the 2.5L filter). No Amazon ASIN verified for UPF63R this pass.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Engine Air Filter — 2017–2023 GMC Acadia (3.6L V6)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3212C',
rows: [
{ brand: 'ACDelco', part: 'A3212C', price: 'See today’s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B01G5VF9J4?tag=redemptionm06-20' },
{ brand: 'FRAM', part: 'CA12166', price: '—', where: 'eBay', nolisting: true },
{ brand: 'ACDelco', part: 'A3212C (GM 23321606)', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=2017+GMC+Acadia+Engine+Air+Filter+A3212C+ACDelco&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'GM’s manuals list <b>23321606 / ACDelco A3212C</b> — the same filter as the Traverse. <b>Warning:</b> the 2017–2019 Acadia manuals print A3083C for the 3.6L — that is a GM carryover error (A3083C fits the old 2007–2016 Acadia); do not order it for this truck.'
},
{
partId: 'cabin-air-filter', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Cabin Air Filter — 2017–2023 GMC Acadia',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'CF185',
rows: [
{ brand: 'ACDelco', part: 'CF185', price: 'See today’s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00KUL71CE?tag=redemptionm06-20' },
{ brand: 'FRAM', part: 'CF11966', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/itm/306776942129?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '24211', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/itm/257815507585?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Every Acadia manual checked lists <b>13508023 / ACDelco CF185</b> — the same cabin filter as the Traverse. CF179C is the old-body Acadia Limited filter — not this one.'
},
{
partId: 'spark-plugs', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Spark Plugs — 2017–2023 GMC Acadia (3.6L V6)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '41-130',
rows: [
{ brand: 'ACDelco', part: '41-130 (GM 12646780)', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/itm/377722322849?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 6, gap 0.031–0.035 in. GM’s Acadia manuals list <b>12646780 / ACDelco 41-130</b> for the 3.6L LGX. <b>Do NOT use 41-109</b> — that is the Traverse 3.6L plug; the platform-mate takes a different plug here. No NGK/DENSO equivalent is published yet: none was verified in the plug makers’ own catalogs for 41-130 this pass.'
},
{
partId: 'oil-filter', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2026,
title: 'Oil Filter — 2024–2026 GMC Acadia (2.5L Turbo)',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF66',
rows: [
{ brand: "ACDelco (OEM)", part: "PF66", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/335152161470?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "WIX", part: "WL10351", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/377168773306?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "FRAM", part: "PH12447", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/277313222472?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter — ACDelco <b>PF66</b>, verified for the 2.5L LK0 Acadia by name in FRAM and WIX maker application lists (Acadia 2024 on). The genuine 2024/2025 manuals carry NO parts table — never cite one. No single GM number is printed: PF66 has carried several, pending a GM EPC confirmation. <b>Traps:</b> PF64 looks the same but threads M22x1.5 vs PF66 1-16 — it does NOT fit; PF63E/UPF63R were the old 3.6L car\'s filters.'
},
{
partId: 'cabin-air-filter', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2026,
title: 'Cabin Air Filter — 2024–2026 GMC Acadia (2.5L Turbo)',
oemBrand: 'ACDelco (OEM)', oemPart: 'CF11966 family (ACDelco headline pending EPC confirmation)',
rows: [
{ brand: "FRAM", part: "CF11966", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/306776942129?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "WIX", part: "24211", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/257815507585?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "WIX", part: "WP10192", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/147300936982?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Behind the glove box; 22,500-mile interval. The cabin filter did NOT change with the generation — a distributor catalog record names the 2024–2027 Acadia 2.5L for the <b>CF11966 / 24211</b> cross family, and FRAM fitment runs the Acadia through 2026. <b>Honest note:</b> which ACDelco number (CF185 vs the CF184 family) headlines this car is not yet confirmed from a GM catalog, so the verified maker rows carry this entry until that check lands.'
},
{
partId: 'coolant-antifreeze', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2019,
title: 'Coolant / Antifreeze — 2017–2019 GMC Acadia',
oemBrand: 'GM (OEM spec)', oemPart: 'DEX-COOL 50/50 Premix',
rows: [
{ brand: 'ACDelco (OEM)', part: 'DEX-COOL 50/50', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: 'DEX-COOL 50/50', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>DEX-COOL 50/50 only</b>. Capacities (2018/2019 manuals): <b>2.5L 9.7 qt</b> (11.3 qt with rear HVAC), <b>3.6L 12.0 qt</b> (13.7 qt with rear HVAC). The 2017 manual prints a single 11.9 qt figure instead — disclosed; fill to the surge-tank mark and recheck cold.'
},
{
partId: 'coolant-antifreeze', make: 'GMC', model: 'Acadia', y0: 2020, y1: 2023,
title: 'Coolant / Antifreeze — 2020–2023 GMC Acadia',
oemBrand: 'GM (OEM spec)', oemPart: 'DEX-COOL 50/50 Premix',
rows: [
{ brand: 'ACDelco (OEM)', part: 'DEX-COOL 50/50', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: 'DEX-COOL 50/50', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>DEX-COOL 50/50 only</b>. Split at 2020 because the 2.0L Turbo joins the lineup. Capacities (2020 manual): <b>2.0L 9.5 qt</b> (11.0 with rear HVAC), <b>2.5L 9.7 qt</b>, <b>3.6L 12.0 qt</b> (13.6 with rear HVAC). The 2023 manual prints single figures (2.0L 11.0 qt / 3.6L 13.7 qt) — presentation differs by year; fill to the mark.'
},
{
partId: 'brake-fluid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2021,
title: 'Brake Fluid (DOT 3) — 2017–2021 GMC Acadia',
oemBrand: 'GM (OEM spec)', oemPart: 'DOT 3',
rows: [
{ brand: 'GM (OEM)', part: 'DOT 3', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'DOT 3', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Acadia manuals 2017–2021 call for GM-approved <b>DOT 3</b> (read directly in the 2017, 2018, 2020 and 2021 manuals). Real year split: 2022–2023 Acadias take DOT 4 (separate entry). Replace every 5 years; the reservoir cap is the final word.'
},
{
partId: 'brake-fluid', make: 'GMC', model: 'Acadia', y0: 2022, y1: 2023,
title: 'Brake Fluid (DOT 4) — 2022–2023 GMC Acadia',
oemBrand: 'GM (OEM spec)', oemPart: 'DOT 4',
rows: [
{ brand: 'GM (OEM)', part: 'DOT 4', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'DOT 4', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Acadia manuals 2022–2023 call for <b>DOT 4</b> hydraulic brake fluid (2022 Vehicle Care; 2023 fluids table). Earlier Acadias (2017–2021) take DOT 3 — do not carry the old spec forward. Replace every 5 years.'
},
{
partId: 'transmission-fluid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2019,
title: 'Transmission Fluid — 2017–2019 GMC Acadia (6-Speed Automatic)',
oemBrand: 'GM (OEM spec)', oemPart: 'DEXRON-VI',
rows: [
{ brand: 'ACDelco (OEM)', part: 'DEXRON-VI', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: 'DEXRON-VI', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>DEXRON-VI</b> for the <b>6-speed automatic</b> fitted 2017–2019 (GM confirms the split in its 2020 Acadia release: the new 9-speed replaces the previous six-speed). GM prints no ATF capacity in the owner manual, so none is published here.'
},
{
partId: 'transmission-fluid', make: 'GMC', model: 'Acadia', y0: 2020, y1: 2023,
title: 'Transmission Fluid — 2020–2023 GMC Acadia (9-Speed Automatic)',
oemBrand: 'GM (OEM spec)', oemPart: 'DEXRON-VI',
rows: [
{ brand: 'ACDelco (OEM)', part: 'DEXRON-VI', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: 'DEXRON-VI', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>DEXRON-VI</b> for the <b>9-speed automatic (Hydra-Matic 9T65)</b> fitted from 2020, all engines, per the GM 2020 Acadia release and the model manuals. GM prints no ATF capacity in the owner manual, so none is published here; no dipstick — dealer-level level check.'
},
{
partId: 'wiper-blades', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Wiper Blades (Front) — 2017–2023 GMC Acadia',
oemBrand: 'GM (OEM)', oemPart: '84142870 / 23360287',
rows: [
{ brand: 'GM (OEM)', part: '84142870 (Driver)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: '84142870 (Driver)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'GM (OEM)', part: '23360287 (Passenger)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: '23360287 (Passenger)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Bosch', part: 'ICON 24A (Driver)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Bosch', part: 'ICON 20A (Passenger)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Bosch', part: '24A ICON (driver side blade only, 24 in — not a pair)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fwiper-blade%2Fbosch%2Fbs24a' },
{ brand: 'Bosch', part: '20A (ICON passenger side blade only, 20 in — not a pair; the driver blade is separate)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fwiper-blade%2Fbosch%2Fbs20a' }
],
companion: 'Front pair — the Acadia manual (2020, Maintenance Replacement Parts) lists Driver <b>60 cm (23.62 in), GM 84142870</b> and Passenger <b>50 cm (19.68 in), GM 23360287</b>. Shelf blades are sold as <b>24 in driver / 20 in passenger</b>; Bosch application data names this Acadia.'
},
{
partId: 'wiper-blades', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Wiper Blade (Rear) — 2017–2023 GMC Acadia',
oemBrand: 'GM (OEM)', oemPart: '84215609',
rows: [
{ brand: 'GM (OEM)', part: '84215609 (Rear)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: '84215609 (Rear)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Rear blade — the Acadia manual lists <b>30 cm (11.81 in), GM 84215609</b>, which takes a <b>12 in</b> shelf blade. Some aftermarket sets list a 10 in rear for this car — the manual figure of 30 cm governs.'
},
{
partId: 'car-battery-12v', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2019,
title: '12V Battery — 2017–2019 GMC Acadia',
oemBrand: 'BCI Group', oemPart: 'H6 (48)',
rows: [
{ brand: 'Weize', part: 'Platinum AGM — Group 48 (H6)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0BXSQDNVZ?tag=redemptionm06-20' },
{ brand: 'ACDelco (OEM)', part: '48AGM', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/177422070659?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Interstate', part: 'MTX-48/H6', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/186489583686?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: '<b>Group 48 (H6)</b> — Interstate application data names the 2017–2019 Acadia for its MT-48/H6 and AGM MTZ-48/H6. <b>Second design, per the both-designs rule:</b> Interstate also lists the larger 94R/H7 for these same years — the two are different lengths, so match the label on the battery coming out before ordering.'
},
{
partId: 'car-battery-12v', make: 'GMC', model: 'Acadia', y0: 2020, y1: 2023,
title: '12V Battery — 2020–2023 GMC Acadia',
oemBrand: 'BCI Group', oemPart: 'H7 (94R) AGM',
rows: [
{ brand: 'Weize', part: 'Platinum AGM — Group 94R (H7)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0CBQ4GR6T?tag=redemptionm06-20' },
{ brand: 'ACDelco (OEM)', part: '94RAGM', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/177422051200?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Interstate', part: 'MTX-94R-H7', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/188138619852?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: '<b>Group 94R (H7) AGM</b> — Interstate application data for its MTX-94R/H7 names the Acadia 2020–2023, while its H6 application lists stop at 2019. Replace AGM with AGM and match the label on the battery coming out.'
},
// Batch 185 (new-generation 2.5L Turbo GM crossovers x14 — Acadia 2024-26 x5, Traverse 2024-26 x5, Enclave 2025-26 x4; research batch185-research-newgen-gm.md. Fluids verified BY VEHICLE in each car own owner manual (GMNA 17955620/18281917/19344914 Acadia, 17442647/18001588/19356103 Traverse, 18081619/19344861 Enclave): DEXRON-VI ATF, DEX-COOL 50/50 coolant at 17.9 qt capacity, DOT 4 brake fluid — NOT the old generation DOT 3 — identical all years, no split. Wipers driver 24 / passenger 20 from Bosch own ICON application data naming all three cars through 2026. Battery Group 94R (H7) AGM verified for Acadia (Interstate PowerVolt guide + GM OE LK0 rating) and Traverse (generation table + year-by-year records), rows reuse only in-catalog 94R listings. HELD, not in this batch: engine air filter x3 (old A3459C/85614334 lead debunked — 85614334 is the Sierra 2500HD Duramax filter), spark plugs x3 (manual verifies gap 0.026-0.030 in + 60k interval only, no LK0 plug number in any primary source), Enclave battery (48 vs 94R conflict unresolved). ZERO new search links) built 2026-12-07.
{
partId: 'coolant-antifreeze', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2026,
title: 'Coolant / Antifreeze — 2024–2026 GMC Acadia (2.5L Turbo)',
oemBrand: 'GM (OEM spec)', oemPart: 'DEX-COOL 50/50 Premix',
rows: [
{ brand: 'ACDelco (OEM)', part: 'DEX-COOL 50/50', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: 'DEX-COOL 50/50', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>DEX-COOL 50/50 only</b> (50/50 mixture of clean drinkable water and DEX-COOL coolant, per the owner manual). Cooling system capacity <b>17.9 qt (16.9 L)</b>; drain-and-fill at 150,000 miles / 6 years. No jug SKU published.'
},
{
partId: 'brake-fluid', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2026,
title: 'Brake Fluid — 2024–2026 GMC Acadia (2.5L Turbo)',
oemBrand: 'GM (OEM spec)', oemPart: 'DOT 4',
rows: [
{ brand: 'GM (OEM)', part: 'DOT 4', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'DOT 4', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the manual calls for <b>DOT 4</b> hydraulic brake fluid, all years; replace every 5 years. <b>Trap:</b> the previous-generation Acadia used DOT 3 — do not carry the old spec over to this generation.'
},
{
partId: 'transmission-fluid', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2026,
title: 'Transmission Fluid — 2024–2026 GMC Acadia (2.5L Turbo)',
oemBrand: 'GM (OEM spec)', oemPart: 'DEXRON-VI',
rows: [
{ brand: 'ACDelco (OEM)', part: 'DEXRON-VI', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: 'DEXRON-VI', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>DEXRON-VI</b> automatic transmission fluid only, per the owner manual. The manual schedules the fluid change on the <b>severe-service schedule at 45,000 miles</b>; no normal-service change interval is printed. <b>Traps:</b> DEXRON HP and DEXRON ULV are different fluids for other GM transmissions — not substitutes.'
},
{
partId: 'wiper-blades', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2026,
title: 'Wiper Blades — 2024–2026 GMC Acadia (2.5L Turbo)',
oemBrand: 'GM (size spec)', oemPart: '24 in (driver) / 20 in (passenger)',
rows: [
{ brand: 'Bosch', part: 'ICON 24A (driver, 24 in)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Bosch', part: 'ICON 24A (driver, 24 in)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Bosch', part: 'ICON 20A (passenger, 20 in)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Bosch', part: 'ICON 20A (passenger, 20 in)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Bosch', part: '24A ICON (driver side blade only, 24 in — not a pair)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fwiper-blade%2Fbosch%2Fbs24a' }
],
companion: 'Front pair — <b>driver 24 in, passenger 20 in</b>. Bosch application data (ICON fitment tables) names the Acadia 2017–2026 for the <b>ICON 24A</b> driver blade and <b>ICON 20A</b> passenger blade, so the sizes carry into this generation unchanged. The owner manual prints no blade sizes (it refers you to the dealer). No verified ICON listing exists in this catalog yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2026,
title: '12V Battery — 2024–2026 GMC Acadia (2.5L Turbo)',
oemBrand: 'BCI Group', oemPart: '94R (H7)',
rows: [
{ brand: 'Weize', part: 'Platinum AGM — Group 94R (H7)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0CBQ4GR6T?tag=redemptionm06-20' },
{ brand: 'ACDelco (OEM)', part: '94RAGM', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/177422051200?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Interstate', part: 'MTX-94R-H7', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/188138619852?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: '<b>BCI Group 94R (H7), AGM</b> — a start-stop car that must keep an AGM battery. Interstate PowerVolt application data lists the PV-94R/H7-AGM as the direct fit for the 2024 2.5L Acadia, and GM OE ratings list the 2.5L LK0 battery as AGM, 730 CCA; the rows shown are 850 CCA AGM units that meet or exceed that. <b>Trap:</b> Group 48 (H6) is a different, shorter case used on other GM cars — it does not swap.'
},
{
partId: 'engine-oil', make: 'GMC', model: 'Acadia', engine: '3.6L V6', y0: 2017, y1: 2023,
title: 'Engine Oil — 2017–2023 GMC Acadia (3.6L V6 LGX)',
oemBrand: 'ACDelco spec', oemPart: 'SAE 5W-30 dexos1 full synthetic — 6.0 qt (5.7 L) with filter',
rows: [
{ brand: 'ACDelco', part: 'dexos1 Full Synthetic 5W-30', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'dexos1 Full Synthetic 5W-30', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — verified in the Acadia manuals (2019 GMNA-12146149, \"Selecting the Right Engine Oil\" and its fluids/capacities tables; 2023 GMNA-16402009): the 3.6L LGX takes <b>SAE 5W-30 oil meeting the dexos1 specification — ACDelco dexos1 full synthetic recommended — 6.0 qt (5.7 L) with filter</b>; below −29 °C (−20 °F), SAE 0W-30 may be used. <b>Traps — this model\'s other engines differ:</b> the 2.0L Turbo (2020–2023) takes 0W-20 at 5.3 qt (separate entry), and the 2.5L 4-cylinder\'s book figure is 0W-20 at 5.0 qt FWD / 6.0 qt AWD in the 2019 manual — while GM\'s 2017 launch bulletin (16-NA-135) printed 5W-20 for the 2.5L\'s first year, so a 2017 2.5L car\'s oil is pinned by its own book, not this entry. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'GMC', model: 'Acadia', engine: '2.0L Turbo', y0: 2020, y1: 2023,
title: 'Engine Oil — 2020–2023 GMC Acadia (2.0L Turbo LSY)',
oemBrand: 'ACDelco spec', oemPart: 'SAE 0W-20 dexos1 — 5.3 qt (5.0 L) with filter',
rows: [
{ brand: 'ACDelco', part: 'dexos1 0W-20', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'dexos1 0W-20', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2.0L turbo (LSY), offered on the Acadia from 2020, takes <b>SAE 0W-20, 5.3 qt (5.0 L) with filter</b>: viscosity in the 2023 manual (GMNA-16402009, p.269), capacity in its capacities table (p.348), with the 2020 manual\'s capacities agreeing. <b>Trap:</b> the 3.6L V6 in the same model years takes 5W-30 at 6.0 qt (separate entry) — the two engines share a badge, not an oil. No verified specific listing yet — grey rows.'
},
{
partId: 'power-steering-fluid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Power Steering Fluid — 2017–2023 GMC Acadia (NONE: Electric EPS)',
oemBrand: 'GM spec', oemPart: 'No power steering fluid — electric power steering (EPS)',
rows: [
{ brand: 'GM spec', part: 'Power steering fluid (none — electric steering)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Power steering fluid (none — electric steering)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'There is <b>no power steering fluid to buy or top up</b> on this car: the 2019 manual states it verbatim — <b>\"The vehicle has electric power steering. It does not have power steering fluid. Regular maintenance is not required\"</b> — and no steering fluid appears in the 2019 or 2023 fluids tables. There is no steering reservoir under the hood. <b>Trap:</b> the DEXRON-VI power-steering spec belongs to the <b>first-generation (2007–2016 / Acadia Limited)</b> car — do not carry it over. Heavy steering here is an electrical diagnosis, never a fluid top-up. Grey rows are placeholders only — there is nothing to buy.'
},
{
partId: 'washer-fluid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Windshield Washer Fluid — 2017–2023 GMC Acadia (Fill As Required)',
oemBrand: 'GM spec', oemPart: 'Automotive windshield washer fluid meeting regional freeze protection requirements',
rows: [
{ brand: 'GM spec', part: 'Washer fluid (fill as required)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Washer fluid (fill as required)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Acadia manuals (2019 p.301 and fluids table; 2023 fluids table) specify <b>automotive windshield washer fluid that meets regional freeze protection requirements</b>; fill until the tank is full, and only three-quarters full in very cold weather. The manual also warns against water-repellent washer fluid and against mixing water into ready-to-use fluid. <b>No tank capacity is printed in the capacities tables, so none is claimed.</b> Never put engine coolant in the washer reservoir. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Key Fob (Remote Transmitter) Battery — 2017–2023 GMC Acadia (CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2032 (3V lithium coin) or equivalent',
rows: [
{ brand: 'CR2032', part: 'CR2032 coin cell', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'CR2032', part: 'CR2032 coin cell', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the car\'s own book: the transmitter Battery Replacement procedure in the 2019 manual specifies a <b>CR2032 or equivalent</b>, positive side toward the back cover, and the 2023 manual (pp.12–13) carries the same procedure and cell. A battery swap does not unpair the transmitter. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Wheel Nuts — 2017–2023 GMC Acadia (Torque 140 lb-ft / 190 N·m)',
oemBrand: 'GM spec', oemPart: 'Wheel nut torque 140 lb-ft (190 N·m)',
rows: [
{ brand: 'GM (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the wheel nut torque is printed in the capacities tables of the 2019 (p.388), 2020 (p.368) and 2023 (p.349) Acadia manuals alike: <b>140 lb-ft (190 N·m)</b>. The nut\'s thread size is NOT printed in the manual — retail listings conflict on it — so it is not claimed here; match the nuts on the car before ordering replacements. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Tires — 2017–2023 GMC Acadia (235/65R18, 235/55R20, 255/65R17; Spare 60 psi)',
oemBrand: 'GM spec', oemPart: '235/65R18 / 235/55R20 / 255/65R17 (245/65R17 on earlier cars) — normal cold pressure on the door label',
rows: [
{ brand: 'GM spec', part: 'Tire (size per door label — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Tire (size per door label — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the sizes are verified from the manuals\' own tire lists: the 2019 book lists <b>235/65R18, 235/55R20, 245/65R17 and 255/65R17</b>; the 2023 book lists the same minus the 245/65R17. Both books print a <b>high-speed-operation pressure of 41 psi (280 kPa)</b> for these sizes and <b>60 psi for the compact spare</b>. <b>What is NOT printed — and so not claimed as a number here:</b> the normal cold pressure; the manual defers it to the <b>Tire and Loading Information label</b> on your car, which governs. Retail charts quoting 35–36 psi for this car were not GM-manual verified this pass. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'A/C Refrigerant — 2017–2023 GMC Acadia (R-1234yf; Charge HELD, Label Governs)',
oemBrand: 'GM spec', oemPart: 'R-1234yf — charge amount HELD, see the refrigerant label under the hood',
rows: [
{ brand: 'R-1234yf', part: 'R-1234yf refrigerant (professional service)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'R-1234yf', part: 'R-1234yf refrigerant (professional service)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Partial-spec entry — the refrigerant <b>type</b> is verified from a GM primary source: GM Service Bulletin <b>12-01-37-001B</b> lists the 2017 Acadia on <b>R-1234yf</b> — with GM\'s own caveat in that bulletin that not every listed vehicle was built with it, so <b>the A/C refrigerant charge label under YOUR car\'s hood is the final word</b>. The <b>charge amount is held:</b> the 2019 and 2023 manuals both state verbatim, \"For the air conditioning system refrigerant type and charge amount, see the refrigerant label under the hood\" — no gram or ounce figure from a secondary site is printed here. <b>Trap:</b> R-134a fittings and oil do not belong in an R-1234yf system. A/C charging is weighed, licensed work — this entry is the spec, not a DIY kit. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2019,
title: 'Transfer Case Fluid — 2017–2019 GMC Acadia AWD (Capacity 1.0 qt; Fluid Spec HELD)',
oemBrand: 'GM spec', oemPart: 'Capacity 1.0 qt (1.0 L) — fluid specification HELD (see note)',
rows: [
{ brand: 'GM spec', part: 'Transfer case fluid (spec held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Transfer case fluid (spec held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Partial-spec entry, <b>AWD cars only</b> — the 2019 manual\'s capacities table gives the transfer case at <b>1.0 qt (1.0 L)</b>, and the manual states that under normal driving the fluid does not require maintenance unless there is a leak or unusual noise. <b>The fluid specification is held:</b> the Recommended Fluids tables (2019 and 2023 checked) list ATF, coolant, oil, brake fluid and washer fluid — no transfer case fluid — so none is named. <b>Scope warning:</b> the 2020 and 2023 capacities tables drop the transfer-case line entirely, so this entry stops at 2019. <b>Trap:</b> the SAE 75W-90 GM 89021677 spec in circulation is the first-generation / Acadia Limited book — a different vehicle. Confirm the fluid by VIN at a GM parts counter before service. Grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Exterior Light Bulbs — 2017–2023 GMC Acadia (LED Assemblies; Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'Bulb numbers HELD — manual prints none (see note)',
rows: [
{ brand: 'GM spec', part: 'Exterior bulb (numbers held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Exterior bulb (numbers held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no bulb number is printed for this car yet, on purpose:</b> the Acadia manuals verify only the rule — <b>\"This vehicle has several LED lamps. For replacement of any LED lighting assembly, contact your dealer\"</b> — and even the one bulb procedure the book does show (the license-plate lamp, 2019 pp.309–310) prints <b>no bulb number</b>. Retail-catalog numbers circulating for this car (9012/HIR2 or D3S headlamps depending on housing, H11 fog, 7444NA / 7440 / 921 signal and reverse) conflict by housing and were NOT confirmed against an ACDelco/GM catalog this pass — and this generation spans halogen, HID and later LED headlamp housings, so one number cannot cover it. Match the bulb coming out, and confirm by VIN and housing before ordering. Grey rows.'
},
// Batch 448: GMC Acadia 2025 depth — built 2026-12-09.
{
partId: 'engine-oil', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 GMC Acadia (2.5L Turbo — SAE 0W-20 dexos1, 5.5 US qt With Filter)',
oemBrand: 'ACDelco', oemPart: 'SAE 0W-20 full synthetic meeting dexos1, 5.5 US qt (5.2 L) with filter',
rows: [
{ brand: 'ACDelco', part: 'SAE 0W-20 dexos1', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'SAE 0W-20 dexos1', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — read directly from the 2025 Acadia manual (GMNA 18281917): <b>full-synthetic SAE 0W-20 meeting the dexos1 specification (ACDelco dexos1 full synthetic recommended), capacity 5.5 US qt (5.2 L) with filter</b> (fluids table p.338, capacities p.341, oil pages pp.269–270). Follow the Oil Life System and change at least once a year. <b>Traps:</b> the old-generation Acadia 3.6L took 5W-30 at 6.0 qt — a different car; and this 2025 figure is verified in the ACADIA\'s own manual, not borrowed from the Traverse. The matching filter is ACDelco PF66 (own entry, scoped 2024–2026). No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Fuel — 2025 GMC Acadia (2.5L Turbo — Regular 87 AKI, TOP TIER; Tank 19.4 gal FWD / 21.7 gal AWD)',
oemBrand: 'GM spec', oemPart: 'Regular unleaded, AKI (R+M)/2 of 87 or greater, TOP TIER detergent gasoline recommended',
rows: [
{ brand: 'GM spec', part: '87 AKI Regular / TOP TIER', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '87 AKI Regular / TOP TIER', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2025 Acadia manual\'s Recommended Fuel page (p.250), read directly: <b>regular unleaded gasoline meeting ASTM D4814 with a posted octane rating (R+M)/2 of 87 or greater is recommended</b>, TOP TIER detergent gasoline is recommended, and if TOP TIER is unavailable, one bottle of ACDelco Fuel System Treatment Plus – Gasoline in the tank at every oil change or 15,000 km (9,000 mi) helps keep deposits down. <b>Prohibited:</b> do NOT use fuel labeled E85 or FlexFuel, gasoline over 15% ethanol, methanol fuel, or fuel containing metals such as methylcyclopentadienyl manganese tricarbonyl (MMT). Tank capacity (p.341): <b>19.4 gal (73.0 L) FWD, 21.7 gal (82.0 L) AWD</b> — the driveline split is real, so do not quote one tank size for every 2025 Acadia. Grey rows are placeholders only — there is nothing to buy here.'
},
{
partId: 'lug-nuts', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Wheel Nut Torque — 2025 GMC Acadia (140 lb-ft / 190 N·m)',
oemBrand: 'GM spec', oemPart: '140 lbf·ft (190 N·m)',
rows: [
{ brand: 'GM spec', part: '140 lbf·ft (190 N·m)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '140 lbf·ft (190 N·m)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2025 Acadia manual\'s Capacities and Specifications table (p.341) prints <b>Wheel Nut Torque 190 N·m (140 lb-ft)</b> for this car, read directly — the same figure the old generation carried, but verified here in the 2025 book rather than carried over. Tighten firmly in a crisscross sequence when refitting a wheel. <b>Not claimed:</b> the manual does not print the nut thread size, and retail listings conflict on it — match the nuts on the car before ordering replacements. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Key Fob (Remote Key) Battery — 2025 GMC Acadia (CR2450)',
oemBrand: 'GM spec', oemPart: 'CR2450 Lithium',
rows: [
{ brand: 'GM spec', part: 'CR2450', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2450', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The 2025 Acadia manual\'s remote-key Battery Replacement procedure (p.12) says, verbatim in substance: <b>insert the new battery with the positive side facing up — replace with a CR2450 Lithium or equivalent battery</b>. <b>Trap — a real generation change:</b> the 2017–2023 Acadia fob takes a CR2032 (see that entry); the new-generation fob is a different remote and takes the larger CR2450 — a CR2032 will not substitute. Replace it when the Driver Information Center displays REPLACE BATTERY IN KEY. No verified specific listing yet — grey rows.'
},
{
partId: 'washer-fluid', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Windshield Washer Fluid — 2025 GMC Acadia (Fill As Required)',
oemBrand: 'GM spec', oemPart: 'Automotive windshield washer fluid meeting regional freeze protection requirements',
rows: [
{ brand: 'GM spec', part: 'Washer fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Washer fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2025 Acadia manual\'s Recommended Fluids table (p.338) specifies <b>automotive windshield washer fluid that meets regional freeze protection requirements</b>. <b>No reservoir capacity is printed in the capacities table, so none is claimed.</b> Never put engine coolant in the washer reservoir. No verified specific listing yet — grey rows.'
},
{
partId: 'power-steering-fluid', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Power Steering Fluid — 2025 GMC Acadia (NONE: Electric Power Steering)',
oemBrand: 'GM spec', oemPart: 'NONE — electric power steering, no fluid',
rows: [
{ brand: 'GM spec', part: 'NONE', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'NONE', price: '—', where: 'eBay', nolisting: true },
],
companion: 'There is <b>no power steering fluid to buy or top up</b> on this car: the 2025 Acadia manual\'s Electric Power Steering section (p.171) states it verbatim — <b>"The vehicle is equipped with an electric power steering system… It does not have power steering fluid. Regular maintenance is not required."</b> There is no steering reservoir under the hood. Heavy steering or lost assist here is an electrical diagnosis, never a fluid top-up. Grey rows are placeholders only — there is nothing to buy.'
},
{
partId: 'tire', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Tires — 2025 GMC Acadia (255/65R18, 255/55R20, 275/45R22; AT4 265/65R18; Spare T135/70R18)',
oemBrand: 'GM spec', oemPart: '255/65R18 / 255/55R20 / 275/45R22 (AT4: 265/65R18); compact spare T135/70R18',
rows: [
{ brand: 'GM spec', part: '255/65R18', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '255/65R18', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — factory sizes for the 2025 Acadia from GM\'s manufacturer press-kit specifications: <b>255/65R18 (Elevation), 255/55R20, and 275/45R22</b>, with the <b>AT4 on 265/65R18</b>; the compact spare is <b>T135/70R18</b> on an 18 x 4.5 steel wheel (GM window-sticker data for 2025 Acadia units). <b>The owner manual prints no tire size or pressure table</b> — it directs you to the Tire and Loading Information placard on the driver door jamb, and that placard on YOUR car governs size and cold pressure. Match the placard, not a trim chart, before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 GMC Acadia (Type + Charge HELD — Under-Hood Label Governs)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Partial-spec entry — the 2025 Acadia manual\'s capacities table (p.341) states verbatim, for the air conditioning refrigerant: <b>"For the air conditioning system refrigerant type and charge amount, see the refrigerant label under the hood."</b> GM prints neither the type nor a gram/ounce figure in this book, so <b>both are held here rather than borrowed from the Traverse or the old-generation Acadia</b>. Read the label on your own car before any A/C work. A/C charging is weighed, licensed work — this entry is the rule, not a DIY kit. Grey rows.'
},
{
partId: 'rear-differential-fluid', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Rear Axle / Rear Differential Fluid — 2025 GMC Acadia AWD (Spec HELD — Manual Says See Your Dealer)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>AWD cars only. Held honestly:</b> the 2025 Acadia manual\'s Recommended Fluids table (p.338) lists the rear axle in full as <b>"Rear Axle — See your dealer"</b> — GM names no fluid specification and no capacity for it in the owner manual, so none is printed here. Do not pour a generic 75W-90 on a forum\'s say-so, and do not borrow a Traverse or old-Acadia axle spec: confirm the fluid by VIN at a GM parts counter before service. Grey rows are placeholders only.'
},
{
partId: 'exterior-light-bulbs', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Exterior Light Bulbs — 2025 GMC Acadia (LED Assemblies; Numbers HELD)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held-spec entry — <b>no bulb number is printed for this car yet, on purpose:</b> the 2025 Acadia manual verifies only the rule — the vehicle has several LED lamps and LED lighting assemblies are dealer-replacement items — and it prints no bulb table. Retail-catalog numbers circulating for the new-generation Acadia were not confirmed against an ACDelco/GM catalog naming the 2025 car in this pass. Match the lamp coming out and confirm by VIN before ordering. Grey rows.'
},
{
partId: 'spark-plugs', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 GMC Acadia (2.5L Turbo — HELD; Gap 0.026–0.030 in, 60,000 mi Verified)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> what the 2025 Acadia manual verifies is the spec around the plug — <b>set of 4, gap 0.65–0.75 mm (0.026–0.030 in), preset by the manufacturer, do NOT re-gap</b> (Engine Specifications, p.342), replaced every <b>60,000 mi</b> (schedule, p.334). It prints <b>no plug part number</b> (the manual has no parts table), and no ACDelco/GM catalog or NGK/DENSO finder line naming the LK0 or the 2025 Acadia for a plug was verified in this pass or in Batches 87/185 — so none is headlined. The candidate ACDelco 41-103-IP (the 2.0L LSY plug at the same gap) remains a suspect, NOT a verified fit; the web claim of 41-110 is debunked (that is an LS V8 plug). <b>Traps:</b> 41-130 is the old 3.6L car\'s plug; plain 41-103 is a different plug from 41-103-IP. Confirm by VIN at a GM dealer. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 GMC Acadia (2.5L Turbo — HELD)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the 2025 Acadia manual verifies the service rule only — the filter is replaced on the Engine Air Filter Life System (at the next oil change after the REPLACE AT NEXT OIL CHANGE message) — and prints <b>no filter number</b>. No ACDelco/GM catalog or filter-maker (FRAM/WIX) application naming the 2025 Acadia for an air-filter number was verified in this pass; the hold carries from Batches 87/185. <b>Debunked lead:</b> GM 85614334 / ACDelco A3459C is the Sierra 2500HD Duramax filter, not an LK0 part. <b>Trap:</b> A3212C / GM 23321606 is the OLD-generation car\'s filter — listings carrying it onto 2024+ Acadias are unverified retailer claims. Confirm by VIN at a GM dealer. Grey rows are placeholders only.'
},
{
partId: 'serpentine-belt', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Serpentine / Engine Drive Belt — 2025 GMC Acadia (2.5L Turbo — HELD)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the 2025 Acadia manual prints the 2.5L L4 Engine Drive Belt Routing diagram (p.342) but <b>no belt part number or length</b>, and no ACDelco/GM or belt-maker catalog line naming the 2025 Acadia / LK0 for a belt was verified in this pass — so no belt is headlined rather than guessed from a sibling or a retailer fitment list. Confirm by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'transmission-filter', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Transmission Filter — 2025 GMC Acadia (2.5L Turbo — HELD; Schedule Lists Fluid Only)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the 2025 Acadia manual\'s severe-service schedule calls for changing the <b>automatic transmission FLUID</b> every 45,000 mi and lists <b>no filter item at all</b> — consistent with a filter that is not a scheduled owner-service part on this 8-speed — and no ACDelco/GM catalog line naming a service filter for the 2025 Acadia was verified in this pass. The fluid itself is DEXRON-VI (own entry, scoped 2024–2026). Do not order a filter off a generic 8-speed listing without a GM catalog confirmation by VIN. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Front Brake Pads — 2025 GMC Acadia (2.5L Turbo — HELD)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the 2025 Acadia manual verifies the service rules — the car has a Brake Pad Life System estimating front and rear pad life, and <b>pads are always replaced as complete axle sets</b> — but prints no pad number, and no ACDelco/GM catalog line naming a front pad for the 2025 Acadia was verified in this pass. Retailer "Acadia" pad listings found in this pass were old-generation parts (the D1169 family) and were rejected. Confirm by VIN and brake package at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 GMC Acadia (2.5L Turbo — HELD)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> same basis as the front entry — the 2025 manual\'s Brake Pad Life System covers the rear axle and pads are replaced as complete axle sets, but no rear pad number is printed and none was verified from an ACDelco/GM catalog naming the 2025 Acadia in this pass. The rear axle carries the electric parking brake — follow the manual\'s service-mode procedure before compressing a rear caliper. Confirm by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Ignition Coils — 2025 GMC Acadia (2.5L Turbo — HELD)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the 2025 Acadia schedule verifies only that at the 60,000-mile plug service you <b>inspect the spark plug wires and/or boots</b> — no coil part number appears in the manual, and no ACDelco/GM catalog line pinning a coil to the LK0 / 2025 Acadia was verified in this pass. Do NOT borrow a 2.0L LSY or Traverse coil number for this car until a GM source ties it to the Acadia by engine and year; confirm by VIN at a GM dealer. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Thermostat — 2025 GMC Acadia (2.5L Turbo — HELD)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no thermostat part number, opening temperature, or housing detail for the LK0 was verified from a primary GM/ACDelco source naming the 2025 Acadia in this pass — the owner manual covers the cooling system (DEX-COOL 50/50, 17.9 qt — own entry) but no thermostat data. Modern GM turbo fours often integrate the thermostat into a housing/module, so do not assume a standalone old-style thermostat or borrow the old 3.6L car\'s part. Confirm by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Water Pump — 2025 GMC Acadia (2.5L Turbo — HELD)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no water-pump part number for the LK0 was verified from a primary GM/ACDelco source naming the 2025 Acadia in this pass, and the drive arrangement (belt-driven vs module-integrated) was not confirmed from a GM source either — so neither a number nor a drive claim is printed. Do not carry over the old-generation 3.6L pump or a Traverse pump on platform assumption. Confirm by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'transfer-case-fluid', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Transfer Case Fluid — 2025 GMC Acadia AWD (Spec HELD)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>AWD cars only. Held honestly:</b> the 2025 Acadia manual\'s Recommended Fluids table names ATF, coolant, engine oil, brake fluid and washer fluid — and for driveline hardware it says only <b>"Rear Axle — See your dealer"</b>; it prints <b>no transfer-case fluid specification and no capacity</b>, so none is published here. <b>Trap:</b> the SAE 75W-90 / GM 89021677 figure in circulation belongs to the first-generation Acadia — a different vehicle. Confirm the fluid by VIN at a GM parts counter before service. Grey rows are placeholders only.'
},
// Batch 723: GMC Acadia 2025 — built 2026-12-11.
{
partId: 'engine-specs', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 GMC Acadia (2.5L L4 Turbo LK0, VIN Code S, Only Engine in Book)',
oemBrand: 'GM spec', oemPart: '2.5L L4 Turbo LK0, VIN S — output HELD',
rows: [
{ brand: 'GM spec', part: '2.5L LK0 engine (each, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '2.5L LK0 engine (each, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Official 2025 Acadia/Acadia Denali Owner Manual GMNA-18281917A (GM content delivery), p.342: <b>2.5L L4 Turbo Engine (LK0), VIN code S, Automatic, plug gap 0.65-0.75 mm (0.026-0.030 in), preset, re-gapping not recommended</b> — the only engine row in this book. P.340 eighth VIN character is engine code; service-parts barcode on center pillar or label under hatch passenger side. P.341 oil 5.5 qt, cooling 17.9 qt. Horsepower/torque and assembly numbers HELD; 2017-2023 3.6L/2.0L and Traverse/Enclave material not borrowed. Grey rows.'
},
{
partId: 'turbocharger', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Turbocharger — 2025 GMC Acadia 2.5L LK0 (Turbo Named in Book; Number HELD)',
oemBrand: 'GM spec', oemPart: 'Turbocharger — number HELD',
rows: [
{ brand: 'GM spec', part: 'Turbocharger (each, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Turbocharger (each, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.342 names the engine <b>2.5L L4 Turbo (LK0)</b> and p.342 prints drive-belt routing, but no turbo number, boost, actuator, oil/coolant line or seal data. Do not borrow 2.0L LSY or platform-mate turbo numbers; lines, gaskets, intercooler and calibration <b>NEEDS CONFIRMATION</b> by VIN in GM catalog. Grey rows.'
},
{
partId: 'complete-transmission', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Automatic Transmission — 2025 GMC Acadia (DEXRON-VI, Dealer Level Check; Gear Count HELD)',
oemBrand: 'GM spec', oemPart: 'Automatic transmission — code/number HELD',
rows: [
{ brand: 'GM spec', part: 'Automatic transmission (each, FWD or AWD by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Automatic transmission (each, FWD or AWD by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.342 says only <b>Automatic</b> — gear count and transmission code are NOT printed in pages read, so none claimed here. Pp.190-194 electronic shift lever, auto Park, car-wash Neutral modes, L/Tap Shift; p.192 transmission-hot message, stop and idle. P.271 level check at dealer; p.338 <b>DEXRON-VI</b>; p.335 severe fluid every <b>45,000 miles</b>. FWD vs AWD/transfer-case equipment and converter HELD; interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'fuel-tank', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 GMC Acadia (19.4 gal FWD / 21.7 gal AWD — Drivetrain Split)',
oemBrand: 'GM spec', oemPart: 'FWD 73.0 L (19.4 gal); AWD 82.0 L (21.7 gal)',
rows: [
{ brand: 'GM spec', part: 'Fuel tank (each, state FWD or AWD, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel tank (each, state FWD or AWD, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.341 capacities, both designs: <b>Front-Wheel Drive 73.0 L (19.4 gal), All-Wheel Drive 82.0 L (21.7 gal)</b>, approximate. P.251 overfilling more than three clicks can cause stalling/fuel-system damage; wait five seconds before removing nozzle. Tank, pump, sender and straps HELD — drivetrain decides, do not order by trim name alone. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Fuel Filler Cap — 2025 GMC Acadia (No Cap; Capless System + Funnel Adapter)',
oemBrand: 'GM spec', oemPart: 'No fuel cap fitted — capless unit HELD',
rows: [
{ brand: 'GM spec', part: 'Capless filler unit or funnel adapter (each, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Capless filler unit or funnel adapter (each, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.251: <b>the capless refueling system does not have a fuel cap</b>; push rearward center edge of fuel door, fully insert and latch nozzle. P.252 portable container only with <b>capless funnel adapter from rear cargo area under load floor</b>; without it spillage and capless-system damage/fire risk. <b>There is no cap to sell.</b> Filler pipe/funnel numbers HELD. Grey rows.'
},
{
partId: 'spare-tire', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Spare Tire — 2025 GMC Acadia (Compact, 60 psi, 50 mph, No Chains)',
oemBrand: 'GM spec', oemPart: 'Compact spare — size HELD from manual',
rows: [
{ brand: 'GM spec', part: 'Compact spare tire and wheel (each, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Compact spare tire and wheel (each, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.317-318: compact spare temporary only, <b>420 kPa (60 psi)</b>, speed limited <b>80 km/h (50 mph)</b>, one at a time, no automatic car wash with guide rails, <b>tire chains will not fit</b>, do not use on other vehicles or mix tire/wheel. AWD/ABS/traction may engage until recognized. Pp.311-312 under load floor, cargo system and subwoofer if equipped in the way. Size in existing tire entry was press-kit sourced; manual prints none here, so confirm placard/VIN. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'TPMS Sensors — 2025 GMC Acadia (Auto Learn, Spare Has None; Frequency HELD)',
oemBrand: 'GM spec', oemPart: 'TPMS sensor — number/frequency HELD',
rows: [
{ brand: 'GM spec', part: 'TPMS sensors (set of 4, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'TPMS sensors (set of 4, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.300-304: sensors on each road tire/wheel, <b>excluding the spare</b>; unique ID codes; <b>Auto Learn</b> — stationary about 20 minutes, then relearn up to 10 minutes driving at least 20 km/h (12 mph). Tire Fill Alert if equipped pp.303-304. Non-approved sealant can damage sensors p.302. Frequency/number HELD; do not assume older Acadia sensor. Price set of 4. Grey rows.'
},
{
partId: 'fuses-relays', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Fuses and Relays — 2025 GMC Acadia (Three Fuse Blocks; Ratings HELD)',
oemBrand: 'GM spec', oemPart: 'Ratings per block — amperages HELD',
rows: [
{ brand: 'GM spec', part: 'Fuse assortment (set, match block label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuse assortment (set, match block label)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.284-293: <b>engine compartment block driver side p.286</b> (do not pull its service lever), <b>instrument panel block inside center console passenger side p.288</b>, <b>rear block may be behind two trim panels driver side of rear storage p.291</b>. Engine chart p.287 names e.g. F3 front wiper, F6/F11 headlamps, F24 EBCM1, F30 aero shutter, F36 starter motor, F37 AC clutch gas; equipment varies. Identical size/rating only, never uprate; amperages HELD from text read. Grey rows.'
},
{
partId: 'front-brake-rotors', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Front Brake Rotors — 2025 GMC Acadia (Disc, Wear Sensors in System; Size HELD)',
oemBrand: 'GM spec', oemPart: 'Front rotors — numbers/size HELD',
rows: [
{ brand: 'GM spec', part: 'Front brake rotors (pair, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Front brake rotors (pair, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.278 disc linings with built-in wear indicators, pads as complete axle sets, properly torqued wheel nuts help prevent <b>brake pulsation</b>; pp.278-279 Brake Pad Life System estimates front/back separately and detects new pads <b>and wear sensors</b>. Rotor diameter/thickness, brake package and numbers HELD — old-generation D-family/rotor listings not carried over, trim/package interchange <b>NEEDS CONFIRMATION</b>. Pair. Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 GMC Acadia (Disc + Electric Parking Brake; Size HELD)',
oemBrand: 'GM spec', oemPart: 'Rear rotors — numbers/size HELD',
rows: [
{ brand: 'GM spec', part: 'Rear brake rotors (pair, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear brake rotors (pair, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.278-279 rear pad-life percentage and axle-set rule; pp.195-196 <b>Electric Parking Brake</b> can apply even with vehicle off and may auto-apply for system checks — service procedure and power state matter before rear brake work, do not force calipers. Rotor size, EPB integration detail and numbers HELD by VIN/brake package. Pair. Grey rows.'
},
{
partId: 'electric-parking-brake-actuator', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Electric Parking Brake — 2025 GMC Acadia (EPB, No Cable Lever; Actuator HELD)',
oemBrand: 'GM spec', oemPart: 'EPB actuator/caliper — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'EPB actuator (each side, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'EPB actuator (each side, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.195-196: EPB switch, red status + amber service lights, applies even off if power sufficient, insufficient power means it cannot apply or release, auto-apply in some situations and auto-release on drive-away. P.320 dead battery: EPB cannot be released, tire skates/dollies, do not drag. Whether actuator is separate or caliper-integrated <b>NEEDS CONFIRMATION</b> in GM catalog; numbers HELD. Grey rows.'
},
{
partId: 'brake-master-cylinder', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Brake Master Cylinder — 2025 GMC Acadia (DOT 4 Reservoir; Number HELD)',
oemBrand: 'GM spec', oemPart: 'Master cylinder — number HELD',
rows: [
{ brand: 'GM spec', part: 'Brake master cylinder (each, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Brake master cylinder (each, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.279: <b>brake master cylinder reservoir filled with GM approved DOT 4</b> as indicated on cap, level between min/max, do not top off — level drops only from lining wear or a leak. P.268 reservoir location item 5. P.335 brake fluid every five years. Electric-boost integration and number HELD; DOT 3 old-generation material does not apply. Grey rows.'
},
{
partId: 'brake-booster', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Brake Boost — 2025 GMC Acadia (Electric Brake Boost; Not a Vacuum Booster Claim)',
oemBrand: 'GM spec', oemPart: 'Electric brake boost unit — number HELD',
rows: [
{ brand: 'GM spec', part: 'Electric brake boost unit (each, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Electric brake boost unit (each, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.194: vehicles equipped with <b>electric brake boost</b> have electronically controlled hydraulic circuits, routine tests, system turns off minutes after vehicle off, pedal force/travel change during tests can be normal. P.171 boost powered by vehicle battery maintains assist after stall while voltage sufficient. Equipment/integration on your VIN <b>NEEDS CONFIRMATION</b>; do not sell a generic vacuum booster. Number HELD. Grey rows.'
},
{
partId: 'coolant-reservoir', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Coolant Surge Tank — 2025 GMC Acadia (Driver Side, Top Rib Mark; Number HELD)',
oemBrand: 'GM spec', oemPart: 'Surge tank — number HELD',
rows: [
{ brand: 'GM spec', part: 'Coolant surge tank (each, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Coolant surge tank (each, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.273-275: <b>coolant surge tank in engine compartment on driver side</b>, check level on level surface, fill 50/50 DEX-COOL to <b>top rib on middle of tank</b> when cool; if coolant not visible, contact dealer per book. P.341 whole cooling system 16.9 L (17.9 qt). Tank, sensor and hoses HELD. Grey rows.'
},
{
partId: 'radiator-cap', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Coolant Pressure Cap — 2025 GMC Acadia (On Surge Tank; Pressure HELD)',
oemBrand: 'GM spec', oemPart: 'Surge-tank pressure cap — rating/number HELD',
rows: [
{ brand: 'GM spec', part: 'Coolant pressure cap (each, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Coolant pressure cap (each, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.268, 273-275: item is <b>Engine Coolant Surge Tank and Pressure Cap</b> — this entry is that cap, no radiator-neck cap claimed. Never turn when hot; cool fully, quarter turn, wait for hiss; loose cap can cause coolant loss/engine damage. Pressure rating and number HELD, do not borrow old Acadia cap by appearance. Grey rows.'
},
{
partId: 'cooling-fan', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Engine Cooling Fan — 2025 GMC Acadia (Electric, Can Start With Engine Off)',
oemBrand: 'GM spec', oemPart: 'Cooling fan assembly — number HELD',
rows: [
{ brand: 'GM spec', part: 'Cooling fan assembly (each, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Cooling fan assembly (each, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.268 engine cooling fan out of view item 4; p.273 <b>underhood electric fan can start up even when engine is not running</b>. P.287 F30 aero shutter fuse is a separate system named in chart — do not conflate fan and shutter. Fan count, motor, module and shroud HELD by VIN. Grey rows.'
},
{
partId: 'radiator', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Radiator — 2025 GMC Acadia (17.9 qt System, DEX-COOL Only; Number HELD)',
oemBrand: 'GM spec', oemPart: 'Radiator — number HELD',
rows: [
{ brand: 'GM spec', part: 'Radiator (each, FWD or AWD/tow equipment by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Radiator (each, FWD or AWD/tow equipment by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.273-276 DEX-COOL meeting <b>GMW3420</b>, 50/50, freeze -37 C (-34 F), boil 129 C (265 F), do not run with a leak; p.341 system <b>16.9 L (17.9 qt)</b> entire system and components; p.334 drain/fill 150,000 miles or six years. Core size, transmission cooler integration, tow-package split <b>NEEDS CONFIRMATION</b>; number HELD. Grey rows.'
},
{
partId: 'wiper-blades-rear', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Rear Wiper Blade — 2025 GMC Acadia (Click-In Assembly; Length HELD)',
oemBrand: 'GM spec', oemPart: 'Rear blade — length/number HELD',
rows: [
{ brand: 'GM spec', part: 'Rear wiper blade (each, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear wiper blade (each, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.282 rear replacement: lift arm, press down at end of blade assembly where it attaches to remove, align new assembly and push up <b>until it clicks</b>. P.281 blades come in different types, dealer for proper type/length — manual prints no rear length, and existing front 24/20 entry does not prove rear. Old 30 cm Acadia blade NOT carried over. Grey rows.'
},
{
partId: 'wiper-motor', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Wiper Motor — 2025 GMC Acadia (Front/Rear Circuits Separate; Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'Wiper motor — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Wiper motor (each, state front or rear, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Wiper motor (each, state front or rear, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.285: if wiper motor overheats from heavy snow/ice, wipers stop until motor cools then restart; overload may damage <b>linkage</b>, clear windshield first. Fuse chart p.287 separates F3 front wiper, F7 rear wiper, F16 rear wiper control, F23 wiper de-ice. Front vs rear motor/linkage numbers HELD. Grey rows.'
},
{
partId: 'windshield', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Windshield — 2025 GMC Acadia (Front Camera and Heated Wiper Park Splits)',
oemBrand: 'GM spec', oemPart: 'Windshield — numbers by equipment HELD',
rows: [
{ brand: 'GM spec', part: 'Windshield (each, by VIN and equipment)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Windshield (each, by VIN and equipment)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.282-283, both designs: with <b>front camera sensor</b> for Driver Assistance, GM replacement recommended and installed to GM specs for alignment or systems may not work; with <b>Heated Wiper Park</b>, use GM compatible heated windshield to retain feature. HUD/camera/heated combinations and calibration <b>NEEDS CONFIRMATION</b> by VIN. Grey rows.'
},
{
partId: 'liftgate-support-strut', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Gas Struts — 2025 GMC Acadia (Hood/Liftgate, 100,000 mi or 10 Years)',
oemBrand: 'GM spec', oemPart: 'Gas struts — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Gas struts (pair, state hood or liftgate, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Gas struts (pair, state hood or liftgate, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.283 gas strut(s) may assist hood/trunk/liftgate, inspect wear/cracks, do not operate if failing to hold; p.267 hood gas strut system lifts and holds fully open. P.334 <b>replace hood and/or body lift support gas struts every 161,000 km (100,000 mi) or 10 years</b>. Manual vs power liftgate hardware split <b>NEEDS CONFIRMATION</b>; numbers HELD. Pair. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Headlight Assembly — 2025 GMC Acadia (LED Assemblies, Aim Preset; Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'LED headlamp assembly — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Headlight assembly (each side, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Headlight assembly (each side, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.284: <b>headlamp aim preset, should need no further adjustment</b>; crash damage may affect aim, dealer if adjustment necessary. Same page: several LED lamps, dealer for any LED lighting assembly. Fuse chart p.287 F6 headlamp right, F11 left. Trim/Denali/AT4 lamp differences and numbers HELD, interchange <b>NEEDS CONFIRMATION</b> — no bulb sold here. Grey rows.'
},
{
partId: 'ac-desiccant', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'A/C Desiccant — 2025 GMC Acadia (Replace Every Seven Years; Number HELD)',
oemBrand: 'GM spec', oemPart: 'A/C desiccant — number HELD',
rows: [
{ brand: 'GM spec', part: 'A/C desiccant (each, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'A/C desiccant (each, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.335: <b>replace Air Conditioning Desiccant and perform A/C system maintenance every seven years</b>, complex service, dealer. P.341 refrigerant type/charge only from under-hood label (existing entry). Whether desiccant is serviceable bag or condenser-integrated <b>NEEDS CONFIRMATION</b> in GM catalog; seals and oil HELD. Grey rows.'
},
{
partId: 'key-fob', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Remote Key — 2025 GMC Acadia (Mechanical Key Inside, CR2450 in Own Entry)',
oemBrand: 'GM spec', oemPart: 'Remote key — number/frequency HELD',
rows: [
{ brand: 'GM spec', part: 'Remote key (each, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Remote key (each, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.6-7: mechanical key inside remote, press side button to remove, never pull without pressing; Keyless Access within <b>1 m (3 ft)</b>, remote functions may work up to <b>60 m (197 ft)</b>. Battery is CR2450 in existing key-fob-battery entry — not old CR2032. Remote start/trim buttons, frequency, programming and number HELD. Grey rows.'
},
{
partId: 'starter', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Starter Motor — 2025 GMC Acadia (Stop/Start Car; Number HELD)',
oemBrand: 'GM spec', oemPart: 'Starter motor — number HELD',
rows: [
{ brand: 'GM spec', part: 'Starter motor (each, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Starter motor (each, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.280 vehicle has <b>Stop/Start system</b> and AGM 12-volt battery, standard battery reduces life; p.287 F36 STRTR MTR starter motor fuse. P.267 auto stop/start warning: turn vehicle off before opening hood or engine will start when hood opened. Stop/start-rated starter number HELD — do not borrow non-stop/start or old-generation unit. Grey rows.'
},
{
partId: 'chassis-lubrication', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Chassis Lubrication — 2025 GMC Acadia (NLGI No. 2 LB/GC-LB Hood Latch Spec)',
oemBrand: 'GM spec', oemPart: 'NLGI #2 Category LB or GC-LB / Superlube',
rows: [
{ brand: 'GM spec', part: 'Chassis and latch lubricants (set, match point)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Chassis and latch lubricants (set, match point)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.338: hood latch assembly, secondary latch, pivots, spring anchor and release pawl — <b>Lubriplate Lubricant Aerosol or NLGI #2, Category LB or GC-LB</b>; key lock cylinders, hood and door hinges — Multi-Purpose Lubricant, Superlube. P.336 MPVI lubricate chassis components; severe commercial every oil change. Grease fitting locations/count HELD — sealed joints not assumed serviceable. Grey rows.'
},
{
partId: 'wheel-rim', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Wheels — 2025 GMC Acadia (Match Load/Diameter/Width/Offset; Sizes by VIN)',
oemBrand: 'GM spec', oemPart: 'Wheel — size/offset/numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Wheel (each, by VIN and placard)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Wheel (each, by VIN and placard)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.308-309: replace bent, cracked, badly rusted/corroded or leaking wheel; each new wheel same <b>load capacity, diameter, width, offset</b> and mounting; new GM OE parts for wheels, bolts, nuts, TPMS; used wheel warned against. P.309 chains only with 255/65R18, low profile max 12 mm, front axle — other sizes no chains. Bolt pattern/offset/trim designs HELD, placard governs. Grey rows.'
},
{
partId: 'washer-reservoir', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Washer Reservoir — 2025 GMC Acadia (Three-Quarters Full in Severe Cold)',
oemBrand: 'GM spec', oemPart: 'Washer tank/pump — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Washer reservoir (each, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Washer reservoir (each, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.268 washer reservoir item 9; pp.277-278 fill until full, but <b>only three-quarters full when very cold</b> for expansion; no water-repellent coating fluid (chatter/skip), no coolant, do not mix water with ready-to-use. Capacity, pump(s), level sensor and rear washer plumbing HELD. Grey rows.'
},
{
partId: 'steering-rack', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Electric Power Steering — 2025 GMC Acadia (No Fluid, No Pump; Rack HELD)',
oemBrand: 'GM spec', oemPart: 'EPS rack/gear — number HELD',
rows: [
{ brand: 'GM spec', part: 'Electric steering gear (each, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Electric steering gear (each, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.171: <b>electric power steering, does not have power steering fluid, regular maintenance not required</b>; malfunction means greater effort, assist may reduce if wheel held at full lock with force. No hydraulic pump, hoses or fluid to sell (fluid rule in existing entry). Rack, motor, module, tie rods and calibration HELD; FWD/AWD/trim interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'battery-cable-set', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Battery Cables and Jump Points — 2025 GMC Acadia (Driver Side, Remote Negative)',
oemBrand: 'GM spec', oemPart: 'Battery cables/terminals — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Battery cable set (set, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Battery cable set (set, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.268 positive terminal item 8, <b>remote negative terminal</b> item 11; pp.318-320 discharged positive and negative grounding point on <b>driver side</b>, positive under cover, 12-volt negative ground only, idle good vehicle at least four minutes. P.281 black negative cable removal for storage. Cable routing, sensor, fuse links and numbers HELD. Grey rows.'
},
// Batch 944: GMC Acadia 2026 layer — built 2026-12-13.
{
partId: 'engine-specs', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 GMC Acadia (2.5L L4 Turbo LK0, VIN Code S, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GMC spec', oemPart: '2.5L L4 Turbo Engine (LK0), VIN code S — spark plug gap 0.65-0.75 mm (0.026-0.030 in.)',
rows: [
{ brand: 'GMC spec', part: '2.5L L4 Turbo Engine (LK0), VIN code S — spark plug gap 0.65-0.75 mm (0.026-0.030 in.)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '2.5L L4 Turbo Engine (LK0), VIN code S — spark plug gap 0.65-0.75 mm (0.026-0.030 in.)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Engine <b>verified for 2026</b> in the genuine 2026 owner\'s manual (85008626, read first-hand this run) (Capacities and Specifications, printed p.313): the only engine listed is the <b>2.5L L4 Turbo Engine (LK0), eighth VIN character S</b>, automatic transmission, <b>spark plug gap 0.65-0.75 mm (0.026-0.030 in.)</b> — gaps are preset and re-gapping is not recommended. <b>Held honestly: this regional edition prints a different power figure than U.S. GMC materials, so no horsepower or torque figure is headlined here rather than mixing editions.</b> Grey rows.'
},
{
partId: 'engine-oil', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 GMC Acadia (SAE 0W-20 dexos1 Full Synthetic, 5.5 qt. with Filter, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GMC spec', oemPart: 'SAE 0W-20 full synthetic, dexos1 — 5.5 qt. (5.2 L) with filter',
rows: [
{ brand: 'GMC spec', part: 'SAE 0W-20 full synthetic, dexos1 — 5.5 qt. (5.2 L) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'SAE 0W-20 full synthetic, dexos1 — 5.5 qt. (5.2 L) with filter', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Oil <b>verified for 2026</b> in the genuine 2026 owner\'s manual (read first-hand this run): <b>Use SAE 0W-20 viscosity grade engine oil</b>, ask for and use <b>full synthetic oils that meet the dexos1 specification</b> (Engine Oil, printed p.246; Recommended Fluids, p.310 names ACDelco dexos1 full synthetic as recommended), and <b>engine oil with filter is 5.2 L (5.5 qt.)</b> (Capacities, p.312). No additives or oil flushes. Oil and filter change and Oil Life reset at least once a year. Grey rows.'
},
{
partId: 'spark-plugs', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 GMC Acadia 2.5L Turbo LK0 (Gap Verified for 2026 in the 2026 Owner\'s Manual; Plug Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Spark plug gap 0.65-0.75 mm (0.026-0.030 in.) — plug number HELD',
rows: [
{ brand: 'GMC spec', part: 'Spark plug gap 0.65-0.75 mm (0.026-0.030 in.) — plug number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Spark plug gap 0.65-0.75 mm (0.026-0.030 in.) — plug number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Gap <b>verified for 2026</b> in the genuine 2026 owner\'s manual (Engine Specifications, printed p.313): <b>0.65-0.75 mm (0.026-0.030 in.)</b> for the 2.5L L4 Turbo (LK0), and <b>spark plug gaps are preset by the manufacturer — re-gapping is not recommended and can damage the plug</b>. <b>Held honestly: the manual read this run prints no spark plug part number, so none is printed — do not borrow an Enclave or Traverse plug number without a GMC primary source.</b> Grey rows.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 GMC Acadia (Passenger-Side Engine Air Cleaner, Verified for 2026 in the 2026 Owner\'s Manual; Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Engine air cleaner/filter in engine compartment, passenger side — number HELD',
rows: [
{ brand: 'GMC spec', part: 'Engine air cleaner/filter in engine compartment, passenger side — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Engine air cleaner/filter in engine compartment, passenger side — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Location and service <b>verified for 2026</b> in the genuine 2026 owner\'s manual (Engine Air Cleaner/Filter, printed p.248): the filter is <b>in the engine compartment on the passenger side</b>, the cover is held by <b>five screws</b>, and if equipped the <b>Engine Air Filter Life System</b> (p.247) tells when to change it. Do not clean the filter or components with water or compressed air. <b>Filter number HELD — no primary source read this run printed one.</b> Grey rows.'
},
{
partId: 'fuel', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Fuel — 2026 GMC Acadia (Unleaded, TOP TIER Recommended, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GMC spec', oemPart: 'Unleaded gasoline, 91 RON or higher, ethanol up to 10% — TOP TIER recommended (2026 manual, regional edition)',
rows: [
{ brand: 'GMC spec', part: 'Unleaded gasoline, 91 RON or higher, ethanol up to 10% — TOP TIER recommended (2026 manual, regional edition)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Unleaded gasoline, 91 RON or higher, ethanol up to 10% — TOP TIER recommended (2026 manual, regional edition)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Fuel <b>verified for 2026</b> in the genuine 2026 owner\'s manual (Fuel, printed pp.225-226, regional edition read first-hand this run): <b>use unleaded petrol with a posted octane rating of 91 RON or higher and ethanol up to 10% by volume</b>, and <b>GM recommends TOP TIER Approved Gasoline</b>. Prohibited: methanol, MMT and other metal-containing fuels. <b>Note: octane is stated in RON in this edition — the U.S. AKI (R+M)/2 wording was not printed in the 2026 edition read this run, so no AKI number is claimed here.</b> Grey rows.'
},
{
partId: 'fuel-tank', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Fuel Tank — 2026 GMC Acadia (82 L / 21.7 gal. AWD, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GMC spec', oemPart: 'All-Wheel Drive 82 L (21.7 gal.) — reference; tank and pump numbers HELD',
rows: [
{ brand: 'GMC spec', part: 'All-Wheel Drive 82 L (21.7 gal.) — reference; tank and pump numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'All-Wheel Drive 82 L (21.7 gal.) — reference; tank and pump numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Capacity <b>verified for 2026</b> in the genuine 2026 owner\'s manual (Capacities, printed p.312): <b>Fuel Tank, All-Wheel Drive, 82 L (21.7 gal.)</b>. A reproduction of the U.S. capacities page read this run also lists a Front-Wheel Drive figure, but that line was <b>not</b> in the 2026 manual edition read first-hand, so the FWD capacity is held to the U.S. edition rather than headlined. Tank, pump module and sender numbers HELD by VIN. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Fuel Filler Cap — 2026 GMC Acadia (Capless Refueling — No Cap to Replace, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GMC spec', oemPart: 'Capless refueling system — NO fuel cap (verified for 2026, see companion)',
rows: [
{ brand: 'GMC spec', part: 'Capless refueling system — NO fuel cap (verified for 2026, see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Capless refueling system — NO fuel cap (verified for 2026, see companion)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified negative, stated so a lookup answers instead of selling a cap this vehicle does not have: the genuine 2026 owner\'s manual (Filling the Tank, printed p.226) states <b>the capless refueling system does not have a fuel cap</b> — push and release the rearward center edge of the fuel door, insert the nozzle fully so both flapper doors open, and use the <b>capless funnel adapter under the carpet in the trunk</b> for a portable container. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 GMC Acadia (CR2450 Lithium, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GMC spec', oemPart: 'CR2450 Lithium or equivalent',
rows: [
{ brand: 'GMC spec', part: 'CR2450 Lithium or equivalent', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'CR2450 Lithium or equivalent', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Cell <b>verified for 2026</b> in the genuine 2026 owner\'s manual (Remote Key Battery Replacement, printed pp.11-12): <b>insert the new battery with the positive side facing up — replace with a CR2450 Lithium or equivalent battery</b>. <b>Trap: this is NOT the CR2032 used by many other GM and Lexus keys in this catalog — do not substitute on pattern.</b> Replace when the DIC displays REPLACE BATTERY IN KEY. Grey rows.'
},
{
partId: 'key-fob', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Key Fob / Remote Key — 2026 GMC Acadia (Remote Key Verified for 2026 in the 2026 Owner\'s Manual; Number HELD)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Key fact <b>verified for 2026, number held</b>: the genuine 2026 owner\'s manual (Keys, printed pp.6-12) covers the <b>remote key with a mechanical key inside it</b> (press the side button to pull it out), Keyless Access within about 1 m (3 ft), remote start, and an available Digital Key by smartphone. No primary source read this run pinned a remote-key part number to the 2026 Acadia — keys are programmed and cut by VIN. Grey rows are placeholders only.'
},
{
partId: 'fuses-relays', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Fuses and Relays — 2026 GMC Acadia (Three Fuse Blocks Verified for 2026 in the 2026 Owner\'s Manual; Ratings Held to the Blocks)',
oemBrand: 'GMC spec', oemPart: 'Three fuse blocks verified for 2026 — replace with identical size and rating; individual ratings HELD',
rows: [
{ brand: 'GMC spec', part: 'Three fuse blocks verified for 2026 — replace with identical size and rating; individual ratings HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Three fuse blocks verified for 2026 — replace with identical size and rating; individual ratings HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Blocks and rule <b>verified for 2026</b> in the genuine 2026 owner\'s manual (Fuses and Circuit Breakers, printed pp.260-265): <b>engine compartment, instrument panel and rear compartment fuse blocks</b>, and <b>replace a bad fuse with a fuse of identical size and rating</b> — fuses that do not meet GM\'s original specifications are dangerous. Individual circuit ratings are HELD to the fuse block labels of the vehicle in front of you rather than copied from a chart. Grey rows.'
},
{
partId: 'drive-belt', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Drive Belt — 2026 GMC Acadia 2.5L L4 (Routing Diagram Verified for 2026 in the 2026 Owner\'s Manual; Belt Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Engine drive belt routing diagram for 2.5L L4 printed for 2026 — belt number HELD',
rows: [
{ brand: 'GMC spec', part: 'Engine drive belt routing diagram for 2.5L L4 printed for 2026 — belt number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Engine drive belt routing diagram for 2.5L L4 printed for 2026 — belt number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Routing <b>verified for 2026, number held</b>: the genuine 2026 owner\'s manual prints an <b>Engine Drive Belt Routing diagram for the 2.5L L4 Engine</b> (printed p.314) — use that diagram, not a sibling-model routing, when refitting. <b>No primary source read this run printed a belt part number or length for the 2026 Acadia, so none is printed.</b> Grey rows.'
},
{
partId: 'coolant-reservoir', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Coolant Reservoir / Surge Tank — 2026 GMC Acadia (Surge Tank Verified for 2026 in the 2026 Owner\'s Manual; Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Engine coolant surge tank and pressure cap — number HELD',
rows: [
{ brand: 'GMC spec', part: 'Engine coolant surge tank and pressure cap — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Engine coolant surge tank and pressure cap — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tank fact <b>verified for 2026, number held</b>: the genuine 2026 owner\'s manual (Cooling System, printed p.249) shows the <b>engine coolant surge tank and pressure cap</b> as item 1 of the cooling system, filled with <b>DEX-COOL</b> (50/50 with clean drinkable water, p.310). System capacity is 16.9 L (17.9 qt.) (Capacities, p.312) — that figure lives on the coolant entry already in this catalog. Tank and cap numbers HELD by VIN. Grey rows.'
},
{
partId: 'radiator-cap', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Radiator Cap — 2026 GMC Acadia (Pressure Cap Is on the Surge Tank, Verified for 2026 in the 2026 Owner\'s Manual; Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Surge tank pressure cap — number HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'Surge tank pressure cap — number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Surge tank pressure cap — number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified arrangement: on this vehicle the pressure cap is <b>on the engine coolant surge tank, not on the radiator</b> — the genuine 2026 owner\'s manual (Cooling System, printed p.249) lists <b>Engine Coolant Surge Tank and Pressure Cap</b> together, and the brake-fluid section cross-refers to the level indicated on the reservoir cap. <b>Cap number and pressure rating HELD — neither was printed in a primary source read this run, so no psi figure is guessed.</b> Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Transfer Case Fluid — 2026 GMC Acadia AWD (Service Rule Verified for 2026 in the 2026 Owner\'s Manual; Spec HELD)',
oemBrand: 'GMC spec', oemPart: 'Transfer case fluid — no scheduled maintenance under normal driving (2026 manual); fluid spec HELD to dealer',
rows: [
{ brand: 'GMC spec', part: 'Transfer case fluid — no scheduled maintenance under normal driving (2026 manual); fluid spec HELD to dealer', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Transfer case fluid — no scheduled maintenance under normal driving (2026 manual); fluid spec HELD to dealer', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Service rule <b>verified for 2026</b> in the genuine 2026 owner\'s manual (All-Wheel Drive / Transfer Case, printed p.256): <b>under normal driving conditions, transfer case fluid does not require maintenance unless there is a fluid leak or unusual noise</b> — if required, have the transfer case serviced by your dealer. Recommended Fluids (p.310) likewise says <b>Rear Axle: see your dealer</b> and prints no transfer-case fluid specification, so none is claimed here. Grey rows.'
},
{
partId: 'power-steering-fluid', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Power Steering Fluid — 2026 GMC Acadia (Electric Power Steering, No Fluid, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GMC spec', oemPart: 'Electric power steering — NO power steering fluid (verified for 2026, see companion)',
rows: [
{ brand: 'GMC spec', part: 'Electric power steering — NO power steering fluid (verified for 2026, see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Electric power steering — NO power steering fluid (verified for 2026, see companion)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified negative: the genuine 2026 owner\'s manual (Steering, printed p.164) states <b>the vehicle is equipped with an electric power steering system — it does not have power steering fluid, and regular maintenance is not required</b>. Do not add a power-steering-fluid row or a pump figure borrowed from an older hydraulic Acadia. Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Washer Fluid — 2026 GMC Acadia (Specification Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GMC spec', oemPart: 'Automotive windshield washer fluid meeting regional freeze protection requirements',
rows: [
{ brand: 'GMC spec', part: 'Automotive windshield washer fluid meeting regional freeze protection requirements', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Automotive windshield washer fluid meeting regional freeze protection requirements', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Fluid <b>verified for 2026</b> in the genuine 2026 owner\'s manual: Recommended Fluids (printed p.310) calls for <b>automotive windshield washer fluid that meets regional freeze protection requirements</b>, and Washer Fluid (p.253) warns <b>never use engine coolant (antifreeze), water-repellent washer fluid, or plain water mixed with ready-to-use fluid</b>, and to fill the tank only three-quarters full in very cold weather. Grey rows.'
},
{
partId: 'washer-reservoir', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Washer Reservoir — 2026 GMC Acadia (Reservoir Verified for 2026 in the 2026 Owner\'s Manual; Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Washer reservoir — open the cap with the washer symbol; number HELD',
rows: [
{ brand: 'GMC spec', part: 'Washer reservoir — open the cap with the washer symbol; number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Washer reservoir — open the cap with the washer symbol; number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Reservoir fact <b>verified for 2026, number held</b>: the genuine 2026 owner\'s manual (Washer Fluid, printed p.253) directs you to <b>open the cap with the washer symbol on it and add washer fluid until the tank is full</b>, with its location shown in Engine Compartment Overview (p.244). <b>No primary source read this run printed a reservoir part number, so none is printed.</b> Grey rows.'
},
{
partId: 'tire', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Tires — 2026 GMC Acadia (Pressures Held to the Placard by the 2026 Owner\'s Manual; Compact Spare 60 psi Verified)',
oemBrand: 'GMC spec', oemPart: 'HELD to the Tire and Loading Information label — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD to the Tire and Loading Information label — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD to the Tire and Loading Information label — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Pressure rule <b>verified for 2026</b> in the genuine 2026 owner\'s manual (Tire Pressure, printed pp.273-275): <b>the Tire and Loading Information label indicates the original equipment tires and the correct cold tire inflation pressures</b> — the manual prints <b>no road-tire size or pressure table, and no AT4 or Denali tire split</b>, so none is headlined rather than copied from an Enclave or a dealer listing. The one pressure the manual does print: the <b>compact spare at 420 kPa (60 psi)</b>. Check pressures monthly, cold. Grey rows.'
},
{
partId: 'spare-tire', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Spare Tire — 2026 GMC Acadia (Compact Spare at 60 psi, Verified for 2026 in the 2026 Owner\'s Manual; Size HELD)',
oemBrand: 'GMC spec', oemPart: 'Compact spare — cold pressure 420 kPa (60 psi), verified for 2026; spare size HELD',
rows: [
{ brand: 'GMC spec', part: 'Compact spare — cold pressure 420 kPa (60 psi), verified for 2026; spare size HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Compact spare — cold pressure 420 kPa (60 psi), verified for 2026; spare size HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spare fact <b>verified for 2026</b> in the genuine 2026 owner\'s manual (Tire Pressure, printed p.274): <b>do not forget the spare — the compact spare cold tire pressure should be at 420 kPa (60 psi)</b>, and Compact Spare Tire is covered at p.289. The spare has <b>no TPMS sensor</b> (p.276). <b>Held honestly: the manual read this run does not print the compact spare size, so no T-size is claimed from a dealer listing.</b> Grey rows.'
},
{
partId: 'lug-nuts', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Lug Nuts / Wheel Nuts — 2026 GMC Acadia (Torque 140 lb-ft Verified for 2026 in the 2026 Owner\'s Manual; Nut Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Wheel nut torque 190 Nm (140 lb-ft), verified for 2026',
rows: [
{ brand: 'GMC spec', part: 'Wheel nut torque 190 Nm (140 lb-ft), verified for 2026', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Wheel nut torque 190 Nm (140 lb-ft), verified for 2026', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Torque <b>verified for 2026</b> in the genuine 2026 owner\'s manual (Capacities and Specifications, printed p.312): <b>Wheel Nut Torque 190 Nm (140 lb-ft)</b>. Brakes (p.254) adds that properly torqued wheel nuts help prevent brake pulsation and pads are replaced as complete axle sets. <b>Nut thread, seat and part number HELD — none was printed in a primary source read this run.</b> Grey rows.'
},
{
partId: 'tpms-sensor', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'TPMS Sensor — 2026 GMC Acadia (System Verified for 2026 in the 2026 Owner\'s Manual; Sensor Number HELD)',
oemBrand: 'GMC spec', oemPart: 'TPMS sensors on each road tire/wheel — auto learn; sensor number HELD',
rows: [
{ brand: 'GMC spec', part: 'TPMS sensors on each road tire/wheel — auto learn; sensor number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'TPMS sensors on each road tire/wheel — auto learn; sensor number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'System <b>verified for 2026, number held</b>: the genuine 2026 owner\'s manual (Tire Pressure Monitor, printed pp.274-277) states <b>TPMS sensors are mounted onto each tire and wheel assembly, excluding the spare</b>, each sensor has a unique identification code, the system has an <b>auto learn / sensor matching process</b> (the vehicle must be stationary about 20 minutes to recalculate), and Tire Fill Alert is fitted if equipped. <b>Sensor part number and frequency HELD — not printed in the manual.</b> Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 GMC Acadia (Type and Charge Held to the Underhood Label by the 2026 Owner\'s Manual)',
oemBrand: 'GMC spec', oemPart: 'HELD to the underhood refrigerant label — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD to the underhood refrigerant label — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD to the underhood refrigerant label — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified hold: the genuine 2026 owner\'s manual states the refrigerant type and charge <b>only by reference</b> — Capacities (printed p.312) says <b>for the air conditioning system refrigerant type and charge amount, see the refrigerant label under the hood</b>, and Climate Controls Service (p.160) repeats that <b>all vehicles have a label underhood that identifies the refrigerant used</b> and the system should only be serviced by trained and certified technicians. <b>So no refrigerant name or charge is printed here — do not import an R-1234yf figure from an Enclave or Traverse without the Acadia label or a GMC source.</b> Grey rows.'
},
{
partId: 'front-brake-pads', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 GMC Acadia (Axle-Set Rule Verified for 2026 in the 2026 Owner\'s Manual; Pad Number HELD)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Service rule <b>verified for 2026, number held</b>: the genuine 2026 owner\'s manual (Brakes, printed pp.253-254) states <b>brake pads should be replaced as complete axle sets</b>, disc linings have <b>built-in wear indicators that make a high-pitched warning sound</b> when worn, and the reservoir is filled with <b>GM approved DOT 4 brake fluid</b> (fluid itself is its own entry in this catalog). <b>No primary source read this run printed a front pad number, wear limit or rotor specification, so none is printed.</b> Grey rows.'
},
{
partId: 'wiper-blades-front', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Front Wiper Blades — 2026 GMC Acadia (J-Hook Replacement Verified for 2026 in the 2026 Owner\'s Manual; Lengths HELD)',
oemBrand: 'GMC spec', oemPart: 'HELD — lengths not printed in the 2026 manual, see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — lengths not printed in the 2026 manual, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — lengths not printed in the 2026 manual, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Procedure <b>verified for 2026, lengths held</b>: the genuine 2026 owner\'s manual (Wiper Blade Replacement, printed p.256) replaces the front blades by lifting the latch in the middle of the blade and pulling it down to release it from the <b>J-hooked end of the wiper arm</b>. <b>The manual prints no blade lengths, so no inch figure is claimed here rather than borrowed from an Enclave or a fitment chart.</b> Grey rows.'
},
{
partId: 'wiper-blades-rear', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Rear Wiper Blade — 2026 GMC Acadia (Replacement Procedure Verified for 2026 in the 2026 Owner\'s Manual; Length HELD)',
oemBrand: 'GMC spec', oemPart: 'HELD — length not printed in the 2026 manual, see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — length not printed in the 2026 manual, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — length not printed in the 2026 manual, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Procedure <b>verified for 2026, length held</b>: the genuine 2026 owner\'s manual (Rear Wiper Blade Replacement, printed p.256) covers the rear blade under a snap-off cover, released by pushing the release lever to disengage the hook. <b>No rear blade length is printed in the manual read this run, so none is claimed.</b> Grey rows.'
},
{
partId: 'radiator', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Radiator — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a radiator part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Water Pump — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a water pump part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Thermostat — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a thermostat part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a front brake rotor part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a rear brake pad part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a rear brake rotor part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'brake-caliper', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Brake Caliper — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a brake caliper part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'alternator', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Alternator — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a alternator part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'starter', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Starter — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a starter part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'ac-compressor', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'A/C Compressor — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a A/C compressor part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'ac-condenser', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'A/C Condenser — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a A/C condenser part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbocharger', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Turbocharger — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a turbocharger part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'throttle-body', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Throttle Body — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a throttle body part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'oxygen-sensor', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Oxygen Sensor — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a oxygen sensor part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-pump', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Fuel Pump — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a fuel pump part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-filter', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Fuel Filter — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a fuel filter part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'control-arm', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Control Arm — 2026 GMC Acadia (HELD — No Part Number in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run — the genuine 2026 GMC Acadia owner\'s manual (85008626, read first-hand this run) included — printed a control arm part number, specification or verified application figure for the 2026 Acadia, so none is printed rather than borrowed from the Buick Enclave, the Chevrolet Traverse or an aftermarket catalog. Confirm by VIN in a GM primary catalog before ordering. Grey rows are placeholders only.'
},
{
partId: 'engine-specs', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Engine Specifications — 2024 GMC Acadia (2.5L L4 Turbo LK0 — 328 hp / 326 lb-ft, 8-Speed Automatic, VERIFIED For 2024)',
oemBrand: 'GM spec', oemPart: '2.5L L4 Turbo LK0 — 328 hp / 326 lb-ft, 8-speed automatic (EPA + GM Newsroom, 2024)',
rows: [
{ brand: 'GM spec', part: '2.5L L4 Turbo LK0 — 328 hp / 326 lb-ft, 8-speed automatic (EPA + GM Newsroom, 2024)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '2.5L L4 Turbo LK0 — 328 hp / 326 lb-ft, 8-speed automatic (EPA + GM Newsroom, 2024)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>verified for 2024 from primary sources read first-hand this run:</b> GM Newsroom (2023-09-13, the 2024 Acadia reveal) states <b>all trims are powered by a new 2.5L turbocharged engine producing 328 horsepower and 326 lb-ft of torque, paired with an eight-speed automatic</b>, FWD with available AWD, max trailering 5,000 lb when properly equipped; EPA FuelEconomy.gov independently lists the 2024 Acadia only as <b>2.5 L, 4 cyl, Automatic 8-spd, Turbo, Regular Gasoline</b> (FWD 20/27/23 mpg, AWD 19/24/21 mpg) — there is no other 2024 Acadia engine. GM Service Update N242441680 names the engine <b>RPO LK0</b> on the 2024 Acadia. <b>Not claimed for 2024:</b> the VIN-code letter and spark-plug gap printed in the 2025 book (VIN S, 0.026-0.030 in) are NOT repeated here as 2024 facts — see the spark-plugs entry, where the gap is labelled CARRIED. Assembly/engine part numbers HELD: no GM catalog line pinning an engine number to the 2024 Acadia was verified this run. Grey rows are placeholders only.'
},
{
partId: 'engine-oil', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Engine Oil — 2024 GMC Acadia (2.5L Turbo — SAE 0W-20 dexos1 Gen 3 VERIFIED For 2024; 5.5 US qt With Filter CARRIED)',
oemBrand: 'ACDelco', oemPart: 'SAE 0W-20 full synthetic meeting dexos1 (Gen 3) — capacity 5.5 US qt (5.2 L) with filter CARRIED, see companion',
rows: [
{ brand: 'ACDelco', part: 'SAE 0W-20 full synthetic meeting dexos1 (Gen 3) — capacity 5.5 US qt (5.2 L) with filter CARRIED, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'SAE 0W-20 full synthetic meeting dexos1 (Gen 3) — capacity 5.5 US qt (5.2 L) with filter CARRIED, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>the oil specification is verified for 2024:</b> GM Service Update N242441680 (April 2024), which applies by name to the <b>2024 GMC Acadia equipped with the 2.5L LK0</b>, lists in its parts table <b>Engine Oil DEXOS1 GEN 3 0W-20</b> (GM 19432331 US / 19432456 CA) and the service oil filter GM 12735608 — so full-synthetic SAE 0W-20 meeting dexos1 is a 2024 Acadia fact, not a carry-over. <b>The capacity is CARRIED, labelled:</b> 5.5 US qt (5.2 L) with filter is carried from the live 2025 Acadia layer, verified there in the 2025 Owner Manual (GMNA-18281917, capacities p.341) for the same LK0 engine in the same generation; no 2024-book capacities page was read first-hand this run, so the figure is carried on its face, not claimed as read from the 2024 book — fill to the dipstick, do not pour a number blind. Follow the Oil Life System and change at least once a year. The matching filter is ACDelco PF66 (own entry, scoped 2024-2026). <b>Trap:</b> the old-generation 3.6L car took 5W-30 at 6.0 qt — a different car. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Fuel — 2024 GMC Acadia (2.5L Turbo — Regular Gasoline VERIFIED By EPA; Tank 19.4 gal FWD / 21.7 gal AWD CARRIED)',
oemBrand: 'GM spec', oemPart: 'Regular gasoline (EPA, 2024) — tank 19.4 gal FWD / 21.7 gal AWD CARRIED, see companion',
rows: [
{ brand: 'GM spec', part: 'Regular gasoline (EPA, 2024) — tank 19.4 gal FWD / 21.7 gal AWD CARRIED, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Regular gasoline (EPA, 2024) — tank 19.4 gal FWD / 21.7 gal AWD CARRIED, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>the fuel grade is verified for 2024:</b> EPA FuelEconomy.gov lists both 2024 Acadia configurations on <b>Regular Gasoline</b> (FWD id 48466, AWD id 48468), read first-hand this run; no premium requirement exists for the LK0. <b>The tank split is CARRIED, labelled:</b> 19.4 gal (73.0 L) FWD / 21.7 gal (82.0 L) AWD is carried from the live 2025 Acadia layer, verified there in the 2025 Owner Manual (GMNA-18281917, p.341) for this same generation and driveline pair; it is not claimed as read from the 2024 book this run. The 2025 book also recommends TOP TIER detergent gasoline and prohibits E85/FlexFuel and fuel over 15% ethanol for this engine family — carried context, labelled as such; when in doubt the 2024 book and the fuel-filler label on the car govern. Grey rows are placeholders only — there is nothing to buy here.'
},
{
partId: 'key-fob-battery', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Key Fob (Remote Key) Battery — 2024 GMC Acadia (CR2450 — CARRIED From the 2025 Acadia Layer)',
oemBrand: 'GM spec', oemPart: 'CR2450 Lithium — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'CR2450 Lithium — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2450 Lithium — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917, p.12) remote-key Battery Replacement procedure: <b>insert the new battery with the positive side facing up — replace with a CR2450 Lithium or equivalent battery</b> — across to the 2024 car, which uses the same new-generation remote introduced with this generation; the carry is labelled here and <b>no 2024-book page printing CR2450 was read first-hand this run</b> (manual-tracing secondary sources that work from the 2024 book, GMNA-17955620, also report CR2450 / positive side up for the 2024 Acadia — noted as corroboration, not as the evidence). <b>Trap — a real generation change:</b> the 2017-2023 Acadia fob takes a CR2032; the new-generation fob takes the larger CR2450 and a CR2032 will not substitute. Match the cell coming out of your fob before ordering. Replace it when the Driver Information Center displays REPLACE BATTERY IN KEY. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Wheel Nut Torque — 2024 GMC Acadia (140 lb-ft / 190 N·m — CARRIED From the 2025 Acadia Layer)',
oemBrand: 'GM spec', oemPart: '140 lbf·ft (190 N·m) — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: '140 lbf·ft (190 N·m) — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '140 lbf·ft (190 N·m) — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917) Capacities and Specifications table (p.341) prints <b>Wheel Nut Torque 190 N·m (140 lb-ft)</b> — across to the 2024 car of the same generation, labelled carried; <b>no 2024-book capacities page was read first-hand this run</b>, so the figure is not claimed as read from the 2024 book. Tighten firmly in a crisscross sequence when refitting a wheel and re-check after the first miles. <b>Not claimed:</b> no book read for this layer prints the nut thread size, and retail listings conflict on it — match the nuts on the car before ordering replacements. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Tires — 2024 GMC Acadia (255/55R20 Standard, 275/45R22 Available; AT4 265/65R18; Spare T135/70R18)',
oemBrand: 'GM spec', oemPart: '255/55R20 / 275/45R22 (AT4: 265/65R18); compact spare T135/70R18',
rows: [
{ brand: 'GM spec', part: '255/55R20 / 275/45R22 (AT4: 265/65R18); compact spare T135/70R18', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '255/55R20 / 275/45R22 (AT4: 265/65R18); compact spare T135/70R18', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — factory sizes for the <b>2024</b> Acadia from GM\'s 2024 Acadia specifications: <b>Elevation and Denali standard on 20 in wheels with P255/55R20 all-season tires, 22 in wheels with P275/45R22 available; the AT4 standard on 18 in wheels with 265/65R18 all-terrain tires</b>; GM dealer window-sticker data for 2024 Acadia AT4 units confirms the 265/65R18 fitment and the <b>T135/70R18 compact spare</b>. <b>Year trap, disclosed:</b> the 2025 layer\'s base size (255/65R18) is NOT carried into 2024 — the 2024 standard wheel is 20 in, so a 2025 size chart must not be used for a 2024 car. <b>The owner manual prints no tire size or pressure table</b> — it directs you to the Tire and Loading Information placard on the driver door jamb (the 2024 book\'s tire-label section was read first-hand this run), and that placard on YOUR car governs size and cold pressure. Match the placard, not a trim chart, before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'spare-tire', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Spare Tire — 2024 GMC Acadia (Compact Spare T135/70R18; Use Rules CARRIED)',
oemBrand: 'GM spec', oemPart: 'Compact spare T135/70R18 (2024 window-sticker data); 60 psi / 50 mph rules CARRIED, see companion',
rows: [
{ brand: 'GM spec', part: 'Compact spare T135/70R18 (2024 window-sticker data); 60 psi / 50 mph rules CARRIED, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Compact spare T135/70R18 (2024 window-sticker data); 60 psi / 50 mph rules CARRIED, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>the size is 2024-sourced:</b> GM dealer window-sticker data for 2024 Acadia units lists an <b>18 in compact spare tire, T135/70R18</b>, with mechanical jack and tools included. <b>The use rules are CARRIED, labelled:</b> the compact-spare limits carried from the live 2025 Acadia layer (2025 Owner Manual, pp.317-318) are: temporary use only, <b>420 kPa (60 psi)</b>, speed limited to <b>80 km/h (50 mph)</b>, one at a time, no automatic car wash with guide rails, <b>tire chains will not fit</b>, do not use on other vehicles or mix tire/wheel types — carried across to the same-generation 2024 car and labelled as such, not claimed as read from the 2024 book this run. The spare lives under the load floor (cargo system and subwoofer, if equipped, are in the way). Confirm the size on the spare fitted to your car before ordering a replacement. Grey rows.'
},
{
partId: 'spark-plugs', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Spark Plugs — 2024 GMC Acadia (2.5L Turbo — Number HELD; Gap CARRIED)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run prints a spark plug part number for the 2024 Acadia LK0 — the owner manuals of this generation print no parts table, and no ACDelco/GM catalog line naming the LK0 or the 2024 Acadia for a plug was verified this run — so no number is headlined, exactly as the live 2025 layer holds it. <b>Carried spec, labelled:</b> the gap carried from the live 2025 Acadia layer (2025 Owner Manual, p.342) is <b>0.65-0.75 mm (0.026-0.030 in), preset by the manufacturer, do NOT re-gap</b>, set of 4, with a 60,000 mi replacement interval in the 2025 schedule — carried to the same LK0 engine in the 2024 car and labelled carried, not claimed as read from the 2024 book. <b>Traps:</b> the candidate ACDelco 41-103-IP is the 2.0L LSY plug at the same gap and remains a suspect, NOT a verified LK0 fit; the web claim of 41-110 is debunked (an LS V8 plug); 41-130 is the old 3.6L car\'s plug. Confirm by VIN at a GM dealer. Grey rows are placeholders only.'
},
{
partId: 'power-steering-fluid', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Power Steering Fluid — 2024 GMC Acadia (NONE: Electric Power Steering — CARRIED)',
oemBrand: 'GM spec', oemPart: 'NONE — electric power steering, no fluid — CARRIED from the live 2025 Acadia layer, see companion',
rows: [
{ brand: 'GM spec', part: 'NONE — electric power steering, no fluid — CARRIED from the live 2025 Acadia layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'NONE — electric power steering, no fluid — CARRIED from the live 2025 Acadia layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified-negative pattern, <b>carried — coverage disclosed:</b> the live 2025 Acadia entry records the 2025 Owner Manual (GMNA-18281917, p.171) on this same-generation car: the Acadia has <b>electric power steering — it does not have power steering fluid and regular maintenance is not required</b>. That design fact is carried across to the 2024 car of the same generation and labelled carried; no 2024-book steering page was read first-hand this run. There is no reservoir to top up and no fluid to buy for this car — a steering complaint on a 2024 Acadia is an EPS diagnosis (rack, column, assist motor, power/ground and software), not a fluid job. Any listing selling power steering fluid for a 2024 Acadia by application is guessing. Grey rows by design.'
},
{
partId: 'ac-refrigerant', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'A/C Refrigerant — 2024 GMC Acadia (Type + Charge HELD — Under-Hood Label Governs)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run prints the 2024 Acadia\'s refrigerant type or charge amount. The pattern in every Acadia owner book of both generations read for this catalog (including the 2025 book, GMNA-18281917, p.341) is the same sentence in substance: <b>for the air conditioning system refrigerant type and charge amount, see the refrigerant label under the hood</b> — the label on the individual car governs, and no type (R-1234yf or other) and no charge weight is headlined here on inference from other GM models. Do not charge by a chart borrowed from a Traverse, Enclave or another model year. Read the under-hood label, recover and weigh the charge, and fix the leak first. Grey rows are placeholders only.'
},
// Batches 1296-1299: GMC Acadia 2024 closeout x40 (remaining owed partIds) — built 2026-12-17.
{
partId: 'engine-air-filter', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Engine Air Filter — 2024 GMC Acadia (2.5L Turbo — Number HELD; Life System Rule VERIFIED For 2024)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no primary source read this run prints an engine air filter part number for the 2024 Acadia LK0 — the owner manuals of this generation print no parts table, and no ACDelco/GM catalog or filter-maker (FRAM/WIX) application naming the 2024 Acadia for an air-filter number was verified first-hand this run; the hold carries from the live 2025 layer, which holds the same number on the same basis. <b>Service rule VERIFIED for 2024:</b> the genuine 2024 Owner Manual (GMNA-17955620, Service and Maintenance, p.337) states the filter is replaced on the <b>Engine Air Filter Life System</b> — when the REPLACE AT NEXT OIL CHANGE message displays, replace the engine air filter at the next engine oil change; when REPLACE ENGINE AIR FILTER SOON displays, replace it at the earliest convenience and reset the system. <b>Debunked lead (carried from the 2025 layer):</b> GM 85614334 / ACDelco A3459C is the Sierra 2500HD Duramax filter, not an LK0 part. <b>Trap:</b> A3212C / GM 23321606 is the OLD-generation car\'s filter — retailer listings carrying it onto 2024+ Acadias (including wide year-span aftermarket listings) are unverified retailer claims and were rejected this run. Confirm by VIN at a GM dealer. Grey rows are placeholders only.'
},
{
partId: 'serpentine-belt', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Serpentine / Engine Drive Belt — 2024 GMC Acadia (2.5L Turbo — Number HELD; Routing CARRIED)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no belt part number or length for the 2024 Acadia LK0 was verified from a primary GM/ACDelco or belt-maker source naming the 2024 Acadia in this run, so no belt is headlined rather than guessed from a sibling or a retailer fitment list. <b>Carried, labelled:</b> the live 2025 Acadia layer records that the 2025 Owner Manual (GMNA-18281917) prints the <b>2.5L L4 Engine Drive Belt Routing diagram (p.342)</b> but no belt part number or length — that routing-diagram fact is carried across to the same-generation, same-engine 2024 car and labelled carried; no 2024-book routing page was read first-hand this run. <b>Trap:</b> belt numbers in circulation for the OLD car (e.g. the second-generation 2.5L naturally aspirated and 3.6L belts) belong to different engines in a different car and were not used. Confirm by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'transmission-filter', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Transmission Filter — 2024 GMC Acadia (2.5L Turbo — HELD; Schedule Lists Fluid Only, CARRIED)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no ACDelco/GM catalog line naming a service transmission filter for the 2024 Acadia was verified in this run. <b>Carried, labelled:</b> the live 2025 Acadia layer records that the 2025 manual\'s severe-service schedule calls for changing the <b>automatic transmission FLUID</b> every 45,000 mi and lists <b>no filter item at all</b> — consistent with a filter that is not a scheduled owner-service part on this 8-speed — carried across to the same-generation, same-transmission 2024 car and labelled carried; the 2024 severe schedule page was not read first-hand this run. The fluid itself is DEXRON-VI (own entry, scoped 2024-2026). Do not order a filter off a generic 8-speed listing without a GM catalog confirmation by VIN. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Front Brake Pads — 2024 GMC Acadia (2.5L Turbo — Number HELD)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no front pad number for the 2024 Acadia was verified from an ACDelco/GM catalog naming the 2024 Acadia in this run — web hunts this run returned only old-generation pad families. <b>Carried, labelled:</b> the live 2025 Acadia layer records the 2025 manual\'s service rules — the car has a <b>Brake Pad Life System</b> estimating front and rear pad life, and <b>pads are always replaced as complete axle sets</b> — carried across to the same-generation 2024 car and labelled carried. <b>Trap:</b> retailer \'Acadia\' pad listings found in this run and in the 2025 pass were old-generation parts (the D1169 family, e.g. ACDelco 14D1169ACHF1 for 2007-2017 cars) and were rejected — the 2024 car is a new generation with different brakes. Confirm by VIN and brake package at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Rear Brake Pads — 2024 GMC Acadia (2.5L Turbo — Number HELD)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> same basis as the front entry — no rear pad number for the 2024 Acadia was verified from an ACDelco/GM catalog naming the 2024 Acadia in this run. <b>Carried, labelled:</b> the live 2025 Acadia layer records that the 2025 manual\'s Brake Pad Life System covers the rear axle, pads are replaced as complete axle sets, and the rear axle carries the <b>electric parking brake</b> — follow the manual\'s service-mode procedure before compressing a rear caliper — carried across to the same-generation 2024 car and labelled carried. Confirm by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Ignition Coils — 2024 GMC Acadia (2.5L Turbo — Number HELD; Boot-Inspection Rule VERIFIED For 2024)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no coil part number appears in the 2024 owner manual, and no ACDelco/GM catalog line pinning a coil to the LK0 / 2024 Acadia was verified first-hand this run, so no number is headlined. <b>Service rule VERIFIED for 2024:</b> the genuine 2024 Owner Manual (GMNA-17955620, p.337) schedule states at <b>96 000 km (60,000 mi): replace spark plugs and inspect spark plug wires and/or boots</b> — the only ignition-service fact the 2024 book gives, verified first-hand this run. <b>Unconfirmed lead, NOT a fitment:</b> a secondary aggregator claims GM Genuine Parts <b>12696103</b> is listed for the 2024-2027 Acadia; GM\'s own parts pages read this run did not tie that number to the LK0 or the 2024 Acadia, so it stays a lead to confirm by VIN, never a headline. Do NOT borrow a 2.0L LSY or Traverse coil number for this car until a GM source ties it to the Acadia by engine and year. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Thermostat — 2024 GMC Acadia (2.5L Turbo — Number HELD)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no thermostat part number, opening temperature, or housing detail for the LK0 was verified from a primary GM/ACDelco source naming the 2024 Acadia in this run. <b>Carried, labelled:</b> the live 2025 Acadia layer records the same hold for the 2025 car — the owner manual covers the cooling system (DEX-COOL 50/50 — own entry) but prints no thermostat data — carried across to the 2024 car and labelled carried. Modern GM turbo fours often integrate the thermostat into a housing/module, so do not assume a standalone old-style thermostat or borrow the old 3.6L car\'s part. Confirm by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Water Pump — 2024 GMC Acadia (2.5L Turbo — Number HELD)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no water-pump part number for the LK0 was verified from a primary GM/ACDelco source naming the 2024 Acadia in this run, and the drive arrangement (belt-driven vs module-integrated) was not confirmed from a GM source either — so neither a number nor a drive claim is printed. <b>Carried, labelled:</b> the live 2025 Acadia layer holds the pump on exactly this basis for the same engine and generation; that hold is carried across and labelled carried. <b>Trap:</b> pump numbers in circulation for the old 3.6L LGX car and for the 2.0L LSY car\'s electric coolant pump belong to different engines and were not used; do not carry over a Traverse pump on platform assumption either. Confirm by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'transfer-case-fluid', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Transfer Case Fluid — 2024 GMC Acadia AWD (No Scheduled Maintenance VERIFIED For 2024; Fluid Spec HELD)',
oemBrand: 'GM spec', oemPart: 'Transfer case fluid — no scheduled maintenance under normal driving (2024 Owner Manual GMNA-17955620); fluid spec HELD to dealer',
rows: [
{ brand: 'GM spec', part: 'Transfer case fluid — no scheduled maintenance under normal driving (2024 Owner Manual GMNA-17955620); fluid spec HELD to dealer', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Transfer case fluid — no scheduled maintenance under normal driving (2024 Owner Manual GMNA-17955620); fluid spec HELD to dealer', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>AWD cars only. Service rule VERIFIED for 2024:</b> the genuine 2024 Owner Manual (GMNA-17955620, Vehicle Care, p.284), read first-hand this run, states: <b>under normal driving conditions, transfer case fluid does not require maintenance unless there is a fluid leak or unusual noise — if required, have the transfer case serviced by your dealer</b>. <b>Fluid specification HELD:</b> no transfer-case fluid specification or capacity for the 2024 Acadia was verified in a primary source read this run — the live 2025 layer likewise records the 2025 book\'s Recommended Fluids table printing no transfer-case spec (its driveline line reads \'Rear Axle — See your dealer\'), so no spec is published here either. <b>Trap:</b> the SAE 75W-90 figures in circulation (GM 88900401 / Canada 89021678, and the 89021677 line) belong to the first- and second-generation cars — different vehicles — and dealer marketing pages naming 75W-90 for the new car are not a GM specification. Confirm the fluid by VIN at a GM parts counter before service. Grey rows are placeholders only.'
},
{
partId: 'turbocharger', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Turbocharger — 2024 GMC Acadia 2.5L LK0 (Turbo VERIFIED For 2024 — 328 hp / 326 lb-ft; Number HELD)',
oemBrand: 'GM spec', oemPart: 'Turbocharger — number HELD',
rows: [
{ brand: 'GM spec', part: 'Turbocharger — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Turbocharger — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Turbo fitment VERIFIED for 2024:</b> the 2024 Acadia\'s only engine is the turbocharged 2.5L LK0 — GM Newsroom (2023-09-13, the 2024 Acadia reveal) states all trims are powered by a new 2.5L turbocharged engine producing <b>328 horsepower and 326 lb-ft of torque</b>, and EPA FuelEconomy.gov lists both 2024 configurations as Turbo (ids 48466/48468); GM Service Bulletin 24-NA-243 (October 2024) scopes the 2024 Acadia to engine LK0. <b>Part number HELD:</b> no turbocharger part number, boost figure, actuator, oil/coolant line or seal data for the LK0 was verified from a primary GM source naming the 2024 Acadia in this run — web hunts returned diagnostic bulletins and secondary coverage, no catalog number — so none is printed. <b>Carried, labelled:</b> the live 2025 layer records the 2025 book naming the engine 2.5L L4 Turbo (LK0) at p.342 with no turbo data; carried as corroboration only. Do not borrow 2.0L LSY or platform-mate (Traverse/Enclave) turbo numbers; lines, gaskets, intercooler and calibration NEED CONFIRMATION by VIN in a GM catalog. Grey rows are placeholders only.'
},
{
partId: 'complete-transmission', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Automatic Transmission — 2024 GMC Acadia (8-Speed Automatic VERIFIED For 2024; Code/Number HELD; DEXRON-VI CARRIED)',
oemBrand: 'GM spec', oemPart: '8-speed automatic (VERIFIED for 2024 — EPA + GM Newsroom) — transmission code/assembly number HELD, see companion',
rows: [
{ brand: 'GM spec', part: '8-speed automatic (VERIFIED for 2024 — EPA + GM Newsroom) — transmission code/assembly number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '8-speed automatic (VERIFIED for 2024 — EPA + GM Newsroom) — transmission code/assembly number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>the gear count is verified for 2024 from primary sources read first-hand this run:</b> EPA FuelEconomy.gov lists BOTH 2024 Acadia configurations as <b>2.5 L, 4 cyl, Automatic 8-spd, Turbo</b> (FWD id 48466, AWD id 48468), and GM Newsroom (2023-09-13, the 2024 Acadia reveal) states the 2.5L turbo (328 hp / 326 lb-ft) is <b>paired with an eight-speed automatic on all trims</b>. <b>Trap — a real generation change:</b> the 2017-2023 Acadia used a 9-speed automatic; any 2024 listing or spec page claiming a 9-speed is describing the old car. <b>Carried service facts, labelled:</b> carried from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917): the fluid is <b>DEXRON-VI</b> (p.338; the fluid itself is its own entry, scoped 2024-2026), severe-service fluid change every <b>45,000 miles</b> (p.335), fluid level check is a <b>dealer job</b> (p.271), and the 2025 book\'s capacities/spec pages say only "Automatic" without printing a gear count (p.342) — the 8-speed figure here rests on the 2024 EPA and GM Newsroom sources above, not on the 2025 book. <b>Held honestly:</b> the transmission code and assembly part number are HELD — no GM catalog line pinning a code or number to the 2024 Acadia was verified this run — and FWD vs AWD unit interchange <b>NEEDS CONFIRMATION</b> by VIN. Grey rows are placeholders only.'
},
{
partId: 'fuel-tank', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Fuel Tank — 2024 GMC Acadia (19.4 gal FWD / 21.7 gal AWD — CARRIED; Tank Number HELD)',
oemBrand: 'GM spec', oemPart: 'FWD 73.0 L (19.4 gal); AWD 82.0 L (21.7 gal) — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'FWD 73.0 L (19.4 gal); AWD 82.0 L (21.7 gal) — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'FWD 73.0 L (19.4 gal); AWD 82.0 L (21.7 gal) — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> the capacities are carried from the live 2025 Acadia layer — the 2025 Owner Manual (GMNA-18281917, p.341) prints <b>Fuel Tank, Front-Wheel Drive 73.0 L (19.4 gal), All-Wheel Drive 82.0 L (21.7 gal)</b>, approximate — across to the 2024 car of the same generation and driveline pair, labelled carried; <b>no 2024-book capacities page was read first-hand this run</b>, so the figures are not claimed as read from the 2024 book. Also carried from the same 2025 record (p.251): overfilling more than three clicks past the automatic shutoff can cause stalling and fuel-system damage — wait five seconds before removing the nozzle. <b>Coincidence trap, disclosed:</b> the OLD-generation 2023 book prints near-identical tank figures for the old car — those pages were NOT used; the carry here is from the new-generation 2025 book only. <b>Held:</b> tank, pump module, sender and strap part numbers are HELD — drivetrain decides the tank, so do not order by trim name alone; confirm by VIN. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Fuel Filler Cap — 2024 GMC Acadia (No Cap; Capless System — CARRIED; Unit Number HELD)',
oemBrand: 'GM spec', oemPart: 'No fuel cap fitted — capless system CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917); capless unit number HELD, see companion',
rows: [
{ brand: 'GM spec', part: 'No fuel cap fitted — capless system CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917); capless unit number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'No fuel cap fitted — capless system CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917); capless unit number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified-negative pattern, <b>carried — coverage disclosed:</b> the live 2025 Acadia entry records the 2025 Owner Manual (GMNA-18281917, p.251): <b>the capless refueling system does not have a fuel cap</b> — push the rearward center edge of the fuel door and fully insert and latch the nozzle so both flapper doors open; and (p.252) a portable container may only be used with the <b>capless funnel adapter stored in the rear cargo area under the load floor</b> — without it, spillage and capless-system damage are a fire risk. That design fact is carried across to the 2024 car of the same generation and labelled carried; no 2024-book fueling page was read first-hand this run. <b>There is no cap to sell for this car</b> — any listing selling a screw-on fuel cap for a 2024 Acadia by application is guessing. Filler pipe and funnel adapter numbers HELD; confirm by VIN. Grey rows by design.'
},
{
partId: 'tpms-sensor', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'TPMS Sensors — 2024 GMC Acadia (Auto Learn, Spare Has None — CARRIED; Number/Frequency HELD)',
oemBrand: 'GM spec', oemPart: 'TPMS sensor — number/frequency HELD; system facts CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'TPMS sensor — number/frequency HELD; system facts CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'TPMS sensor — number/frequency HELD; system facts CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> the system facts are carried from the live 2025 Acadia layer — the 2025 Owner Manual (GMNA-18281917, pp.300-304): a sensor is fitted to <b>each road tire/wheel, excluding the spare</b>, each with a unique ID code; relearn is <b>Auto Learn</b> — park stationary about 20 minutes, then the relearn completes in up to 10 minutes of driving at least 20 km/h (12 mph); Tire Fill Alert where equipped (pp.303-304); and non-approved tire sealant can damage the sensors (p.302). Carried across to the same-generation 2024 car and labelled as such; no 2024-book TPMS page was read first-hand this run. <b>Held honestly:</b> the sensor part number and radio frequency are HELD — no GM catalog line pinning a sensor to the 2024 Acadia was verified this run — so do not assume an older-generation Acadia sensor or a generic GM frequency fits. Price a set of 4 when a verified listing is hunted. Confirm by VIN. Grey rows.'
},
{
partId: 'fuses-relays', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Fuses and Relays — 2024 GMC Acadia (Three Fuse Blocks — CARRIED; Ratings HELD)',
oemBrand: 'GM spec', oemPart: 'Ratings per block — amperages HELD; three-block layout CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'Ratings per block — amperages HELD; three-block layout CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Ratings per block — amperages HELD; three-block layout CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> the layout is carried from the live 2025 Acadia layer — the 2025 Owner Manual (GMNA-18281917, pp.284-293) documents <b>three fuse blocks</b>: the <b>engine compartment block on the driver side</b> (p.286 — do not pull its service lever), the <b>instrument panel block inside the center console on the passenger side</b> (p.288), and a <b>rear block that may sit behind two trim panels on the driver side of the rear storage area</b> (p.291). The engine-compartment chart (p.287) names, for example, F3 front wiper, F6/F11 headlamps, F24 EBCM1, F30 aero shutter, F36 starter motor, F37 A/C clutch — equipment varies by car. Carried across to the same-generation 2024 car and labelled as such; no 2024-book fuse pages were read first-hand this run. <b>Held honestly:</b> individual fuse amperages are HELD — replace a fuse only with one of identical size and rating read off the block label on YOUR car, and never uprate. Grey rows.'
},
{
partId: 'front-brake-rotors', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Front Brake Rotors — 2024 GMC Acadia (Disc, Wear Sensors in System — CARRIED; Size/Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'Front rotors — numbers/size HELD; service facts CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'Front rotors — numbers/size HELD; service facts CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Front rotors — numbers/size HELD; service facts CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> the service facts are carried from the live 2025 Acadia layer — the 2025 Owner Manual (GMNA-18281917, p.278): disc brake linings have <b>built-in wear indicators</b>, pads are replaced as <b>complete axle sets</b>, and properly torqued wheel nuts help prevent <b>brake pulsation</b>; the Brake Pad Life System (pp.278-279) estimates front and rear pad life separately and detects new pads <b>and wear sensors</b>. Carried across to the same-generation 2024 car and labelled as such; no 2024-book brake pages were read first-hand this run. <b>Held honestly:</b> rotor diameter, thickness, brake package and part numbers are HELD — no primary source read this run prints them for the 2024 Acadia — and old-generation rotor listings are NOT carried over; trim/package interchange <b>NEEDS CONFIRMATION</b>. Rotors are serviced as a pair. Confirm by VIN and brake package. Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Rear Brake Rotors — 2024 GMC Acadia (Disc + Electric Parking Brake — CARRIED; Size/Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'Rear rotors — numbers/size HELD; service facts CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'Rear rotors — numbers/size HELD; service facts CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear rotors — numbers/size HELD; service facts CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> the service facts are carried from the live 2025 Acadia layer — the 2025 Owner Manual (GMNA-18281917, pp.278-279) gives the rear axle its own Brake Pad Life percentage under the same complete-axle-set rule, and (pp.195-196) the <b>Electric Parking Brake</b> can apply even with the vehicle off and may auto-apply for system checks — so service procedure and power state matter before rear brake work; do not force a rear caliper back. Carried across to the same-generation 2024 car and labelled as such; no 2024-book brake pages were read first-hand this run. <b>Held honestly:</b> rotor size, EPB integration detail and part numbers are HELD by VIN and brake package — no primary source read this run prints them for the 2024 Acadia. Rotors are serviced as a pair. Grey rows.'
},
{
partId: 'electric-parking-brake-actuator', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Electric Parking Brake — 2024 GMC Acadia (EPB, No Cable Lever — CARRIED; Actuator Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'EPB actuator/caliper — numbers HELD; EPB facts CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'EPB actuator/caliper — numbers HELD; EPB facts CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'EPB actuator/caliper — numbers HELD; EPB facts CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> the EPB facts are carried from the live 2025 Acadia layer — the 2025 Owner Manual (GMNA-18281917, pp.195-196): the parking brake is an <b>electric switch-operated system</b> (red status and amber service lights) with no cable lever; it applies even with the vehicle off if battery power is sufficient, cannot apply or release if power is insufficient, auto-applies in some situations and auto-releases on drive-away; and (p.320) with a dead battery the EPB <b>cannot be released</b> — use tire skates or dollies, never drag the car. Carried across to the same-generation 2024 car and labelled as such; no 2024-book EPB pages were read first-hand this run. <b>Held honestly:</b> whether the actuator is a separate unit or caliper-integrated <b>NEEDS CONFIRMATION</b> in a GM catalog, and the actuator/caliper part numbers are HELD. Confirm by VIN, per side. Grey rows.'
},
{
partId: 'brake-master-cylinder', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Brake Master Cylinder — 2024 GMC Acadia (DOT 4 Reservoir — CARRIED; Number HELD)',
oemBrand: 'GM spec', oemPart: 'Master cylinder — number HELD; DOT 4 reservoir fact CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'Master cylinder — number HELD; DOT 4 reservoir fact CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Master cylinder — number HELD; DOT 4 reservoir fact CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> the reservoir facts are carried from the live 2025 Acadia layer — the 2025 Owner Manual (GMNA-18281917, p.279): the <b>brake master cylinder reservoir is filled with GM approved DOT 4 brake fluid</b> as indicated on the cap, the level sits between min and max, and it is <b>not topped off</b> — the level drops only from lining wear or a leak; the reservoir location is shown at p.268 and brake fluid is changed every five years (p.335). (The DOT 4 fluid itself is its own entry in this catalog, scoped 2024-2026.) Carried across to the same-generation 2024 car and labelled as such; no 2024-book brake pages were read first-hand this run. <b>Held honestly:</b> the master cylinder part number and its electric-boost integration are HELD — no primary source read this run prints a number for the 2024 Acadia — and old-generation DOT 3-era material does not apply to this car. Confirm by VIN. Grey rows.'
},
{
partId: 'brake-booster', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Brake Boost — 2024 GMC Acadia (Electric Brake Boost — CARRIED; Not a Vacuum Booster; Number HELD)',
oemBrand: 'GM spec', oemPart: 'Electric brake boost unit — number HELD; electric-boost fact CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'Electric brake boost unit — number HELD; electric-boost fact CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Electric brake boost unit — number HELD; electric-boost fact CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> the boost facts are carried from the live 2025 Acadia layer — the 2025 Owner Manual (GMNA-18281917, p.194): vehicles equipped with <b>electric brake boost</b> have electronically controlled hydraulic circuits that run routine tests, the system turns off some minutes after the vehicle is switched off, and pedal force/travel changes during those tests can be normal; and (p.171) the boost is powered by the vehicle battery, which maintains assist after a stall while voltage is sufficient. Carried across to the same-generation 2024 car and labelled as such; no 2024-book brake pages were read first-hand this run. <b>Held honestly:</b> the boost unit part number is HELD, and the equipment/integration fitted to your VIN <b>NEEDS CONFIRMATION</b> — do not sell or fit a generic vacuum booster for this car on pattern. Confirm by VIN. Grey rows.'
},
{
partId: 'coolant-reservoir', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Coolant Surge Tank — 2024 GMC Acadia (Driver Side, Top Rib Mark; Number HELD — CARRIED)',
oemBrand: 'GM spec', oemPart: 'Surge tank — number HELD — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'Surge tank — number HELD — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Surge tank — number HELD — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec/procedure entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917, pp.273-275): <b>coolant surge tank in the engine compartment on the driver side</b>, check the level on a level surface and fill 50/50 DEX-COOL to the <b>top rib on the middle of the tank</b> when cool; if coolant is not visible in the tank, contact the dealer per the book; the same book (p.341) puts the whole cooling system at 16.9 L (17.9 qt) — across to the 2024 car of the same generation, labelled carried; <b>no 2024-book page for the tank was read first-hand this run</b>. <b>Number HELD:</b> tank, level sensor and hose numbers are held in the 2025 layer and stay held here — no GM catalog line pinning a tank number to the 2024 Acadia was verified this run. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'radiator-cap', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Coolant Pressure Cap — 2024 GMC Acadia (On Surge Tank; Pressure HELD — CARRIED)',
oemBrand: 'GM spec', oemPart: 'Surge-tank pressure cap — rating/number HELD — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'Surge-tank pressure cap — rating/number HELD — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Surge-tank pressure cap — rating/number HELD — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec/procedure entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917, pp.268, 273-275) names the item <b>Engine Coolant Surge Tank and Pressure Cap</b>: this entry is that surge-tank cap, and <b>no radiator-neck cap is claimed for this generation</b>. Carried handling rules: never turn the cap when hot; cool fully, turn a quarter turn and wait for any hiss to stop; a loose or wrong cap can cause coolant loss and engine damage. Carried across to the same-generation 2024 car and labelled as such; no 2024-book cap page was read first-hand this run. <b>Pressure rating and part number HELD</b> — do not borrow an old-generation Acadia cap by appearance. Confirm by VIN. Grey rows.'
},
{
partId: 'cooling-fan', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Engine Cooling Fan — 2024 GMC Acadia (Electric, Can Start With Engine Off; Number HELD — CARRIED)',
oemBrand: 'GM spec', oemPart: 'Cooling fan assembly — number HELD — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'Cooling fan assembly — number HELD — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Cooling fan assembly — number HELD — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917, p.268 lists the engine cooling fan; p.273 warns the <b>underhood electric fan can start up even when the engine is not running</b> — keep hands and tools clear) — across to the same-generation 2024 car, labelled carried; no 2024-book fan page was read first-hand this run. The 2025 book\'s F30 aero-shutter fuse (p.287) is a separate system and is not conflated with the fan here. <b>Number HELD:</b> fan count, motor, control module and shroud numbers are held in the 2025 layer and stay held here. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'radiator', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Radiator — 2024 GMC Acadia (17.9 qt System, DEX-COOL Only — CARRIED; Number HELD)',
oemBrand: 'GM spec', oemPart: 'Radiator — number HELD — system spec CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'Radiator — number HELD — system spec CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Radiator — number HELD — system spec CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917, pp.273-276): DEX-COOL meeting <b>GMW3420</b>, mixed 50/50, freeze protection -37 C (-34 F), boil 129 C (265 F) under pressure, do not run with a leak; p.341 puts the <b>entire cooling system and components at 16.9 L (17.9 qt)</b>; p.334 gives a drain-and-fill interval of 150,000 miles or six years — carried across to the same-generation 2024 car and labelled as such; no 2024-book radiator page was read first-hand this run. <b>Number HELD:</b> the radiator part number is held in the 2025 layer and stays held here; core size, transmission-cooler integration and any tow-package split are NEEDS CONFIRMATION by VIN — do not borrow a Traverse or Enclave radiator on platform kinship. Grey rows.'
},
{
partId: 'wiper-blades-rear', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Rear Wiper Blade — 2024 GMC Acadia (Click-In Assembly; Length HELD — CARRIED)',
oemBrand: 'GM spec', oemPart: 'Rear blade — length/number HELD — procedure CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'Rear blade — length/number HELD — procedure CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear blade — length/number HELD — procedure CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Procedure entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917, p.282): lift the arm, press down at the end of the blade assembly where it attaches to remove it, align the new assembly and push up <b>until it clicks</b>; p.281 notes blades come in different types and directs to the dealer for the proper type and length — carried across to the same-generation 2024 car and labelled as such; no 2024-book wiper page was read first-hand this run. <b>Length and number HELD:</b> the 2025 book prints no rear length, the front 24/20 sizes do not prove the rear, and the old-generation 30 cm rear blade is NOT carried over. Measure the blade on the car before ordering. Grey rows.'
},
{
partId: 'wiper-motor', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Wiper Motor — 2024 GMC Acadia (Front/Rear Circuits Separate; Numbers HELD — CARRIED)',
oemBrand: 'GM spec', oemPart: 'Wiper motor — numbers HELD — circuits CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'Wiper motor — numbers HELD — circuits CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Wiper motor — numbers HELD — circuits CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917, p.285): if the wiper motor overheats from heavy snow or ice the wipers stop until the motor cools, then restart; overload may damage the <b>linkage</b>, so clear the windshield first; the fuse chart (p.287) separates F3 front wiper, F7 rear wiper, F16 rear wiper control and F23 wiper de-ice — carried across to the same-generation 2024 car and labelled as such; no 2024-book wiper-motor page was read first-hand this run. <b>Numbers HELD:</b> front vs rear motor and linkage numbers are held in the 2025 layer and stay held here — state front or rear and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'windshield', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Windshield — 2024 GMC Acadia (Front Camera and Heated Wiper Park Splits — CARRIED; Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'Windshield — numbers by equipment HELD — splits CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'Windshield — numbers by equipment HELD — splits CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Windshield — numbers by equipment HELD — splits CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917, pp.282-283) covers both designs: with the <b>front camera sensor</b> for Driver Assistance, a GM replacement windshield installed to GM specifications is recommended for correct alignment or the systems may not work properly; with <b>Heated Wiper Park</b>, use a GM-compatible heated windshield to retain the feature — carried across to the same-generation 2024 car and labelled as such; no 2024-book glass page was read first-hand this run. <b>Numbers HELD:</b> HUD / camera / heated-wiper-park combinations and the calibration requirement are NEEDS CONFIRMATION by VIN and equipment. Grey rows.'
},
{
partId: 'liftgate-support-strut', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Gas Struts — 2024 GMC Acadia (Hood/Liftgate, 100,000 mi or 10 Years — CARRIED; Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'Gas struts — numbers HELD — interval CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'Gas struts — numbers HELD — interval CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Gas struts — numbers HELD — interval CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917, p.283): gas strut(s) may assist the hood, trunk or liftgate — inspect for wear or cracks and do not operate a strut that is failing to hold; p.267 describes the hood gas-strut system lifting and holding the hood fully open; p.334 schedules <b>replacement of the hood and/or body lift support gas struts every 161,000 km (100,000 mi) or 10 years</b> — carried across to the same-generation 2024 car and labelled as such; no 2024-book strut page was read first-hand this run. <b>Numbers HELD:</b> the manual vs power liftgate hardware split is NEEDS CONFIRMATION; struts are replaced as a pair — state hood or liftgate and confirm by VIN. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Headlight Assembly — 2024 GMC Acadia (LED Assemblies, Aim Preset — CARRIED; Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'LED headlamp assembly — numbers HELD — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'LED headlamp assembly — numbers HELD — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'LED headlamp assembly — numbers HELD — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917, p.284): <b>headlamp aim is preset and should need no further adjustment</b>; crash damage may affect aim, in which case see the dealer if adjustment is necessary; the same page directs to the dealer for LED lighting assemblies; the fuse chart (p.287) separates F6 headlamp right and F11 headlamp left — carried across to the same-generation 2024 car and labelled as such; no 2024-book lighting page was read first-hand this run. <b>Numbers HELD:</b> trim / Denali / AT4 lamp differences and assembly numbers are held in the 2025 layer and stay held here, interchange NEEDS CONFIRMATION — no bulb is sold for this entry. Confirm side and trim by VIN. Grey rows.'
},
{
partId: 'ac-desiccant', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'A/C Desiccant — 2024 GMC Acadia (Replace Every Seven Years — CARRIED; Number HELD)',
oemBrand: 'GM spec', oemPart: 'A/C desiccant — number HELD — interval CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'A/C desiccant — number HELD — interval CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'A/C desiccant — number HELD — interval CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917, p.335): <b>replace the Air Conditioning Desiccant and perform A/C system maintenance every seven years</b> — a complex service, see the dealer; p.341 gives refrigerant type and charge only from the under-hood label (see the ac-refrigerant entry, Batch 1295, where type and charge stay HELD for 2024) — carried across to the same-generation 2024 car and labelled as such; no 2024-book A/C page was read first-hand this run. <b>Number HELD:</b> whether the desiccant is a serviceable bag or condenser-integrated is NEEDS CONFIRMATION in the GM catalog; the desiccant number, seals and oil stay held. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'key-fob', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Remote Key — 2024 GMC Acadia (Mechanical Key Inside; Number/Frequency HELD; Facts CARRIED)',
oemBrand: 'GM spec', oemPart: 'Remote key — number/frequency HELD',
rows: [
{ brand: 'GM spec', part: 'Remote key — number/frequency HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Remote key — number/frequency HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917, pp.6-7): a <b>mechanical key inside the remote</b> (press the side button to remove it, never pull without pressing), Keyless Access works within <b>1 m (3 ft)</b> and remote functions may work up to <b>60 m (197 ft)</b> — across to the 2024 car, which uses the same new-generation remote introduced with this generation; the carry is labelled here and <b>no 2024-book remote page was read first-hand this run</b>. <b>The remote\'s battery is the CR2450 in the separate key-fob-battery entry (Batch 1295) — not this entry, and not the old car\'s CR2032.</b> <b>Held honestly:</b> the transmitter part number, frequency, button layout by trim and programming procedure stay HELD — a web hunt this run found GM transmitter numbers in retail catalogs but none pinned by a primary GM/ACDelco line to the 2024 Acadia, so no number is headlined. Order by VIN and have the remote programmed to the car. Grey rows are placeholders only.'
},
{
partId: 'starter', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Starter Motor — 2024 GMC Acadia (Stop/Start Car; Number HELD; Context CARRIED)',
oemBrand: 'GM spec', oemPart: 'Starter motor — number HELD',
rows: [
{ brand: 'GM spec', part: 'Starter motor — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Starter motor — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly, context carried:</b> no primary source read this run prints a starter part number for the 2024 Acadia LK0 — a web hunt this run found stop/start-rated GM starter numbers in retail catalogs but none pinned to the 2024 Acadia by a GM/ACDelco catalog line (one fitment source checked this run states outright it has no verified starter part number for this car), so the number stays HELD, exactly as the live 2025 layer holds it. <b>Carried context, labelled:</b> the live 2025 Acadia entry records the 2025 Owner Manual (GMNA-18281917) for this same-generation car: the vehicle has a <b>Stop/Start system</b> and an AGM 12-volt battery (p.280), fuse <b>F36 STRTR MTR</b> serves the starter motor (p.287), and the auto stop/start warning (p.267) — <b>turn the vehicle off before opening the hood or the engine will start when the hood is opened</b> — carried across to the 2024 car and labelled as such. <b>Trap:</b> this is a stop/start-rated starter; do not borrow a non-stop/start unit or an old-generation (2017-2023) Acadia starter. Confirm by VIN at a GM dealer. Grey rows are placeholders only.'
},
{
partId: 'chassis-lubrication', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Chassis Lubrication — 2024 GMC Acadia (NLGI No. 2 LB/GC-LB Hood Latch Spec — CARRIED)',
oemBrand: 'GM spec', oemPart: 'NLGI #2 Category LB or GC-LB / Superlube — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'NLGI #2 Category LB or GC-LB / Superlube — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'NLGI #2 Category LB or GC-LB / Superlube — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917, Recommended Fluids table, p.338): hood latch assembly, secondary latch, pivots, spring anchor and release pawl take <b>Lubriplate Lubricant Aerosol or NLGI #2, Category LB or GC-LB</b>; key lock cylinders, hood and door hinges take <b>Multi-Purpose Lubricant, Superlube</b>; the multi-point vehicle inspection includes lubricating chassis components (p.336), and severe commercial use calls for it every oil change — carried across to the 2024 car of the same generation and labelled carried; <b>no 2024-book fluids page was read first-hand this run</b>. <b>Not claimed:</b> grease-fitting locations and count stay HELD — sealed joints are not assumed serviceable. No verified specific listing yet — grey rows.'
},
{
partId: 'wheel-rim', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Wheels — 2024 GMC Acadia (20 in Standard, 22 in Available; AT4 18 in — VERIFIED For 2024; Numbers HELD)',
oemBrand: 'GM spec', oemPart: '20 in (255/55R20) / 22 in avail. (275/45R22); AT4 18 in (265/65R18) — wheel numbers HELD, see companion',
rows: [
{ brand: 'GM spec', part: '20 in (255/55R20) / 22 in avail. (275/45R22); AT4 18 in (265/65R18) — wheel numbers HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '20 in (255/55R20) / 22 in avail. (275/45R22); AT4 18 in (265/65R18) — wheel numbers HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>the factory wheel sizes are verified for 2024:</b> GM\'s 2024 Acadia specifications, read first-hand this run, list <b>Elevation and Denali standard on 20 in wheels with P255/55R20 all-season tires, 22 in wheels with P275/45R22 available; the AT4 standard on 18 in wheels with 265/65R18 all-terrain tires</b>; GM dealer window-sticker data for 2024 Acadia units corroborates the dimensions (20 x 8 aluminum standard, 22 x 8.5 available, AT4 18 x 8, compact spare on an 18 x 4.5 steel wheel). <b>Year trap, disclosed:</b> the 2025 layer\'s base size (255/65R18) is NOT a 2024 standard fitment — do not use a 2025 size chart for a 2024 car. <b>Held honestly:</b> wheel part numbers, bolt pattern, offset and trim-specific designs stay HELD — no GM catalog line pinning them to the 2024 Acadia was verified this run. <b>Carried rule, labelled:</b> the replacement rule carried from the live 2025 Acadia layer (2025 Owner Manual, pp.308-309) — replace a bent, cracked, badly rusted/corroded or leaking wheel; each new wheel must match in <b>load capacity, diameter, width, offset</b> and mounting, with new GM OE parts for wheels, bolts, nuts and TPMS — is carried to the same-generation 2024 car. The Tire and Loading Information placard on YOUR car governs. No verified specific listing yet — grey rows.'
},
{
partId: 'washer-reservoir', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Washer Reservoir — 2024 GMC Acadia (Three-Quarters Full in Severe Cold; Numbers HELD — CARRIED)',
oemBrand: 'GM spec', oemPart: 'Washer tank/pump — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Washer tank/pump — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Washer tank/pump — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917): the washer reservoir is item 9 in the engine-compartment overview (p.268), and the filling rules (pp.277-278) are to fill until full, but <b>only three-quarters full when very cold</b> to leave room for expansion; no water-repellent coating fluid (it causes wiper chatter/skip), no engine coolant, and do not mix water with ready-to-use fluid — carried across to the 2024 car of the same generation and labelled carried; the 2024 book sampled in the Batch 1295 run confirms the same new-generation engine-compartment layout (surge tank, washer reservoir, remote battery terminals), but <b>no 2024-book reservoir page was read first-hand this run</b>. <b>Held honestly:</b> reservoir capacity, tank/pump part numbers, level sensor and rear-washer plumbing stay HELD — no primary source read this run prints them for the 2024 car. Confirm by VIN before ordering a tank or pump. Grey rows are placeholders only.'
},
{
partId: 'steering-rack', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Electric Power Steering — 2024 GMC Acadia (No Fluid, No Pump; Rack HELD — CARRIED)',
oemBrand: 'GM spec', oemPart: 'EPS rack/gear — number HELD',
rows: [
{ brand: 'GM spec', part: 'EPS rack/gear — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'EPS rack/gear — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917, p.171): the car has <b>electric power steering — it does not have power steering fluid and regular maintenance is not required</b>; on a malfunction expect greater steering effort, and assist may reduce if the wheel is held at full lock with force — carried across to the 2024 car of the same generation and labelled carried (the matching verified-negative power-steering-fluid entry is in Batch 1295); <b>no 2024-book steering page was read first-hand this run</b>. There is no hydraulic pump, no hoses and no fluid to buy for this car — a steering complaint is an EPS diagnosis (rack/gear, assist motor, module, power/ground, software). <b>Held honestly:</b> the rack/gear, motor, module and tie-rod numbers stay HELD, and FWD/AWD/trim interchange is <b>NEEDS CONFIRMATION</b> in the GM catalog — never assumed. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'battery-cable-set', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Battery Cables and Jump Points — 2024 GMC Acadia (Driver Side, Remote Negative — CARRIED; Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'Battery cables/terminals — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Battery cables/terminals — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Battery cables/terminals — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual (GMNA-18281917): the engine-compartment overview (p.268) shows the <b>positive terminal (item 8)</b> and a <b>remote negative terminal (item 11)</b>; the jump-start procedure (pp.318-320) puts the discharged battery\'s positive and negative grounding point on the <b>driver side</b>, positive under its cover, <b>12-volt negative ground only</b>, idling the good vehicle at least four minutes; the black negative cable comes off for storage (p.281) — carried across to the 2024 car of the same generation and labelled carried; the 2024 book sampled in the Batch 1295 run confirms the same remote-terminal layout, but <b>no 2024-book jump-start page was read first-hand this run</b>. <b>Held honestly:</b> cable routing, the battery current sensor, fuse links and all cable/terminal part numbers stay HELD. Confirm by VIN before ordering cables. Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Windshield Washer Fluid — 2024 GMC Acadia (Fill As Required — CARRIED)',
oemBrand: 'GM spec', oemPart: 'Automotive windshield washer fluid meeting regional freeze protection requirements — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion',
rows: [
{ brand: 'GM spec', part: 'Automotive windshield washer fluid meeting regional freeze protection requirements — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Automotive windshield washer fluid meeting regional freeze protection requirements — CARRIED from the live 2025 Acadia layer (2025 Owner Manual GMNA-18281917), see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, <b>carried — coverage disclosed:</b> this carries the live 2025 Acadia record — the 2025 Owner Manual\'s Recommended Fluids table (GMNA-18281917, p.338) specifies <b>automotive windshield washer fluid that meets regional freeze protection requirements</b> — carried across to the 2024 car of the same generation and labelled carried; <b>no 2024-book fluids page was read first-hand this run</b>. <b>No reservoir capacity is printed in the 2025 book\'s capacities table, so none is claimed for 2024 either.</b> Never put engine coolant in the washer reservoir. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-differential-fluid', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Rear Axle / Rear Differential Fluid — 2024 GMC Acadia AWD (Spec HELD — Manual Says See Your Dealer)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>AWD cars only. Held honestly:</b> no primary source read this run prints a rear-axle fluid specification or capacity for the 2024 Acadia. <b>The basis is carried, labelled:</b> the live 2025 Acadia entry records the 2025 Owner Manual\'s Recommended Fluids table (GMNA-18281917, p.338) listing the rear axle in full as <b>"Rear Axle — See your dealer"</b> — GM names no fluid specification and no capacity for it in the owner manual of this generation, and no 2024-book fluids page read this run changes that. Do not pour a generic 75W-90 on a forum\'s say-so, and do not borrow a Traverse or old-Acadia axle spec: confirm the fluid by VIN at a GM parts counter before service. Grey rows are placeholders only.'
},
{
partId: 'exterior-light-bulbs', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2024, y1: 2024,
title: 'Exterior Light Bulbs — 2024 GMC Acadia (LED Assemblies; Numbers HELD)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held-spec entry — <b>no bulb number is printed for this car yet, on purpose:</b> no primary source read this run prints a bulb table or a lamp part number for the 2024 Acadia. <b>The rule is carried, labelled:</b> the live 2025 Acadia entry records the 2025 Owner Manual (GMNA-18281917) verifying only the rule for this generation — the vehicle has several LED lamps and LED lighting assemblies are dealer-replacement items — and it prints no bulb table; that rule is carried across to the same-generation 2024 car. Retail-catalog numbers circulating for the new-generation Acadia were not confirmed against an ACDelco/GM catalog naming the 2024 car in this pass, so none is headlined. Match the lamp coming out and confirm by VIN before ordering. Grey rows are placeholders only.'
},
// Batch 2400: GMC Acadia 2017-2023 whole-car build - 2026-12-27
{
partId: 'glow-plugs', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Glow Plugs \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Glow Plugs - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Glow Plugs - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Glow Plugs - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the catalogued Acadia engines are gasoline - there is no diesel and no glow plugs. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-pump', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Oil Pump \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Oil Pump - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Oil Pump - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Oil Pump - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-belt-kit', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Timing Belt Kit \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Timing Belt Kit - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Timing Belt Kit - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Timing Belt Kit - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the catalogued Acadia engines are timing-chain driven - there is no timing belt. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'timing-chain', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Timing Chain \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Timing Chain - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Timing Chain - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Timing Chain - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-chain-kit', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Timing Chain Kit \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Timing Chain Kit - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Timing Chain Kit - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Timing Chain Kit - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-chain-tensioner', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Timing Chain Tensioner \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Timing Chain Tensioner - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Timing Chain Tensioner - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Timing Chain Tensioner - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-mount', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Engine Mount \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Engine Mount - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Engine Mount - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Engine Mount - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Valve Cover Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Valve Cover Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Valve Cover Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-valve-springs', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Engine Valve Springs \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Engine Valve Springs - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Engine Valve Springs - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Engine Valve Springs - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'camshaft-position-sensor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Camshaft Position Sensor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Camshaft Position Sensor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Camshaft Position Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Camshaft Position Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crankshaft-position-sensor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Crankshaft Position Sensor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Crankshaft Position Sensor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Crankshaft Position Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Crankshaft Position Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-temperature-sensor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Coolant Temperature Sensor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Coolant Temperature Sensor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Coolant Temperature Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Coolant Temperature Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'knock-sensor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Knock Sensor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Knock Sensor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Knock Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Knock Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mass-air-flow-sensor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Mass Air Flow Sensor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Mass Air Flow Sensor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Mass Air Flow Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Mass Air Flow Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-cover-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Timing Cover Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Timing Cover Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Timing Cover Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Timing Cover Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-gallery-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Oil Gallery Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Oil Gallery Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Oil Gallery Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Oil Gallery Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-pan-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Oil Pan Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Oil Pan Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Oil Pan Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Oil Pan Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'head-gasket-set', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Head Gasket Set \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Head Gasket Set - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Head Gasket Set - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Head Gasket Set - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intake-manifold-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Intake Manifold Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Intake Manifold Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Intake Manifold Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Intake Manifold Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbocharger', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Turbocharger \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Turbocharger - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Turbocharger - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Turbocharger - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'diverter-valve', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Diverter Valve (Turbo Bypass) \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Diverter Valve (Turbo Bypass) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Diverter Valve (Turbo Bypass) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Diverter Valve (Turbo Bypass) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pcv-valve', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'PCV Valve \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'PCV Valve - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'PCV Valve - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'PCV Valve - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'purge-control-valve', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Purge Control Valve \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Purge Control Valve - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Purge Control Valve - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Purge Control Valve - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'evap-canister', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'EVAP Canister \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'EVAP Canister - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'EVAP Canister - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'EVAP Canister - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'canister-close-valve', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Canister Close Valve \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Canister Close Valve - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Canister Close Valve - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Canister Close Valve - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pcv-hose', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'PCV Hose \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'PCV Hose - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'PCV Hose - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'PCV Hose - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crank-position-sensor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Crankshaft Position Sensor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Crankshaft Position Sensor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Crankshaft Position Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Crankshaft Position Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cam-position-sensor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Camshaft Position Sensor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Camshaft Position Sensor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Camshaft Position Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Camshaft Position Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'throttle-body-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Throttle Body Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Throttle Body Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Throttle Body Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Throttle Body Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-filter-housing-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Oil Filter Bracket Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Oil Filter Bracket Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Oil Filter Bracket Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Oil Filter Bracket Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-cooler-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Oil Cooler Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Oil Cooler Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Oil Cooler Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Oil Cooler Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crankshaft-seal', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Crankshaft Front Seal \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Crankshaft Front Seal - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Crankshaft Front Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Crankshaft Front Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-main-seal', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Main Seal \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Main Seal - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Main Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Main Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cam-adjuster-seal', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Cam Adjuster Magnet Seal \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Cam Adjuster Magnet Seal - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Cam Adjuster Magnet Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Cam Adjuster Magnet Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'vacuum-pump-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Vacuum Pump Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Vacuum Pump Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Vacuum Pump Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Vacuum Pump Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dipstick-o-ring', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Dipstick Tube O-Ring \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Dipstick Tube O-Ring - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Dipstick Tube O-Ring - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Dipstick Tube O-Ring - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dipstick', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Engine Oil Dipstick \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Engine Oil Dipstick - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Engine Oil Dipstick - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Engine Oil Dipstick - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-drain-plug', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Oil Drain Plug & Washer \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Oil Drain Plug & Washer - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Oil Drain Plug & Washer - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Oil Drain Plug & Washer - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-oil-drain-plug', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Magnetic Oil Drain Plug \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Magnetic Oil Drain Plug - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Magnetic Oil Drain Plug - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Magnetic Oil Drain Plug - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'drain-plug-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Oil Drain Plug Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Oil Drain Plug Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Oil Drain Plug Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Oil Drain Plug Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-pan-sealant', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Oil Pan Sealant \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Oil Pan Sealant - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Oil Pan Sealant - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Oil Pan Sealant - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-oil-feed-o-ring', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Turbo Oil Feed O-Ring \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Turbo Oil Feed O-Ring - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Turbo Oil Feed O-Ring - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Turbo Oil Feed O-Ring - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-feed-washer', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Turbo Banjo Washer (12 mm) \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Turbo Banjo Washer (12 mm) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Turbo Banjo Washer (12 mm) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Turbo Banjo Washer (12 mm) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-coolant-washer', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Turbo Coolant Banjo Washer (14 mm) \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Turbo Coolant Banjo Washer (14 mm) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Turbo Coolant Banjo Washer (14 mm) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Turbo Coolant Banjo Washer (14 mm) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-oil-return-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Turbo Oil Return Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Turbo Oil Return Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Turbo Oil Return Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Turbo Oil Return Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-outlet-o-ring', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Turbo Outlet Pipe O-Ring \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Turbo Outlet Pipe O-Ring - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Turbo Outlet Pipe O-Ring - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Turbo Outlet Pipe O-Ring - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'breather-flange-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Breather Tube Flange Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Breather Tube Flange Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Breather Tube Flange Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Breather Tube Flange Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Radiator \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Radiator - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Radiator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Radiator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'inverter-radiator', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Hybrid Inverter Radiator \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Hybrid Inverter Radiator - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Hybrid Inverter Radiator - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Hybrid Inverter Radiator - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no hybrid version was offered on this US Acadia generation - there is no hybrid inverter radiator. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Water Pump \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Water Pump - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Water Pump - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Water Pump - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'auxiliary-water-pump', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Auxiliary Water Pump \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Auxiliary Water Pump - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Auxiliary Water Pump - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Auxiliary Water Pump - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intercooler-water-pump', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Intercooler Water Pump \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Intercooler Water Pump - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Intercooler Water Pump - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Intercooler Water Pump - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this vehicle does not have a intercooler water pump. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'intercooler-coolant', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Intercooler Coolant \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Intercooler Coolant - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Intercooler Coolant - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Intercooler Coolant - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this vehicle does not have a intercooler coolant. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'inverter-water-pump', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Inverter Water Pump \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Inverter Water Pump - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Inverter Water Pump - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Inverter Water Pump - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no hybrid version was offered on this US Acadia generation - there is no inverter water pump. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Thermostat \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Thermostat - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Thermostat - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Thermostat - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'upper-radiator-hose', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Upper Radiator Hose \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Upper Radiator Hose - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Upper Radiator Hose - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Upper Radiator Hose - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-hoses', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Radiator Hoses \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Radiator Hoses - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Radiator Hoses - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Radiator Hoses - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'lower-radiator-hose', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Lower Radiator Hose \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Lower Radiator Hose - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Lower Radiator Hose - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Lower Radiator Hose - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cooling-fan', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Cooling Fan \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Cooling Fan - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Cooling Fan - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Cooling Fan - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille-shutter', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Grille Shutter (Active Air Flap) \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Grille Shutter (Active Air Flap) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Grille Shutter (Active Air Flap) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Grille Shutter (Active Air Flap) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'inverter-coolant-hoses', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Inverter Coolant Hoses \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Inverter Coolant Hoses - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Inverter Coolant Hoses - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Inverter Coolant Hoses - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no hybrid version was offered on this US Acadia generation - there is no inverter coolant hoses. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'radiator-core-support', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Radiator Core Support \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Radiator Core Support - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Radiator Core Support - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Radiator Core Support - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-cap', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Radiator Cap \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Radiator Cap - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Radiator Cap - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Radiator Cap - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batch 2401: GMC Acadia 2017-2023 whole-car build - 2026-12-27
{
partId: 'coolant-reservoir', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Coolant Reservoir \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Coolant Reservoir - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Coolant Reservoir - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Coolant Reservoir - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-flange', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Coolant Flange \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Coolant Flange - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Coolant Flange - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Coolant Flange - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-temp-sensor-seal', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Coolant Temp Sensor Seal & Clip \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Coolant Temp Sensor Seal & Clip - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Coolant Temp Sensor Seal & Clip - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Coolant Temp Sensor Seal & Clip - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'thermostat-o-ring', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Thermostat O-Ring \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Thermostat O-Ring - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Thermostat O-Ring - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Thermostat O-Ring - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pump-union-o-ring', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Water Pump Union O-Ring \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Water Pump Union O-Ring - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Water Pump Union O-Ring - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Water Pump Union O-Ring - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pump-mounting-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Water Pump Mounting Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Water Pump Mounting Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Water Pump Mounting Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Water Pump Mounting Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Brake Drum \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Brake Drum - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Brake Drum - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Brake Drum - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the Acadia is 4-wheel disc - there is no brake drum. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'parking-brake-cable', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Parking Brake Cable \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Parking Brake Cable - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Parking Brake Cable - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Parking Brake Cable - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-lines', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Steel Brake Line / Line Kit \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Steel Brake Line / Line Kit - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Steel Brake Line / Line Kit - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Steel Brake Line / Line Kit - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-pads', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Front Brake Pads \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Front Brake Pads - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Front Brake Pads - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Front Brake Pads - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-brake-pads', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Brake Pads \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Brake Pads - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Brake Pads - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Brake Pads - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-brake-shoes', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Brake Shoes \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Brake Shoes - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Brake Shoes - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Brake Shoes - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the Acadia is 4-wheel disc - there is no rear brake shoes. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Front Brake Rotors \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Front Brake Rotors - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Front Brake Rotors - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-brake-rotors', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Brake Rotors \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Brake Rotors - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Brake Rotors - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Brake Rotors - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-caliper', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Brake Caliper \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Brake Caliper - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Brake Caliper - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Brake Caliper - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-hose', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Brake Hose \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Brake Hose - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Brake Hose - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Brake Hose - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-master-cylinder', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Brake Master Cylinder \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Brake Master Cylinder - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Brake Master Cylinder - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Brake Master Cylinder - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-booster', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Brake Booster \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Brake Booster - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Brake Booster - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Brake Booster - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'abs-wheel-speed-sensor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'ABS Wheel Speed Sensor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'ABS Wheel Speed Sensor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'ABS Wheel Speed Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'ABS Wheel Speed Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'electric-parking-brake-actuator', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Electric Parking Brake Actuator \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Electric Parking Brake Actuator - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Electric Parking Brake Actuator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Electric Parking Brake Actuator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-shaft', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Intermediate Steering Shaft \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Intermediate Steering Shaft - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Intermediate Steering Shaft - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Intermediate Steering Shaft - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coil-spring', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Coil Spring \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Coil Spring - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Coil Spring - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Coil Spring - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'leaf-spring', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Leaf Spring \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Leaf Spring - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Leaf Spring - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Leaf Spring - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the Acadia uses coil springs - there are no leaf springs. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'shock-absorber', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Shock Absorber \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Shock Absorber - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Shock Absorber - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Shock Absorber - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'strut-assembly', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Strut Assembly \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Strut Assembly - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Strut Assembly - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Strut Assembly - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'control-arm', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Control Arm \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Control Arm - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Control Arm - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Control Arm - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ball-joint', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Ball Joint \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Ball Joint - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Ball Joint - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Ball Joint - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tie-rod-end', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Tie Rod End \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Tie Rod End - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Tie Rod End - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Tie Rod End - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tie-rod-inner', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Inner Tie Rod \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Inner Tie Rod - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Inner Tie Rod - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Inner Tie Rod - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sway-bar-link', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Sway Bar Link \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Sway Bar Link - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Sway Bar Link - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Sway Bar Link - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sway-bar-bushing', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Sway Bar Bushing \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Sway Bar Bushing - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Sway Bar Bushing - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Sway Bar Bushing - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-hub-assembly', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Wheel Bearing & Hub Assembly \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Wheel Bearing & Hub Assembly - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Wheel Bearing & Hub Assembly - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Wheel Bearing & Hub Assembly - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'strut-mount', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Strut / Shock Mount \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Strut / Shock Mount - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Strut / Shock Mount - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Strut / Shock Mount - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-control-arm', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Front Control Arm \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Front Control Arm - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Front Control Arm - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Front Control Arm - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-suspension-strut', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Front Suspension Strut \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Front Suspension Strut - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Front Suspension Strut - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Front Suspension Strut - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-shock-absorber', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Shock Absorber \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Shock Absorber - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Shock Absorber - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Shock Absorber - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-shock-mount', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Shock Mount \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Shock Mount - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Shock Mount - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Shock Mount - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'power-steering-pump', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Power Steering Pump \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Power Steering Pump - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Power Steering Pump - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Power Steering Pump - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the Acadia uses electric power steering - there is no hydraulic power steering pump. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'steering-rack', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rack & Pinion Steering Gear \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rack & Pinion Steering Gear - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rack & Pinion Steering Gear - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rack & Pinion Steering Gear - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'horn', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Horn \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Horn - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Horn - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Horn - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'backup-camera', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear View Camera \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear View Camera - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear View Camera - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear View Camera - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'park-assist-sensor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Park Assist Sensor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Park Assist Sensor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Park Assist Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Park Assist Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'alternator', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Alternator \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Alternator - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Alternator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Alternator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'starter', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Starter Motor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Starter Motor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Starter Motor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Starter Motor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'battery-cable-set', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Battery Cables \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Battery Cables - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Battery Cables - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Battery Cables - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ignition-switch', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Ignition Switch \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Ignition Switch - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Ignition Switch - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Ignition Switch - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-lock-actuator', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Door Lock Actuator \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Door Lock Actuator - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Door Lock Actuator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Door Lock Actuator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuses-relays', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Fuses & Relays \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Fuses & Relays - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Fuses & Relays - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Fuses & Relays - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'electrical-connector', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Electrical Connector / Housing \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Electrical Connector / Housing - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Electrical Connector / Housing - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Electrical Connector / Housing - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ground-strap', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Ground Strap \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Ground Strap - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Ground Strap - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Ground Strap - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ignition-coils', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Ignition Coils \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Ignition Coils - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Ignition Coils - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Ignition Coils - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spark-plug-wires', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Spark Plug Wire Set \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Spark Plug Wire Set - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Spark Plug Wire Set - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Spark Plug Wire Set - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the catalogued Acadia engines are coil-on-plug with no distributor - there is no spark plug wire set. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'distributor-cap-rotor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Distributor Cap & Rotor \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Distributor Cap & Rotor - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Distributor Cap & Rotor - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Distributor Cap & Rotor - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the catalogued Acadia engines are coil-on-plug with no distributor - there is no distributor cap & rotor. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'ignition-control-module', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Ignition Control Module \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Ignition Control Module - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Ignition Control Module - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Ignition Control Module - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the catalogued Acadia engines are coil-on-plug with no distributor - there is no ignition control module. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Fuel (Spec) \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Fuel (Spec) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Fuel (Spec) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Fuel (Spec) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Fuel Pump \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Fuel Pump - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Fuel Pump - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Fuel Pump - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-filter', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Fuel Filter \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Fuel Filter - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Fuel Filter - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Fuel Filter - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-injector', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Fuel Injector \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Fuel Injector - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Fuel Injector - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Fuel Injector - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pressure-regulator', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Fuel Pressure Regulator \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Fuel Pressure Regulator - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Fuel Pressure Regulator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Fuel Pressure Regulator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'throttle-body', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Throttle Body \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Throttle Body - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Throttle Body - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Throttle Body - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'maf-sensor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Mass Air Flow (MAF) Sensor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Mass Air Flow (MAF) Sensor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Mass Air Flow (MAF) Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Mass Air Flow (MAF) Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-level-sending-unit', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Fuel Level Sending Unit \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Fuel Level Sending Unit - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Fuel Level Sending Unit - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Fuel Level Sending Unit - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-tank', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Fuel Tank \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Fuel Tank - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Fuel Tank - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Fuel Tank - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batch 2402: GMC Acadia 2017-2023 whole-car build - 2026-12-27
{
partId: 'high-pressure-fuel-pump', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'High-Pressure Fuel Pump \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'High-Pressure Fuel Pump - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'High-Pressure Fuel Pump - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'High-Pressure Fuel Pump - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cam-follower', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'HPFP Cam Follower \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'HPFP Cam Follower - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'HPFP Cam Follower - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'HPFP Cam Follower - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'injector-seal-kit', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Fuel Injector Seal Kit \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Fuel Injector Seal Kit - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Fuel Injector Seal Kit - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Fuel Injector Seal Kit - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hpfp-seal', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'HPFP Mounting Seal \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'HPFP Mounting Seal - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'HPFP Mounting Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'HPFP Mounting Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Fuel Pump Flange Seal \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Fuel Pump Flange Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Fuel Pump Flange Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-hanger', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Exhaust Hanger / Insulator \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Exhaust Hanger / Insulator - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Exhaust Hanger / Insulator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Exhaust Hanger / Insulator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'catalytic-converter', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Catalytic Converter \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Catalytic Converter - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Catalytic Converter - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Catalytic Converter - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oxygen-sensor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Oxygen (O2) Sensor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Oxygen (O2) Sensor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Oxygen (O2) Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Oxygen (O2) Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oxygen-sensor-upstream', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Oxygen Sensor — Upstream (Air/Fuel) \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Oxygen Sensor — Upstream (Air/Fuel) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Oxygen Sensor — Upstream (Air/Fuel) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Oxygen Sensor — Upstream (Air/Fuel) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oxygen-sensor-downstream', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Oxygen Sensor — Downstream \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Oxygen Sensor — Downstream - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Oxygen Sensor — Downstream - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Oxygen Sensor — Downstream - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'muffler', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Muffler \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Muffler - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Muffler - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Muffler - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-manifold', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Exhaust Manifold \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Exhaust Manifold - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Exhaust Manifold - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Exhaust Manifold - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-pipe', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Exhaust Pipe / Resonator \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Exhaust Pipe / Resonator - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Exhaust Pipe / Resonator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Exhaust Pipe / Resonator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'egr-valve', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'EGR Valve \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'EGR Valve - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'EGR Valve - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'EGR Valve - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-manifold-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Exhaust Manifold Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Exhaust Manifold Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Exhaust Manifold Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Exhaust Manifold Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-outlet-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Turbo-to-Catalyst Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Turbo-to-Catalyst Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Turbo-to-Catalyst Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Turbo-to-Catalyst Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'flywheel-flexplate', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Flywheel / Flexplate \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Flywheel / Flexplate - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Flywheel / Flexplate - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Flywheel / Flexplate - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'driveshaft', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Driveshaft / Prop Shaft \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Driveshaft / Prop Shaft - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Driveshaft / Prop Shaft - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Driveshaft / Prop Shaft - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cv-axle', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'CV Axle \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'CV Axle - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'CV Axle - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'CV Axle - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'half-shaft-drive-axle', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Half Shaft / Drive Axle \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Half Shaft / Drive Axle - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Half Shaft / Drive Axle - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Half Shaft / Drive Axle - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'clutch-kit', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Clutch Kit \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Clutch Kit - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Clutch Kit - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Clutch Kit - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the catalogued Acadia was automatic only in the US market - there is no clutch kit. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'transmission-filter', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Transmission Filter \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Transmission Filter - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Transmission Filter - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Transmission Filter - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-transmission-drain-plug', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Magnetic Transmission Drain Plug \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Magnetic Transmission Drain Plug - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-differential-drain-plug', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Magnetic Differential Drain Plug \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Magnetic Differential Drain Plug - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Magnetic Differential Drain Plug - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Magnetic Differential Drain Plug - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-dipstick', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Transmission Dipstick \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Transmission Dipstick - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Transmission Dipstick - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Transmission Dipstick - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the catalogued Acadia automatics are sealed units with no service dipstick - there is no transmission dipstick. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'torque-converter', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Torque Converter \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Torque Converter - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Torque Converter - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Torque Converter - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'complete-transmission', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Complete Transmission \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Complete Transmission - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Complete Transmission - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Complete Transmission - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'u-joint', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Universal Joint (U-Joint) \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Universal Joint (U-Joint) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Universal Joint (U-Joint) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Universal Joint (U-Joint) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'differential-fluid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Differential Fluid \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Differential Fluid - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Differential Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Differential Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-differential-fluid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Front Differential Fluid \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Front Differential Fluid - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Front Differential Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Front Differential Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-differential-fluid-lsd', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Differential Fluid — LSD \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Differential Fluid — LSD - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Differential Fluid — LSD - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Differential Fluid — LSD - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-transaxle-fluid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Transaxle / e-Motor Fluid \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Transaxle / e-Motor Fluid - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Transaxle / e-Motor Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Transaxle / e-Motor Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-axle-fluid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Front Axle Fluid \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Front Axle Fluid - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Front Axle Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Front Axle Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Axle Fluid \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-differential-fluid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Differential Fluid \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Differential Fluid - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Differential Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Differential Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transfer-case-fluid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Transfer Case Fluid \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Transfer Case Fluid - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Transfer Case Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Transfer Case Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'e-LSD Fluid \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-mount', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Transmission Mount \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Transmission Mount - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Transmission Mount - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Transmission Mount - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shift-cable', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Shift Cable \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Shift Cable - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Shift Cable - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Shift Cable - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-axle-seal', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Transmission Axle Seal (Front Diff) \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Transmission Axle Seal (Front Diff) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Transmission Axle Seal (Front Diff) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Transmission Axle Seal (Front Diff) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-output-seal', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Transmission Output Shaft Seal \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Transmission Output Shaft Seal - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Transmission Output Shaft Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Transmission Output Shaft Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-pump-seal', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Transmission Front Pump Seal \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Transmission Front Pump Seal - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Transmission Front Pump Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Transmission Front Pump Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-support-strut', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Hood Support Strut \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Hood Support Strut - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Hood Support Strut - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Hood Support Strut - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-drain-plug-gasket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Oil Drain Plug Gasket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Oil Drain Plug Gasket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Oil Drain Plug Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Oil Drain Plug Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-cabin-air-filter', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Cabin Air Filter \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Cabin Air Filter - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Cabin Air Filter - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Cabin Air Filter - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-specs', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Engine Specifications \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Engine Specifications - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Engine Specifications - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Engine Specifications - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ev-system-coolant', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'EV System Coolant \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'EV System Coolant - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'EV System Coolant - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'EV System Coolant - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no hybrid version was offered on this US Acadia generation - there is no ev system coolant. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid-manual', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Manual Transmission Fluid \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Manual Transmission Fluid - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Manual Transmission Fluid - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Manual Transmission Fluid - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the catalogued Acadia was automatic only in the US market - there is no manual transmission fluid. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'reduction-gear-fluid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Reduction Gear Fluid \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Reduction Gear Fluid - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Reduction Gear Fluid - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Reduction Gear Fluid - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no EV version was offered on this US Acadia generation - there is no reduction gear fluid. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'clutch-fluid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Clutch Fluid \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Clutch Fluid - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Clutch Fluid - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Clutch Fluid - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the catalogued Acadia was automatic only in the US market - there is no clutch fluid. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'chassis-lubrication', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Chassis Lubrication (Spec) \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Chassis Lubrication (Spec) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Chassis Lubrication (Spec) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Chassis Lubrication (Spec) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-reservoir', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Washer Reservoir \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Washer Reservoir - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Washer Reservoir - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Washer Reservoir - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-filler-cap', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Fuel Filler Cap \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Fuel Filler Cap - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Fuel Filler Cap - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Fuel Filler Cap - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'liftgate-support-strut', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Liftgate Support Strut \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Liftgate Support Strut - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Liftgate Support Strut - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Liftgate Support Strut - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'serpentine-belt', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Serpentine Belt \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Serpentine Belt - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Serpentine Belt - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Serpentine Belt - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'drive-belt', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Drive Belt \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Drive Belt - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Drive Belt - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Drive Belt - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'water-pump-drive-belt', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Water Pump Drive Belt \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Water Pump Drive Belt - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Water Pump Drive Belt - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Water Pump Drive Belt - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'belt-tensioner', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Belt Tensioner \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Belt Tensioner - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Belt Tensioner - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Belt Tensioner - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'drive-belt-tensioner', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Drive Belt Tensioner \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Drive Belt Tensioner - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Drive Belt Tensioner - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Drive Belt Tensioner - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'idler-pulley', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Idler Pulley \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Idler Pulley - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Idler Pulley - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Idler Pulley - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-hose', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Heater Hose \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Heater Hose - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Heater Hose - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Heater Hose - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'vacuum-hose', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Vacuum Hose \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Vacuum Hose - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Vacuum Hose - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Vacuum Hose - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'interior-light-bulb', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Interior Light Bulbs \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Interior Light Bulbs - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Interior Light Bulbs - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Interior Light Bulbs - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batch 2403: GMC Acadia 2017-2023 whole-car build - 2026-12-27
{
partId: 'headlight-bulb', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Headlight Bulb \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Headlight Bulb - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Headlight Bulb - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Headlight Bulb - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headlight-assembly', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Headlight Assembly \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Headlight Assembly - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Headlight Assembly - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Headlight Assembly - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tail-light-assembly', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Tail Light Assembly \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Tail Light Assembly - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Tail Light Assembly - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Tail Light Assembly - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turn-signal-bulb', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Turn Signal Bulb \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Turn Signal Bulb - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Turn Signal Bulb - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Turn Signal Bulb - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-light-bulb', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Brake Light Bulb \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Brake Light Bulb - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Brake Light Bulb - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Brake Light Bulb - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fog-light', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Fog Light \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Fog Light - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Fog Light - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Fog Light - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'license-plate-bulb', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'License Plate Bulb \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'License Plate Bulb - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'License Plate Bulb - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'License Plate Bulb - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-arm', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Wiper Arm \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Wiper Arm - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Wiper Arm - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Wiper Arm - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-blades-front', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Front Wiper Blades \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Front Wiper Blades - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Front Wiper Blades - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Front Wiper Blades - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-blades-rear', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Wiper Blade \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Wiper Blade - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Wiper Blade - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Wiper Blade - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-motor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Wiper Motor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Wiper Motor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Wiper Motor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Wiper Motor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-linkage', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Wiper Linkage \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Wiper Linkage - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Wiper Linkage - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Wiper Linkage - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Windshield Washer Pump \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Windshield Washer Pump - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Windshield Washer Pump - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'windshield', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Windshield \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Windshield - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Windshield - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Windshield - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-mirror', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Side Mirror \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Side Mirror - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Side Mirror - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Side Mirror - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'key-fob', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Key Fob / Smart Key \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Key Fob / Smart Key - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Key Fob / Smart Key - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Key Fob / Smart Key - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'iccu', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'ICCU (Integrated Charging Control Unit) \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the ICCU is the 800V unit on separate E-GMP cars - the Acadia has no iccu (integrated charging control unit). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'battery-terminal-ends', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Battery Terminal Ends \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Battery Terminal Ends - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Battery Terminal Ends - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Battery Terminal Ends - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hybrid-battery-pack', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Hybrid Battery Pack \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Hybrid Battery Pack - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Hybrid Battery Pack - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Hybrid Battery Pack - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no hybrid version was offered on this US Acadia generation - there is no hybrid battery pack. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'hybrid-battery-fan', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Hybrid Battery Cooling Fan \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Hybrid Battery Cooling Fan - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Hybrid Battery Cooling Fan - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Hybrid Battery Cooling Fan - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no hybrid version was offered on this US Acadia generation - there is no hybrid battery cooling fan. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'hybrid-battery-fan-filter', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Hybrid Battery Fan Filter \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Hybrid Battery Fan Filter - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Hybrid Battery Fan Filter - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Hybrid Battery Fan Filter - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no hybrid version was offered on this US Acadia generation - there is no hybrid battery fan filter. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'battery-charger', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Battery Charger / Maintainer \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Battery Charger / Maintainer - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Battery Charger / Maintainer - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Battery Charger / Maintainer - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-evaporator', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'A/C Evaporator Core \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'A/C Evaporator Core - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'A/C Evaporator Core - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'A/C Evaporator Core - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-expansion-valve', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'A/C Expansion Valve / Orifice Tube \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'A/C Expansion Valve / Orifice Tube - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-compressor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'A/C Compressor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'A/C Compressor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'A/C Compressor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'A/C Compressor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-condenser', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'A/C Condenser \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'A/C Condenser - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'A/C Condenser - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'A/C Condenser - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-desiccant', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'A/C Desiccant / Receiver-Drier \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'A/C Desiccant / Receiver-Drier - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'A/C Desiccant / Receiver-Drier - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'A/C Desiccant / Receiver-Drier - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Blower Motor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Blower Motor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Blower Motor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-core', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Heater Core \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Heater Core - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Heater Core - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Heater Core - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blend-door-actuator', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Blend Door Actuator \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Blend Door Actuator - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Blend Door Actuator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Blend Door Actuator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-compressor-oil', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'A/C Compressor Oil \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'A/C Compressor Oil - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'A/C Compressor Oil - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'A/C Compressor Oil - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-o-ring', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'A/C O-Ring (by Size) \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'A/C O-Ring (by Size) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'A/C O-Ring (by Size) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'A/C O-Ring (by Size) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-center-cap', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Wheel Center Cap \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Wheel Center Cap - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Wheel Center Cap - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Wheel Center Cap - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Wheel / Rim \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Wheel / Rim - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Wheel / Rim - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tpms-sensor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'TPMS Sensor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'TPMS Sensor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'TPMS Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'TPMS Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spare-tire-kit', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Spare Tire & Jack Kit \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Spare Tire & Jack Kit - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Spare Tire & Jack Kit - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Spare Tire & Jack Kit - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spare-tire', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Spare Tire \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Spare Tire - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Spare Tire - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Spare Tire - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-repair-kit', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Tire Repair Kit \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Tire Repair Kit - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Tire Repair Kit - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Tire Repair Kit - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-mobility-kit', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Tire Mobility Kit \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Tire Mobility Kit - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Tire Mobility Kit - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Tire Mobility Kit - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Hood \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Hood - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Hood - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Hood - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-hinges', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Hood Hinges \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Hood Hinges - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Hood Hinges - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Hood Hinges - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-latch', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Hood Latch \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Hood Latch - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Hood Latch - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Hood Latch - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-cover', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Front Bumper Cover \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Front Bumper Cover - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Front Bumper Cover - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Front Bumper Cover - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-cover', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Bumper Cover \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Bumper Cover - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Bumper Cover - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Bumper Cover - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-reinforcement', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Front Bumper Reinforcement \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Front Bumper Reinforcement - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Front Bumper Reinforcement - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Front Bumper Reinforcement - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-bracket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Front Bumper Bracket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Front Bumper Bracket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Front Bumper Bracket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Front Bumper Bracket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-reinforcement', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Bumper Reinforcement \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Bumper Reinforcement - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Bumper Reinforcement - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Bumper Reinforcement - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-fender', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Front Fender \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Front Fender - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Front Fender - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Front Fender - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-quarter-panel', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Quarter Panel \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Quarter Panel - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Quarter Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Quarter Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-door', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Front Door Shell \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Front Door Shell - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Front Door Shell - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Front Door Shell - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-door', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Door Shell \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Door Shell - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Door Shell - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Door Shell - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-handle-exterior', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Exterior Door Handle \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Exterior Door Handle - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Exterior Door Handle - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Exterior Door Handle - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-latch', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Door Latch \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Door Latch - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Door Latch - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Door Latch - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-hinge', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Door Hinge \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Door Hinge - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Door Hinge - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Door Hinge - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-check', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Door Check Strap \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Door Check Strap - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Door Check Strap - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Door Check Strap - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Grille \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Grille - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Grille - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'trunk-lid', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Trunk Lid \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Trunk Lid - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Trunk Lid - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Trunk Lid - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the Acadia is a liftgate SUV - there is no trunk lid. (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'liftgate', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Liftgate / Hatch \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Liftgate / Hatch - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Liftgate / Hatch - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Liftgate / Hatch - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tailgate', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Tailgate (Truck) \u2014 2017\u20132023 GMC Acadia (NOT EQUIPPED)',
oemBrand: 'GM (OEM reference)', oemPart: 'Tailgate (Truck) - NOT EQUIPPED',
rows: [
{ brand: 'GM (OEM reference)', part: 'Tailgate (Truck) - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Tailgate (Truck) - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the Acadia is a liftgate SUV - there is no tailgate (truck). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'rocker-panel', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rocker Panel \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rocker Panel - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rocker Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rocker Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'emblems', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Emblems & Nameplates \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Emblems & Nameplates - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Emblems & Nameplates - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Emblems & Nameplates - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-door', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Fuel Filler Door \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Fuel Filler Door - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Fuel Filler Door - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Fuel Filler Door - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batch 2404: GMC Acadia 2017-2023 whole-car build - 2026-12-27
{
partId: 'cowl-panel', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Cowl Panel \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Cowl Panel - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Cowl Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Cowl Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-window-glass', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Window Glass (Backlite) \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Window Glass (Backlite) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Window Glass (Backlite) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Window Glass (Backlite) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-glass', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Door Window Glass \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Door Window Glass - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Door Window Glass - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Door Window Glass - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'quarter-window-glass', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Quarter Window Glass \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Quarter Window Glass - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Quarter Window Glass - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Quarter Window Glass - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Window Regulator \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Window Regulator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Window Regulator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-motor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Window Motor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Window Motor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Window Motor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Window Motor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-switch', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Power Window Switch \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Power Window Switch - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Power Window Switch - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Power Window Switch - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-mirror-glass', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Side Mirror Glass \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Side Mirror Glass - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Side Mirror Glass - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Side Mirror Glass - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rearview-mirror', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Interior Rearview Mirror \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Interior Rearview Mirror - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Interior Rearview Mirror - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Interior Rearview Mirror - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-glass', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Sunroof Glass Panel \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Sunroof Glass Panel - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Sunroof Glass Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Sunroof Glass Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-motor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Sunroof Motor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Sunroof Motor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Sunroof Motor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Sunroof Motor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-nozzles', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Windshield Washer Nozzles \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Windshield Washer Nozzles - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Windshield Washer Nozzles - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Windshield Washer Nozzles - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Seat Belt Assembly \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Seat Belt Assembly - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Seat Belt Assembly - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Seat Belt Assembly - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt-buckle', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Seat Belt Buckle \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Seat Belt Buckle - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Seat Belt Buckle - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Seat Belt Buckle - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-track', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Seat Track / Adjuster \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Seat Track / Adjuster - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Seat Track / Adjuster - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Seat Track / Adjuster - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-motor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Power Seat Motor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Power Seat Motor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Power Seat Motor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Power Seat Motor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headrest', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Headrest \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Headrest - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Headrest - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Headrest - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dashboard', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Dashboard / Instrument Panel \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Dashboard / Instrument Panel - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Dashboard / Instrument Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Dashboard / Instrument Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'instrument-cluster', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Instrument Cluster \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Instrument Cluster - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Instrument Cluster - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Instrument Cluster - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'center-console', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Center Console \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Center Console - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Center Console - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Center Console - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-panel', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Interior Door Panel \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Interior Door Panel - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Interior Door Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Interior Door Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'carpet', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Carpet / Floor Liner \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Carpet / Floor Liner - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Carpet / Floor Liner - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Carpet / Floor Liner - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headliner', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Headliner \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Headliner - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Headliner - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Headliner - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sun-visor', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Sun Visor \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Sun Visor - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Sun Visor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Sun Visor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'glove-box', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Glove Box Door / Assembly \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Glove Box Door / Assembly - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Glove Box Door / Assembly - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Glove Box Door / Assembly - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Steering Wheel \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Steering Wheel - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Steering Wheel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Steering Wheel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'airbag-module', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Airbag Module \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Airbag Module - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Airbag Module - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Airbag Module - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'clock-spring', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Clock Spring (SRS) \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Clock Spring (SRS) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Clock Spring (SRS) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Clock Spring (SRS) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shift-knob', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Shift Knob \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Shift Knob - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Shift Knob - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Shift Knob - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pedal-pads', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Pedal Pads \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Pedal Pads - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Pedal Pads - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Pedal Pads - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'body-side-molding', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Body Side Molding \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Body Side Molding - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Body Side Molding - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Body Side Molding - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-trim-molding', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Window Surround / Belt Molding \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Window Surround / Belt Molding - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Window Surround / Belt Molding - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Window Surround / Belt Molding - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-arch-molding', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Fender / Wheel Arch Molding \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Fender / Wheel Arch Molding - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Fender / Wheel Arch Molding - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Fender / Wheel Arch Molding - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mud-guards', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Mud Guards / Splash Guards \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Mud Guards / Splash Guards - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Mud Guards / Splash Guards - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Mud Guards / Splash Guards - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-step', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Running Boards / Side Steps \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Running Boards / Side Steps - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Running Boards / Side Steps - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Running Boards / Side Steps - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'roof-rack', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Roof Rails & Cross Bars \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Roof Rails & Cross Bars - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Roof Rails & Cross Bars - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Roof Rails & Cross Bars - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'license-plate-bracket', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'License Plate Bracket \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'License Plate Bracket - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'License Plate Bracket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'License Plate Bracket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'antenna', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Antenna Mast \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Antenna Mast - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Antenna Mast - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Antenna Mast - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mirror-cap', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Side Mirror Cover / Cap \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Side Mirror Cover / Cap - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Side Mirror Cover / Cap - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Side Mirror Cover / Cap - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spoiler', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Rear Spoiler \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Spoiler - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Spoiler - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Spoiler - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-weatherstrip', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Door Weatherstrip Seal \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Door Weatherstrip Seal - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Door Weatherstrip Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Door Weatherstrip Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'trunk-weatherstrip', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Trunk / Liftgate / Tailgate Weatherstrip \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-channel-seal', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Window Run Channel Seal \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Window Run Channel Seal - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Window Run Channel Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Window Run Channel Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'windshield-weatherstrip', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Windshield Seal / Weatherstrip \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Windshield Seal / Weatherstrip - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-seal', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Hood Seal \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Hood Seal - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Hood Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Hood Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-seal', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Sunroof Seal \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Sunroof Seal - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Sunroof Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Sunroof Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'floor-mats', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Floor Mats \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Floor Mats - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Floor Mats - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Floor Mats - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-covers', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Seat Covers \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Seat Covers - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Seat Covers - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Seat Covers - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunshade', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Windshield Sunshade \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Windshield Sunshade - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Windshield Sunshade - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Windshield Sunshade - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'phone-mount', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Phone Mount \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Phone Mount - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Phone Mount - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Phone Mount - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'jump-starter', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Portable Jump Starter \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Portable Jump Starter - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Portable Jump Starter - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Portable Jump Starter - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-inflator', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Portable Tire Inflator \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Portable Tire Inflator - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Portable Tire Inflator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Portable Tire Inflator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cargo-organizer', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Cargo Organizer / Net \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Cargo Organizer / Net - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Cargo Organizer / Net - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Cargo Organizer / Net - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel-cover', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Steering Wheel Cover \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Steering Wheel Cover - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Steering Wheel Cover - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Steering Wheel Cover - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'key-fob-cover', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Key Fob Cover / Case \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Key Fob Cover / Case - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Key Fob Cover / Case - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Key Fob Cover / Case - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'roadside-kit', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Roadside Emergency Kit \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Roadside Emergency Kit - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Roadside Emergency Kit - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Roadside Emergency Kit - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'car-cover', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Car Cover \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Car Cover - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Car Cover - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Car Cover - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-flange-seal', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'coolant-flange-seal \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'coolant-flange-seal - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'coolant-flange-seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'coolant-flange-seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-pipe', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'coolant-pipe \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'coolant-pipe - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'coolant-pipe - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'coolant-pipe - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'water-pump-union', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'water-pump-union \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'water-pump-union - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'water-pump-union - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'water-pump-union - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-hose-seal', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'radiator-hose-seal \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'radiator-hose-seal - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'radiator-hose-seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'radiator-hose-seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-hose-connector', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'heater-hose-connector \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'heater-hose-connector - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'heater-hose-connector - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'heater-hose-connector - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-27 Acadia 2017-2023 research, batches 2400-2404). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.5L vs 3.6L vs 2.0L turbo), transmission (6-speed vs 9-speed), drivetrain (FWD vs AWD) and model year take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Timing-chain, turbo (2.0L 2020-2023) and sunroof types are REAL on the catalogued cars, and liftgate types are REAL, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 GMC Acadia second generation (C1XX as catalogued for this range; 2.5L LCV GAS, 3.6L LGX V6 GAS and 2.0L LSY turbo GAS (2020-2023) in the US market, timing-chain driven, automatic only (6-speed or 9-speed), front-wheel drive or all-wheel drive, electric power steering, 4-wheel disc brakes, liftgate SUV body; no US diesel, hybrid, EV or manual variant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batch 2549: GMC Acadia 2017-2023 engine/transmission assemblies (340-tree reopen) - 2026-12-29
{
partId: 'engine-assembly', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Engine Assembly (Complete / Long Block) \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GM source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2546-2550). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This truck takes the 2.5L I4 GAS, the 3.6L V6 GAS, or the 2.0L turbo I4 GAS (2020-2023) - the assemblies do NOT interchange between them. Order by VIN and RPO; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'GMC', model: 'Acadia', y0: 2017, y1: 2023,
title: 'Transmission Assembly (Complete) \u2014 2017\u20132023 GMC Acadia',
oemBrand: 'GM (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GM source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2546-2550). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this truck actually takes: a 6-speed automatic (2017-2019) or a 9-speed automatic (2020-2023) depending on year and engine - no manual or CVT was offered in the US, and the units do NOT interchange. FWD and AWD units differ - order by the unit actually fitted and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2629: GMC Acadia 2026 engine/transmission assemblies (340-tree reopen, 42 part types) - 2026-12-29
{
partId: 'engine-assembly', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 GMC Acadia',
oemBrand: 'GMC (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2626-2630). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV takes the 2.5L turbocharged I4 GAS only for 2026 - there is no V6, hybrid or diesel Acadia on this generation (the earlier Acadia V6 assembly does NOT interchange). Order by the VIN engine code and trim; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'GMC', model: 'Acadia', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 GMC Acadia',
oemBrand: 'GMC (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2626-2630). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: an 8-speed automatic only - units differ by FWD vs AWD and they do NOT interchange. Order by the unit actually fitted and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2696: GMC Acadia 2024 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-30
{
partId: 'engine-assembly', make: 'GMC', model: 'Acadia', y0: 2024, y1: 2024,
title: 'Engine Assembly (Complete / Long Block) \u2014 2024\u20132024 GMC Acadia',
oemBrand: 'GMC (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2692-2696). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV takes the 2.5L turbo I4 GAS only for 2024 - the new-generation Acadia has no V6, diesel or hybrid this year, and its assembly does NOT interchange with the previous generation\'s 2.0L/3.6L assemblies. The 2024 pick is separate from the 2017-2019 Acadia entries. Order by the VIN engine code; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'GMC', model: 'Acadia', y0: 2024, y1: 2024,
title: 'Transmission Assembly (Complete) \u2014 2024\u20132024 GMC Acadia',
oemBrand: 'GMC (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2692-2696). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: an 8-speed automatic only - units differ by FWD vs AWD and they do NOT interchange, and they do NOT interchange with the previous generation\'s 9-speed units. Order by the unit actually fitted and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2697: GMC Acadia 2025 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-30
{
partId: 'engine-assembly', make: 'GMC', model: 'Acadia', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 GMC Acadia',
oemBrand: 'GMC (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2697-2701). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV takes the 2.5L turbo I4 GAS only for 2025 - the current-generation Acadia has no V6, diesel or hybrid this year, and its assembly does NOT interchange with the previous generation\'s 2.0L/3.6L assemblies. The 2025 pick is separate from the 2024 Acadia entry and the 2017-2019 Acadia entries. Order by the VIN engine code; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'GMC', model: 'Acadia', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 GMC Acadia',
oemBrand: 'GMC (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2697-2701). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: an 8-speed automatic only - units differ by FWD vs AWD and they do NOT interchange, and they do NOT interchange with the previous generation\'s 9-speed units. Order by the unit actually fitted and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [277,278,279,280,281,828,829,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1804,1805,1806,1807,1808,4700,4701,4702,4703,4704,4705,4706,4707,4708,4709,6333,6334,6335,6336,6337,6338,6339,6340,6341,6342,6343,6344,6345,6346,6347,6348,6349,6350,6351,6352,12139,12140,12141,12142,12143,12144,12145,12146,12147,12148,12149,12150,12151,12152,12153,12154,12155,12156,12157,12158,12159,12160,12161,12162,12163,12164,12165,12166,12167,12168,20152,20153,20154,20155,20156,20157,20158,20159,20160,20161,20162,20163,20164,20165,20166,20167,20168,20169,20170,20171,20172,20173,20174,20175,20176,20177,20178,20179,20180,20181,20182,20183,20184,20185,20186,20187,20188,20189,20190,20191,20192,20193,25508,25509,25510,25511,25512,25513,25514,25515,25516,25517,25518,25519,25520,25521,25522,25523,25524,25525,25526,25527,25528,25529,25530,25531,25532,25533,25534,25535,25536,25537,25538,25539,25540,25541,25542,25543,25544,25545,25546,25547,25548,25549,25550,25551,25552,25553,25554,25555,25556,25557,46824,46825,46826,46827,46828,46829,46830,46831,46832,46833,46834,46835,46836,46837,46838,46839,46840,46841,46842,46843,46844,46845,46846,46847,46848,46849,46850,46851,46852,46853,46854,46855,46856,46857,46858,46859,46860,46861,46862,46863,46864,46865,46866,46867,46868,46869,46870,46871,46872,46873,46874,46875,46876,46877,46878,46879,46880,46881,46882,46883,46884,46885,46886,46887,46888,46889,46890,46891,46892,46893,46894,46895,46896,46897,46898,46899,46900,46901,46902,46903,46904,46905,46906,46907,46908,46909,46910,46911,46912,46913,46914,46915,46916,46917,46918,46919,46920,46921,46922,46923,46924,46925,46926,46927,46928,46929,46930,46931,46932,46933,46934,46935,46936,46937,46938,46939,46940,46941,46942,46943,46944,46945,46946,46947,46948,46949,46950,46951,46952,46953,46954,46955,46956,46957,46958,46959,46960,46961,46962,46963,46964,46965,46966,46967,46968,46969,46970,46971,46972,46973,46974,46975,46976,46977,46978,46979,46980,46981,46982,46983,46984,46985,46986,46987,46988,46989,46990,46991,46992,46993,46994,46995,46996,46997,46998,46999,47000,47001,47002,47003,47004,47005,47006,47007,47008,47009,47010,47011,47012,47013,47014,47015,47016,47017,47018,47019,47020,47021,47022,47023,47024,47025,47026,47027,47028,47029,47030,47031,47032,47033,47034,47035,47036,47037,47038,47039,47040,47041,47042,47043,47044,47045,47046,47047,47048,47049,47050,47051,47052,47053,47054,47055,47056,47057,47058,47059,47060,47061,47062,47063,47064,47065,47066,47067,47068,47069,47070,47071,47072,47073,47074,47075,47076,47077,47078,47079,47080,47081,47082,47083,47084,47085,47086,47087,47088,47089,47090,47091,47092,47093,47094,47095,47096,47097,47098,47099,47100,47101,47102,47103,47104,47105,47106,47107,47108,47109,47110,47111,47112,47113,47114,47115,47116,47117,47118,47119,47120,47121,47122,47123,47124,47125,47126,47127,47128,47129,47130,47131,47132,47133,47134,47135,47136,53977,53978,54137,54138,54269,54270,54271,54272]);
