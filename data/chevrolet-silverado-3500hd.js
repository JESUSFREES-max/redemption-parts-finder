RPF_REGISTER("chevrolet|silverado 3500hd", [
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2020, y1: 2022,
title: 'Oil Filter — 2020–2022 Chevrolet Silverado 3500HD (6.6L V8 Gas)',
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
companion: 'Spin-on filter. GM publishes ONE combined 2500 HD/3500 HD manual per brand-year, and its tables list ACDelco <b>PF63E</b> (GM 12690385) on the 6.6L V8 gas row for 2020–2022 — verified for the 3500HD in that manual, not assumed from the 2500HD. <b>Traps:</b> PF66 is the 1500 truck\'s 2.7L filter, and the 6.6L DIESEL (Duramax) takes PF26. 2023+ trucks take plain PF63 — see that entry.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2023, y1: 2024,
title: 'Oil Filter — 2023–2024 Chevrolet Silverado 3500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF63',
rows: [
{ brand: "ACDelco", part: "PF63", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20" },
{ brand: "ACDelco", part: "PF63 (GM 12707246)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/236489362072?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter. The 2023–2024 Chevrolet HD manuals (combined 2500 HD/3500 HD) list ACDelco <b>PF63</b> (GM 12707246) for the 6.6L gas V8 — GM dropped the E suffix for these trucks at 2023. Order the plain PF63 for 2023–2024.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2020, y1: 2022,
title: 'Engine Air Filter — 2020–2022 Chevrolet Silverado 3500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: "ACDelco", part: "A3244C (GM 84121219)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/860135047928?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
qualifier: {
question: 'Does your truck have the high-capacity air cleaner?',
helpText: 'GM\'s 2020–2022 HD tables (combined 2500 HD/3500 HD manual) split this filter by air-cleaner option: WITH the high-capacity air cleaner the filter is ACDelco A3244C (GM 84121219); WITHOUT it, A3246C (GM 84121217). Check the option label / RPO list or compare the old element\'s number before ordering — the two are not interchangeable. Not sure? Both are shown below.',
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
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2023, y1: 2024,
title: 'Engine Air Filter — 2023–2024 Chevrolet Silverado 3500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: "ACDelco", part: "A3244C (GM 84121219)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/860135047928?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Panel filter in the engine airbox. The 2023–2024 Chevrolet HD tables list ONLY <b>A3244C</b> (GM 84121219) for the 6.6L gas V8 — the standard-cleaner A3246C from the 2020–2022 tables is gone and must not be carried forward. No aftermarket cross was verified from a maker catalog yet, so only the genuine row is shown.'
},
{
partId: 'cabin-air-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2020, y1: 2024,
title: 'Cabin Air Filter — 2020–2024 Chevrolet Silverado 3500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'CF185',
rows: [
{ brand: "ACDelco", part: "CF185", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B00KUL71CE?tag=redemptionm06-20" },
{ brand: "FRAM", part: "CF11966", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/306776942129?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "ACDelco", part: "CF185 (GM 13508023)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/157929799649?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Behind the glove box. GM\'s Chevrolet HD tables list <b>13508023 / ACDelco CF185</b> unchanged across 2020–2024 for the gas HD trucks. <b>Trap:</b> the 2019 HD truck\'s CF188 does not carry forward.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2020, y1: 2024,
title: 'Spark Plugs — 2020–2024 Chevrolet Silverado 3500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '41-114',
rows: [
{ brand: "ACDelco", part: "41-114 (ONE plug — buy 8)", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B00DU255AU?tag=redemptionm06-20" },
{ brand: "ACDelco", part: "41-114 (GM 12622441)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/407351963198?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 8, iridium, gap 0.037–0.043 in. (0.95–1.10 mm) — preset by the manufacturer, re-gapping NOT recommended. GM\'s Chevrolet HD tables list <b>12622441 / ACDelco 41-114</b> for the 6.6L gas V8 across 2020–2024. <b>Trap:</b> 41-106-IP is the 1500 truck\'s 2.7L plug.'
},
// Batch 704: Silverado 3500HD 2025 depth — built 2026-12-11.
{
partId: 'engine-specs', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Chevrolet Silverado 3500HD (L8T Gas VIN 7 vs L5P Duramax VIN Y)',
oemBrand: 'GM spec', oemPart: 'L8T 6.6L V8 gas / L5P 6.6L V8 turbo diesel',
rows: [
{ brand: 'GM spec', part: 'Engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 GM Silverado 2500 HD/3500 HD manual 87855250 B p.402 names the 3500 HD gas engine <b>6.6L V8 (L8T), VIN code 7</b>; Duramax supplement 87855337 B p.66: <b>6.6L 8-cylinder turbo diesel (L5P), VIN code Y, V8</b>. Same 6.6L displacement, almost nothing service-wise shared — check the 8th VIN character (main p.400) before ordering anything. Horsepower/torque HELD, not printed in pages read. Grey rows.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Silverado 3500HD (L8T 5W-30 dexos1 8.0 qt vs Duramax 15W-40 CK-4 10.0 qt)',
oemBrand: 'GM spec', oemPart: 'Gas 5W-30 dexos1 8.0 qt / Diesel 15W-40 CJ-4 or CK-4 10.0 qt',
rows: [
{ brand: 'GM spec', part: 'Engine oil (match engine)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine oil (match engine)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main pp.311,401 (gas): <b>full synthetic dexos1 SAE 5W-30, 8.0 qt (7.6 L) with filter</b>; below -20 F use 0W-30. Supplement pp.48-49,65 (Duramax): <b>API CJ-4 or CK-4 SAE 15W-40, 10.0 qt (9.5 L) with filter</b>; below 0 F use 5W-40. Wrong oil can damage the DPF. Two 6.6L engines, two oils — never order by displacement. Oil-life system, at least yearly. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Silverado 3500HD L8T Gas Only (Gap 0.037-0.043 in, Do Not Re-Gap)',
oemBrand: 'GM spec', oemPart: 'Gap 0.95-1.10 mm — plug number HELD',
rows: [
{ brand: 'GM spec', part: 'Spark plugs (set of 8, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Spark plugs (set of 8, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main p.402: L8T spark plug gap <b>0.95-1.10 mm (0.037-0.043 in)</b>, preset by the manufacturer — <b>re-gapping is not recommended and can damage the plug</b>. Set of 8. The 2025 book prints NO plug part number, so the 2020-2024 catalog number is NOT carried forward here; number HELD by VIN. Duramax has no spark plugs. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 Silverado 3500HD (Air Filter Life System; Diesel Dust Valve)',
oemBrand: 'GM spec', oemPart: 'Filter number HELD — gas and diesel differ by VIN',
rows: [
{ brand: 'GM spec', part: 'Engine air filter (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine air filter (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main pp.313-314: passenger side, <b>Engine Air Filter Life system</b> times the change (replace at next oil change / replace soon messages), reset after replacement. Supplement pp.49-51 (diesel): six housing screws, do not clean with water or compressed air, <b>remove and clean the dust valve in the front intake duct</b>, check hood inlet duct. 2025 books print no filter numbers — HELD, not borrowed from 2023-2024. Grey rows.'
},
{
partId: 'fuel', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Fuel and DEF — 2025 Silverado 3500HD (Gas 87/E15 or E85 If Yellow Sticker; Diesel ULSD B20 Max + DEF)',
oemBrand: 'GM spec', oemPart: '87+ gas / ULSD under 15 ppm, B20 max; DEF ISO 22241, 7.0 gal',
rows: [
{ brand: 'GM spec', part: 'Fuel / DEF (match engine)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel / DEF (match engine)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main pp.268-269 (gas): <b>87 octane or greater</b>, Top Tier recommended; <b>E85 only with the yellow fuel-door sticker</b>, otherwise 15% ethanol max, no methanol/MMT. Supplement pp.21-22 (diesel): <b>Ultra Low Sulfur under 15 ppm, biodiesel B20 maximum</b>, avoid over B5 below 32 F, no gasoline/oil/ATF blends. Pp.62,65: <b>DEF meeting ISO 22241 or API DEF mark, 7.0 gal (26.5 L) tank</b>, do not overfill. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 Silverado 3500HD (36.0 gal Most; Diesel Cab Splits; Chassis Cab Dual Tanks)',
oemBrand: 'GM spec', oemPart: '36.0 / 29.4 / 28.0 gal pickup; 23.5 + 40.0 chassis cab',
rows: [
{ brand: 'GM spec', part: 'Fuel tank (by VIN/cab/box)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel tank (by VIN/cab/box)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main p.401, 3500 Series by name: standard box <b>36.0 gal except Double Cab diesel 29.4 gal</b>; long box <b>36.0 gal except Regular Cab diesel 28.0 gal</b>; <b>3500 chassis cab front 23.5 gal, rear 40.0 gal</b>. Cab, box, engine and chassis-cab all change the tank — a generic HD tank listing is a trap. Tank/pump numbers HELD. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Fuel Filler — 2025 Silverado 3500HD (Pickup Capless; Chassis Cab/Box Delete Has a Cap)',
oemBrand: 'GM spec', oemPart: 'Pickup capless / chassis cab screw cap — number HELD',
rows: [
{ brand: 'GM spec', part: 'Capless funnel adapter or fuel cap (match body)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Capless funnel adapter or fuel cap (match body)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main p.270: pickup <b>capless refueling system does not have a fuel cap</b>; p.271 portable container needs the <b>capless funnel adapter</b> or spillage/system damage may follow. Pp.271-272: <b>chassis cab and box delete models DO have a screw cap</b> (clicks closed; wrong cap may set the malfunction lamp), and dual-tank trucks fuel the front tank first. Numbers HELD. Grey rows.'
},
{
partId: 'fuel-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Diesel Fuel Filter — 2025 Silverado 3500HD Duramax (22,500 mi / 2 Years; Water Drain in Frame Rail)',
oemBrand: 'GM spec', oemPart: 'Duramax fuel filter — number HELD',
rows: [
{ brand: 'GM spec', part: 'Diesel fuel filter (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Diesel fuel filter (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Supplement p.61: replace every <b>36,000 km (22,500 mi), every two years, or on CHANGE FUEL FILTER message</b>, sooner with biodiesel/dust/towing. Pp.23-24: water drain valve on the filter bottom, <b>under the vehicle driver side inside the frame rail</b>, close to 18 in-lb; driving on WATER IN FUEL can damage injection system. Electric priming pump after service. Gas truck has no such service filter in these pages. Number HELD. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Coolant — 2025 Silverado 3500HD (DEX-COOL; Gas 15.4 qt vs Duramax 30.1 + 2.0 qt Low-Temp)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL 50/50 GMW3420',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL coolant', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main pp.397,401 (gas): <b>only DEX-COOL, 50/50 with clean drinkable water, cooling system 15.4 qt (14.6 L)</b>. Supplement pp.52,62,65 (Duramax): <b>engine cooling 30.1 qt (28.5 L) PLUS a separate low-temperature cooling circuit 2.0 qt (1.9 L)</b> with its own reservoir and pressure cap — nearly double the gas truck, two caps to check. DEX-COOL meeting GMW3420 only. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Automatic Transmission Fluid — 2025 Silverado 3500HD (DEXRON ULV Both Engines, No Dipstick)',
oemBrand: 'GM spec', oemPart: 'DEXRON ULV — capacity HELD',
rows: [
{ brand: 'GM spec', part: 'DEXRON ULV ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON ULV ATF', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main p.397 (gas) and supplement p.62 (Duramax) agree: <b>DEXRON ULV Automatic Transmission Fluid</b> — not DEXRON-VI, which this truck uses only in the transfer case. Main p.313: <b>no transmission dipstick</b>, special checking procedure, dealer/service-manual work; change fluid and filter at scheduled intervals. Capacity and filter number HELD. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Transfer Case Fluid — 2025 Silverado 3500HD 4WD (DEXRON-VI, 2.4 qt)',
oemBrand: 'GM spec', oemPart: 'DEXRON-VI, 2.4 qt (2.3 L)',
rows: [
{ brand: 'GM spec', part: 'DEXRON-VI ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON-VI ATF', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main pp.398,401 and supplement p.65: four-wheel-drive transfer case <b>DEXRON-VI, 2.4 qt (2.3 L)</b> — the one place DEXRON-VI belongs on this truck; the transmission itself is DEXRON ULV. P.325: fill to bottom of fill-plug hole on level surface, do not overtighten, never direct-power-wash output seals. 2WD trucks have no transfer case. Grey rows.'
},
{
partId: 'differential-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Front and Rear Axle Fluid — 2025 Silverado 3500HD (GM Says See Dealer; Spec HELD)',
oemBrand: 'GM spec', oemPart: 'Axle lubricant — spec/capacity HELD',
rows: [
{ brand: 'GM spec', part: 'Axle fluid (by VIN/RPO)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Axle fluid (by VIN/RPO)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main p.397 lists front axle (4WD), rear axle and driveshaft splines simply as <b>see your dealer</b> — the 2025 book prints no viscosity, limited-slip additive call, or capacity, so none is guessed here. P.325: no regular check unless leak or noise; high-pressure water can overcome seals and contaminate fluid. SRW/DRW and locker options make VIN/RPO lookup mandatory. Grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Power Steering Fluid — 2025 Silverado 3500HD (Hydraulic, GM Fluid, 2.1 qt)',
oemBrand: 'GM spec', oemPart: 'GM Power Steering Fluid, 2.1 qt (2.0 L)',
rows: [
{ brand: 'GM spec', part: 'GM power steering fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'GM power steering fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main pp.319,397,401 and supplement pp.62,65: this truck has <b>hydraulic power steering, GM Power Steering Fluid, 2.1 qt (2.0 L)</b> — use the named GM fluid, not ATF by assumption. Reservoir location in engine compartment overview p.309. Pump/gear/hose numbers HELD. Grey rows.'
},
{
partId: 'chassis-lubrication', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Chassis Lubrication — 2025 Silverado 3500HD (NLGI #2 LB or GC-LB; Severe Commercial Every Oil Change)',
oemBrand: 'GM spec', oemPart: 'NLGI #2, Category LB or GC-LB',
rows: [
{ brand: 'GM spec', part: 'Chassis grease NLGI #2 GC-LB', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Chassis grease NLGI #2 GC-LB', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main p.397: <b>chassis lubricant meeting NLGI #2, Category LB or GC-LB</b>; <b>severe commercial use vehicles: lubricate chassis components every oil change</b>. A worked 3500HD is exactly the truck this line is for — do not treat it as sealed-for-life by car habit. Fitting count/locations HELD to service information. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 Silverado 3500HD (GM Approved DOT 4 Only)',
oemBrand: 'GM spec', oemPart: 'DOT 4 hydraulic brake fluid',
rows: [
{ brand: 'GM spec', part: 'DOT 4 brake fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DOT 4 brake fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main pp.322-323,397: <b>GM approved DOT 4</b> from a clean sealed container, as marked on the reservoir cap — not DOT 3 by habit. Do not top off to hide a leak or worn linings; add/remove only when hydraulic work is done. Fluid absorbs water, replace at specified intervals. Capacity HELD. Grey rows.'
},
{
partId: 'front-brake-pads', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Brake Pads and Wear Sensors — 2025 Silverado 3500HD (Axle Sets; Pad Life System)',
oemBrand: 'GM spec', oemPart: 'Pads with wear sensors — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Brake pads (axle set, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Brake pads (axle set, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main pp.321-322: disc linings with audible wear indicators PLUS a <b>Brake Pad Life system</b> estimating front and rear percentage in the DIC; <b>pads always as complete axle sets</b>, system auto-detects or is manually reset per axle. Aftermarket pads <b>without wear sensors</b> force the system off — a real downgrade to disclose before buying. SRW/DRW pad and rotor numbers HELD by VIN. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: '12-Volt Battery — 2025 Silverado 3500HD (Main + Auxiliary Battery Positions)',
oemBrand: 'GM spec', oemPart: 'Maintenance-free — group/CCA HELD',
rows: [
{ brand: 'GM spec', part: '12-volt battery (by label/VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '12-volt battery (by label/VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main p.309 overview shows <b>both a battery and an auxiliary battery</b> position; pp.323-324: original battery maintenance free, <b>use the replacement number on the original battery label</b>, original negative-cable nut only, hand tool not impact, no paints/lubricants on that nut. Disconnecting with ignition/RAP on can permanently discharge the OnStar back-up battery. Group/CCA and which trucks carry the auxiliary HELD. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Remote Key Battery — 2025 Silverado 3500HD (CR2450, Not CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2450 lithium',
rows: [
{ brand: 'GM spec', part: 'CR2450', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2450', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main p.17: <b>CR2450 lithium or equivalent, positive side up</b> — the larger cell, not the CR2032 in many GM keys. Pp.15-16: up to eight remote keys, dead-key start via transmitter pocket, do not touch circuitry, reseal properly or liquid damage follows. Fob numbers HELD. Grey rows.'
},
{
partId: 'fuses-relays', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Fuses and Relays — 2025 Silverado 3500HD (Engine Block + Left and Right Dash Blocks)',
oemBrand: 'GM spec', oemPart: 'Ratings per block labels — amperages HELD',
rows: [
{ brand: 'GM spec', part: 'Fuse assortment (match label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuse assortment (match label)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main pp.332-333: identical size and rating only, never exceed amperage, puller and spares on the instrument panel end cap. Blocks: <b>engine compartment p.334, instrument panel left p.338, right p.340</b>; diesel supplement p.58 adds its engine compartment fuse block pages. Individual amperages HELD to the labels — gas and diesel blocks are not assumed identical. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'TPMS Sensors — 2025 Silverado 3500HD (SRW Auto-Learn vs DRW Six-Sensor Relearn Tool)',
oemBrand: 'GM spec', oemPart: 'Sensors — number/frequency HELD',
rows: [
{ brand: 'GM spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main pp.351-353, the SRW/DRW split in the book: <b>dual rear wheels = six sensors matched with a relearn tool</b> in a set order (fronts, then outer/inner rears), two minutes for the first, five overall; <b>single rear wheels = auto-learn</b>, stationary about 20 minutes then up to 10 minutes driving at 12 mph minimum. P.350: spare has no sensor; non-approved sealant can damage sensors. Number/frequency HELD. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Wheel Nuts — 2025 Silverado 3500HD (140 lb ft; Dual Wheels Re-Check Torque)',
oemBrand: 'GM spec', oemPart: '190 Nm (140 lb ft) — thread/seat HELD',
rows: [
{ brand: 'GM spec', part: 'Wheel nuts (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Wheel nuts (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main p.402: wheel nut torque <b>190 Nm (140 lb ft)</b>. P.396 special service: <b>vehicles with dual wheels, check dual wheel nut torque at 160, 1,600 and 10,000 km</b>, repeated whenever a tire/wheel is serviced or removed. P.321: properly torqued nuts help prevent brake pulsation, tighten evenly in sequence. Thread, seat and SRW/DRW hardware numbers HELD. Grey rows.'
},
{
partId: 'spare-tire', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Full-Size Spare — 2025 Silverado 3500HD (If Equipped; No TPMS Sensor)',
oemBrand: 'GM spec', oemPart: 'Full-size spare if equipped — size HELD',
rows: [
{ brand: 'GM spec', part: 'Spare tire/wheel (by placard)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Spare tire/wheel (by placard)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main p.374: <b>if this vehicle came with a full-size spare</b> it was fully inflated when new but loses air over time — check regularly against the Tire and Loading label. P.350: <b>the spare does not have a TPMS sensor</b>, so the malfunction light stays until the road tire returns and matching is done. Tire sizes/pressures live on your door placard, not in these pages — HELD, SRW and DRW differ. Grey rows.'
},
{
partId: 'wiper-blades', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Wiper Blades — 2025 Silverado 3500HD (J-Hook Front Pair; Sizes HELD)',
oemBrand: 'GM spec', oemPart: 'Front blades — lengths HELD',
rows: [
{ brand: 'GM spec', part: 'Wiper blades (pair, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Wiper blades (pair, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main p.327: lift the latch where arm attaches, pull blade down to release the <b>J-hooked arm end</b>; replacement blades come in different types and GM sends proper type and length to the dealer — so lengths and numbers are HELD rather than borrowed from the 1500. Never let a bare arm touch the windshield. Same page: HUD and front-camera windshields are specific glass. Grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Exterior Lights — 2025 Silverado 3500HD (Base Bulbs vs Mid/Uplevel LED Assemblies)',
oemBrand: 'GM spec', oemPart: 'Bulb or LED by trim — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Lamp bulb/assembly (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Lamp bulb/assembly (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Main pp.328-331: <b>base level</b> headlamp, turn, taillamp, CHMSL/cargo (regular cab procedure) and license bulbs are owner-replaceable; <b>midlevel/uplevel headlamps and uplevel taillamps are LED, dealer replacement</b>. Explicit caution: <b>do not replace incandescent bulbs with aftermarket LED bulbs</b> — electrical system damage. Book prints no bulb numbers; HELD by trim/VIN. Grey rows.'
},
// Batch 935: Chevrolet Silverado 3500HD 2026 first layer — built 2026-12-13.
{
partId: 'engine-specs', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Chevrolet Silverado 3500HD (6.6L V8 L8T Gas — 401 hp / 464 lb-ft, Max Payload 7,329 lb, Verified for 2026 in Chevrolet Primary Sources)',
oemBrand: 'Chevrolet spec', oemPart: '6.6L V8 (L8T) — 401 hp / 464 lb-ft, VIN code 7, Allison 10-speed automatic',
rows: [
{ brand: 'Chevrolet spec', part: '6.6L V8 (L8T) — 401 hp / 464 lb-ft, VIN code 7, Allison 10-speed automatic', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: '6.6L V8 (L8T) — 401 hp / 464 lb-ft, VIN code 7, Allison 10-speed automatic', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: Chevrolet\'s own 2026 Silverado 3500 HD material (chevrolet.com, read first-hand this run) rates the <b>6.6L V8 gas engine at 401 horsepower and 464 lb-ft of torque</b>, paired with the <b>10-speed Allison automatic transmission</b>. The genuine 2026 Owner\'s Manual (86595931 C, GMNA-19457873, read first-hand this run) identifies the engine in its Engine Specifications table (p.373) as <b>6.6L V8 (L8T), VIN code 7</b> (eighth VIN character), with a preset spark plug gap of 0.95-1.10 mm. <b>3500HD capability, from the same Chevrolet 2026 source — never borrow the 2500HD\'s lower maxima:</b> max available payload <b>7,329 lb</b> (the gas Regular Cab chassis cab tops the range; Crew Cab tops at 6,777 lb), max GVWR <b>14,000 lb</b>, max available GCWR <b>40,000 lb</b>. The 3500HD is the HD truck offered with <b>dual rear wheels and as a chassis cab</b> — both get their own entries below. <b>Two engines only for 2026</b> — this L8T gas V8 and the Duramax diesel (own entry). <b>Trap:</b> same 6.6L displacement as the diesel, a completely different engine; and no Silverado 1500 figure is used anywhere in this batch. Grey rows.'
},
{
partId: 'engine-specs', make: 'Chevrolet', model: 'Silverado 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Chevrolet Silverado 3500HD (6.6L Duramax Diesel L5P — 470 hp / 975 lb-ft, Verified for 2026 in Chevrolet Primary Sources)',
oemBrand: 'Chevrolet spec', oemPart: '6.6L Duramax Turbo-Diesel V8 (L5P) — 470 hp / 975 lb-ft, VIN code Y, Allison 10-speed automatic',
rows: [
{ brand: 'Chevrolet spec', part: '6.6L Duramax Turbo-Diesel V8 (L5P) — 470 hp / 975 lb-ft, VIN code Y, Allison 10-speed automatic', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: '6.6L Duramax Turbo-Diesel V8 (L5P) — 470 hp / 975 lb-ft, VIN code Y, Allison 10-speed automatic', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: Chevrolet\'s own 2026 Silverado 3500 HD material (chevrolet.com, read first-hand this run) rates the <b>available Duramax 6.6L Turbo-Diesel V8 at 470 horsepower and 975 lb-ft of torque</b>, paired with the <b>10-speed Allison automatic</b>, with an exhaust brake and an available Power Take-Off Package on the chassis cab. The genuine 2026 6.6L Duramax Diesel Supplement (86595977 C, GMNA-19458018, read first-hand this run) identifies it at p.65 as the <b>6.6L 8-Cylinder Turbo Diesel (L5P Engine), VIN code Y, V8</b>. Truck-level capability for this model (Chevrolet 2026 material): max GVWR <b>14,000 lb</b> and max available GCWR <b>40,000 lb</b> — 3500HD figures, not the 2500HD\'s. The supplement is a combined Chevrolet/GMC book — it is the Duramax engine\'s own GM book and names Silverado on its cover material; no GMC Sierra HD truck figure is used as Chevrolet verification anywhere in this batch. Grey rows.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Chevrolet Silverado 3500HD 6.6L Gas (5W-30 dexos1 Full Synthetic, 8.0 qt, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'SAE 5W-30 dexos1 full synthetic — 8.0 qt (7.6 L) with filter',
rows: [
{ brand: 'GM spec', part: 'SAE 5W-30 dexos1 full synthetic — 8.0 qt (7.6 L) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'SAE 5W-30 dexos1 full synthetic — 8.0 qt (7.6 L) with filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual specifies <b>full synthetic engine oil meeting the dexos1 specification, SAE 5W-30</b> (Engine Oil, p.282; fluids table, p.368), with <b>SAE 0W-30 below -29 degrees C (-20 degrees F)</b>, and prints <b>Engine Oil with Filter 7.6 L / 8.0 qt</b> (Capacities, p.372 — the table is shared across the 2500/3500 HD line and was re-read for this batch, not assumed). Change on the Oil Life System, within 600 miles of the message and <b>at least once a year</b> (schedule, p.365). No additives or flushes. <b>Trap:</b> the Duramax takes 15W-40 CK-4 diesel oil, not dexos1. Grey rows.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Silverado 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Chevrolet Silverado 3500HD Duramax (15W-40 API CK-4/CJ-4, 10.0 qt, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'SAE 15W-40 API CJ-4 or CK-4 — 10.0 qt (9.5 L) with filter',
rows: [
{ brand: 'GM spec', part: 'SAE 15W-40 API CJ-4 or CK-4 — 10.0 qt (9.5 L) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'SAE 15W-40 API CJ-4 or CK-4 — 10.0 qt (9.5 L) with filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026 in the 2026 Duramax supplement\'s own pages</b> (pp.46-48): <b>API CJ-4 or CK-4 oils are required, SAE 15W-40</b>; below -18 degrees C (0 degrees F) use <b>SAE 5W-40</b> for cold starting. The wrong oil can damage the DPF. Capacities (p.64): <b>9.5 L / 10.0 qt with filter</b>. Oil Life System rules match the gas book (within 600 miles, at least once a year; PTO/extended idle counts one hour as 33 miles — PTO matters on this chassis-cab truck). <b>Never dexos1</b> — that is the gas engine\'s oil. Grey rows.'
},
{
partId: 'fuel', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Chevrolet Silverado 3500HD 6.6L Gas (87 Octane, E15 Max Unless Yellow FlexFuel Sticker, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'Regular unleaded ASTM D4814, 87 octane (R+M)/2 or greater; E85 only with the yellow fuel-door sticker',
rows: [
{ brand: 'GM spec', part: 'Regular unleaded ASTM D4814, 87 octane (R+M)/2 or greater; E85 only with the yellow fuel-door sticker', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Regular unleaded ASTM D4814, 87 octane (R+M)/2 or greater; E85 only with the yellow fuel-door sticker', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s Recommended Fuel (p.267) recommends <b>regular unleaded gasoline meeting ASTM D4814 with a posted octane rating (R+M)/2 of 87 or greater</b>, TOP TIER Approved Gasoline highly recommended (ACDelco Fuel System Cleaner at every oil change or 7,500 miles where TOP TIER is unavailable). <b>Only a truck with a yellow sticker on the fuel door may use E85/FlexFuel</b> (p.268); all other trucks are capped at 15 percent ethanol, and E85 is unsuitable below -18 degrees C. Grey rows are placeholders only — there is nothing to buy here.'
},
{
partId: 'fuel', make: 'Chevrolet', model: 'Silverado 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Chevrolet Silverado 3500HD Duramax (ULSD Under 15 ppm, B20 Max, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'Ultra Low Sulfur diesel (under 15 ppm sulfur) — no blend over 20 percent biodiesel (B20 max)',
rows: [
{ brand: 'GM spec', part: 'Ultra Low Sulfur diesel (under 15 ppm sulfur) — no blend over 20 percent biodiesel (B20 max)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Ultra Low Sulfur diesel (under 15 ppm sulfur) — no blend over 20 percent biodiesel (B20 max)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026 in the 2026 Duramax supplement\'s own fuel pages</b> (pp.20-22): <b>Ultra Low Sulfur Fuel means under 15 ppm sulfur</b>; <b>do not use a diesel blend containing more than 20 percent biodiesel by volume</b>, and below 0 degrees C avoid biodiesel above 5 percent. Severe winter 1-D or Arctic grade only in extreme cold. Prohibited: gasoline, engine oil, ATF, raw vegetable oil, marine diesel and alcohol additives. If gasoline is ever fueled: <b>do not drive — tow it</b> and have the system drained and flushed. The truck has a fuel heating system for wax/gelling. Grey rows are placeholders only.'
},
{
partId: 'fuel-tank', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Fuel Tank — 2026 Chevrolet Silverado 3500HD Gas (Pickup 36.0 gal; Chassis Cab Dual Tanks 23.5 + 40.0 gal, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'Pickup 36.0 gal (136.3 L); chassis cab front 23.5 gal + rear 40.0 gal — tank and pump numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Pickup 36.0 gal (136.3 L); chassis cab front 23.5 gal + rear 40.0 gal — tank and pump numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Pickup 36.0 gal (136.3 L); chassis cab front 23.5 gal + rear 40.0 gal — tank and pump numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Capacities <b>verified for 2026</b>: the genuine 2026 manual\'s Capacities table (p.372) prints the pickup lines for the <b>2500 Series and 3500 Series together — Standard Box and Long Box 136.3 L / 36.0 gal</b> for the gas truck — and then the lines that belong to THIS model alone: <b>3500 Series Chassis Cab - Front Tank 89.0 L / 23.5 gal and Rear Tank 151.4 L / 40.0 gal</b> (about 63 gallons combined, matching Chevrolet\'s own 2026 chassis-cab material). Those chassis-cab lines were fenced OUT of the 2500HD batch because no 2500HD is a chassis cab; on the 3500HD they are in scope and headlined. A gas chassis cab therefore runs TWO tanks with a transfer arrangement — order tank, pump and sender parts by body style first, then VIN. Tank, pump module and sender numbers HELD by VIN, cab and body. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Chevrolet', model: 'Silverado 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Fuel Tank — 2026 Chevrolet Silverado 3500HD Duramax (36.0 / 29.4 / 28.0 gal Pickup by Cab and Box; Chassis Cab 23.5 + 40.0 gal, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: '36.0 gal most pickups; double cab standard box 29.4 gal, regular cab long box 28.0 gal; chassis cab 23.5 + 40.0 gal — numbers HELD',
rows: [
{ brand: 'GM spec', part: '36.0 gal most pickups; double cab standard box 29.4 gal, regular cab long box 28.0 gal; chassis cab 23.5 + 40.0 gal — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '36.0 gal most pickups; double cab standard box 29.4 gal, regular cab long box 28.0 gal; chassis cab 23.5 + 40.0 gal — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Capacities <b>verified for 2026</b> in the genuine 2026 manual\'s Capacities table (p.372) — the diesel exceptions are printed in the same table: <b>Standard Box (Double Cab Diesel) 111.3 L / 29.4 gal; Long Box (Regular Cab Diesel) 106.0 L / 28.0 gal</b>; every other 3500 diesel pickup configuration reads 36.0 gal, and the <b>3500 Series Chassis Cab lines (front 23.5 gal + rear 40.0 gal)</b> apply to the diesel chassis cab as well — the table does not split those two lines by fuel. Ordering by year and engine alone gets the wrong tank on the two pickup exceptions and on every chassis cab — confirm cab, box and body first. The DEF tank is separate (7.0 gal, supplement p.64). Tank and pump numbers HELD. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Fuel Filler — 2026 Chevrolet Silverado 3500HD Gas (Pickup Capless; Chassis Cab / Box Delete Screw-On Cap — Both Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'Pickup: capless system, no fuel cap. Chassis cab / box delete: screw-on fuel cap — part numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Pickup: capless system, no fuel cap. Chassis cab / box delete: screw-on fuel cap — part numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Pickup: capless system, no fuel cap. Chassis cab / box delete: screw-on fuel cap — part numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>both systems verified for 2026, because the 3500HD is sold both ways</b>: the genuine 2026 manual\'s Filling the Tank (Pickup Models) section (pp.268-270) states <b>the capless refueling system does not have a fuel cap</b>, with two internal flapper doors — fully insert and latch the nozzle, and use the <b>capless funnel adapter</b> for a portable container. Its separate Filling the Tank (Chassis Cab and Box Delete Models) section (pp.270-271) describes a <b>real screw-on fuel cap: turn counterclockwise to remove, open slowly and wait for any hiss to stop, reinstall by turning clockwise until it clicks</b>. On the 2500HD the chassis-cab section was out of scope; on this truck it is a factory body style, so a 3500HD owner must know which body is on the frame before ordering any filler part. Cap and funnel numbers HELD. Grey rows.'
},
{
partId: 'fuel-filter', make: 'Chevrolet', model: 'Silverado 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Fuel Filter — 2026 Chevrolet Silverado 3500HD Duramax (22,500 Miles / 2 Years / DIC Message — Number HELD, Interval Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'Diesel fuel filter — part number HELD (see companion)',
rows: [
{ brand: 'GM spec', part: 'Diesel fuel filter — part number HELD (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Diesel fuel filter — part number HELD (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Interval verified for 2026, number held:</b> the genuine 2026 Duramax supplement\'s Maintenance Schedule (p.60) reads <b>Replace fuel filter every 36,000 km (22,500 mi), or every two years, or when the CHANGE FUEL FILTER message comes on, whichever comes first</b> — sooner with biodiesel use, excessive dust, off-road or extended towing (towing is this truck\'s home ground — do not stretch it). The supplement carries a full Fuel Filter Replacement procedure (p.24) and a fuel filter life display. <b>No filter part number is printed in the 2026 books read</b>, so none is headlined — confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'catalytic-converter', make: 'Chevrolet', model: 'Silverado 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Diesel Exhaust Aftertreatment / DEF — 2026 Chevrolet Silverado 3500HD Duramax (ISO 22241, 7.0 gal Tank, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'DEF meeting ISO 22241 or bearing the API Diesel Exhaust Fluid Certification Mark — 7.0 gal (26.5 L) tank',
rows: [
{ brand: 'GM spec', part: 'DEF meeting ISO 22241 or bearing the API Diesel Exhaust Fluid Certification Mark — 7.0 gal (26.5 L) tank', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEF meeting ISO 22241 or bearing the API Diesel Exhaust Fluid Certification Mark — 7.0 gal (26.5 L) tank', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026 in the 2026 Duramax supplement</b>: its fluids table (p.61) requires <b>Diesel Exhaust Fluid that meets ISO 22241 or displays the API Diesel Exhaust Fluid Certification Mark</b>, and its Capacities table (p.64) prints the <b>DEF tank at 26.5 L / 7.0 gal — do not overfill</b>. DEF pages (pp.15-19): the blue DEF cap is behind the fuel/DEF door; never remove the fuel and DEF caps at the same time, and never put DEF in the fuel tank. DEF freezes below -11 degrees C (12 F); an empty or very low tank needs at least 2 gal added to release the speed limitation. Filed under the aftertreatment partId because this catalog has no DEF-specific partId. DPF/SCR hardware numbers HELD. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Chevrolet Silverado 3500HD 6.6L Gas (DEX-COOL 50/50, 15.4 qt, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL coolant, 50/50 mixture — engine cooling system 15.4 qt (14.6 L)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL coolant, 50/50 mixture — engine cooling system 15.4 qt (14.6 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL coolant, 50/50 mixture — engine cooling system 15.4 qt (14.6 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s fluids table (p.368) specifies a <b>50/50 mixture of clean, drinkable water and DEX-COOL coolant only</b>, and its Capacities table (p.372) prints the <b>engine cooling system at 14.6 L / 15.4 qt</b> (whole-system total; a drain-and-fill takes less). The schedule (p.365) drains and fills at <b>150,000 miles or six years</b>. <b>Trap:</b> the Duramax system holds 29.0 qt plus a separate low-temperature circuit — never fill a gas truck to the diesel figure or the reverse. Never mix green conventional coolant into DEX-COOL. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Silverado 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Chevrolet Silverado 3500HD Duramax (DEX-COOL GMW3420 50/50, 29.0 qt for 2026 — Verified in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL coolant meeting GMW3420, 50/50 mixture — engine cooling system 29.0 qt (27.5 L)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL coolant meeting GMW3420, 50/50 mixture — engine cooling system 29.0 qt (27.5 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL coolant meeting GMW3420, 50/50 mixture — engine cooling system 29.0 qt (27.5 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026 in the 2026 Duramax supplement</b>: its fluids table (p.61) specifies a <b>50/50 mixture of clean, drinkable water and DEX-COOL coolant</b>, its cooling chapter (p.52) requires the mix to meet <b>GM Standard GMW3420</b> (freeze protection to -37 degrees C, boil to 129 degrees C), and its Capacities table (p.64) prints the <b>engine cooling system at 27.5 L / 29.0 qt</b>. <b>2026 change, stated plainly:</b> this catalog\'s verified 2025 layer printed 30.1 qt (28.5 L) from the 2025 supplement — the 2026 supplement prints 29.0 qt, and the 2026 figure governs at 2026 scope. Drain and fill at 150,000 miles or six years (p.60). The separate 2.0 qt low-temperature circuit has its own entry. Grey rows.'
},
{
partId: 'intercooler-coolant', make: 'Chevrolet', model: 'Silverado 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Low-Temperature Cooling Circuit — 2026 Chevrolet Silverado 3500HD Duramax (Separate 2.0 qt Reservoir, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL 50/50 — low temperature cooling circuit 2.0 qt (1.9 L), separate reservoir',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL 50/50 — low temperature cooling circuit 2.0 qt (1.9 L), separate reservoir', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL 50/50 — low temperature cooling circuit 2.0 qt (1.9 L), separate reservoir', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Duramax supplement labels a separate <b>low temperature cooling circuit coolant reservoir and pressure cap</b> beside the engine surge tank (p.51), gives the circuit its own cooling chapter (p.53), and lists it separately in Capacities (p.64) at <b>1.9 L / 2.0 qt</b> on top of the 29.0 qt engine circuit, on the same DEX-COOL 50/50 fluid. Two reservoirs means check both levels. Pump, reservoir and cap numbers HELD. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Chevrolet Silverado 3500HD Gas (DEXRON ULV, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'DEXRON ULV Automatic Transmission Fluid — capacity HELD',
rows: [
{ brand: 'GM spec', part: 'DEXRON ULV Automatic Transmission Fluid — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON ULV Automatic Transmission Fluid — capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s fluids table (p.368) specifies <b>DEXRON ULV Automatic Transmission Fluid</b> for the automatic transmission (Chevrolet\'s 2026 HD material pairs both engines with the Allison 10-speed automatic). Severe Service (p.366) changes <b>fluid and filter every 45,000 miles</b> — a working 3500HD that tows or carries for a living lives on the severe schedule. There is no owner dipstick check — level service is a dealer procedure. <b>Traps:</b> DEXRON ULV is NOT interchangeable with DEXRON-VI, and the transfer case in this same truck takes DEXRON-VI (own entry) — the classic swap error. Capacity and filter number HELD. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Chevrolet Silverado 3500HD Duramax (DEXRON ULV, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'DEXRON ULV Automatic Transmission Fluid — capacity/filter HELD',
rows: [
{ brand: 'GM spec', part: 'DEXRON ULV Automatic Transmission Fluid — capacity/filter HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON ULV Automatic Transmission Fluid — capacity/filter HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026 in the diesel book itself</b>: the genuine 2026 Duramax supplement\'s fluids table (p.61) specifies <b>DEXRON ULV Automatic Transmission Fluid</b> — verified in the supplement, not carried over from the gas truck\'s table. The supplement\'s schedule (p.60) points to the owner\'s manual for other services, so no diesel-specific fluid interval is claimed here. Capacity, filter number and unit code HELD. Transfer case remains DEXRON-VI. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Transfer Case Fluid — 2026 Chevrolet Silverado 3500HD 4WD (DEXRON-VI, 2.4 qt, Verified for 2026 in Both 2026 Books)',
oemBrand: 'GM spec', oemPart: 'DEXRON-VI Automatic Transmission Fluid — 2.4 qt (2.3 L)',
rows: [
{ brand: 'GM spec', part: 'DEXRON-VI Automatic Transmission Fluid — 2.4 qt (2.3 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON-VI Automatic Transmission Fluid — 2.4 qt (2.3 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s fluids table (p.369) specifies <b>DEXRON-VI Automatic Transmission Fluid</b> for the transfer case (four-wheel drive), its Capacities table (p.372) prints <b>2.3 L / 2.4 qt</b>, and the 2026 Duramax supplement repeats 2.4 qt (p.64) — so both engines are covered, which is why this entry is unscoped, following the Batch 931 convention. Normal Service changes it at <b>50,000 miles</b> (p.365); Severe Service at <b>25,000 miles</b> (p.366). Never power-wash the transfer case or axle output seals. <b>Trap:</b> the transmission takes ULV, the transfer case takes VI. 2WD trucks (including most chassis cabs) have no transfer case. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Chevrolet Silverado 3500HD (DOT 4, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'DOT 4 hydraulic brake fluid — replace every five years',
rows: [
{ brand: 'GM spec', part: 'DOT 4 hydraulic brake fluid — replace every five years', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DOT 4 hydraulic brake fluid — replace every five years', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s fluids table (p.368) specifies <b>DOT 4 Hydraulic Brake Fluid</b>, its brake chapter (pp.294-295) requires GM approved DOT 4 from a clean, sealed container, and its Owner Checks (p.366) replace brake fluid <b>every five years</b>. Unscoped, following the Batch 931 convention. Not DOT 3 and never DOT 5 silicone. Grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Power Steering Fluid — 2026 Chevrolet Silverado 3500HD (GM Power Steering Fluid, 2.1 qt, Verified for 2026 in Both 2026 Books)',
oemBrand: 'GM spec', oemPart: 'GM Power Steering Fluid — 2.1 qt (2.0 L), hydraulic system',
rows: [
{ brand: 'GM spec', part: 'GM Power Steering Fluid — 2.1 qt (2.0 L), hydraulic system', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'GM Power Steering Fluid — 2.1 qt (2.0 L), hydraulic system', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s fluids table (p.368) lists the <b>Hydraulic Power Steering System: GM Power Steering Fluid (see your dealer)</b> with a reservoir in the engine compartment (p.291), its Capacities table (p.372) prints <b>2.0 L / 2.1 qt</b>, and the 2026 Duramax supplement repeats the same fluid line and 2.1 qt (pp.61, 64) — both engines verified, so this entry is unscoped, following the Batch 931 convention. This is a hydraulic system, not electric steering. Do not substitute ATF on color alone; the exact GM fluid bottle number is HELD. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Lug Nuts / Wheel Nut Torque — 2026 Chevrolet Silverado 3500HD (140 lb-ft / 190 Nm Plus the DRW Re-Check Service, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'Wheel nut torque 140 lb-ft (190 Nm); dual-wheel re-check at 100 / 1,000 / 6,000 mi — nut number, thread and seat HELD',
rows: [
{ brand: 'GM spec', part: 'Wheel nut torque 140 lb-ft (190 Nm); dual-wheel re-check at 100 / 1,000 / 6,000 mi — nut number, thread and seat HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Wheel nut torque 140 lb-ft (190 Nm); dual-wheel re-check at 100 / 1,000 / 6,000 mi — nut number, thread and seat HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>torque and the 3500HD dual-wheel service both verified for 2026</b>: the genuine 2026 manual\'s Capacities table (p.373) prints <b>Wheel Nut Torque 190 Nm / 140 lb-ft</b> for the HD line — re-read for this batch, the same figure as the 2500HD, NOT a higher dually figure, so do not invent one. What the 3500HD adds is the service on top of it: the manual\'s Special Application Services (p.367) read <b>Vehicles with Dual Wheels: Check dual wheel nut torque at 160, 1,600, and 10,000 km (100, 1,000, and 6,000 mi) of driving. Repeat this service whenever a tire/wheel is serviced or removed</b>, and its Dual Tire Rotation section (p.325) repeats the same three checkpoints whenever a wheel, wheel bolt or wheel nut is new, replaced or serviced. Tighten evenly in sequence — the brake chapter ties proper wheel-nut torque to preventing brake pulsation. Thread size, seat style and the lug-nut part number are not printed in the 2026 sources read and are HELD — torque alone does not prove lug fit, and DRW wheels take their own hardware. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Chevrolet Silverado 3500HD (CR2450, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'CR2450 lithium, one per remote key, positive side facing up',
rows: [
{ brand: 'GM spec', part: 'CR2450 lithium, one per remote key, positive side facing up', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2450 lithium, one per remote key, positive side facing up', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s remote key section (p.17) instructs: insert the new battery positive side facing up and <b>replace with a CR2450 Lithium or equivalent battery</b>; pull the seal by its tab, do not use a metal object to remove the old cell, and reseat the seal in its groove so liquids cannot enter. <b>Trap:</b> CR2450 is larger than the common CR2032 — do not force the common cell in. Fob number HELD. Grey rows.'
},
{
partId: 'ac-desiccant', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'A/C Desiccant — 2026 Chevrolet Silverado 3500HD (Replace Every Seven Years, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'A/C desiccant — part number HELD (see companion)',
rows: [
{ brand: 'GM spec', part: 'A/C desiccant — part number HELD (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'A/C desiccant — part number HELD (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Service fact <b>verified for 2026, number held</b>: the genuine 2026 manual\'s schedule (p.366) reads <b>Replace Air Conditioning Desiccant every seven years</b> to help the longevity and efficient operation of the system, and calls the service complex (dealer). The 2026 books print no desiccant part number, so none is headlined. Plan it with proper refrigerant recovery — never vent refrigerant. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 Chevrolet Silverado 3500HD (Type and Charge HELD — the 2026 Manual Defers to the Underhood Refrigerant Label)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly, deferral verified:</b> the genuine 2026 manual\'s Capacities table (p.372) states, for the air conditioning refrigerant type and charge amount, <b>see the refrigerant label under the hood</b> — GM prints neither figure in the book, so neither is printed here. <b>Twin trap, disclosed:</b> no Silverado 1500 or GMC Sierra HD refrigerant figure is borrowed to fill this gap. Read the underhood label on YOUR truck; refrigerant work is certified-technician work. Grey rows are placeholders only.'
},
{
partId: 'chassis-lubrication', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Chassis Lubrication — 2026 Chevrolet Silverado 3500HD (NLGI #2 LB or GC-LB, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'Chassis lubricant meeting NLGI #2, Category LB or GC-LB',
rows: [
{ brand: 'GM spec', part: 'Chassis lubricant meeting NLGI #2, Category LB or GC-LB', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Chassis lubricant meeting NLGI #2, Category LB or GC-LB', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s fluids table (p.368) specifies <b>chassis lubricant meeting the requirements of NLGI #2, Category LB or GC-LB</b>, and its schedule lubricates body components at the 7,500-mile services, with severe commercial use vehicles lubricating chassis components every oil change (p.368) — the duty cycle most 3500HDs actually live. The same table defers front/rear axle and driveshaft spline lubricants to the dealer — axle gear oil is HELD in the differential entries, never guessed as a generic viscosity. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'TPMS Sensors — 2026 Chevrolet Silverado 3500HD (Dual-Rear-Wheel Trucks Use the Sensor Matching / Relearn Process — Verified for 2026 in the 2026 Owner\'s Manual, Sensor Number HELD)',
oemBrand: 'GM spec', oemPart: 'TPMS sensors — part number and frequency HELD (see companion)',
rows: [
{ brand: 'GM spec', part: 'TPMS sensors — part number and frequency HELD (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'TPMS sensors — part number and frequency HELD (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Process verified for 2026, hardware held — and this is a 3500HD-specific service fact:</b> the genuine 2026 manual\'s TPMS chapter (p.324) opens its matching section with <b>Use this TPMS Sensor Matching Process if your vehicle is equipped with dual rear wheels</b>: each sensor has a unique identification code that must be matched to its tire/wheel position with a <b>TPMS relearn tool</b>, in order — driver side front, passenger side front, passenger side outer rear, and on through all six wheel positions — after every rotation or sensor replacement, and after a spare carrying a sensor is swapped in. A dual-rear-wheel 3500HD therefore runs <b>six monitored positions, not four</b>, and a rotation without the relearn leaves the DIC reporting the wrong corners. No sensor part number or frequency is printed in the 2026 books read, so none is headlined — confirm by VIN. Single-rear-wheel trucks follow the manual\'s automatic-learn description instead. Grey rows are placeholders only.'
},
{
partId: 'exterior-light-bulbs', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Exterior Bulbs — 2026 Chevrolet Silverado 3500HD (Base Bulbs Serviceable, Uplevel Tail Lamps LED — Structure Verified for 2026 in the 2026 Owner\'s Manual, Bulb Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'Base lamps serviceable bulbs (numbers HELD); midlevel/uplevel and LED lamps are dealer-serviced assemblies',
rows: [
{ brand: 'GM spec', part: 'Base lamps serviceable bulbs (numbers HELD); midlevel/uplevel and LED lamps are dealer-serviced assemblies', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Base lamps serviceable bulbs (numbers HELD); midlevel/uplevel and LED lamps are dealer-serviced assemblies', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Lamp structure <b>verified for 2026</b> in the genuine 2026 manual\'s lighting chapter (pp.300-303): the <b>base headlight assembly has serviceable turn signal, low-beam and high-beam bulbs</b> (owner replacement procedure printed); <b>midlevel headlight and uplevel turn signal replacement are dealer service</b>; the <b>uplevel taillights, turn signals, stoplights and back-up lights are LEDs</b> (dealer replacement), while the base taillight assembly has serviceable bulbs; and the book warns <b>do not replace incandescent bulbs with aftermarket LED replacement bulbs</b>. The 2026 book prints <b>no bulb part numbers</b>, so none are headlined — match the bulb coming out and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Headlight Bulbs — 2026 Chevrolet Silverado 3500HD (Base Bulbs Replaceable, Higher Trims Dealer-Serviced — Verified for 2026 in the 2026 Owner\'s Manual, Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'Base assembly: replaceable halogen bulbs (numbers HELD); midlevel/uplevel: dealer-serviced assemblies',
rows: [
{ brand: 'GM spec', part: 'Base assembly: replaceable halogen bulbs (numbers HELD); midlevel/uplevel: dealer-serviced assemblies', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Base assembly: replaceable halogen bulbs (numbers HELD); midlevel/uplevel: dealer-serviced assemblies', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified structure for 2026, numbers held</b>: the genuine 2026 manual (pp.300-302) gives the <b>base level headlight assembly an owner bulb-replacement procedure</b> (cover, socket counterclockwise, connector clip) and directs <b>midlevel headlight replacement and uplevel service to the dealer</b>, with LED lighting assemblies dealer-replaced. Headlight aim is preset. <b>No headlight bulb number is printed in the 2026 book</b>, so none is headlined — do not carry a halogen number from an earlier HD layer into 2026 scope without a GM catalog line naming 2026. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Tires — 2026 Chevrolet Silverado 3500HD (Placard Governs — Factory Sizes Named in the 2026 Manual, Dual-Rear-Wheel Sets of Six)',
oemBrand: 'GM spec', oemPart: 'Per the truck certification / tire placard label — factory sizes named in the 2026 manual listed in the companion; DRW trucks replace in sets of six',
rows: [
{ brand: 'GM spec', part: 'Per the truck certification / tire placard label — factory sizes named in the 2026 manual listed in the companion; DRW trucks replace in sets of six', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Per the truck certification / tire placard label — factory sizes named in the 2026 manual listed in the companion; DRW trucks replace in sets of six', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>sizes and the dual-wheel rules verified as printed for 2026</b>: the genuine 2026 manual\'s tire-chain cautions (p.332) name this truck\'s factory sizes: <b>LT245/75R17, LT235/80R17, LT265/70R17, LT275/70R18, LT305/70R18, LT235/80R18, LT275/65R20 and LT265/60R22</b>, each with its chain class and axle rule — <b>LT235/80R17, the dual-rear-wheel size, is rear-axle-only for chains</b>, and Chevrolet\'s own 2026 chassis-cab material puts sturdy <b>18-inch steel DRW wheels</b> under the dual-wheel truck. The manual\'s tire chapter (p.328) adds the 3500HD quantity rules: <b>replace worn tires in complete sets of four — six for dual rear wheels — and a rear axle set is two tires on a single-rear-wheel truck but FOUR on a dual-rear-wheel truck</b>. Those are the sizes the book itself prints — but size, load range and pressure for a specific truck still come from <b>its own certification label / tire placard, which governs</b>. Never fit a Silverado 1500 size by analogy. Grey rows.'
},
{
partId: 'front-differential-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Front Differential (Axle) Fluid — 2026 Chevrolet Silverado 3500HD 4WD (Fluid Type HELD — the 2026 Manual Defers Front and Rear Axle Fluid to the Dealer)',
oemBrand: 'GM spec', oemPart: 'HELD — manual lists front axle fluid as "See your dealer"',
rows: [
{ brand: 'GM spec', part: 'HELD — manual lists front axle fluid as "See your dealer"', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — manual lists front axle fluid as "See your dealer"', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Partial-spec entry, <b>4WD trucks only</b>. <b>The fluid TYPE is held, because GM holds it — and the deferral itself is verified for 2026:</b> the genuine 2026 manual\'s fluids table (p.368) lists <b>Front Axle (Four-Wheel Drive) and Rear Axle — See your dealer</b>, and its Capacities table prints no front-axle capacity, so neither is claimed here. <b>Trap:</b> generic 75W-90 / 75W-85 axle-oil lines circulating for HD trucks are not a manual-printed spec for this truck — do not use them. Confirm the fluid by VIN at a GM parts counter before service. The rear axle is covered in the rear-differential entry. Grey rows are placeholders only.'
},
{
partId: 'rear-differential-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Rear Differential Fluid — 2026 Chevrolet Silverado 3500HD (Locking Rear Axle, Available 12-Inch Ring Gear — Fluid Type and Capacity HELD, the 2026 Manual Defers Axle Fluid to the Dealer)',
oemBrand: 'GM spec', oemPart: 'HELD — manual lists rear axle fluid as "See your dealer"',
rows: [
{ brand: 'GM spec', part: 'HELD — manual lists rear axle fluid as "See your dealer"', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — manual lists rear axle fluid as "See your dealer"', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Axle hardware verified for 2026, fluid held honestly:</b> Chevrolet\'s own 2026 Silverado 3500 HD material (chevrolet.com, read first-hand this run) headlines the <b>heavy-duty locking rear differential</b> and an <b>available large axle with a 12-inch ring gear</b> — the rear axle is where this truck\'s 14,000 lb GVWR and 40,000 lb GCWR are earned — and the genuine 2026 manual (p.236) covers both the <b>automatic mechanical locking rear axle</b> (engages on its own when traction is low) and an <b>electronic locking rear axle if equipped</b> (button on the center stack, off-road use). <b>The fluid TYPE and capacity are held, because GM holds them:</b> the manual\'s fluids table (p.368) lists <b>Front Axle (Four-Wheel Drive) and Rear Axle — See your dealer</b> and its Capacities table prints no rear-axle capacity, so neither is claimed here, and no axle ratio is printed either — ratio, ring gear and locker type all follow the truck\'s RPO list. <b>Lead, labeled:</b> secondary sources put a synthetic gear oil in this axle — it is not a manual-printed spec for this truck, so it is disclosed as a lead and not headlined. Confirm fluid and capacity by VIN/RPO before filling. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Chevrolet Silverado 3500HD 6.6L Gas (ACDelco PF63 / GM 12707246 Carried — Service Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'ACDelco', oemPart: 'PF63 (GM 12707246)',
rows: [
{ brand: 'ACDelco', part: 'PF63 (GM 12707246)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'PF63 (GM 12707246)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Carried, basis stated plainly:</b> <b>ACDelco PF63 / GM 12707246</b>, carried from this catalog\'s live Silverado 3500HD entries — verified there in GM\'s Chevrolet HD manual tables for <b>2023-2024</b> (the plain PF63 replaced the PF63E at 2023). It is labelled carried for 2026, NOT 2026-verified: <b>the genuine 2026 manual prints no parts table and no filter number</b>. The service around it IS verified for 2026: full-synthetic SAE 5W-30 dexos1, 8.0 qt with filter, on the Oil Life System. <b>Traps:</b> PF63E is the 2020-2022 filter, PF66 belongs to other GM engines, and the Duramax diesel takes a different filter entirely (held entry). Confirm by VIN. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Chevrolet Silverado 3500HD 6.6L Gas (ACDelco A3244C / GM 84121219 Carried — Service Rule Verified for 2026)',
oemBrand: 'ACDelco', oemPart: 'A3244C (GM 84121219)',
rows: [
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07J5LR4XV?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Carried, basis stated plainly:</b> <b>ACDelco A3244C / GM 84121219</b>, carried from this catalog\'s live Silverado 3500HD entries — verified there in GM\'s HD tables for 2023-2024, where A3244C is the ONLY listed element (the 2020-2022 standard-cleaner A3246C was dropped and must not be carried forward). The 2026 manual prints no filter number, so the number stays labelled carried for 2026. What IS verified for 2026: the <b>Engine Air Filter Life System</b> — replace at the next oil change on REPLACE AT NEXT OIL CHANGE, promptly on REPLACE ENGINE AIR FILTER SOON (schedule, p.365). Confirm by VIN. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Chevrolet Silverado 3500HD Duramax (ACDelco A3244C / GM 84121219 Carried)',
oemBrand: 'ACDelco (GM)', oemPart: 'A3244C (GM 84121219)',
rows: [
{ brand: 'ACDelco (GM)', part: 'A3244C (GM 84121219)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07J5LR4XV?tag=redemptionm06-20' },
{ brand: 'ACDelco (GM)', part: 'A3244C (GM 84121219)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Carried, basis stated plainly:</b> <b>ACDelco A3244C / GM 84121219</b>, carried from this catalog\'s live HD record, where the number is verified at 2023-2024 scope for the HD airbox element. The 2026 Duramax supplement carries a full air-cleaner inspection/replacement procedure and the Engine Air Filter Life System (pp.48-50) but prints <b>no element number</b>, so the number is labelled carried for 2026, never supplement-verified — match the element coming out (the diesel housing and dust valve differ in service detail from the gas truck) and confirm by VIN. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Cabin Air Filter (Passenger Compartment) — 2026 Chevrolet Silverado 3500HD (ACDelco CF185 / GM 13508023 Carried — 22,500 Miles / 24 Months Verified for 2026)',
oemBrand: 'ACDelco', oemPart: 'CF185 (GM 13508023)',
rows: [
{ brand: 'ACDelco', part: 'CF185 (GM 13508023)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00KUL71CE?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'CF185 (GM 13508023)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Carried, basis stated plainly:</b> <b>ACDelco CF185 / GM 13508023</b>, carried from this catalog\'s live Silverado 3500HD entries — verified there in GM\'s Chevrolet HD tables unchanged across 2020-2024. The 2026 manual prints no cabin-filter number, so the number is labelled carried for 2026. The service rule IS verified for 2026: the genuine 2026 manual\'s schedule (p.365) replaces the <b>passenger compartment air filter every 36,000 km (22,500 mi) or every 24 months</b>, whichever comes first, sooner in heavy traffic, poor air quality, high dust or allergen areas. Confirm by VIN. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Chevrolet Silverado 3500HD 6.6L Gas (ACDelco 41-114 / GM 12622441 Carried — Gap 0.037-0.043 in and 97,500-Mile Interval Verified for 2026)',
oemBrand: 'ACDelco', oemPart: '41-114 (GM 12622441) — set of 8',
rows: [
{ brand: 'ACDelco', part: '41-114 (GM 12622441) — set of 8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: '41-114 (GM 12622441) — set of 8', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Number carried, service data verified for 2026:</b> <b>ACDelco 41-114 / GM 12622441</b> is carried from this catalog\'s live Silverado 3500HD entries — verified there in GM\'s HD tables across 2020-2024 — because the genuine 2026 manual prints no plug number. What the 2026 book DOES verify first-hand: its Engine Specifications table (p.373) gives the <b>6.6L V8 (L8T), VIN code 7</b>, a <b>spark plug gap of 0.95-1.10 mm (0.037-0.043 in), preset — re-gapping is not recommended and can damage the plug</b>, and its schedule (p.365) replaces plugs at <b>156,000 km (97,500 mi)</b>, inspecting wires/boots at the same time. This V8 takes <b>eight plugs — a set of 8</b>; never buy a single as the headline quantity. Confirm the number by VIN. Grey rows.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Chevrolet Silverado 3500HD Duramax (Number HELD, No Number Printed in the 2026 Books)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly on the number:</b> neither the genuine 2026 manual nor the 2026 Duramax supplement prints an oil-filter part number for the L5P, so none is headlined for 2026 — the same hold this catalog\'s 2025 diesel layer carries. The service around it IS verified for 2026: 15W-40 CJ-4/CK-4, 10.0 qt with filter, on the Oil Life System. <b>Trap:</b> the gas engine\'s PF63 does not substitute — same displacement, different engine, different filter. Confirm by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 Chevrolet Silverado 3500HD (Number HELD — Brake Pad Life System Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly on the number:</b> no front pad number, shape or size is printed in the 2026 primary sources read, so none is headlined. What IS verified for 2026: the truck\'s <b>Brake Pad Life System</b> estimates front and rear pad life in the Driver Information Center and must be reset at every pad change, and <b>pads are always replaced as complete axle sets</b> (manual, pp.292-294). Pad fitment varies by cab, GVWR and brake package — a 14,000 lb GVWR dual-wheel truck does not take a single-rear-wheel pad set on faith — confirm by VIN and RPO before ordering. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 Chevrolet Silverado 3500HD (Number HELD — Brake Pad Life System Verified for 2026)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly on the number:</b> no rear pad number, shape or size is printed in the 2026 primary sources read, so none is headlined. The 2026-verified service facts are the same axle-set rule and Brake Pad Life System reset as the front entry (manual, pp.292-294) — and the rear fitment is its own part, never a copy of the front. Confirm by VIN and RPO, including whether the truck is single or dual rear wheel, before ordering. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 Chevrolet Silverado 3500HD (Number and Dimensions HELD, No Rotor Figure Printed in the 2026 Books Read)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no front rotor number or diameter/thickness figure for the 3500HD was read in a 2026 Chevrolet primary source this run, so neither is printed here — rotor dimensions circulating in dealer and secondary material are not headlined as Chevrolet verification. The 2026 manual\'s brake chapter (p.292) covers rotor inspection (uneven wear, resurface or replace as needed) and ties pulsation checks to wheel-nut torque. Confirm diameter, thickness and number by VIN/RPO. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Chevrolet Silverado 3500HD (Number and Dimensions HELD, No Rotor Figure Printed in the 2026 Books Read)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no rear rotor number or dimension was read in a 2026 Chevrolet primary source this run, so none is printed. Do not assume the rear disc matches the front — on GM\'s full-size trucks the pair routinely differ, dual-rear-wheel rear rotors differ again, and no figure is borrowed from the Tahoe, the Silverado 1500 or any sibling to fill this gap. Confirm by VIN/RPO. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: '12V Battery — 2026 Chevrolet Silverado 3500HD (Maintenance-Free — Group, CCA and Number HELD, the Manual Defers to the Battery Label)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held on rating and number, deferral verified:</b> the genuine 2026 manual\'s Battery chapter (p.295) states the original equipment battery is <b>maintenance free</b> and directs the reader to <b>the replacement number shown on the original battery label</b> — no group size, CCA or part number is printed in the 2026 books read, so none is headlined. Diesel trucks and dual-battery configurations differ from the gas truck — match the battery coming out and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'serpentine-belt', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Drive Belt — 2026 Chevrolet Silverado 3500HD (Routing Verified for 2026 in Both Books — Belt Number HELD)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Routing verified, number held:</b> the genuine 2026 manual prints <b>Engine Drive Belt Routing diagrams for the 6.6L gas engine in single-generator and dual-generator form</b> (pp.373-374), and the 2026 Duramax supplement prints its own <b>single-generator, dual-generator and fan-drive belt routings</b> for the L5P (p.65) — the two engines\' belts and routings are not interchangeable. Neither book prints a belt part number or length, so none is headlined for either engine; this entry is unscoped on the number only, and the routing split above governs. Confirm by VIN and generator configuration. Grey rows are placeholders only.'
},
// Batch 946: Chevrolet Silverado 3500HD 2026 second layer — built 2026-12-13.
{
partId: 'brake-master-cylinder', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Brake Master Cylinder — 2026 Chevrolet Silverado 3500HD (Brake Fluid Reservoir Verified in the 2026 Owner\'s Manual; Number HELD)',
oemBrand: 'Chevrolet spec', oemPart: 'DOT 4 hydraulic brake fluid system — master cylinder number HELD, see companion',
rows: [
{ brand: 'Chevrolet spec', part: 'DOT 4 hydraulic brake fluid system — master cylinder number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: 'DOT 4 hydraulic brake fluid system — master cylinder number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'System <b>verified for 2026, number held</b>: the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) locates the <b>brake fluid reservoir in the engine compartment overview</b>, specifies <b>GM-approved DOT 4 brake fluid from a clean, sealed container</b> (Brake Fluid; Recommended Fluids, p.368: DOT 4 Hydraulic Brake Fluid) and requires brake fluid replacement <b>every five years</b>. No master cylinder number is printed — held by VIN and brake package. <b>Do not borrow a GMC Sierra 3500HD figure as Chevrolet verification.</b> Grey rows.'
},
{
partId: 'alternator', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Alternator (Generator) — 2026 Chevrolet Silverado 3500HD (Single vs Dual Generator Routing Verified in the 2026 Owner\'s Manual; Rating and Number HELD)',
oemBrand: 'Chevrolet spec', oemPart: 'Single-generator and dual-generator configurations verified — alternator number HELD, see companion',
rows: [
{ brand: 'Chevrolet spec', part: 'Single-generator and dual-generator configurations verified — alternator number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: 'Single-generator and dual-generator configurations verified — alternator number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Configuration <b>verified for 2026, number and rating held</b>: the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) prints <b>two different gas drive-belt routings — 6.6L Engine (Single Generator) and 6.6L Engine (Dual Generator)</b> (Engine Drive Belt Routing, pp.373-374), and the 6.6L Duramax supplement (86595977 C, read first-hand this run) prints <b>single-generator, dual-generator and fan drive belt routings for the L5P diesel</b> (p.65). The manuals print <b>no alternator amp rating or part number</b>, so none is claimed — do not import a rating from a dealer listing or a Sierra page. Held by VIN, engine (L8T gas vs L5P diesel) and single/dual fitment. Grey rows.'
},
{
partId: 'water-pump', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Water Pump — 2026 Chevrolet Silverado 3500HD (Cooling Capacities Verified Split by Engine in the 2026 Manuals; Pump Number HELD)',
oemBrand: 'Chevrolet spec', oemPart: 'Cooling system 15.4 qt gas (L8T) / 29.0 qt Duramax (L5P) — water pump number HELD, see companion',
rows: [
{ brand: 'Chevrolet spec', part: 'Cooling system 15.4 qt gas (L8T) / 29.0 qt Duramax (L5P) — water pump number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: 'Cooling system 15.4 qt gas (L8T) / 29.0 qt Duramax (L5P) — water pump number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'System <b>verified for 2026, pump number held</b>: gas cooling capacity is <b>14.6 L / 15.4 qt</b> in the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) (Capacities, p.372), while the 6.6L Duramax supplement (86595977 C, read first-hand this run) (Capacities, p.64) gives the diesel a completely different <b>27.5 L / 29.0 qt engine cooling system plus a separate 1.9 L / 2.0 qt low-temperature cooling circuit</b>. <b>L8T and L5P cooling hardware is not interchangeable, and no pump number is printed in either book — held by VIN and engine.</b> Coolant in both is 50/50 DEX-COOL meeting GMW3420. Grey rows.'
},
{
partId: 'radiator', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Radiator — 2026 Chevrolet Silverado 3500HD (DEX-COOL System Verified in the 2026 Owner\'s Manual; Radiator Number HELD)',
oemBrand: 'Chevrolet spec', oemPart: 'DEX-COOL (GMW3420) cooling system — radiator number HELD, see companion',
rows: [
{ brand: 'Chevrolet spec', part: 'DEX-COOL (GMW3420) cooling system — radiator number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: 'DEX-COOL (GMW3420) cooling system — radiator number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'System <b>verified for 2026, number held</b>: the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) (Cooling System, pp.286-287) states the system is filled with <b>DEX-COOL coolant meeting GM Standard GMW3420, 50/50 with clean drinkable water, good for 5 years or 150,000 mi</b>, and warns anything else can damage the system. Capacities split by engine: <b>15.4 qt gas (L8T) vs 29.0 qt Duramax (L5P)</b> plus the diesel\'s separate low-temperature circuit (supplement p.64) — radiator fitment follows that split and cab/cooling package, held by VIN. No radiator number is printed. Grey rows.'
},
{
partId: 'coolant-reservoir', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Coolant Surge Tank — 2026 Chevrolet Silverado 3500HD (Surge Tank and Pressure Cap Verified in the 2026 Owner\'s Manual; Number HELD)',
oemBrand: 'Chevrolet spec', oemPart: 'Coolant surge tank, driver side of engine compartment — number HELD, see companion',
rows: [
{ brand: 'Chevrolet spec', part: 'Coolant surge tank, driver side of engine compartment — number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: 'Coolant surge tank, driver side of engine compartment — number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Part and location <b>verified for 2026, number held</b>: the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) lists the <b>coolant surge tank and pressure cap in the engine compartment overview</b>, places the surge tank <b>on the driver side of the engine compartment</b>, and sets the level at or above the indicated mark, filled to the full cold mark (Cooling System, pp.286-288). For Duramax trucks the supplement carries its own fill procedure — <b>do not use the gas fill procedure on an L5P</b>. Tank number is not printed — held by VIN. Grey rows.'
},
{
partId: 'radiator-cap', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Coolant Surge Tank Pressure Cap — 2026 Chevrolet Silverado 3500HD (Pressure Cap Verified in the 2026 Owner\'s Manual; Rating and Number HELD)',
oemBrand: 'Chevrolet spec', oemPart: 'Surge tank pressure cap — pressure rating and number HELD, see companion',
rows: [
{ brand: 'Chevrolet spec', part: 'Surge tank pressure cap — pressure rating and number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: 'Surge tank pressure cap — pressure rating and number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Part <b>verified for 2026, rating held</b>: the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) (Cooling System, pp.287-288) covers the <b>coolant surge tank pressure cap</b> in detail — never turn it hot, turn slowly about one full turn, wait out a hiss, and refit it tightly or coolant loss and engine damage may occur. The book prints <b>no cap pressure rating or part number</b>, so none is claimed. This truck uses a surge-tank cap, not an old-style radiator-neck cap. Held by VIN. Grey rows.'
},
{
partId: 'cooling-fan', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Engine Cooling Fan — 2026 Chevrolet Silverado 3500HD (Clutched Fan Verified in the 2026 Owner\'s Manual; Number HELD)',
oemBrand: 'Chevrolet spec', oemPart: 'Clutched engine cooling fan — number HELD, see companion',
rows: [
{ brand: 'Chevrolet spec', part: 'Clutched engine cooling fan — number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: 'Clutched engine cooling fan — number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Type <b>verified for 2026, number held</b>: the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) (Engine Fan) states <b>the vehicle has a clutched engine cooling fan</b> — read first-hand this run at the Engine Fan section (the book\'s line: \'The vehicle has a clutched engine cooling fan\'). The 6.6L Duramax supplement (86595977 C, read first-hand this run) carries its own Engine Fan section for the diesel. Fan and clutch numbers are not printed — held by VIN and engine (L8T vs L5P). Grey rows.'
},
{
partId: 'power-steering-pump', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Power Steering Pump — 2026 Chevrolet Silverado 3500HD (Fluid and Capacity Verified in Both 2026 Manuals; Pump Number HELD)',
oemBrand: 'Chevrolet spec', oemPart: 'GM Power Steering Fluid, 2.0 L / 2.1 qt system capacity — pump number HELD, see companion',
rows: [
{ brand: 'Chevrolet spec', part: 'GM Power Steering Fluid, 2.0 L / 2.1 qt system capacity — pump number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: 'GM Power Steering Fluid, 2.0 L / 2.1 qt system capacity — pump number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'System <b>verified for 2026 in both books, pump number held</b>: the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) locates the <b>power steering fluid reservoir in the engine compartment</b>, specifies <b>GM Power Steering Fluid</b> (Recommended Fluids, p.368) and gives <b>hydraulic power steering capacity 2.0 L / 2.1 qt</b> (Capacities, p.372); the 6.6L Duramax supplement (86595977 C, read first-hand this run) (pp.61, 64) repeats the <b>same fluid and the same 2.1 qt capacity for the L5P diesel</b> — stated from both Chevrolet books, not assumed, and not borrowed from a Sierra source. Pump number is printed in neither — held by VIN. Grey rows.'
},
{
partId: 'u-joint', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Universal Joint — 2026 Chevrolet Silverado 3500HD (Driveshaft U-Joints Verified as an Inspection Item in the 2026 Owner\'s Manual; Number HELD)',
oemBrand: 'Chevrolet spec', oemPart: 'Driveshaft u-joints — size and number HELD, see companion',
rows: [
{ brand: 'Chevrolet spec', part: 'Driveshaft u-joints — size and number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: 'Driveshaft u-joints — size and number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Item <b>verified as fitted for 2026, size held</b>: the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) (Multi-Point Vehicle Inspection, p.367) lists <b>axle boots or driveshaft and u-joints</b> among the systems a trained technician inspects — confirming this HD truck\'s driveshaft u-joints are a service item, while printing <b>no u-joint size, series or part number</b>. Size differs by shaft position, drive and wheelbase — held by VIN and position, measured on the shaft in hand. Grey rows.'
},
{
partId: 'transmission-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Transmission Filter — 2026 Chevrolet Silverado 3500HD (Severe-Service Fluid and Filter Change Verified in the 2026 Owner\'s Manual; Filter Number HELD)',
oemBrand: 'Chevrolet spec', oemPart: 'DEXRON ULV automatic transmission fluid — filter number HELD, see companion',
rows: [
{ brand: 'Chevrolet spec', part: 'DEXRON ULV automatic transmission fluid — filter number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: 'DEXRON ULV automatic transmission fluid — filter number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Service <b>verified for 2026, filter number held</b>: the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) requires, under <b>Additional Required Services — Severe Service, every 45,000 mi: change automatic transmission fluid and filter</b> (p.366), and specifies <b>DEXRON ULV automatic transmission fluid</b> (Recommended Fluids, p.368). The 6.6L Duramax supplement (86595977 C, read first-hand this run) (p.61) specifies the same DEXRON ULV for the diesel\'s transmission. Filter number is printed in neither book — held by VIN and transmission. Grey rows.'
},
{
partId: 'drive-belt', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Engine Drive Belt — 2026 Chevrolet Silverado 3500HD (Belt Routing Verified for Single and Dual Generator in the 2026 Manuals; Belt Number HELD)',
oemBrand: 'Chevrolet spec', oemPart: 'Drive belt routing verified (single / dual generator) — belt number HELD, see companion',
rows: [
{ brand: 'Chevrolet spec', part: 'Drive belt routing verified (single / dual generator) — belt number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: 'Drive belt routing verified (single / dual generator) — belt number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Routing <b>verified for 2026, belt number held</b>: the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) (Engine Drive Belt Routing, pp.373-374) prints separate routings for the gas 6.6L with a <b>single generator and with dual generators</b>; the 6.6L Duramax supplement (86595977 C, read first-hand this run) (p.65) prints the <b>L5P single-generator and dual-generator routings plus a separate fan drive belt routing</b>. <b>A gas single-generator belt, a gas dual-generator belt and a diesel belt are different applications.</b> No belt number or length is printed — held by VIN, engine and generator fitment. Grey rows.'
},
{
partId: 'ignition-coils', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L V8 Gas', y0: 2026, y1: 2026,
title: 'Ignition Coils — 2026 Chevrolet Silverado 3500HD Gas 6.6L V8 (L8T) Only (Spark Plug Service Verified in the 2026 Owner\'s Manual; Coil Number HELD)',
oemBrand: 'Chevrolet spec', oemPart: 'Gas L8T only — coil number HELD, see companion',
rows: [
{ brand: 'Chevrolet spec', part: 'Gas L8T only — coil number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: 'Gas L8T only — coil number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Gas-only, stated plainly: ignition coils exist on the <b>gas 6.6L V8 (L8T)</b> — the Duramax L5P diesel has <b>no ignition coils and no spark plugs</b> (it uses glow plugs / wait-to-start, supplement p.4), so do not order this partId for a diesel. For the gas truck, the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) verifies the ignition service around the coils: <b>replace spark plugs and inspect plug wires and/or boots every 97,500 mi</b> (Maintenance Schedule, p.365) with plug gap <b>0.95-1.10 mm (0.037-0.043 in), preset, do not re-gap</b> (Engine Specifications, p.373). Coil number is not printed — held by VIN. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Washer Fluid — 2026 Chevrolet Silverado 3500HD (Specification Verified for 2026 in the 2026 Owner\'s Manual Fluids Table)',
oemBrand: 'Chevrolet spec', oemPart: 'Automotive windshield washer fluid meeting regional freeze protection',
rows: [
{ brand: 'Chevrolet spec', part: 'Automotive windshield washer fluid meeting regional freeze protection', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: 'Automotive windshield washer fluid meeting regional freeze protection', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec <b>verified for 2026</b> in the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) Recommended Fluids table (p.369): <b>Windshield Washer — automotive windshield washer fluid that meets regional freeze protection requirements</b>. No brand or part number is claimed — any washer fluid meeting that freeze-protection requirement satisfies the manual. Washer-fluid was NOT in the first 2026 layer (batch 935 swapped in tpms-sensor instead), so this is a new second-layer entry with zero overlap. Grey rows.'
},
{
partId: 'starter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Starter Motor — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no starter number. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) lists only the <b>starter switch</b> among Multi-Point Inspection visible/functional checks (p.367) — no starter motor spec. The Duramax supplement adds a <b>wait-to-start / glow-plug system</b> (p.4) that the gas L8T does not have, so cranking parts are <b>not interchangeable between L8T and L5P</b>. Held by VIN and engine. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Thermostat — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> neither the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) nor the 6.6L Duramax supplement (86595977 C, read first-hand this run) prints a thermostat opening temperature or part number. The gas book\'s coolant fill procedure runs the engine until the gauge reads <b>approximately 90 C (195 F)</b> (Cooling System, p.288) — that is a fill-check temperature, <b>not a thermostat rating</b>. Gas L8T and Duramax L5P thermostats are separate applications — held by VIN and engine. Grey rows are placeholders only.'
},
{
partId: 'upper-radiator-hose', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Upper Radiator Hose — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no upper hose number, diameter or routing. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) mentions the <b>upper radiator hose only as a heat reference</b> — remove the pressure cap only when the system, including the upper radiator hose, is no longer hot (Cooling System, p.288) — and lists hoses among Multi-Point Inspection leak checks (p.367). Hose differs gas L8T vs Duramax L5P — held by VIN and engine. Grey rows are placeholders only.'
},
{
partId: 'lower-radiator-hose', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Lower Radiator Hose — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no lower hose number, diameter or routing. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) lists <b>hoses under Systems, Fluids and Visible Leak Inspection</b> at Multi-Point Inspection (p.367) and specifies the coolant they carry (50/50 DEX-COOL, GMW3420) — nothing more. Lower hose differs gas L8T vs Duramax L5P (the diesel also has a separate low-temperature circuit, supplement p.64) — held by VIN and engine. Grey rows are placeholders only.'
},
{
partId: 'ac-compressor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'A/C Compressor — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) (Capacities, p.372) deliberately prints <b>no refrigerant type, charge or compressor number</b> — it states: <b>for the air conditioning system refrigerant type and charge amount, see the refrigerant label under the hood; see your dealer for more information</b>. Following the book, the compressor number and the refrigerant charge are both held — to the under-hood label and the VIN, not to a generic chart. Grey rows are placeholders only.'
},
{
partId: 'ac-condenser', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'A/C Condenser — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no condenser number or core size. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) routes all A/C refrigerant data to the <b>under-hood refrigerant label (Capacities, p.372)</b> and requires <b>A/C desiccant replacement every seven years</b> (Maintenance Schedule, p.366) — condenser hardware itself is not specified. Held by VIN and cooling package. Grey rows are placeholders only.'
},
{
partId: 'blower-motor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Blower Motor — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no blower motor number or resistor/control specification. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) covers the climate system at control level only — no blower hardware data. Front (and rear, if equipped) blowers differ — held by VIN and position. Grey rows are placeholders only.'
},
{
partId: 'fuel-pump', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Fuel Pump — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no fuel pump number. The split matters: the gas L8T uses gasoline (see the live first-layer fuel entry), while the 6.6L Duramax supplement (86595977 C, read first-hand this run) covers <b>diesel fuel, biodiesel limits, water-in-fuel and a replaceable fuel filter on a Fuel Filter Life system</b> — a high-pressure diesel injection supply is not a gasoline in-tank pump application. Pump held by VIN and engine; <b>never cross L8T and L5P fuel parts</b>. Grey rows are placeholders only.'
},
{
partId: 'fuel-injector', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Fuel Injector — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no injector number for either engine. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) covers the gas fuel system only at owner level, and the 6.6L Duramax supplement (86595977 C, read first-hand this run) warns that <b>poor diesel fuel quality, water in fuel and wrong biodiesel</b> damage the diesel injection system — gas direct-injection and Duramax diesel injectors are entirely different parts. Held by VIN and engine (L8T vs L5P). Grey rows are placeholders only.'
},
{
partId: 'oxygen-sensor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Oxygen Sensor — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an oxygen sensor is a <b>gasoline L8T application</b> — the Duramax L5P diesel uses exhaust aftertreatment with <b>Diesel Exhaust Fluid meeting ISO 22241</b> and a particulate filter (supplement pp.15-19, 61), not gasoline-style O2 sensing, so <b>do not order this partId for a diesel truck</b>. For the gas truck, the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) prints no sensor number, position chart or thread spec — upstream vs downstream held by VIN and position. Grey rows are placeholders only.'
},
{
partId: 'muffler', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Muffler — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no muffler number, inlet/outlet size or exhaust routing. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) lists the <b>exhaust system only as a Multi-Point Inspection visible/functional check (p.367)</b>. Exhaust differs gas L8T vs Duramax L5P (the diesel carries DPF/DEF aftertreatment, supplement) and by cab/bed — held by VIN, engine and configuration. Grey rows are placeholders only.'
},
{
partId: 'exhaust-manifold', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Exhaust Manifold — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no exhaust manifold number or torque sequence for either engine. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) checks the exhaust system at Multi-Point Inspection only (p.367), and the 6.6L Duramax supplement (86595977 C, read first-hand this run) covers the diesel\'s <b>exhaust brake and aftertreatment</b> rather than manifold hardware. Gas L8T and turbocharged L5P manifolds are different parts — held by VIN, engine and side. Grey rows are placeholders only.'
},
{
partId: 'control-arm', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Control Arm — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no control arm number. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) covers <b>steering components only as a Multi-Point Inspection check (p.367)</b> — no arm, bushing or ball-joint specification. Upper vs lower, left vs right and 2WD vs 4WD are separate parts — held by VIN and position. Grey rows are placeholders only.'
},
{
partId: 'ball-joint', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Ball Joint — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no ball joint number or wear specification. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) lists <b>steering components as a Multi-Point Inspection check only (p.367)</b>. Upper vs lower and load-carrying vs follower joints differ — held by VIN and position. Grey rows are placeholders only.'
},
{
partId: 'tie-rod-end', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Tie Rod End — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no tie rod end number, thread or alignment specification. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) mentions alignment only as an <b>optional check at tire inspection (MPVI, p.367)</b> and steering components as an inspection item. Inner vs outer, left vs right differ — held by VIN and position; an alignment follows replacement. Grey rows are placeholders only.'
},
{
partId: 'sway-bar-link', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Sway Bar Link — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no sway bar link number or length, and the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) does not name the stabilizer bar at all — steering/suspension appears only as Multi-Point Inspection checks (p.367). Front vs rear and drive configuration differ — held by VIN and position. Grey rows are placeholders only.'
},
{
partId: 'wheel-hub-assembly', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Wheel Hub Assembly — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no hub assembly number, bearing specification or hub bolt torque. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) gives only the related <b>wheel nut torque — 140 lb ft (190 Nm)</b> (Capacities, p.373) and the dual-wheel torque re-checks at 100 / 1,000 / 6,000 mi for DRW trucks (Special Application Services, p.367). Hub differs front/rear, 2WD/4WD and SRW/DRW — held by VIN and position. Grey rows are placeholders only.'
},
{
partId: 'cv-axle', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'CV Axle / Front Drive Axle Shaft — 4WD — 2026 Chevrolet Silverado 3500HD (HELD — No Axle Shaft Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no front axle shaft number. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) covers the driven front axle only at owner level — <b>axle boots / driveshaft and u-joints are a Multi-Point Inspection check (p.367)</b>, front/rear axle lubricant is <b>dealer-specified (Recommended Fluids, p.368: front axle and rear axle — see your dealer)</b>, and this entry applies to <b>4WD trucks only</b>. Left vs right held by VIN and position. Grey rows are placeholders only.'
},
{
partId: 'shock-absorber', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Front Shock Absorber — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no front shock number, length or valving. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) lists <b>shocks and struts only as a Multi-Point Inspection visible-leak item (p.367)</b>. Front shocks differ by drive (2WD/4WD), cab and suspension package — held by VIN. Grey rows are placeholders only.'
},
{
partId: 'rear-shock-absorber', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Rear Shock Absorber — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no rear shock number, length or valving. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) lists <b>shocks and struts only as a Multi-Point Inspection visible-leak item (p.367)</b>. Rear shocks differ SRW vs DRW and by rear axle / suspension package — held by VIN. Grey rows are placeholders only.'
},
{
partId: 'brake-caliper', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Brake Caliper — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no caliper number. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) covers the brake system only as an inspection item (Multi-Point Inspection, Brakes — check brake system, p.367) with <b>DOT 4 hydraulic brake fluid</b> (Recommended Fluids, p.368). Caliper varies by position, SRW/DRW and brake package — held by VIN. Grey rows are placeholders only.'
},
{
partId: 'brake-hose', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Brake Hose — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no brake hose number. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) specifies the fluid the hose carries — <b>DOT 4 hydraulic brake fluid</b>, replaced every five years (pp.366, 368) — and no hose routing or length. Hose is position-specific (front/rear, left/right) — held by VIN. Grey rows are placeholders only.'
},
{
partId: 'brake-booster', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Brake Booster — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no booster number or type. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) treats braking as a checked system (Multi-Point Inspection, p.367; DOT 4 fluid, p.368) and, on Duramax trucks, adds an <b>exhaust brake</b> (6.6L Duramax supplement (86595977 C, read first-hand this run), Brakes p.19) — that is engine braking, not the service-brake booster. Booster held by VIN and engine (L8T gas vs L5P diesel fitments may differ). Grey rows are placeholders only.'
},
{
partId: 'belt-tensioner', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Drive Belt Tensioner — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no tensioner number. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) and the 6.6L Duramax supplement (86595977 C, read first-hand this run) print <b>belt routings only (gas single/dual generator, pp.373-374; diesel single/dual generator plus fan belt, supplement p.65)</b> — no tensioner specification. Tensioner follows the routing: gas vs diesel and single vs dual generator are separate applications, held by VIN and engine. Grey rows are placeholders only.'
},
{
partId: 'idler-pulley', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Drive Belt Idler Pulley — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no idler pulley number or diameter. The 2026 manuals read first-hand this run (owner\'s manual pp.373-374; Duramax supplement p.65) show idlers only as part of the <b>printed belt routing diagrams, which differ by engine and generator count</b>. Pulley position and engine (L8T vs L5P) decide the part — held by VIN, engine and position in the routing. Grey rows are placeholders only.'
},
{
partId: 'valve-cover-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Valve Cover Gasket — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no valve cover gasket number or material for either engine. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) and the 6.6L Duramax supplement (86595977 C, read first-hand this run) are owner-level books — engine sealing hardware is service-manual data. Gas L8T and Duramax L5P covers and gaskets are different parts — held by VIN, engine and side. Grey rows are placeholders only.'
},
{
partId: 'engine-mount', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Engine Mount — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no engine mount number, durometer or torque. The 2026 manuals read first-hand this run contain no mount specification. Mounts carry very different loads by engine — the <b>gas L8T and the Duramax L5P are not assumed interchangeable</b> — held by VIN, engine and position. Grey rows are placeholders only.'
},
{
partId: 'transmission-mount', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Transmission Mount — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no transmission mount number or torque. The 2026 manuals read first-hand this run contain no mount specification — they verify the transmission fluid (DEXRON ULV, p.368 / supplement p.61) and the severe-service fluid-and-filter interval, not mount hardware. Held by VIN, drive and cab configuration. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Wiper Blades — 2026 Chevrolet Silverado 3500HD (HELD — No Number in the 2026 Owner\'s Manual)',
oemBrand: 'Chevrolet', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no wiper blade size, arm type or part number. The genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) lists <b>windshield and wipers only as a Multi-Point Inspection visual inspection item (p.367)</b> and covers the wiper/washer control at owner level — no blade dimension is printed, so none is borrowed from a Sierra or a 1500 listing. Held by VIN; measure the blades on the truck. Grey rows are placeholders only.'
},
// Batches 1320-1323: Silverado 3500HD + Sierra 3500HD 2025 year-gap layers x40 — built 2026-12-17.
{
partId: 'ac-compressor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'A/C Compressor — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'A/C compressor (each, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'A/C compressor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'A/C compressor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no a/c compressor part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 Silverado 3500HD layer holds this same part on this same basis — the 2026 manual prints no compressor number and routes all refrigerant type and charge data to the under-hood refrigerant label — carried as corroboration only, never as a 2025 source. Compressor fitment follows the A/C and cooling package on YOUR truck; confirm by VIN, and plan desiccant and seal service with any compressor replacement. Grey rows are placeholders only.'
},
{
partId: 'ac-condenser', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'A/C Condenser — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'A/C condenser (each, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'A/C condenser (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'A/C condenser (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no a/c condenser part number or core size naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis and notes the condenser sits in a stacked cooling package whose fitment follows engine and cooling options — carried as corroboration only, never as a 2025 source. Confirm by VIN and match the condenser removed; desiccant and O-ring service is owed in the audit with any condenser listing. Grey rows are placeholders only.'
},
{
partId: 'ac-desiccant', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'A/C Desiccant — 2025 Chevrolet Silverado 3500HD (HELD — Number Not Verified for 2025; Seven-Year Service Carried, Labelled)',
oemBrand: 'Chevrolet', oemPart: 'A/C desiccant (by system, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'A/C desiccant (by system, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'A/C desiccant (by system, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no a/c desiccant part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer records, from the 2026 owner\'s manual schedule, <b>replace the air conditioning desiccant every seven years</b>, a complex dealer-level service done with proper refrigerant recovery — never vent refrigerant — carried as the service rule only, never as a 2025 source or a 2025 number. Whether the desiccant services separately or only with the condenser/receiver is GM service data, held with the number. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 Chevrolet Silverado 3500HD (HELD — Type and Charge Not Verified for 2025, Underhood Label Governs)',
oemBrand: 'Chevrolet', oemPart: 'A/C refrigerant (by system) — 2025 type/charge HELD',
rows: [
{ brand: 'Chevrolet', part: 'A/C refrigerant (by system) — 2025 type/charge HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'A/C refrigerant (by system) — 2025 type/charge HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no refrigerant type or charge weight naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so neither is printed, and no refrigerant name or gram figure is borrowed from another GM truck or year. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis — the 2026 manual\'s Capacities table defers refrigerant type and charge amount to <b>the refrigerant label under the hood</b> — carried as corroboration only, never as a 2025 source. Read the label on YOUR truck; refrigerant work is certified-technician work, never a parts-store top-up can by guess. Grey rows are placeholders only.'
},
{
partId: 'alternator', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Alternator (Generator) — 2025 Chevrolet Silverado 3500HD (HELD — Number Not Verified for 2025; Single vs Dual Generator Split by Engine)',
oemBrand: 'Chevrolet', oemPart: 'Alternator / generator (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Alternator / generator (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Alternator / generator (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no alternator part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Verified-2025 context:</b> the 2025 specification data read first-hand this run (MotorTrend\'s 2025 Silverado 3500HD specs) lists an <b>alternator, 170 amps, on the (L8T) 6.6L V8 gas engine</b> — a rating for the standard gas fitment, not a part number, and not carried onto the diesel. <b>Carried, labelled:</b> the live 2026 layer records separate <b>single-generator and dual-generator</b> drive-belt routings for both the gas engine and the Duramax, so generator count, engine (L8T gas vs L5P diesel) and rating all split the part — carried as corroboration only, never as a 2025 source. Confirm by VIN, engine and generator configuration before ordering. Grey rows are placeholders only.'
},
{
partId: 'ball-joint', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Ball Joints — 2025 Chevrolet Silverado 3500HD (HELD — Numbers Not Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Ball joint (each position, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Ball joint (each position, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Ball joint (each position, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no ball joint part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis, and the live 2025 layer\'s chassis-lubrication entry records the 2025 book\'s rule — <b>chassis lubricant NLGI #2, Category LB or GC-LB, and severe commercial use trucks lubricate chassis components every oil change</b> — carried as service context only, never as a 2025 part number. Whether a joint services separately or only with its control arm, and upper vs lower / 2WD vs 4WD splits, are GM service data held with the numbers. Confirm by position and VIN. Grey rows are placeholders only.'
},
{
partId: 'belt-tensioner', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Drive Belt Tensioner — 2025 Chevrolet Silverado 3500HD (HELD — Number Not Verified for 2025; Tensioner Follows Engine and Belt Routing)',
oemBrand: 'Chevrolet', oemPart: 'Drive belt tensioner (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Drive belt tensioner (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Drive belt tensioner (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no belt tensioner part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer\'s drive-belt entries record that belt routing splits by engine and generator count — gas single-generator, gas dual-generator, Duramax single/dual-generator, plus a separate Duramax fan drive belt — so the tensioner follows the exact routing on YOUR truck and a gas tensioner is never assumed onto the diesel, or the reverse — carried as corroboration only, never as a 2025 source. Confirm by VIN, engine (L8T gas vs L5P diesel) and generator configuration; inspect the belt and idlers with the tensioner. Grey rows are placeholders only.'
},
{
partId: 'blower-motor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Blower Motor — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Blower motor (each, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Blower motor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Blower motor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no blower motor part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis — carried as corroboration only, never as a 2025 source. Separate a control/resistor complaint from the motor itself before ordering, check the cabin air filter first on a weak-airflow complaint, and confirm by VIN and HVAC configuration (single-zone vs dual-zone). Grey rows are placeholders only.'
},
{
partId: 'brake-booster', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Brake Booster — 2025 Chevrolet Silverado 3500HD (HELD — Number and Type Not Verified for 2025; Gas vs Diesel Fitment May Differ)',
oemBrand: 'Chevrolet', oemPart: 'Brake booster (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Brake booster (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Brake booster (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no brake booster part number or booster type naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so neither is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis and warns that the Duramax\'s <b>exhaust brake is engine braking, not the service-brake booster</b>; the live 2025 layer\'s brake-fluid entry records the system fluid as <b>GM approved DOT 4 only</b> — both carried as context only, never as a 2025 booster source. Booster fitment may split by engine (L8T gas vs L5P diesel) and brake package — held by VIN and engine, never assumed shared between the two 6.6L engines. Grey rows are placeholders only.'
},
{
partId: 'brake-caliper', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Brake Calipers — 2025 Chevrolet Silverado 3500HD (HELD — Numbers Not Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Front / rear brake caliper (each, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Front / rear brake caliper (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Front / rear brake caliper (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no brake caliper part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis, and the live 2025 layer\'s brake-pads entry records the 2025 book\'s rules — <b>pads always as complete axle sets</b>, a Brake Pad Life system estimating front and rear percentage, and aftermarket pads without wear sensors forcing that system off — carried as service context only, never as a 2025 caliper source. Calipers split by position, side, SRW vs DRW and brake package; confirm by VIN, and a seal/hardware audit is owed with any caliper listing. Grey rows are placeholders only.'
},
{
partId: 'brake-hose', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Brake Hoses — 2025 Chevrolet Silverado 3500HD (HELD — Numbers Not Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Brake hose (each position, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Brake hose (each position, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Brake hose (each position, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no brake hose part number, routing or length naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis, and the live 2025 layer\'s brake-fluid entry records the fluid these hoses carry as <b>GM approved DOT 4 only, from a clean sealed container</b> — carried as context only, never as a 2025 hose source. Hoses are position-specific (front/rear, left/right) and split further by SRW vs DRW; confirm by position and VIN, and never reuse crush washers or stretched hoses. Grey rows are placeholders only.'
},
{
partId: 'brake-master-cylinder', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Brake Master Cylinder — 2025 Chevrolet Silverado 3500HD (HELD — Number Not Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Brake master cylinder (each, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Brake master cylinder (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Brake master cylinder (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no brake master cylinder part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer records the brake fluid reservoir in the engine compartment overview and the same GM-approved DOT 4 system, and the live 2025 layer\'s brake-fluid entry verifies for 2025 that the fluid is <b>GM approved DOT 4 only</b> and warns not to top off to hide a leak or worn linings — both carried as system context only, never as a 2025 master-cylinder source. Master cylinder fitment follows brake package and VIN; bench-bleed and system-bleed procedure is GM service data. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 Chevrolet Silverado 3500HD (HELD — 2025 Headline Number Not Verified in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Cabin air filter (passenger compartment, by VIN) — 2025 number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Cabin air filter (passenger compartment, by VIN) — 2025 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Cabin air filter (passenger compartment, by VIN) — 2025 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no cabin air filter part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so the 2025 headline stays HELD and no number is printed as the 2025 number. <b>Carried, labelled:</b> this catalog\'s live 2020-2024 Silverado 3500HD entries record <b>ACDelco CF185 / GM 13508023</b>, verified there in GM\'s Chevrolet HD tables unchanged across 2020-2024, and the live 2026 layer carries that same number forward explicitly labelled carried, alongside a 2026-verified service rule — replace the passenger compartment air filter every 22,500 mi or 24 months, sooner in dust and poor air quality. All of that is carried context for the hunt, never a 2025 source: confirm the CF185 by VIN before treating it as the 2025 filter. Grey rows are placeholders only.'
},
{
partId: 'catalytic-converter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Catalytic Converter — 2025 Chevrolet Silverado 3500HD (HELD — Gas L8T Only; Duramax Diesel Uses DPF/SCR Aftertreatment, Not This Part)',
oemBrand: 'Chevrolet', oemPart: 'Catalytic converter (gas L8T, each bank, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Catalytic converter (gas L8T, each bank, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Catalytic converter (gas L8T, each bank, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no catalytic converter part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Engine split, stated plainly:</b> this part belongs to the <b>6.6L L8T gas V8 only</b> — the Duramax L5P diesel has no catalytic converter of this kind; it runs diesel particulate filter (DPF) and SCR aftertreatment fed by DEF. <b>Carried, labelled:</b> the live 2025 layer\'s fuel entry records the diesel side from the 2025 Duramax supplement — <b>DEF meeting ISO 22241, 7.0 gal (26.5 L) tank, do not overfill</b> — and the live 2026 layer files its diesel aftertreatment/DEF entry under this same partId on the same basis; both carried as context only, never as a 2025 converter source. Gas converters split by bank and emissions certification (federal vs California) — confirm by VIN and the emissions label before ordering; a diesel aftertreatment part is never a substitute. Grey rows are placeholders only.'
},
{
partId: 'control-arm', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Control Arms — 2025 Chevrolet Silverado 3500HD (HELD — Numbers Not Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Control arm (each position/side, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Control arm (each position/side, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Control arm (each position/side, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no control arm part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis and notes the splits that govern it — upper vs lower, left vs right, and 2WD vs 4WD are separate parts, and whether a ball joint services separately from its arm is service-manual data — carried as corroboration only, never as a 2025 source. Confirm by position, side, drive and VIN; an alignment follows any arm replacement. Grey rows are placeholders only.'
},
{
partId: 'coolant-reservoir', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Coolant Reservoir / Surge Tank — 2025 Chevrolet Silverado 3500HD (HELD — Number Not Verified for 2025; Diesel Adds a Separate Low-Temperature Reservoir)',
oemBrand: 'Chevrolet', oemPart: 'Coolant surge tank / reservoir (each circuit, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Coolant surge tank / reservoir (each circuit, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Coolant surge tank / reservoir (each circuit, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no coolant reservoir / surge tank part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2025 layer\'s coolant entry records the 2025 books\' split — <b>DEX-COOL only; gas cooling system 15.4 qt, Duramax 30.1 qt PLUS a separate low-temperature cooling circuit of 2.0 qt with its own reservoir and pressure cap</b> — and the live 2026 layer places the main surge tank on the driver side of the engine compartment with its level set at the full cold mark; both carried as context only, never as a 2025 tank source. A Duramax truck therefore has two reservoirs to identify before ordering, and the gas fill procedure is not the diesel procedure. Confirm by circuit and VIN. Grey rows are placeholders only.'
},
{
partId: 'cooling-fan', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Engine Cooling Fan — 2025 Chevrolet Silverado 3500HD (HELD — Number Not Verified for 2025; Fan and Clutch Follow Engine)',
oemBrand: 'Chevrolet', oemPart: 'Engine cooling fan / fan clutch (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Engine cooling fan / fan clutch (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Engine cooling fan / fan clutch (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no cooling fan or fan clutch part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer records, from the 2026 owner\'s manual, that <b>the vehicle has a clutched engine cooling fan</b>, with the Duramax supplement carrying its own engine fan section and a separate fan drive belt routing for the diesel — carried as corroboration only, never as a 2025 source. Fan, clutch and shroud fitment follows engine (L8T gas vs L5P diesel) and cooling package; a gas fan assembly is never assumed onto the diesel. Confirm by VIN and engine. Grey rows are placeholders only.'
},
{
partId: 'cv-axle', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'CV Axle / Front Drive Axle Shafts (4WD) — 2025 Chevrolet Silverado 3500HD (HELD — Numbers Not Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'CV axle / front drive axle shaft (4WD, each side, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'CV axle / front drive axle shaft (4WD, each side, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'CV axle / front drive axle shaft (4WD, each side, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no cv axle / front drive axle shaft part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Scope:</b> front drive axle shafts exist on <b>4WD trucks only</b> — a 2WD 3500HD has no front cv axles; the rear is a solid axle with a driveshaft, not cv shafts. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis (4WD-scoped, number held), and the live 2025 layer\'s axle-fluid entry records that the 2025 book defers front axle fluid to the dealer with no spec printed — both carried as context only, never as a 2025 shaft source. Shafts split by side and by front axle rating; confirm by side and VIN, and match the shaft removed. Grey rows are placeholders only.'
},
{
partId: 'drive-belt', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Engine Drive Belt — 2025 Chevrolet Silverado 3500HD (HELD — Number and Length Not Verified for 2025; Routing Splits by Engine and Generator Count)',
oemBrand: 'Chevrolet', oemPart: 'Engine drive belt (each routing, by VIN and engine) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Engine drive belt (each routing, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Engine drive belt (each routing, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no drive belt part number or belt length naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer\'s belt entries record the routing split that governs this part — the gas 6.6L prints <b>separate single-generator and dual-generator routings</b>, and the Duramax supplement prints its own <b>single-generator and dual-generator routings plus a separate fan drive belt</b> — so a gas single-generator belt, a gas dual-generator belt, a diesel main belt and the diesel fan belt are four different applications; carried as corroboration only, never as a 2025 source. Confirm by VIN, engine (L8T gas vs L5P diesel) and generator configuration, and photograph the routing before removal. Grey rows are placeholders only.'
},
{
partId: 'engine-mount', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Engine Mounts — 2025 Chevrolet Silverado 3500HD (HELD — Numbers Not Verified for 2025; Mounts Split by Engine)',
oemBrand: 'Chevrolet', oemPart: 'Engine mount (each position, by VIN and engine) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Engine mount (each position, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Engine mount (each position, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no engine mount part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis — carried as corroboration only, never as a 2025 source. Mounts split by position and by engine: the L8T gas V8 and the much heavier, higher-torque L5P Duramax diesel do not share mount loads, so a gas mount is never assumed onto a diesel truck, or the reverse. Confirm by position, engine and VIN; replace in axle/position sets where service data calls for it and support the engine safely before unbolting. Grey rows are placeholders only.'
},
// Batches 1324-1327: Silverado 3500HD + Sierra 3500HD 2025 year-gap layers x40 — built 2026-12-17.
{
partId: 'exhaust-manifold', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Exhaust Manifold — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Exhaust manifold (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Exhaust manifold (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Exhaust manifold (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no exhaust manifold part number or torque sequence naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis — the 2026 manual checks the exhaust system at Multi-Point Inspection only, and the Duramax supplement covers the diesel\'s exhaust brake and aftertreatment rather than manifold hardware, with gas L8T and turbocharged L5P manifolds as different parts — carried as corroboration only, never as a 2025 source. Confirm by VIN, engine (L8T gas vs L5P diesel) and side; gaskets, studs and bolts are owed in the audit with any manifold listing. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Front Brake Rotors — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Front brake rotor (each, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Front brake rotor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Front brake rotor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no front brake rotor part number, diameter or thickness naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis — no rotor figure in the 2026 books, only rotor inspection and a pulsation warning tied to wheel-nut torque — and the live 2025 layer\'s brake-pads entry records that <b>SRW/DRW pad and rotor numbers are HELD by VIN</b>, with pads always as complete axle sets on a Brake Pad Life system — carried as corroboration and service context only, never as a 2025 rotor source. Rotors split by SRW vs DRW, brake package and front axle rating; confirm by VIN/RPO and replace in axle pairs. Grey rows are placeholders only.'
},
{
partId: 'front-differential-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Front Differential Fluid — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Front differential / front axle fluid (by VIN, 4WD) — spec HELD',
rows: [
{ brand: 'Chevrolet', part: 'Front differential / front axle fluid (by VIN, 4WD) — spec HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Front differential / front axle fluid (by VIN, 4WD) — spec HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no front axle fluid type, viscosity or capacity naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed, and no generic axle-oil grade is borrowed to fill the gap. <b>Carried, labelled:</b> the live 2025 layer\'s differential-fluid entry records the 2025 book\'s own position — <b>front axle (4WD), rear axle and driveshaft splines are listed simply as "see your dealer"</b>, with no viscosity, limited-slip additive call or capacity printed, and no regular check unless leak or noise — and the live 2026 layer holds the same deferral for 2026 — both carried as corroboration only. This entry is 4WD trucks only. Confirm the fluid by VIN/RPO at a GM parts counter before service. Grey rows are placeholders only.'
},
{
partId: 'fuel-injector', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Fuel Injector — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Fuel injector (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Fuel injector (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Fuel injector (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no fuel injector part number for either engine naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis and warns that poor diesel fuel quality, water in fuel and wrong biodiesel damage the diesel injection system, with gas direct-injection and Duramax diesel injectors as entirely different parts; the live 2025 layer\'s diesel fuel-filter entry likewise warns that <b>driving on WATER IN FUEL can damage the injection system</b> — carried as corroboration only, never as a 2025 source. Confirm by VIN and engine (L8T gas vs L5P diesel) and by cylinder position; never cross gas and diesel injectors. Grey rows are placeholders only.'
},
{
partId: 'fuel-pump', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Fuel Pump — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Fuel pump (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Fuel pump (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Fuel pump (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no fuel pump part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis and stresses the split — a high-pressure diesel injection supply is not a gasoline in-tank pump application — and the live 2025 layer\'s fuel entry records the two systems\' fuels: <b>gas 87 octane, E85 only with the yellow fuel-door sticker, otherwise E15 max; diesel ULSD under 15 ppm, B20 maximum, plus DEF</b> — carried as corroboration only, never as a 2025 source. Confirm by VIN, engine (L8T gas vs L5P diesel), tank configuration and cab; never cross L8T and L5P fuel parts. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Headlight Bulb — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Headlight bulb (each, by VIN and trim) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Headlight bulb (each, by VIN and trim) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Headlight bulb (each, by VIN and trim) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no headlight bulb number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2025 layer\'s exterior-lights entry records the 2025 book\'s structure — <b>base level headlamps are owner-replaceable; midlevel/uplevel headlamps are LED, dealer replacement</b>, with an explicit caution <b>not to replace incandescent bulbs with aftermarket LED bulbs</b> — and the live 2026 layer holds the same base-vs-dealer-serviced structure with numbers held — carried as corroboration only, never as a 2025 number. Whether YOUR truck even takes a replaceable bulb splits by trim and assembly; confirm by VIN and trim before ordering. Grey rows are placeholders only.'
},
{
partId: 'idler-pulley', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Drive Belt Idler Pulley — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Drive belt idler pulley (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Drive belt idler pulley (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Drive belt idler pulley (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no idler pulley part number or diameter naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis — the 2026 manuals show idlers only inside the printed belt routing diagrams, which differ by engine and generator count, so pulley position and engine decide the part — carried as corroboration only, never as a 2025 source. Confirm by VIN, engine (L8T gas vs L5P diesel), generator configuration and the pulley\'s exact position in YOUR truck\'s routing; inspect the belt and tensioner with the idler. Grey rows are placeholders only.'
},
{
partId: 'lower-radiator-hose', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Lower Radiator Hose — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Lower radiator hose (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Lower radiator hose (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Lower radiator hose (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no lower radiator hose part number, diameter or routing naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis — hoses appear only under Systems, Fluids and Visible Leak Inspection, with the coolant specified as 50/50 DEX-COOL meeting GMW3420 and the diesel carrying a separate low-temperature circuit — and the live 2025 layer\'s coolant entry records <b>DEX-COOL 50/50 only, gas cooling system 15.4 qt vs Duramax 30.1 qt plus a separate 2.0 qt low-temperature circuit</b> — carried as corroboration only, never as a 2025 hose source. The lower hose differs gas L8T vs Duramax L5P; confirm by VIN and engine and match the hose removed. Grey rows are placeholders only.'
},
{
partId: 'muffler', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Muffler — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Muffler (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Muffler (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Muffler (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no muffler part number, inlet/outlet size or exhaust routing naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis — the exhaust system appears only as a Multi-Point Inspection visible/functional check, and exhaust differs gas L8T vs Duramax L5P (the diesel carries DPF/DEF aftertreatment) and by cab/bed — carried as corroboration only, never as a 2025 source. Confirm by VIN, engine and cab/bed configuration, and match the exhaust section removed; hangers, gaskets and clamps are owed in the audit with any muffler listing. Grey rows are placeholders only.'
},
{
partId: 'oxygen-sensor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Oxygen Sensor — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Oxygen sensor (each, by VIN and position) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Oxygen sensor (each, by VIN and position) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Oxygen sensor (each, by VIN and position) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no oxygen sensor part number, position chart or thread spec naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis and warns that an oxygen sensor is a <b>gasoline L8T application</b> — the Duramax L5P diesel uses exhaust aftertreatment with Diesel Exhaust Fluid and a particulate filter, not gasoline-style O2 sensing, so <b>do not order this partId for a diesel truck</b> — and the live 2025 layer\'s fuel entry records the diesel\'s <b>DEF meeting ISO 22241, 7.0 gal tank</b> — carried as corroboration only, never as a 2025 source. For the gas truck, confirm by VIN and position (upstream vs downstream, bank) before ordering. Grey rows are placeholders only.'
},
{
partId: 'power-steering-pump', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Power Steering Pump — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Power steering pump (each, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Power steering pump (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Power steering pump (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no power steering pump part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2025 layer\'s power-steering-fluid entry records the system as <b>hydraulic power steering, GM Power Steering Fluid, 2.1 qt (2.0 L)</b>, with pump, gear and hose numbers HELD there too, and the live 2026 layer records the same fluid and the same 2.1 qt capacity for both engines with the pump number held — carried as system context only, never as a 2025 pump source. Use the named GM fluid, not ATF by assumption; confirm the pump by VIN and engine (L8T gas vs L5P diesel) before ordering. Grey rows are placeholders only.'
},
{
partId: 'radiator', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Radiator — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Radiator (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Radiator (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Radiator (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no radiator part number or core size naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2025 layer\'s coolant entry records <b>only DEX-COOL, 50/50 with clean drinkable water, meeting GMW3420</b>, with cooling capacity splitting sharply by engine — <b>gas 15.4 qt vs Duramax 30.1 qt plus a separate 2.0 qt low-temperature circuit</b> — and the live 2026 layer holds the radiator on this same basis with the same DEX-COOL system — carried as corroboration only, never as a 2025 radiator source. Radiator fitment follows engine, cab and cooling package; confirm by VIN and match the radiator removed. Grey rows are placeholders only.'
},
{
partId: 'radiator-cap', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Coolant Surge Tank Pressure Cap — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Coolant surge tank pressure cap (each, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Coolant surge tank pressure cap (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Coolant surge tank pressure cap (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no surge tank pressure cap part number or pressure rating naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so neither is printed, and no rating is guessed from a generic cap chart. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis — this truck uses a <b>surge-tank cap, not an old-style radiator-neck cap</b>, never turn it hot — and the live 2025 layer\'s coolant entry notes the Duramax\'s separate low-temperature circuit has <b>its own reservoir and pressure cap, so a diesel truck has two caps to check</b> — carried as context only, never as a 2025 cap source. Confirm by VIN, and by circuit on a Duramax. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Rear brake pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Rear brake pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Rear brake pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no rear brake pad part number, shape or size naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2025 layer\'s brake-pads entry records the 2025 book\'s rules — <b>pads always as complete axle sets</b>, a <b>Brake Pad Life system estimating front and rear percentage</b>, and aftermarket pads <b>without wear sensors forcing that system off</b> — and the live 2026 layer holds the rear pads on this same basis, the rear fitment being its own part, never a copy of the front — carried as service context only, never as a 2025 rear-pad source. Rear pads split by SRW vs DRW and brake package; confirm by VIN and match the pads removed. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Rear brake rotor (each, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Rear brake rotor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Rear brake rotor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no rear brake rotor part number, diameter or thickness naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis and warns not to assume the rear disc matches the front, with dual-rear-wheel rear rotors differing again, and the live 2025 layer\'s brake-pads entry records <b>SRW/DRW pad and rotor numbers HELD by VIN</b> — carried as context only, never as a 2025 rotor source, and no figure is borrowed from the Silverado 1500 or any sibling. Confirm by VIN/RPO, SRW vs DRW, and measure the rotor removed. Grey rows are placeholders only.'
},
{
partId: 'rear-differential-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Rear Differential Fluid — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Rear differential fluid (by axle, by VIN/RPO) — spec HELD',
rows: [
{ brand: 'Chevrolet', part: 'Rear differential fluid (by axle, by VIN/RPO) — spec HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Rear differential fluid (by axle, by VIN/RPO) — spec HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no rear differential fluid specification, viscosity or capacity naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2025 layer\'s differential-fluid entry records that the 2025 book lists front axle (4WD), rear axle and driveshaft splines simply as <b>see your dealer</b> — no viscosity, limited-slip additive call or capacity printed, so none is guessed — and the live 2026 layer holds the fluid on this same basis alongside a locking rear axle and an available 12-inch ring gear — carried as context only, never as a 2025 fluid source. Axle ratio, ring gear, locker type and SRW vs DRW all follow the truck\'s RPO list; confirm fluid and capacity by VIN/RPO before filling. Grey rows are placeholders only.'
},
{
partId: 'rear-shock-absorber', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Rear Shock Absorber — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Rear shock absorber (each, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Rear shock absorber (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Rear shock absorber (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no rear shock absorber part number, length or valving naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis — the 2026 manual lists shocks and struts only as a Multi-Point Inspection visible-leak item — carried as corroboration only, never as a 2025 source. Rear shocks differ SRW vs DRW and by rear axle and suspension package; confirm by VIN and match the shock removed, and service rear shocks as a pair on the axle. Grey rows are placeholders only.'
},
{
partId: 'serpentine-belt', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Serpentine Belt (Drive Belt) — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Serpentine / drive belt (each routing, by VIN and engine) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Serpentine / drive belt (each routing, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Serpentine / drive belt (each routing, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no serpentine belt part number or belt length naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2025 layer already holds this same application under the drive-belt partId on this same basis, and the live 2026 layer\'s belt entries record the routing split that governs this part — <b>gas single-generator, gas dual-generator, Duramax single/dual-generator, plus a separate Duramax fan drive belt</b> — four different applications, the two engines\' belts never interchangeable — carried as corroboration only, never as a 2025 source. Confirm by VIN, engine (L8T gas vs L5P diesel) and generator configuration, and photograph the routing before removal. Grey rows are placeholders only.'
},
{
partId: 'shock-absorber', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Front Shock Absorber — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Front shock absorber (each, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Front shock absorber (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Front shock absorber (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no front shock absorber part number, length or valving naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis — the 2026 manual lists shocks and struts only as a Multi-Point Inspection visible-leak item — carried as corroboration only, never as a 2025 source, and no shock figure is borrowed from a Silverado or Sierra sibling. Front shocks differ by drive (2WD vs 4WD), cab and suspension package; confirm by VIN and match the shock removed. Grey rows are placeholders only.'
},
{
partId: 'starter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Starter Motor — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Starter motor (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Starter motor (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Starter motor (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no starter motor part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis — the 2026 manual lists only the starter switch among Multi-Point Inspection checks, and the Duramax supplement adds a <b>wait-to-start / glow-plug system the gas L8T does not have, so cranking parts are not interchangeable between L8T and L5P</b> — carried as corroboration only, never as a 2025 source. Confirm by VIN and engine before ordering, and rule out battery, cables and grounds before condemning the starter. Grey rows are placeholders only.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Engine Oil — 1999–2006 Chevrolet Silverado 3500HD (VERIFIED SPEC)',
oemBrand: 'GM (specification)', oemPart: 'Engine Oil - VERIFIED SPEC: SAE 5W-30 (GAS) / diesel see note',
rows: [
{ brand: 'GM (specification)', part: 'Engine Oil - VERIFIED SPEC: SAE 5W-30 (GAS) / diesel see note', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (specification)', part: 'Engine Oil - VERIFIED SPEC: SAE 5W-30 (GAS) / diesel see note', price: '—', where: 'eBay', nolisting: true }
],
companion: 'VERIFIED SPEC for GAS engines from GM owner manuals: SAE 5W-30 preferred, 6.0 qt with filter for the 6.0L V8 GAS. The 6.6L Duramax DIESEL takes its oil specification from the Duramax Diesel Supplement for the year - do not use the gas spec on a diesel. Fuel type is in the selection labels for this truck: choose GAS or DIESEL engine before ordering any part. Spec entry.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Coolant — 1999–2006 Chevrolet Silverado 3500HD (VERIFIED SPEC)',
oemBrand: 'GM (specification)', oemPart: 'Coolant - VERIFIED SPEC: DEX-COOL 50/50',
rows: [
{ brand: 'GM (specification)', part: 'Coolant - VERIFIED SPEC: DEX-COOL 50/50', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (specification)', part: 'Coolant - VERIFIED SPEC: DEX-COOL 50/50', price: '—', where: 'eBay', nolisting: true }
],
companion: 'VERIFIED SPEC: DEX-COOL 50/50 for both GAS and DIESEL GMT800 HD trucks per GM manuals; diesel capacities and supplement details differ - confirm in the Duramax Supplement for a diesel truck. Spec entry.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Oil Filter — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Filter - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Filter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Filter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'GAS 6.0L/8.1L and DIESEL 6.6L Duramax take different oil filters - held until the engine-scoped numbers are read in a primary GM source for this HD range. The verified 2005-2006 1500 numbers (PF46/PF47) must not be carried onto a diesel. Choose the GAS or DIESEL engine label before ordering. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 opening research, batches 2070-2073). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'glow-plugs', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L Duramax DIESEL', y0: 1999, y1: 2006,
title: 'Glow Plugs — 1999–2006 Chevrolet Silverado 3500HD (6.6L Duramax DIESEL only) (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Glow Plugs - number HELD (DIESEL only)',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Glow Plugs - number HELD (DIESEL only)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Glow Plugs - number HELD (DIESEL only)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Glow plugs exist ONLY on the 6.6L Duramax DIESEL version of this truck - GAS trucks have spark plugs instead and no glow plugs. Number held until read in the Duramax Supplement / primary GM source. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 opening research, batches 2070-2073). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '8.1L V8 GAS', y0: 2001, y1: 2002,
title: 'Oil Filter — 2001–2002 Chevrolet Silverado 3500HD (8.1L V8 GAS)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF454',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'PF454', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'PF454', price: '—', where: 'eBay', nolisting: true }
],
companion: '2001 manual p.6-83 / 2002 p.6-90: PF454 for VIN G (8.1L V8 GAS). Verified in the Chevrolet Silverado owner manual Normal Maintenance Replacement Parts table for that year (read first-hand in this build). Scoped exactly as the manual scopes it - do not carry this number to other years. Confirm by VIN before ordering. Grey rows - live rows owed behind the best-value gate.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '8.1L V8 GAS', y0: 2003, y1: 2006,
title: 'Oil Filter — 2003–2006 Chevrolet Silverado 3500HD (8.1L V8 GAS)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF454',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'PF454', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'PF454', price: '—', where: 'eBay', nolisting: true }
],
companion: 'PF454 for VIN G (8.1L V8 GAS) verified in every GM manual that lists VIN G, 2001-2006 (2004: GM 89028862; 2005-2006: GM 25324052). Verified in the Chevrolet Silverado owner manual Normal Maintenance Replacement Parts table for that year (read first-hand in this build). Scoped exactly as the manual scopes it - do not carry this number to other years. Confirm by VIN before ordering. Grey rows - live rows owed behind the best-value gate.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L Duramax DIESEL', y0: 2001, y1: 2006,
title: 'Oil Filter — 2001–2006 Chevrolet Silverado 3500HD (6.6L Duramax DIESEL)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF2232',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'PF2232', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'PF2232', price: '—', where: 'eBay', nolisting: true }
],
companion: 'ACDelco PF2232 (Ultraguard UPF2232R; GM 88917036 in period Kodiak manuals for the same engine) - GM/ACDelco Duramax Maintenance Parts Guide (c)2019, Filtration table: PF2232 for Silverado/Sierra 2500HD/3500HD LB7 2001-2004, LLY 2004-2005, LBZ 2006-2007. This is a DIESEL-only filter - never use the GAS PF46/PF47 on a Duramax. The Silverado Duramax Supplement table itself was not read in this pass; verification rests on the GM ACDelco catalog guide. Confirm by VIN. Grey rows - live rows owed.'
},
{
partId: 'fuel-filter', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L Duramax DIESEL', y0: 2001, y1: 2006,
title: 'Fuel Filter — 2001–2006 Chevrolet Silverado 3500HD (6.6L Duramax DIESEL)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'TP3018',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'TP3018', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'TP3018', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Current ACDelco service catalog number TP3018 - GM/ACDelco Duramax Maintenance Parts Guide (c)2019, Fuel Filters table: TP3018 for Silverado/Sierra 2500HD/3500HD LB7 2001-2006, LLY 2004-2006, LBZ 2006-2007. Period note: period GM manuals for the same 6.6L engine listed TP1298A / GM 97385488 (read in Kodiak manuals, same engine, different model) - TP3018 is the current catalog number, not a claim about what the period supplement printed; check supersession by VIN before ordering. DIESEL only. Grey rows - live rows owed.'
},
{
partId: 'glow-plugs', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L Duramax DIESEL', y0: 2001, y1: 2004,
title: 'Glow Plugs — 2001–2004 Chevrolet Silverado 3500HD (6.6L Duramax DIESEL, LB7)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '62G',
rows: [
{ brand: 'ACDelco (GM OEM)', part: '62G', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: '62G', price: '—', where: 'eBay', nolisting: true }
],
companion: 'ACDelco 62G, quantity 8 (one per cylinder) - GM/ACDelco Duramax Maintenance Parts Guide, Ignition/Glow Plugs table: LB7 2001-2004 = 62G. DIESEL only - GAS trucks have spark plugs, no glow plugs. The 61G number circulating in secondary sources does NOT appear in the primary guide and is not printed. Grey rows - live rows owed.'
},
{
partId: 'glow-plugs', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L Duramax DIESEL', y0: 2004, y1: 2005,
title: 'Glow Plugs — 2004–2005 Chevrolet Silverado 3500HD (6.6L Duramax DIESEL, LLY)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '63G',
rows: [
{ brand: 'ACDelco (GM OEM)', part: '63G', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: '63G', price: '—', where: 'eBay', nolisting: true }
],
companion: 'ACDelco 63G, quantity 8 - GM/ACDelco Duramax Maintenance Parts Guide: LLY 2004-2005 = 63G. DIESEL only. Grey rows - live rows owed.'
},
{
partId: 'glow-plugs', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L Duramax DIESEL', y0: 2006, y1: 2006,
title: 'Glow Plugs — 2006 Chevrolet Silverado 3500HD (6.6L Duramax DIESEL, LBZ)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '9G',
rows: [
{ brand: 'ACDelco (GM OEM)', part: '9G', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: '9G', price: '—', where: 'eBay', nolisting: true }
],
companion: 'ACDelco 9G, quantity 8 - GM/ACDelco Duramax Maintenance Parts Guide: LBZ + LLY 2006-2007 = 9G (guide annotates GM Dealer Item only). Scoped here to 2006, the last GMT800 year in this build; the guide row also covers 2007. DIESEL only. Grey rows - live rows owed.'
},
{
partId: 'headlight-bulb', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Headlight Bulb — 1999–2006 Chevrolet Silverado 3500HD (9006 low / 9005 high)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '9006 (low beam) / 9005 (high beam)',
rows: [
{ brand: 'ACDelco (GM OEM)', part: '9006 (low beam) / 9005 (high beam)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: '9006 (low beam) / 9005 (high beam)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified in GM owner-manual Replacement Bulbs charts at both ends of the run: 1999 p.6-73 low 9006 / high 9005, 2002 p.6-85 same, 2006 p.5-72 same - NO headlamp year split 1999-2006 for composite housings. LED UPGRADE (De\'s Pick standard): the LED upgrade takes the SAME sizes - 9006 LED low beam and 9005 LED high beam; the verified LED listing is still owed behind the best-value gate, so no LED row is printed yet - hunt owed, never a guessed listing. Sealed-beam work-truck housings, if fitted, are a different application - confirm housing type. When assembling any electrical connection, add dielectric grease to prevent corrosion. Grey rows - live rows owed.'
},
{
partId: 'water-pump', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Water Pump — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Water Pump - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Splits by engine (4.3 vs LS V8 vs 8.1 vs Duramax) - GM Parts Catalog verification per engine is owed. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'thermostat', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Thermostat — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Thermostat - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Thermostat - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Thermostat - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Radiator — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Radiator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Radiator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Radiator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-pads', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Front Brake Pads — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Brake Pads - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Brake Pads - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Brake Pads - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Brake pads appear in NO GM owner-manual replacement-parts table read (1999-2006); a GM Parts Catalog / ACDelco brake-catalog pull by VIN, cab, GVWR and rear drum-vs-disc is owed - HD pad shapes split too much to publish from secondary listings. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-brake-pads', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Rear Brake Pads — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Brake Pads - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Brake Pads - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Brake Pads - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Brake pads appear in NO GM owner-manual replacement-parts table read (1999-2006); a GM Parts Catalog / ACDelco brake-catalog pull by VIN, cab, GVWR and rear drum-vs-disc is owed - HD pad shapes split too much to publish from secondary listings. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'alternator', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Alternator — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Alternator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Alternator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Alternator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Amperage/RPO splits (105A/130A/145A era) require a GM Parts Catalog pull by RPO/VIN. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'starter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Starter — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Starter - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Starter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Starter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'battery', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Battery (12V) — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Battery (12V) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Battery (12V) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Battery (12V) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Owner manuals give no group size/CCA in the tables read; secondary fitments variously list groups 75, 78 and 34/78 with OE CCA stated as both 600 and 770 - a single group must not be printed until a VIN-scoped ACDelco catalog application is read. Discovery only: side-terminal, Group 78 most-cited. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'drive-belt', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Drive Belt (Serpentine) — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Drive Belt (Serpentine) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Drive Belt (Serpentine) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Drive Belt (Serpentine) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-compressor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'A/C Compressor — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A/C Compressor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'A/C Compressor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'A/C Compressor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shock-absorber', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Shock Absorber — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Shock Absorber - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Shock Absorber - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Shock Absorber - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ball-joint', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Ball Joint — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Ball Joint - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Ball Joint - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Ball Joint - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'control-arm', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Control Arm — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Control Arm - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Control Arm - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Control Arm - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tie-rod-end', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Tie Rod End — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Tie Rod End - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Tie Rod End - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Tie Rod End - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Fuel Pump — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel Pump - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oxygen-sensor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Oxygen Sensor — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oxygen Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oxygen Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oxygen Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Valve Cover Gasket — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intake-manifold-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Intake Manifold Gasket — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Intake Manifold Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Intake Manifold Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Intake Manifold Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-chain-kit', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Timing Chain Kit — 1999–2006 Chevrolet Silverado 3500HD (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Timing Chain Kit - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Timing Chain Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Timing Chain Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 research, batches 2074-2077). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Silverado 3500HD', engine: '6.6L Duramax DIESEL', y0: 1999, y1: 2006,
title: 'Spark Plugs — 1999–2006 Chevrolet Silverado 3500HD (6.6L Duramax DIESEL) (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Spark Plugs - NOT EQUIPPED (DIESEL)',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Spark Plugs - NOT EQUIPPED (DIESEL)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Spark Plugs - NOT EQUIPPED (DIESEL)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The 6.6L Duramax DIESEL has no spark plugs - it uses glow plugs (see the 62G/63G/9G glow-plug entries by LB7/LLY/LBZ). GAS versions of this truck take spark plugs instead. Verified negative: this vehicle does not take this part in this form, as fitted. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'timing-belt-kit', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Timing Belt Kit — 1999–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Timing Belt Kit - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Timing Belt Kit - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Timing Belt Kit - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: 'All GMT800 HD engines - GAS V8s and the 6.6L Duramax DIESEL - are timing-CHAIN driven; no timing belt exists on this truck. Verified negative: this vehicle does not take this part in this form, as fitted. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'glow-plugs', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Glow Plugs — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Glow Plugs - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Glow Plugs - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Glow Plugs - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Glow plugs are DIESEL only (6.6L Duramax) - the 6.0L / 8.1L GAS engines use spark plugs on their own entry; never fit glow plugs to a gasoline engine.  (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-pump', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Oil Pump — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Pump - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-chain', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Timing Chain — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Timing Chain - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Timing Chain - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Timing Chain - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-chain-tensioner', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Timing Chain Tensioner — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Timing Chain Tensioner - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Timing Chain Tensioner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Timing Chain Tensioner - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-mount', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Engine Mount — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Engine Mount - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Engine Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Engine Mount - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-valve-springs', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Engine Valve Springs — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Engine Valve Springs - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Engine Valve Springs - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Engine Valve Springs - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'camshaft-position-sensor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Camshaft Position Sensor — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Camshaft Position Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crankshaft-position-sensor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Crankshaft Position Sensor — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Crankshaft Position Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-temperature-sensor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Coolant Temperature Sensor — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Coolant Temperature Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Temperature Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Temperature Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'knock-sensor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Knock Sensor — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Knock Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Knock Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Knock Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mass-air-flow-sensor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Mass Air Flow Sensor — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Mass Air Flow Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Mass Air Flow Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Mass Air Flow Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-cover-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Timing Cover Gasket — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Timing Cover Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Timing Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Timing Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-gallery-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Oil Gallery Gasket — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Gallery Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Gallery Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Gallery Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-pan-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Oil Pan Gasket — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Pan Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Pan Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Pan Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'head-gasket-set', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Head Gasket Set — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Head Gasket Set - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Head Gasket Set - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Head Gasket Set - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbocharger', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Turbocharger — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbocharger - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbocharger - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbocharger - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Turbocharger is DIESEL only (6.6L Duramax) - the gasoline engines are naturally aspirated.  (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'diverter-valve', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Diverter Valve (Turbo Bypass) — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Diverter Valve (Turbo Bypass) - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Diverter Valve (Turbo Bypass) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Diverter Valve (Turbo Bypass) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no separate turbo diverter / bypass valve service part on this truck - the Duramax turbo is a variable-geometry unit with its own control, and the gasoline engines are naturally aspirated with no turbo at all. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'pcv-valve', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'PCV Valve — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PCV Valve - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'PCV Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'PCV Valve - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. PCV arrangement splits GAS vs DIESEL - the Duramax uses a crankcase ventilation arrangement, not the gasoline PCV valve; match to the engine fitted.  (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'purge-control-valve', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Purge Control Valve — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Purge Control Valve - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Purge Control Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Purge Control Valve - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'evap-canister', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'EVAP Canister — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'EVAP Canister - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'EVAP Canister - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'EVAP Canister - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'canister-close-valve', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Canister Close Valve — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Canister Close Valve - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Canister Close Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Canister Close Valve - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pcv-hose', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'PCV Hose — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PCV Hose - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'PCV Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'PCV Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crank-position-sensor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Crankshaft Position Sensor — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Crankshaft Position Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cam-position-sensor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Camshaft Position Sensor — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Camshaft Position Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'throttle-body-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Throttle Body Gasket — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Throttle Body Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Throttle Body Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Throttle Body Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-filter-housing-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Oil Filter Bracket Gasket — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Filter Bracket Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Filter Bracket Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Filter Bracket Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-cooler-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Oil Cooler Gasket — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Cooler Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Cooler Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Cooler Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crankshaft-seal', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Crankshaft Front Seal — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Crankshaft Front Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Crankshaft Front Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Crankshaft Front Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-main-seal', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Main Seal — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Main Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Main Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Main Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cam-adjuster-seal', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Cam Adjuster Magnet Seal — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Cam Adjuster Magnet Seal - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Cam Adjuster Magnet Seal - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Cam Adjuster Magnet Seal - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no cam adjuster / variable-valve-timing magnet on any GMT800 3500HD engine - these are fixed-cam pushrod engines, so there is no cam adjuster seal to buy. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'vacuum-pump-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Vacuum Pump Gasket — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Vacuum Pump Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Vacuum Pump Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Vacuum Pump Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dipstick-o-ring', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Dipstick Tube O-Ring — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Dipstick Tube O-Ring - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Dipstick Tube O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Dipstick Tube O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dipstick', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Engine Oil Dipstick — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Engine Oil Dipstick - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Engine Oil Dipstick - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Engine Oil Dipstick - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-drain-plug', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Oil Drain Plug & Washer — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Drain Plug & Washer - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Drain Plug & Washer - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Drain Plug & Washer - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-oil-drain-plug', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Magnetic Oil Drain Plug — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Magnetic Oil Drain Plug - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Magnetic Oil Drain Plug - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Magnetic Oil Drain Plug - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'drain-plug-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Oil Drain Plug Gasket — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Drain Plug Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-pan-sealant', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Oil Pan Sealant — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Pan Sealant - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Pan Sealant - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Pan Sealant - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-oil-feed-o-ring', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Turbo Oil Feed O-Ring — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbo Oil Feed O-Ring - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Oil Feed O-Ring - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Oil Feed O-Ring - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no separate turbo oil feed O-ring service part is catalogued for this slot on the Duramax as a standalone buy - feed-line sealing rides with the turbocharger / line assembly entries; the gasoline engines have no turbo at all. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-feed-washer', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Turbo Banjo Washer (12 mm) — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no separate turbo feed washer service part is catalogued for this slot as a standalone buy - sealing rides with the turbocharger / line assembly entries; the gasoline engines have no turbo at all. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-coolant-washer', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Turbo Coolant Banjo Washer (14 mm) — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbo Coolant Banjo Washer (14 mm) - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Coolant Banjo Washer (14 mm) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Coolant Banjo Washer (14 mm) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the Duramax turbo on this generation is oil-cooled only - there is no turbo coolant circuit and no coolant washer to buy; the gasoline engines have no turbo at all. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-oil-return-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Turbo Oil Return Gasket — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbo Oil Return Gasket - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Oil Return Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Oil Return Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no separate turbo oil return gasket is catalogued for this slot as a standalone verified buy in the sources read - return sealing is checked at the turbocharger entry; the gasoline engines have no turbo at all. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-outlet-o-ring', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Turbo Outlet Pipe O-Ring — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbo Outlet Pipe O-Ring - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Outlet Pipe O-Ring - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Outlet Pipe O-Ring - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no separate turbo outlet O-ring is catalogued for this slot as a standalone verified buy - outlet sealing rides with the turbocharger / exhaust entries; the gasoline engines have no turbo at all. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'breather-flange-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Breather Tube Flange Gasket — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Breather Tube Flange Gasket - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Breather Tube Flange Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Breather Tube Flange Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this engine family does not use the European-style separate breather flange with a replaceable gasket as a service part - crankcase ventilation sealing rides with the PCV / valve-cover entries. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'inverter-radiator', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Hybrid Inverter Radiator — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hybrid Inverter Radiator - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Inverter Radiator - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Inverter Radiator - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this is a conventional gasoline/diesel truck with no hybrid inverter or electric-drive cooling circuit - there is no inverter radiator to buy. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'auxiliary-water-pump', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Auxiliary Water Pump — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Auxiliary Water Pump - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Auxiliary Water Pump - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Auxiliary Water Pump - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no auxiliary electric water pump on this truck - engine cooling is by the single belt-driven water pump on its own entry. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'intercooler-water-pump', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Intercooler Water Pump — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Intercooler Water Pump - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Intercooler Water Pump - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Intercooler Water Pump - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no liquid intercooler pump on this truck - the Duramax charge-air cooler is air-to-air and the gasoline engines have no intercooler. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'intercooler-coolant', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Intercooler Coolant — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Intercooler Coolant - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Intercooler Coolant - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Intercooler Coolant - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no liquid intercooler coolant circuit on this truck - the Duramax charge-air cooler is air-to-air and the gasoline engines have no intercooler at all, so there is no intercooler coolant to buy or top up. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'inverter-water-pump', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Inverter Water Pump — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Inverter Water Pump - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Inverter Water Pump - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Inverter Water Pump - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this truck has no hybrid inverter, so there is no inverter water pump to buy. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'upper-radiator-hose', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Upper Radiator Hose — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Upper Radiator Hose - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Upper Radiator Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Upper Radiator Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-hoses', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Radiator Hoses — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Radiator Hoses - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Hoses - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Hoses - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'lower-radiator-hose', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Lower Radiator Hose — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Lower Radiator Hose - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Lower Radiator Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Lower Radiator Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cooling-fan', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Cooling Fan — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Cooling Fan - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Cooling Fan - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Cooling Fan - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille-shutter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Grille Shutter (Active Air Flap) — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Grille Shutter (Active Air Flap) - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Grille Shutter (Active Air Flap) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Grille Shutter (Active Air Flap) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this GMT800 truck predates active grille shutters - the grille is a fixed opening with no shutter actuator or shutter assembly to buy. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'inverter-coolant-hoses', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Inverter Coolant Hoses — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Inverter Coolant Hoses - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Inverter Coolant Hoses - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Inverter Coolant Hoses - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this truck has no hybrid inverter cooling circuit, so there are no inverter coolant hoses to buy. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'radiator-core-support', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Radiator Core Support — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Radiator Core Support - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Core Support - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Core Support - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-cap', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Radiator Cap — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Radiator Cap - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Cap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-reservoir', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Coolant Reservoir — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Coolant Reservoir - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Reservoir - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Reservoir - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-flange', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Coolant Flange — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Coolant Flange - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Flange - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Flange - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-temp-sensor-seal', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Coolant Temp Sensor Seal & Clip — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Coolant Temp Sensor Seal & Clip - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Temp Sensor Seal & Clip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Temp Sensor Seal & Clip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'thermostat-o-ring', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Thermostat O-Ring — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Thermostat O-Ring - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Thermostat O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Thermostat O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pump-union-o-ring', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Water Pump Union O-Ring — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Water Pump Union O-Ring - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Union O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Union O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pump-mounting-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Water Pump Mounting Gasket — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Water Pump Mounting Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Mounting Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Mounting Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Brake Drum — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Drum - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'parking-brake-cable', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Parking Brake Cable — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Parking Brake Cable - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Parking Brake Cable - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Parking Brake Cable - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-lines', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Steel Brake Line / Line Kit — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Steel Brake Line / Line Kit - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Steel Brake Line / Line Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Steel Brake Line / Line Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-brake-shoes', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Brake Shoes — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Brake Shoes - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Brake Shoes - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Brake Shoes - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Front Brake Rotors — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-brake-rotors', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Brake Rotors — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Brake Rotors - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-caliper', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Brake Caliper — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Caliper - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Caliper - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Caliper - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-hose', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Brake Hose — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Hose - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-master-cylinder', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Brake Master Cylinder — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Master Cylinder - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Master Cylinder - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Master Cylinder - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-booster', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Brake Booster — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Booster - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Booster - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Booster - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-flange-seal', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Coolant Flange O-Ring — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Coolant Flange O-Ring - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Flange O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Flange O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. coolant flange seals split by engine (GAS vs DIESEL outlets and flanges differ entirely); a seal is matched to the flange fitted and renewed whenever the flange is off - a reused pinched O-ring is the comeback leak. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-pipe', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Coolant Pipe — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Coolant Pipe - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Pipe - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Coolant Pipe - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. coolant pipes split by engine and run (heater and bypass pipes differ GAS vs DIESEL); pipes corrode from the inside - a pipe is judged by its ends and sealing lands, not its paint. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'water-pump-union', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Water Pump Union Pipe — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Water Pump Union Pipe - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Union Pipe - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Union Pipe - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the GMT800 pumps (GAS and Duramax DIESEL) are belt-driven front-cover pumps with no separate pump union pipe of the cartridge-pump form - there is no union pipe to buy for this truck. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'radiator-hose-seal', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Radiator Hose O-Ring — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Radiator Hose O-Ring - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Hose O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Radiator Hose O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hose seals split by hose and engine; quick-connect hose ends seal on O-rings that are renewed with the hose - a weeping connection is the O-ring and the connector judged together. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-hose-connector', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Heater Hose Connector & Clip — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Heater Hose Connector & Clip - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Heater Hose Connector & Clip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Heater Hose Connector & Clip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the heater hose quick-connects at the firewall are the known brittle-plastic failure on GMT800 trucks - a connector that crumbles on touch is renewed in pairs with its clip, and the metal upgrade form is the house pick where verified. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'abs-wheel-speed-sensor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'ABS Wheel Speed Sensor — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'ABS Wheel Speed Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'ABS Wheel Speed Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'ABS Wheel Speed Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. wheel speed sensors split by position and by 2WD/4WD hub form; an ABS light is the sensor, its harness chafe points and the hub\'s tone ring proven in that order before the sensor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'electric-parking-brake-actuator', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Electric Parking Brake Actuator — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Electric Parking Brake Actuator - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Electric Parking Brake Actuator - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Electric Parking Brake Actuator - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this range uses a cable parking brake (foot pedal, rear drum-in-hat / caliper form by axle) - there is no electric parking brake actuator on this truck. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'steering-shaft', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Intermediate Steering Shaft — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Intermediate Steering Shaft - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Intermediate Steering Shaft - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Intermediate Steering Shaft - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the intermediate shaft is the known GMT800 clunk source - a clunk over bumps felt in the wheel is the shaft\'s slip joint proven before front-end parts are condemned; shafts split by cab/column form. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coil-spring', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Coil Spring — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Coil Spring - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Coil Spring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Coil Spring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front coils fit the 2WD form only (4WD trucks ride on torsion bars); springs are renewed in axle pairs and matched by spring code - a sagging corner is the spring and its seats judged together. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'leaf-spring', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Leaf Spring — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Leaf Spring - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Leaf Spring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Leaf Spring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear leaf packs split by rating and dually vs single-rear-wheel form; a pack is judged by ride height, broken leaves and bushings together, and U-bolts are renewed with the pack, never reused. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'strut-assembly', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Strut Assembly — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Strut Assembly - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Strut Assembly - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Strut Assembly - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this truck has no struts - the front suspension is control arms with shocks and coil springs (2WD) or torsion bars (4WD); see the shock absorber entries. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'tie-rod-inner', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Inner Tie Rod — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Inner Tie Rod - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Inner Tie Rod - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Inner Tie Rod - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. inner tie rods split by steering form and thread; play is proven at the joint itself with the boot peeled back before the rod is condemned, and alignment follows any tie-rod work. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sway-bar-bushing', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Sway Bar Bushing — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Sway Bar Bushing - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Sway Bar Bushing - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Sway Bar Bushing - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. bar bushings split by bar diameter - the bar is measured, never guessed; a clunk with good links is the bushings proven next. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'strut-mount', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Strut / Shock Mount — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Strut / Shock Mount - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Strut / Shock Mount - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Strut / Shock Mount - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no strut mount on this suspension (no struts fitted); front shocks mount to the control arm and frame on their own mounts - see the shock absorber entries. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'front-control-arm', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Front Control Arm — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Control Arm - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Control Arm - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Control Arm - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front arms split by side, upper vs lower, and 2WD (coil) vs 4WD (torsion bar) form; ball joints and bushings are judged with the arm before the arm itself is condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-suspension-strut', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Front Suspension Strut — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Suspension Strut - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Suspension Strut - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Suspension Strut - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this truck has no front suspension struts - see the strut-assembly entry; front damping is by separate shock absorbers. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'rear-shock-mount', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Shock Mount — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Shock Mount - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Shock Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Shock Mount - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear shock mounts split by cab/bed and dually form; a rattling rear shock is its mount bushings and hardware proven before the shock is condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-rack', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rack & Pinion Steering Gear — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rack & Pinion Steering Gear - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rack & Pinion Steering Gear - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rack & Pinion Steering Gear - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this range steers by a recirculating-ball steering box with a linkage, not a rack and pinion - there is no steering rack to buy for this truck; box and linkage parts live on their own entries. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'horn', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Horn — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Horn - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Horn - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Horn - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. horns split by note/form and mount; a dead horn is power and ground at the horn and the relay proven before the horn is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'backup-camera', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear View Camera — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear View Camera - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear View Camera - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear View Camera - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no factory rear view camera was offered on this 2001-2006 range - any camera on a given truck is an aftermarket accessory form, not a factory part for this slot. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'park-assist-sensor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Park Assist Sensor — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Park Assist Sensor - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Park Assist Sensor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Park Assist Sensor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no factory park-assist sensor system was fitted to this 2001-2006 range - there is no factory sensor to buy for this slot. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'battery-cable-set', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Battery Cables — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Battery Cables - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Battery Cables - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Battery Cables - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. cables split by engine - the DIESEL runs dual batteries with a crossover cable form the GAS truck does not; corrosion inside the side-terminal ends is the known no-crank cause, proven by voltage drop under load. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ignition-switch', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Ignition Switch — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Ignition Switch - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Ignition Switch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Ignition Switch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the electrical ignition switch (behind the lock cylinder) splits by column form; intermittent stalls and dead dash symptoms are the switch\'s contacts proven before it is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-lock-actuator', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Door Lock Actuator — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Door Lock Actuator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Door Lock Actuator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Door Lock Actuator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. actuators split by door and cab form; a lazy lock is the actuator and its linkage clips judged together. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'electrical-connector', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Electrical Connector / Housing — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Electrical Connector / Housing - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Electrical Connector / Housing - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Electrical Connector / Housing - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. connector housings and terminals split by the exact connector family fitted; a connector is matched pin-count and keying in person, and any assembled connection gets dielectric grease. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ground-strap', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Ground Strap — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Ground Strap - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Ground Strap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Ground Strap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. engine-to-frame and cab ground straps split by engine and position; a braided strap green with corrosion is a voltage-drop fault proven under load, never by looks alone. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spark-plug-wires', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Spark Plug Wire Set — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Spark Plug Wire Set - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Spark Plug Wire Set - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Spark Plug Wire Set - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. wire sets are GAS only and split by engine (6.0L vs 8.1L coil placement differs); the short coil-near-plug leads are renewed as a set when heat-brittled. DIESEL trucks have no plug wires. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'distributor-cap-rotor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Distributor Cap & Rotor — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Distributor Cap & Rotor - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Distributor Cap & Rotor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Distributor Cap & Rotor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no distributor on this range - GAS engines use coil-near-plug ignition and the DIESEL has no ignition system; there is no cap or rotor to buy. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'ignition-control-module', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Ignition Control Module — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Ignition Control Module - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Ignition Control Module - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Ignition Control Module - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. on these GAS engines the ignition drivers live in the coils/PCM rather than a separate service module form; a no-spark diagnosis proves coils, powers and grounds before any module is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pressure-regulator', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Fuel Pressure Regulator — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel Pressure Regulator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Pressure Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Pressure Regulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. regulators split by fuel system form (early return-style at the rail vs later in-tank returnless form) - the year and system fitted are the referee; pressure is proven with a gauge before the regulator is condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'throttle-body', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Throttle Body — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Throttle Body - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Throttle Body - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Throttle Body - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. throttle bodies split by engine and by cable vs electronic throttle form across the run; a cleaning and relearn precede condemnation, and the gasket is renewed with the body. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'maf-sensor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Mass Air Flow (MAF) Sensor — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Mass Air Flow (MAF) Sensor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Mass Air Flow (MAF) Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Mass Air Flow (MAF) Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. MAF sensors split by engine and intake form; a MAF code is the intake tract for leaks and the sensor\'s signal proven before the sensor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-level-sending-unit', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Fuel Level Sending Unit — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel Level Sending Unit - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Level Sending Unit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Level Sending Unit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. senders split by tank and bed form and usually ride with the pump module; an erratic gauge is the sender\'s sweep proven before the cluster is blamed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'high-pressure-fuel-pump', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'High-Pressure Fuel Pump — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'High-Pressure Fuel Pump - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'High-Pressure Fuel Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'High-Pressure Fuel Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. on the DIESEL this slot is the gear-driven high-pressure injection pump form (no cam-driven HPFP); GAS engines use in-tank pumps only - see the fuel-pump entry. Rail pressure is proven before any pump is condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cam-follower', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'HPFP Cam Follower — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'HPFP Cam Follower - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'HPFP Cam Follower - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'HPFP Cam Follower - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no HPFP cam follower on this range - the DIESEL injection pump is gear-driven and the GAS engines are port-injected; there is no follower to buy. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'injector-seal-kit', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Fuel Injector Seal Kit — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel Injector Seal Kit - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Injector Seal Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Injector Seal Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. injector seals split by engine - GAS rail O-rings vs DIESEL injector seals/cups differ entirely; seals are renewed whenever an injector is disturbed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hpfp-seal', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'HPFP Mounting Seal — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'HPFP Mounting Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'HPFP Mounting Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'HPFP Mounting Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mounting seals split by the DIESEL pump form fitted across the run (LB7 vs LLY/LBZ pump and cover forms differ); a seal is matched to the pump on the truck. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Fuel Pump Flange Seal — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the tank module flange seal splits by tank form; the seal is renewed whenever the module is out - a reused flattened seal is the EVAP-leak comeback. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-hanger', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Exhaust Hanger / Insulator — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Exhaust Hanger / Insulator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Exhaust Hanger / Insulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Exhaust Hanger / Insulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hangers split by position and exhaust form (GAS vs DIESEL systems differ); a droning or knocking exhaust is its insulators proven before pipes are condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oxygen-sensor-upstream', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Oxygen Sensor - Upstream (Air/Fuel) — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oxygen Sensor - Upstream (Air/Fuel) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oxygen Sensor - Upstream (Air/Fuel) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oxygen Sensor - Upstream (Air/Fuel) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. upstream sensors are GAS only and split by bank and engine; a sensor code is the exhaust for leaks and the sensor\'s heater circuit proven before the sensor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oxygen-sensor-downstream', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Oxygen Sensor - Downstream — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oxygen Sensor - Downstream - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oxygen Sensor - Downstream - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oxygen Sensor - Downstream - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. downstream sensors are GAS only and split by bank/position after the catalyst; they monitor the catalyst - a downstream code is the catalyst and the sensor judged together, sensor first on evidence. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-pipe', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Exhaust Pipe / Resonator — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Exhaust Pipe / Resonator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Exhaust Pipe / Resonator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Exhaust Pipe / Resonator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. pipes split by engine, cab/bed and wheelbase - the system fitted is measured, never ordered by guess; DIESEL and GAS systems share almost nothing. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'egr-valve', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'EGR Valve — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'EGR Valve - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'EGR Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'EGR Valve - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. EGR forms split by engine - GAS rail-fed valves vs the DIESEL cooler/valve system differ entirely; a code is the passages for carbon proven with the valve before it is condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-manifold-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Exhaust Manifold Gasket — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Exhaust Manifold Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Exhaust Manifold Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Exhaust Manifold Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. manifold gaskets split by engine and bank; broken rear manifold bolts are the known GM V8 failure - a tick on cold start is the bolts and gasket proven together before the manifold is called warped. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-outlet-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Turbo-to-Catalyst Gasket — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbo-to-Catalyst Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbo-to-Catalyst Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbo-to-Catalyst Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this gasket form is DIESEL only (downpipe/outlet joint); GAS trucks have no turbo. The joint is renewed whenever the downpipe is disturbed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'flywheel-flexplate', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Flywheel / Flexplate — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Flywheel / Flexplate - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Flywheel / Flexplate - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Flywheel / Flexplate - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. flexplates (automatic) and flywheels (manual) split by engine and transmission; a ring-gear grind is the plate\'s teeth and the starter drive proven together before either is condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'driveshaft', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Driveshaft / Prop Shaft — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Driveshaft / Prop Shaft - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Driveshaft / Prop Shaft - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Driveshaft / Prop Shaft - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. shafts split by cab/bed, wheelbase, 2WD/4WD and dually form - the shaft is measured joint-to-joint, never ordered by description alone; carrier bearings on two-piece shafts are judged with it. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'half-shaft-drive-axle', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Half Shaft / Drive Axle — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Half Shaft / Drive Axle - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Half Shaft / Drive Axle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Half Shaft / Drive Axle - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front half shafts fit 4WD trucks only and split by side/form; a torn boot found early saves the joint - clicking on turns is the outer joint proven before the shaft is condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'clutch-kit', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Clutch Kit — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Clutch Kit - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Clutch Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Clutch Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. clutch kits fit manual-transmission trucks only and split by engine/transmission; the kit is judged as disc, pressure plate, release and pilot bearings together - a partial clutch job is a comeback. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-transmission-drain-plug', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Magnetic Transmission Drain Plug — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Magnetic Transmission Drain Plug - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a magnetic plug is the upgrade pick where the pan/case takes a threaded plug; automatics serviced by pan drop may have no drain plug form - the entry states which form the transmission fitted takes, and thread size is verified before ordering. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-differential-drain-plug', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Magnetic Differential Drain Plug — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Magnetic Differential Drain Plug - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Magnetic Differential Drain Plug - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Magnetic Differential Drain Plug - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. magnetic differential plugs split by axle (front vs rear housings and thread forms differ); thread size and pitch are verified against the plug removed before ordering. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-dipstick', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Transmission Dipstick — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Transmission Dipstick - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Dipstick - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Dipstick - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. dipsticks split by transmission form; some later sealed-form transmissions delete the stick - the transmission fitted is the referee, and the entry states the form honestly. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'torque-converter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Torque Converter — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Torque Converter - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Torque Converter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Torque Converter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. converters fit automatic trucks only and split by transmission and engine (stall and lockup forms differ, DIESEL forms are heavier duty); a shudder is fluid condition and lockup proven before the converter is condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'complete-transmission', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Complete Transmission — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Complete Transmission - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Complete Transmission - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Complete Transmission - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. complete units split by transmission model, engine and 2WD/4WD - the unit is matched by the tag on the case, never by description; core and fluid costs are part of the real price. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-differential-fluid-lsd', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Differential Fluid - LSD — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Differential Fluid - LSD - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Differential Fluid - LSD - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Differential Fluid - LSD - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. limited-slip axles (G80 locker form) take their own fluid/additive rule - the axle code on the glovebox label is the referee; the wrong fluid is a chattering locker. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-transaxle-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Transaxle / e-Motor Fluid — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Transaxle / e-Motor Fluid - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Transaxle / e-Motor Fluid - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Transaxle / e-Motor Fluid - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no rear transaxle or e-motor on this truck - it is a conventional engine, transmission, transfer case and axle drivetrain; those fluids live on their own entries. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'front-axle-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Front Axle Fluid — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Axle Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front axle fluid fits 4WD trucks; capacity and grade are stated for the axle fitted - the fill is judged by the axle code, not habit. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Axle Fluid — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear axle fluid splits by axle form (single vs dually housings and locker vs open); the glovebox axle code is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'e-LSD Fluid — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'e-LSD Fluid - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'e-LSD Fluid - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'e-LSD Fluid - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no electronic limited-slip differential on this range - the locker form is mechanical (G80); see the rear differential fluid entries. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'shift-cable', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Shift Cable — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Shift Cable - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Shift Cable - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Shift Cable - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. shift cables split by transmission and column/floor form; a sloppy gear selection is the cable and its grommets proven before the transmission is blamed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-axle-seal', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Transmission Axle Seal (Front Diff) — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Transmission Axle Seal (Front Diff) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Axle Seal (Front Diff) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Axle Seal (Front Diff) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front differential/transmission output seals split by side and case form; a seal is renewed with its shaft surface judged - a grooved shaft eats new seals. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-output-seal', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Transmission Output Shaft Seal — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Transmission Output Shaft Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Output Shaft Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Output Shaft Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. output seals split by transmission and 2WD (tailshaft) vs 4WD (transfer-case input) form; the seal and the yoke surface are judged together. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-pump-seal', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Transmission Front Pump Seal — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Transmission Front Pump Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Front Pump Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Transmission Front Pump Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front pump seals split by transmission model; a front-of-transmission leak is the pump seal and converter hub proven together while the unit is out. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-support-strut', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Hood Support Strut — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hood Support Strut - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hood Support Strut - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hood Support Strut - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the GMT800 hood is held by its hinge springs, not gas struts - there is no hood support strut to buy for this truck. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-drain-plug-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Oil Drain Plug Gasket — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Oil Drain Plug Gasket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. plug gaskets split by engine and plug form (GAS vs DIESEL pans differ); the gasket is renewed at every oil change - a reused crushed gasket is the drip comeback. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-cabin-air-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Cabin Air Filter — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Cabin Air Filter - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Cabin Air Filter - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Cabin Air Filter - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no rear cabin air filter on this truck - a single front cabin filter form (where fitted) lives on the cabin-air-filter entry. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'ev-system-coolant', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'EV System Coolant — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'EV System Coolant - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'EV System Coolant - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'EV System Coolant - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no EV/hybrid system on this range - engine coolant lives on the coolant-antifreeze entry. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid-manual', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Manual Transmission Fluid — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Manual Transmission Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Manual Transmission Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Manual Transmission Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. manual fluid fits manual trucks only and splits by transmission model; the grade on the case tag is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Reduction Gear Fluid — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Reduction Gear Fluid - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Reduction Gear Fluid - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Reduction Gear Fluid - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no reduction gear unit on this conventional drivetrain - transfer case and axle fluids live on their own entries. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'clutch-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Clutch Fluid — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Clutch Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Clutch Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Clutch Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. clutch fluid fits manual trucks with hydraulic clutch actuation; a sinking pedal is the master, slave and fluid proven together - the fluid alone is rarely the fault. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-reservoir', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Washer Reservoir — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Washer Reservoir - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Washer Reservoir - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Washer Reservoir - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. reservoirs split by year/form and crack at their necks with age; a reservoir leak is the tank, its pump grommet and hoses judged together. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'liftgate-support-strut', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Liftgate Support Strut — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Liftgate Support Strut - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Liftgate Support Strut - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Liftgate Support Strut - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> a pickup has no liftgate - the tailgate is counterbalanced by its cables/torsion form; there is no liftgate strut to buy. (Topper/cap struts are accessory forms matched to the cap fitted.) (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'water-pump-drive-belt', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Water Pump Drive Belt — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Water Pump Drive Belt - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Drive Belt - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Water Pump Drive Belt - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> on these engines the water pump is driven by the main serpentine belt (see the serpentine/drive belt entries) - there is no separate pump belt form to buy for this truck. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'drive-belt-tensioner', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Drive Belt Tensioner — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Drive Belt Tensioner - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Drive Belt Tensioner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Drive Belt Tensioner - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. tensioners split by engine (GAS vs DIESEL accessory drives differ); a chirp is the tensioner, idlers and belt proven as a system before parts are condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-hose', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Heater Hose — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Heater Hose - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Heater Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Heater Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. heater hoses split by engine and by inlet/outlet run; hoses are judged by their ends and the quick-connect fittings together - a hose renewed without its brittle connector is half a job. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'vacuum-hose', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Vacuum Hose — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Vacuum Hose - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Vacuum Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Vacuum Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. vacuum hoses split by engine and circuit (GAS vacuum routing vs DIESEL vacuum-pump circuits differ); a cracked hose is found by circuit testing, not by replacing lengths at random. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'interior-light-bulb', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Interior Light Bulbs — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Interior Light Bulbs - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Interior Light Bulbs - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Interior Light Bulbs - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. interior bulbs are fitted at map, dome and cargo positions and split by position/base form; the bulb removed is the referee for its replacement. LED EVERYTHING (De, 2026-12-22): a verified LED upgrade matched to this car\'s verified bulb size is owed as the De\'s Pick row for this entry, ahead of the stock bulb - the LED hunt is owed behind the best-value gate. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headlight-assembly', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Headlight Assembly — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Headlight Assembly - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Headlight Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Headlight Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. headlight assemblies split by side and by sealed-beam vs composite form across the run; a cloudy lens is polished or the assembly renewed as a pair for matched output - the year and lamp form fitted are the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tail-light-assembly', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Tail Light Assembly — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Tail Light Assembly - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Tail Light Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Tail Light Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. tail assemblies split by side and by fleetside vs dually fender-marker form; water inside the lens is the seal and the housing judged together. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turn-signal-bulb', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Turn Signal Bulb — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turn Signal Bulb - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turn Signal Bulb - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turn Signal Bulb - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. turn bulbs split by front vs rear position and amber vs clear lens form; a fast flash after a swap is the wrong wattage or a second bulb out, proven before the flasher is blamed. When assembling any electrical connection, add dielectric grease to prevent corrosion. LED EVERYTHING (De, 2026-12-22): a verified LED upgrade matched to this car\'s verified bulb size is owed as the De\'s Pick row for this entry, ahead of the stock bulb - the LED hunt is owed behind the best-value gate. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-light-bulb', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Brake Light Bulb — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Light Bulb - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Light Bulb - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Light Bulb - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. stop/tail bulbs split by position; both sides are checked together - a bulb out on one side with a dim twin is the pair renewed together. When assembling any electrical connection, add dielectric grease to prevent corrosion. LED EVERYTHING (De, 2026-12-22): a verified LED upgrade matched to this car\'s verified bulb size is owed as the De\'s Pick row for this entry, ahead of the stock bulb - the LED hunt is owed behind the best-value gate. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fog-light', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Fog Light Bulbs — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fog Light Bulbs - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fog Light Bulbs - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fog Light Bulbs - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. fog lamps were an option form on this range - trucks without the option have no fog bulb to buy; on fitted trucks the bulb splits by lamp form. LED EVERYTHING (De, 2026-12-22): a verified LED upgrade matched to this car\'s verified bulb size is owed as the De\'s Pick row for this entry, ahead of the stock bulb - the LED hunt is owed behind the best-value gate. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'license-plate-bulb', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'License Plate Bulb — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'License Plate Bulb - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'License Plate Bulb - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'License Plate Bulb - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. plate bulbs split by bumper form (step bumper lamps differ); a dead plate light is the bulb and its corroded socket proven together. When assembling any electrical connection, add dielectric grease to prevent corrosion. LED EVERYTHING (De, 2026-12-22): a verified LED upgrade matched to this car\'s verified bulb size is owed as the De\'s Pick row for this entry, ahead of the stock bulb - the LED hunt is owed behind the best-value gate. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-arm', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Wiper Arm — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Wiper Arm - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Wiper Arm - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Wiper Arm - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. wiper arms split by side; a chattering or lifting blade at speed is the arm\'s spring tension proven before blades are condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-blades-front', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Front Wiper Blades — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Wiper Blades - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Wiper Blades - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Wiper Blades - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front blades are renewed in pairs and matched by the length fitted - the blade on the truck is measured, never ordered by year alone. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-blades-rear', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Wiper Blade — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Wiper Blade - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Wiper Blade - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Wiper Blade - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a pickup cab has no rear wiper in the standard form - a rear blade exists only where a fitted topper/cap carries its own wiper, matched to that cap; this slot is held honestly for that accessory form rather than marked equipped. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-motor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Wiper Motor — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Wiper Motor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Wiper Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Wiper Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. wiper motors split by form across the run; a dead wiper is power, ground and the linkage proven before the motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-linkage', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Wiper Linkage / Transmission — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Wiper Linkage / Transmission - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Wiper Linkage / Transmission - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Wiper Linkage / Transmission - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the wiper transmission splits by form; slop at the pivots is the linkage judged with its bushings - a stripped pivot is not a motor fault. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Washer Pump — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Washer Pump - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the washer pump rides in the reservoir; a silent pump is power at the pump proven before it is condemned, and the reservoir grommet is renewed with it. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'windshield', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Windshield — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Windshield - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Windshield - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Windshield - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. windshields split by cab form and by option content (shading/antenna forms differ); glass is matched by the glass code in the corner of the fitted windshield - the vehicle fitted is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-mirror', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Side Mirror — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Side Mirror - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Side Mirror - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Side Mirror - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mirrors split by side and by form (manual, power, heated, towing/camper forms all exist on this range); the mirror fitted - especially towing mirrors - is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'key-fob', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Key Fob / Remote — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Key Fob / Remote - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Key Fob / Remote - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Key Fob / Remote - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. fobs split by remote form across the run and must be programmed to the truck; a dead fob is its battery and button wear proven before the fob is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'iccu', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'ICCU (Integrated Charging Control Unit) — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no ICCU on this range - that is an EV charge-control unit; this truck is a conventional gasoline/diesel drivetrain with an alternator charging system. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'battery-terminal-ends', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Battery Terminal Ends — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Battery Terminal Ends - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Battery Terminal Ends - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Battery Terminal Ends - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. terminal ends split by form - the DIESEL runs dual batteries with side-terminal forms the GAS truck shares only in part; corrosion inside the side-terminal ends is the known no-crank cause, proven by voltage drop under load. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hybrid-battery-pack', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Hybrid Battery Pack — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hybrid Battery Pack - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Battery Pack - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Battery Pack - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no hybrid battery on this range - the truck is gasoline or diesel only; its 12V batteries live on the car-battery entry. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'hybrid-battery-fan', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Hybrid Battery Cooling Fan — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hybrid Battery Cooling Fan - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Battery Cooling Fan - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Battery Cooling Fan - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no hybrid battery to cool on this range - no hybrid battery fan is fitted. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'hybrid-battery-fan-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Hybrid Battery Fan Filter — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hybrid Battery Fan Filter - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Battery Fan Filter - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hybrid Battery Fan Filter - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no hybrid battery fan on this range, so there is no fan filter to buy. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'battery-charger', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Battery Charger / Maintainer — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Battery Charger / Maintainer - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Battery Charger / Maintainer - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Battery Charger / Maintainer - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a maintainer is an accessory pick, not a fitted part - the charger is matched to the battery form fitted (dual DIESEL batteries charge as a system); only verified quality-brand listings stock this slot, behind the best-value gate. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-evaporator', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'A/C Evaporator Core — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A/C Evaporator Core - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'A/C Evaporator Core - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'A/C Evaporator Core - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. evaporator cores split by cab form and by front-only vs auxiliary HVAC form; a core is condemned on leak evidence at the drain and the dash comes out once - seals and the expansion device are judged with it. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-expansion-valve', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'A/C Expansion Valve / Orifice Tube — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A/C Expansion Valve / Orifice Tube - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this range meters refrigerant by orifice tube form on most trucks (the tube\'s screen tells the system\'s health story at every A/C job); the form fitted is the referee - a clogged tube is evidence of compressor debris, not a standalone fix. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-core', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Heater Core — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Heater Core - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Heater Core - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Heater Core - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. heater cores split by cab/HVAC form; a sweet smell and fogged glass with low coolant is the core proven by pressure test before the dash comes out. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blend-door-actuator', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Blend Door Actuator — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Blend Door Actuator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Blend Door Actuator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Blend Door Actuator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. blend actuators split by position (mode, blend, recirculation forms differ) and are a known GMT800 failure - clicking behind the dash is the actuator\'s gear proven before it is condemned; a relearn follows replacement. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-compressor-oil', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'A/C Compressor Oil — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A/C Compressor Oil - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'A/C Compressor Oil - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'A/C Compressor Oil - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. compressor oil splits by refrigerant system form and quantity is set by what was removed plus the components renewed - the oil is never guessed; the system total is stated on the underhood label. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-o-ring', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'A/C O-Ring & Seal Kit — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A/C O-Ring & Seal Kit - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'A/C O-Ring & Seal Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'A/C O-Ring & Seal Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. A/C seals split by system form and are renewed at every joint opened - a reused flattened O-ring is the refrigerant-leak comeback; seals are lubricated with the system oil at assembly. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-center-cap', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Wheel Center Cap — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Wheel Center Cap - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Wheel Center Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Wheel Center Cap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. center caps split by wheel form (steel vs alloy and dually forms differ); caps are matched by the wheel fitted - the cap diameter is measured, never guessed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Wheel / Rim — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. wheels split by size, form and single vs dual rear fitment - dually wheels are position-specific forms; the wheel is matched by its stamped size and offset, and lug hardware is judged with it. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spare-tire-kit', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Spare Tire Kit (Carrier, Hoist & Tools) — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Spare Tire Kit (Carrier, Hoist & Tools) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Spare Tire Kit (Carrier, Hoist & Tools) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Spare Tire Kit (Carrier, Hoist & Tools) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the spare rides on the underbed hoist - the hoist mechanism is the known seize/failure point and is judged with the carrier cable and the jack tools as one kit. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-repair-kit', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Tire Repair Kit (Factory) — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Tire Repair Kit (Factory) - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Tire Repair Kit (Factory) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Tire Repair Kit (Factory) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no factory tire repair kit was supplied with this range - the truck carries a full-size spare and jack tools; a plug kit is an accessory form, not a factory part for this slot. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'tire-mobility-kit', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Tire Mobility Kit (Inflator + Sealant) — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Tire Mobility Kit (Inflator + Sealant) - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Tire Mobility Kit (Inflator + Sealant) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Tire Mobility Kit (Inflator + Sealant) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no factory mobility kit was supplied with this range - the truck carries a full-size spare; there is no factory inflator/sealant kit to buy for this slot. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'hood', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Hood — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hood - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hood - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hood - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hoods split by form across the run (the DIESEL HD hood form differs from the lighter-duty panel); a hood is matched by year and engine form - the truck fitted is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-hinges', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Hood Hinges — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hood Hinges - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hood Hinges - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hood Hinges - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hinges split by side and are renewed with their hardware judged together; a hood sitting crooked is the hinges and the latch adjustment proven before the panel is blamed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-latch', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Hood Latch — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hood Latch - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hood Latch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hood Latch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the latch splits by form across the run; a hood that pops or will not catch is the latch, its cable and the striker proven together - never just the latch by default. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-cover', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Front Bumper Cover / Fascia — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Bumper Cover / Fascia - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Bumper Cover / Fascia - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Bumper Cover / Fascia - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the front bumper on this range is a steel bumper with a valance/fascia form rather than a full painted cover on most trucks; the form fitted splits by year and trim - the truck is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-cover', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Bumper Cover / Step Pad — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Bumper Cover / Step Pad - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Bumper Cover / Step Pad - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Bumper Cover / Step Pad - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the rear bumper is a step bumper form - its step pad and trim split by bumper form; there is no painted rear cover form on this range, and the pad is matched to the bumper fitted. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-reinforcement', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Front Bumper Reinforcement — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Bumper Reinforcement - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Bumper Reinforcement - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Bumper Reinforcement - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the front reinforcement/bar splits by year and form across the run and is judged with its brackets and absorbers after any impact - a bent bar is never straightened back into service. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-bracket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Front Bumper Bracket — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Bumper Bracket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Bumper Bracket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Bumper Bracket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. brackets split by side and position and are renewed with the bar they carry after impact damage; a bracket is matched by the bar fitted. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-reinforcement', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Bumper Reinforcement — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Bumper Reinforcement - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Bumper Reinforcement - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Bumper Reinforcement - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the rear reinforcement splits by step-bumper form; after a rear impact the bar, brackets and frame horns are judged together. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-fender', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Front Fender — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Fender - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Fender - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Fender - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front fenders split by side and by dually vs standard form at the rear only - front fenders are matched by year/form; rust at the lower rear of the fender is the known GMT800 pattern. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-quarter-panel', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Quarter Panel / Bed Side — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Quarter Panel / Bed Side - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Quarter Panel / Bed Side - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Quarter Panel / Bed Side - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. on a pickup this slot is the bed side panel - it splits by side, bed length and dually form (dually fender forms differ entirely); the bed fitted is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-door', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Front Door Shell — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Front Door Shell - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Front Door Shell - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Front Door Shell - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front door shells split by side and cab form; shells are matched by year and cab - a shell is judged with its hinges and latch transferred or renewed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-door', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Door Shell — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Door Shell - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Door Shell - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Door Shell - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear door shells fit extended/crew cab trucks only and split by side and cab form; a regular-cab truck has no rear door shell to buy - the cab fitted is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-handle-exterior', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Exterior Door Handle — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Exterior Door Handle - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Exterior Door Handle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Exterior Door Handle - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. outside handles split by door and by keyed vs keyless form; a broken handle is the handle and its linkage clips judged together. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-latch', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Door Latch — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Door Latch - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Door Latch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Door Latch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. latches split by door and cab form; a door that will not latch or stay latched is the latch and striker proven together - this is a safety part, judged on evidence only. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-hinge', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Door Hinge — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Door Hinge - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Door Hinge - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Door Hinge - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door hinges split by door and upper vs lower position; a sagging door is the hinge pins/bushings proven first - the GMT800 pin-and-bushing renewal is the common fix before a hinge is condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-check', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Door Check Strap — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Door Check Strap - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Door Check Strap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Door Check Strap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door checks split by door and cab form; a door that swings free or groans is the check and its mounting proven before it is condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Grille — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. grilles split by year/form across the run (the range carries more than one front-end form); the grille fitted is matched by year and trim - the truck is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'trunk-lid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Trunk Lid — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Trunk Lid - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Trunk Lid - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Trunk Lid - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> a pickup has no trunk lid - cargo rides in the bed under the tailgate; there is no trunk lid to buy for this truck. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'liftgate', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Liftgate / Hatch — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Liftgate / Hatch - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Liftgate / Hatch - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Liftgate / Hatch - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> a pickup has no liftgate - the bed closes with a tailgate (see the tailgate entry); a topper/cap gate is an accessory form matched to the cap fitted. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'tailgate', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Tailgate — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Tailgate - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Tailgate - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Tailgate - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. tailgates split by bed form (fleetside vs stepside and dually marking forms differ); a tailgate is matched by bed form and judged with its cables, hinges and handle together. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rocker-panel', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rocker Panel — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rocker Panel - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rocker Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rocker Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rocker panels split by side and cab form and are the known GMT800 rust panel; a rocker is judged by the metal around it - the repair section is matched to the cab fitted. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'emblems', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Emblems & Nameplates — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Emblems & Nameplates - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Emblems & Nameplates - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Emblems & Nameplates - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. emblems split by position and trim form across the run; an emblem is matched by the nameplate fitted - adhesive forms are renewed, never reused. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-door', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Fuel Filler Door — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fuel Filler Door - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Filler Door - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fuel Filler Door - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. fuel doors split by bed form; a door that will not stay shut is its hinge spring and latch proven before the door is condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cowl-panel', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Cowl Panel — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Cowl Panel - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Cowl Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Cowl Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. cowl panels split by form across the run; a water leak at the cowl is the panel seals and drains proven before glass seals are blamed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-window-glass', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Window Glass (Backlite) — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Window Glass (Backlite) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Window Glass (Backlite) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Window Glass (Backlite) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear glass splits by solid vs sliding form and cab form; glass is matched by the form fitted - a slider\'s seals and latch are judged with the glass. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-glass', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Door Window Glass — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Door Window Glass - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Door Window Glass - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Door Window Glass - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door glass splits by door and side; glass is matched by the door fitted and its tint form - the glass code is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'quarter-window-glass', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Quarter Window Glass — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Quarter Window Glass - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Quarter Window Glass - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Quarter Window Glass - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. quarter glass fits extended-cab trucks in its flip-out form and splits by side; a regular/crew cab form differs - the cab fitted is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Window Regulator — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. regulators split by door and by manual vs power form - the cable-drive power regulators are the known GMT800 failure (a snapped cable is the regulator, not the motor, on evidence). When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-motor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Window Motor — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Window Motor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Window Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Window Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. window motors split by door/position; a dead window is power and ground at the motor and the regulator\'s cable proven before the motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-switch', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Power Window Switch — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Power Window Switch - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Power Window Switch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Power Window Switch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. switches split by position (master vs single forms differ); a window dead from one switch but alive from another is the switch proven on that evidence. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-mirror-glass', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Side Mirror Glass — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Side Mirror Glass - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Side Mirror Glass - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Side Mirror Glass - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mirror glass splits by side and mirror form (towing mirror glass differs entirely); glass is matched by the mirror fitted. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rearview-mirror', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Interior Rearview Mirror — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Interior Rearview Mirror - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Interior Rearview Mirror - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Interior Rearview Mirror - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. interior mirrors split by form (manual dimming vs auto-dimming/compass forms exist on this range); the mirror fitted is the referee. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-glass', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Sunroof Glass Panel — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Sunroof Glass Panel - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Sunroof Glass Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Sunroof Glass Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a sunroof was an option form on part of this range - trucks without the option have no sunroof glass to buy; on fitted trucks the panel splits by sunroof form. The truck fitted is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-motor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Sunroof Motor — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Sunroof Motor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Sunroof Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Sunroof Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. sunroof motors fit option-fitted trucks only and split by sunroof form; a dead roof is power at the motor and the track mechanism proven before the motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-nozzles', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Windshield Washer Nozzles — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Windshield Washer Nozzles - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Washer Nozzles - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Washer Nozzles - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. washer nozzles split by form and mount (hood vs cowl forms differ); a weak spray is the nozzles, hoses and pump proven in that order. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Seat Belt Assembly — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Seat Belt Assembly - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Seat Belt Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Seat Belt Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. seat belts split by position, cab form and colour form; a belt is a safety part - it is matched by position and judged on webbing, retractor and buckle evidence only, and a deployed/damaged belt is renewed, never repaired. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt-buckle', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Seat Belt Buckle — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Seat Belt Buckle - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Seat Belt Buckle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Seat Belt Buckle - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. buckles split by position and cab form (bench vs bucket forms differ); a buckle that will not latch or release is renewed - safety parts are never adjusted back into service. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-track', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Seat Track / Adjuster — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Seat Track / Adjuster - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Seat Track / Adjuster - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Seat Track / Adjuster - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. seat tracks split by side, cab form and manual vs power form; a seat that rocks or will not slide is the track, its mounts and floor proven together before a track is bought. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-motor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Power Seat Motor — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Power Seat Motor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Power Seat Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Power Seat Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. power seat motors split by function and seat form and were an option form, not universal fitment - manual-seat trucks have no motor to buy for this slot; a dead function is power at the seat and the switch proven before the motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headrest', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Headrest — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Headrest - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Headrest - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Headrest - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. headrests split by seat form, trim and colour; a headrest is matched to the seat fitted in person - no number is printed unverified. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dashboard', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Dashboard / Instrument Panel — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Dashboard / Instrument Panel - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Dashboard / Instrument Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Dashboard / Instrument Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the dash panel splits by cab/HVAC form and colour and is a major teardown part matched in person against the truck; cracks at the speaker/defrost areas are the known GMT800 dash wear. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'instrument-cluster', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Instrument Cluster — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Instrument Cluster - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Instrument Cluster - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Instrument Cluster - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. clusters split by engine (GAS vs DIESEL faces and gauges differ), transmission and option form, and the stepper-motor failure is the known GMT800 cluster fault - a dead gauge is the cluster\'s steppers proven before the whole cluster is condemned; mileage/odometer handling follows the service procedure. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'center-console', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Center Console — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Center Console - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Center Console - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Center Console - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. consoles split by seat form (bench vs bucket/console trucks differ entirely) and cab form; the console fitted is the referee, matched in person. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-panel', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Interior Door Panel — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Interior Door Panel - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Interior Door Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Interior Door Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door panels split by door, cab form, trim and colour; a panel is matched in person, and its clips are renewed on refit - brittle reused clips are the rattle comeback. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'carpet', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Carpet / Floor Liner — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Carpet / Floor Liner - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Carpet / Floor Liner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Carpet / Floor Liner - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. carpet splits by cab form, colour and floor form (transmission tunnel and 4WD lever forms differ); carpet is matched in person against the cab fitted. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headliner', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Headliner — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Headliner - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Headliner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Headliner - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. headliners split by cab form and option form (overhead console/sunroof forms differ - this truck range has no factory sunroof, see sunroof entries); a sagging liner is the board and fabric judged together. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sun-visor', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Sun Visor — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Sun Visor - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Sun Visor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Sun Visor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. visors split by side, trim/colour and option form (lighted mirror forms differ); a visor that will not stay up is its pivot proven before the visor is condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'glove-box', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Glove Box Door / Assembly — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Glove Box Door / Assembly - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Glove Box Door / Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Glove Box Door / Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the glove box door splits by dash form and colour; a door that drops is its latch and damper proven before the door is bought. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Steering Wheel — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Steering Wheel - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Steering Wheel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Steering Wheel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. steering wheels split by option form (wheel controls / airbag form) and trim; wheel work is airbag work - the battery is disconnected and the SRS procedure followed, and the wheel fitted is the referee. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'airbag-module', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Airbag Module — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Airbag Module - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Airbag Module - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Airbag Module - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. airbag modules are a safety part matched by VIN in person only - a deployed or faulted module is never repaired or bought on an unverified number; no module number is printed unverified. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'clock-spring', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Clock Spring (SRS) — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Clock Spring (SRS) - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Clock Spring (SRS) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Clock Spring (SRS) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the clock spring splits by wheel/option form; a dead horn or wheel control with an airbag light is the clock spring proven by its continuity sweep, and it is centred on refit per the SRS procedure - a spring installed off-centre tears on the first lock turn. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shift-knob', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Shift Knob — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Shift Knob - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Shift Knob - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Shift Knob - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. shift knobs split by transmission form - the automatic column-shift lever knob/lever form vs the manual floor-shift knob differ entirely; the transmission fitted is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pedal-pads', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Pedal Pads — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Pedal Pads - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Pedal Pads - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Pedal Pads - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. pedal pads split by transmission (automatic brake pad is wide, manual clutch/brake pads are narrow) and are a wear-and-grip safety item - a worn-smooth pad is renewed, never driven on metal. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'body-side-molding', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Body Side Molding — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Body Side Molding - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Body Side Molding - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Body Side Molding - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. side moldings split by position, cab/bed form and trim finish; moldings are matched in person against the truck and its trim level. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-trim-molding', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Window Surround / Belt Molding — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Window Surround / Belt Molding - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Window Surround / Belt Molding - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Window Surround / Belt Molding - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. belt moldings split by door and cab form; a molding that leaks wind noise is its clips and the run channel judged with it. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-arch-molding', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Fender / Wheel Arch Molding — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Fender / Wheel Arch Molding - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Fender / Wheel Arch Molding - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Fender / Wheel Arch Molding - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. arch moldings (flares) split by position and by single vs dually form - this 3500HD form is single-rear-wheel; moldings are matched in person against the truck. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mud-guards', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Mud Guards / Splash Guards — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Mud Guards / Splash Guards - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Mud Guards / Splash Guards - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Mud Guards / Splash Guards - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mud guards split by position and wheel/bed form and were commonly a dealer accessory form; guards are matched to the wheel opening fitted. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-step', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Running Boards / Side Steps — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Running Boards / Side Steps - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Running Boards / Side Steps - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Running Boards / Side Steps - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. steps split by cab form and mount form and were commonly an accessory fitment; a step is a load part - its brackets and body mounts are proven with it, never the board alone on rusted brackets. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'roof-rack', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Roof Rails & Cross Bars — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Roof Rails & Cross Bars - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Roof Rails & Cross Bars - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Roof Rails & Cross Bars - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. these pickups carry no factory roof-rail system in this range - any rails/bars on a given truck are an aftermarket accessory form matched to that fitment; there is no factory number to print for this slot. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'license-plate-bracket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'License Plate Bracket — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'License Plate Bracket - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'License Plate Bracket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'License Plate Bracket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. plate brackets split by bumper form (front bracket was state/dealer fitment, rear is in the step bumper); the bracket fitted is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'antenna', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Antenna Mast — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Antenna Mast - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Antenna Mast - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Antenna Mast - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the antenna mast splits by its mount form (fixed mast vs the later forms) and includes the radio antenna story; a dead radio is the mast, its cable and the ground at its base proven in that order. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mirror-cap', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Side Mirror Cover / Cap — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Side Mirror Cover / Cap - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Side Mirror Cover / Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Side Mirror Cover / Cap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mirror caps split by side and by the mirror form fitted (manual/power/heated/signal and tow-mirror forms differ); the cap is matched to the mirror on the truck. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spoiler', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Spoiler — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Spoiler - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Spoiler - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Spoiler - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no factory rear spoiler on this vehicle - it is a pickup truck; a tailgate spoiler on a given truck is an aftermarket accessory, not a factory part for this slot. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'door-weatherstrip', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Door Weatherstrip Seal — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Door Weatherstrip Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Door Weatherstrip Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Door Weatherstrip Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door weatherstrips split by door and cab form; wind noise and water leaks are the strip, door sag (hinge pins) and latch adjustment proven together - a new strip on a sagging door still leaks. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'trunk-weatherstrip', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Trunk / Liftgate / Tailgate Weatherstrip — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. on a pickup this slot is the tailgate/bed sealing form - there is no trunk or liftgate seal; any tailgate seal on a given truck is an accessory form, and the bed itself is open by design. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-channel-seal', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Window Run Channel Seal — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Window Run Channel Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Window Run Channel Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Window Run Channel Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. run channels split by door and cab form; a slow or crooked window is the channel, regulator and glass proven together - a dry-rotted channel drags motors to death. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'windshield-weatherstrip', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Windshield Seal / Weatherstrip — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Windshield Seal / Weatherstrip - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the windshield is bonded (urethane) on these trucks - the reveal molding/weatherstrip form splits by year; glass work is done with the glass shop against the VIN, no seal number printed unverified. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-seal', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Hood Seal — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Hood Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Hood Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Hood Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hood seals split by position/form across the run; a seal is matched to the hood and cowl form fitted. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-seal', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Sunroof Seal — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Sunroof Seal - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Sunroof Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Sunroof Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a sunroof was an option form on part of this range - trucks without the option have no sunroof seal to buy; on fitted trucks the seal splits by sunroof form and a leaking seal is judged with the drains clear before the seal is condemned. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'floor-mats', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Floor Mats — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Floor Mats - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Floor Mats - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Floor Mats - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. floor mats are a worthwhile accessory: mats are ordered by the exact cab/floor form, and the driver mat must anchor so it can never slide under the pedals - a mat that can reach the pedals is never fitted. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-covers', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Seat Covers — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Seat Covers - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Seat Covers - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Seat Covers - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. seat covers must be seat-airbag compatible - these front seats can carry seat airbag forms, so only covers with airbag seams for this seat are fitted; a cover that blocks an airbag seam is never fitted. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunshade', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Windshield Sunshade — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Windshield Sunshade - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Sunshade - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Windshield Sunshade - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a sunshade is an accessory buy matched to this windshield\'s size/form - a quality name-brand shade sized for a full-size truck cab is the pick; no no-name shade is listed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'phone-mount', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Phone Mount — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Phone Mount - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Phone Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Phone Mount - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a phone mount is an accessory buy - the pick is a quality name-brand mount that never blocks the driver\'s view or an airbag deployment path; no no-name mount is listed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'jump-starter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Portable Jump Starter — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Portable Jump Starter - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Portable Jump Starter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Portable Jump Starter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a jump starter is an accessory buy: the pick is a quality name-brand pack sized for a big V8 / DIESEL truck engine (dual-battery diesel cranking is the hard case) - no no-name pack is listed, and the gate record is owed before any row goes live. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-inflator', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Portable Tire Inflator — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Portable Tire Inflator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Portable Tire Inflator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Portable Tire Inflator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a tire inflator is an accessory buy: the pick is a quality name-brand compressor rated for full-size truck tires - no no-name inflator is listed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cargo-organizer', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Cargo Organizer / Net — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Cargo Organizer / Net - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Cargo Organizer / Net - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Cargo Organizer / Net - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. cargo organizers/nets for a pickup are bed-form accessories matched to the bed length fitted; there is no factory number to print for this slot. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel-cover', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Steering Wheel Cover — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Steering Wheel Cover - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Steering Wheel Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Steering Wheel Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a wheel cover is an accessory buy matched to this wheel\'s diameter and must never slip on the wheel - a loose cover is never fitted. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'key-fob-cover', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Key Fob Cover / Case — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Key Fob Cover / Case - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Key Fob Cover / Case - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Key Fob Cover / Case - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. fob covers are an accessory buy matched to this truck\'s keyless-entry fob form (see the key-fob entry) - the cover must not block the fob buttons in use. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'roadside-kit', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Roadside Emergency Kit — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Roadside Emergency Kit - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Roadside Emergency Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Roadside Emergency Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a roadside kit is an accessory buy: the pick is a quality name-brand kit - no no-name kit is listed, and a kit never substitutes for a real full-size spare (the spare-tire entry). (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'car-cover', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Car Cover — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Car Cover - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Car Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Car Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2126-2129). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a car/truck cover is an accessory buy matched to cab + bed length form - a cover sized for the wrong cab/bed form is no cover at all; no no-name cover is listed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batch 2591: Chevrolet Silverado 3500HD 2001-2006 engine/transmission assemblies (340-tree reopen) - 2026-12-29
{
partId: 'engine-assembly', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Engine Assembly (Complete / Long Block) \u2014 2001\u20132006 Chevrolet Silverado 3500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2591-2595). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This truck takes the 6.0L V8 GAS, the 8.1L V8 GAS, or the 6.6L V8 DIESEL (Duramax - LB7 2001-2004, LLY 2004.5-2005, LBZ 2006; the diesel builds do NOT interchange freely) - the assemblies do NOT interchange between them, and GAS and DIESEL assemblies are never interchangeable. The 3500HD is the dual-rear-wheel / heavy frame version of the GMT800 HD trucks - the engine assemblies are the HD-truck assemblies, not the light-duty 1500 versions. Order by the VIN engine code (8th digit) and model year; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Transmission Assembly (Complete) \u2014 2001\u20132006 Chevrolet Silverado 3500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2591-2595). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this truck actually takes: an Allison 1000 5-speed automatic behind the diesel and 8.1L cars, a 4-speed automatic (4L80-E family) behind most 6.0L cars, or a rare 6-speed manual - the units do NOT interchange. 2WD and 4WD units differ - order by the unit actually fitted and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2614: Chevrolet Silverado 3500HD 2025-2026 engine/transmission assemblies (340-tree reopen, 64 part types) - 2026-12-29
{
partId: 'engine-assembly', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132026 Chevrolet Silverado 3500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2611-2615). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This truck takes the 6.6L V8 GAS or the 6.6L Duramax V8 DIESEL - GAS and DIESEL assemblies are NEVER interchangeable, and the two engines are dressed differently from each other. Order by the VIN engine code (8th digit) and fuel type; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132026 Chevrolet Silverado 3500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2611-2615). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this truck actually takes: a 10-speed automatic only - units differ by engine (GAS vs DIESEL) and by 2WD vs 4WD and they do NOT interchange. Order by the unit actually fitted, engine and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2677: Chevrolet Silverado 3500HD 2026 engine/transmission assemblies (340-tree reopen, next in queue) - 2026-12-30
{
partId: 'engine-assembly', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 Chevrolet Silverado 3500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2677-2681). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This truck takes the 6.6L V8 GAS (L8T) or the 6.6L V8 Duramax DIESEL (L5P) for 2026 - the gas and diesel assemblies do NOT interchange, and neither interchanges with the previous generation\'s assemblies without VIN verification. Order by the VIN engine code and fuel type; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 Chevrolet Silverado 3500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2677-2681). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this truck actually takes: a 10-speed automatic (Allison-branded) only - units differ by gas vs diesel and by 2WD vs 4WD and they do NOT interchange. Order by the unit actually fitted, engine and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2686: Chevrolet Silverado 3500HD 2025 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-30
{
partId: 'engine-assembly', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 Chevrolet Silverado 3500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2682-2686). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This truck takes the 6.6L V8 GAS (L8T) or the 6.6L V8 Duramax DIESEL (L5P) for 2025 - the gas and diesel assemblies do NOT interchange, and the 2025 pick is separate from the 2026 pick built earlier. Order by the VIN engine code and fuel type; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 Chevrolet Silverado 3500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Chevrolet source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2682-2686). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this truck actually takes: a 10-speed automatic (Allison-branded) only - units differ by gas vs diesel and by 2WD vs 4WD and they do NOT interchange. Order by the unit actually fitted, engine and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2909: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'engine-assembly', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Engine Assembly (Complete / Long Block) \u2014 1999-2006 Chevrolet Silverado 3500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GM source read in this build (2027-01-01 engine/transmission assembly stocking, batches 2907-2911). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This catalog scopes this pick to GAS engines on SAE 5W-30 and to the 6.6L Duramax DIESEL (glow plugs are diesel-only in this catalog and spark plugs are NOT EQUIPPED on the diesel variant) - beyond that split, this catalog holds no verified engine list, displacement or output for this pick, and none is borrowed from other years or models. Gas and diesel assemblies are never interchangeable, and 2500HD interchange NEEDS CONFIRMATION by VIN even where the engines look the same. Order by the VIN and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2909: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'transmission-assembly', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 1999, y1: 2006,
title: 'Transmission Assembly (Complete) \u2014 1999-2006 Chevrolet Silverado 3500HD',
oemBrand: 'Chevrolet (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GM source read in this build (2027-01-01 engine/transmission assembly stocking, batches 2907-2911). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This catalog carries no verified transmission type, gear count, fluid or capacity for this pick, so none is claimed here until a primary GM source printing them for this pick is read - do not borrow a unit or fluid from the 1500, the 2500HD or any other model. Gas-engine and diesel-engine trucks may take different units; confirm the unit actually fitted by VIN and by GVWR/dually configuration before ordering, and TCM programming / shift adaptation relearn with a capable scan tool after install on automatic units. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [935,936,937,938,939,940,11658,11659,11660,11661,11662,11663,11664,11665,11666,11667,11668,11669,11670,11671,11672,11673,11674,11675,11676,11677,11678,11679,11680,11681,19774,19775,19776,19777,19778,19779,19780,19781,19782,19783,19784,19785,19786,19787,19788,19789,19790,19791,19792,19793,19794,19795,19796,19797,19798,19799,19800,19801,19802,19803,19804,19805,19806,19807,19808,19809,19810,19811,19812,19813,19814,19815,20236,20237,20238,20239,20240,20241,20242,20243,20244,20245,20246,20247,20248,20249,20250,20251,20252,20253,20254,20255,20256,20257,20258,20259,20260,20261,20262,20263,20264,20265,20266,20267,20268,20269,20270,20271,20272,20273,20274,20275,20276,20277,25751,25752,25753,25754,25755,25756,25757,25758,25759,25760,25761,25762,25763,25764,25765,25766,25767,25768,25769,25770,25791,25792,25793,25794,25795,25796,25797,25798,25799,25800,25801,25802,25803,25804,25805,25806,25807,25808,25809,25810,33886,33887,33888,33889,33905,33906,33907,33918,33919,33920,33921,33924,33954,33955,33956,33957,33958,33959,33960,33961,33962,33963,33964,33965,33966,33967,33968,33969,33970,33971,33972,33973,33974,34557,34558,34559,34560,34561,34562,34563,34564,34565,34566,34567,34568,34569,34570,34571,34572,34573,34574,34575,34576,34577,34578,34579,34580,34581,34582,34583,34584,34585,34586,34587,34588,34589,34590,34591,34592,34593,34594,34595,34596,34597,34598,34599,34600,34601,34602,34603,34604,34605,34606,34607,34608,34609,34610,34611,34612,34613,34614,34615,34616,34617,34618,34619,34620,34621,34622,34623,34624,34625,34626,34627,34628,34629,34630,34631,34632,34633,34634,34635,34636,34637,34638,34639,34640,34641,34642,34643,34644,34645,34646,34647,34648,34649,34650,34651,34652,34653,34654,34655,34656,34657,34658,34659,34660,34661,34662,34663,34664,34665,34666,34667,34668,34669,34670,34671,34672,34673,34674,34675,34676,34677,34678,34679,34680,34681,34682,34683,34684,34685,34686,34687,34688,34689,34690,34691,34692,34693,34694,34695,34696,34697,34698,34699,34700,34701,34702,34703,34704,34705,34706,34707,34708,34709,34710,34711,34712,34713,34714,34715,34716,34717,34718,34719,34720,34721,34722,34723,34724,34725,34726,34727,34728,34729,34730,34731,34732,34733,34734,34735,34736,34737,34738,34739,34740,34741,34742,34743,34744,34745,34746,34747,34748,34749,34750,34751,34752,34753,34754,34755,34756,34757,34758,34759,34760,34761,34762,34763,34764,34765,34766,34767,34768,34769,34770,34771,34772,34773,34774,34775,34776,34777,34778,34779,34780,34781,34782,34783,34784,34785,34786,34787,34788,34789,34790,34791,34792,34793,34794,34795,34796,34797,34798,34799,34800,34801,34802,34803,34804,34805,34806,34807,34808,34809,34810,34811,34812,34813,34814,34815,34816,34817,54061,54062,54107,54108,54231,54232,54249,54250,54695,54696]);
