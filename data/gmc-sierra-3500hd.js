RPF_REGISTER("gmc|sierra 3500hd", [
{
partId: 'oil-filter', make: 'GMC', model: 'Sierra 3500HD', y0: 2020, y1: 2022,
title: 'Oil Filter — 2020–2022 GMC Sierra 3500HD (6.6L V8 Gas)',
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
partId: 'oil-filter', make: 'GMC', model: 'Sierra 3500HD', y0: 2023, y1: 2024,
title: 'Oil Filter — 2023–2024 GMC Sierra 3500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF63',
rows: [
{ brand: "ACDelco", part: "PF63", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20" },
{ brand: "ACDelco", part: "PF63 (GM 12707246)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/236489362072?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter. The 2023–2024 GMC HD manuals (combined 2500 HD/3500 HD) list ACDelco <b>PF63</b> (GM 12707246) for the 6.6L gas V8 — GM dropped the E suffix for these trucks at 2023. Order the plain PF63 for 2023–2024.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 3500HD', y0: 2020, y1: 2022,
title: 'Engine Air Filter — 2020–2022 GMC Sierra 3500HD (6.6L V8 Gas)',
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
companion: 'Panel filter in the engine airbox. GM\'s GMC HD tables for 2020–2022 list TWO filters by air-cleaner option — <b>A3244C</b> (high-capacity) and <b>A3246C</b> (standard) — so this entry asks which your truck has. <b>2023–2024 trucks list A3244C only</b> (see that entry); do not carry A3246C forward. No aftermarket cross was verified from a maker catalog yet, so only genuine rows are shown.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 3500HD', y0: 2023, y1: 2024,
title: 'Engine Air Filter — 2023–2024 GMC Sierra 3500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: "ACDelco", part: "A3244C (GM 84121219)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/860135047928?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Panel filter in the engine airbox. The 2023–2024 GMC HD tables list ONLY <b>A3244C</b> (GM 84121219) for the 6.6L gas V8 — the standard-cleaner A3246C from the 2020–2022 tables is gone and must not be carried forward. No aftermarket cross was verified from a maker catalog yet, so only the genuine row is shown.'
},
{
partId: 'cabin-air-filter', make: 'GMC', model: 'Sierra 3500HD', y0: 2020, y1: 2024,
title: 'Cabin Air Filter — 2020–2024 GMC Sierra 3500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'CF185',
rows: [
{ brand: "ACDelco", part: "CF185", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B00KUL71CE?tag=redemptionm06-20" },
{ brand: "FRAM", part: "CF11966", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/306776942129?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "ACDelco", part: "CF185 (GM 13508023)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/157929799649?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Behind the glove box. GM\'s GMC HD tables list <b>13508023 / ACDelco CF185</b> unchanged across 2020–2024 for the gas HD trucks. <b>Trap:</b> the 2019 HD truck\'s CF188 does not carry forward.'
},
{
partId: 'spark-plugs', make: 'GMC', model: 'Sierra 3500HD', y0: 2020, y1: 2024,
title: 'Spark Plugs — 2020–2024 GMC Sierra 3500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '41-114',
rows: [
{ brand: "ACDelco", part: "41-114 (ONE plug — buy 8)", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B00DU255AU?tag=redemptionm06-20" },
{ brand: "ACDelco", part: "41-114 (GM 12622441)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/407351963198?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 8, iridium, gap 0.037–0.043 in. (0.95–1.10 mm) — preset by the manufacturer, re-gapping NOT recommended. GM\'s GMC HD tables list <b>12622441 / ACDelco 41-114</b> for the 6.6L gas V8 across 2020–2024. <b>Trap:</b> 41-106-IP is the 1500 truck\'s 2.7L plug.'
},
// Batch 707: Sierra 3500HD 2025 — built 2026-12-11.
{
partId: 'engine-specs', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 GMC Sierra 3500HD (L8T 6.6L Gas VIN 7 vs Duramax Diesel Supplement)',
oemBrand: 'GMC spec', oemPart: '6.6L V8 L8T VIN 7 gas; diesel in supplement — HELD',
rows: [
{ brand: 'GMC spec', part: 'Powertrain (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Powertrain (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'GMC manual 87855255 A pp.405-406: <b>6.6L V8 (L8T), VIN code 7</b> (eighth VIN character); single- and dual-generator belt routings are separate designs. Introduction and p.402: <b>if the vehicle has the Duramax diesel, see the Duramax diesel supplement</b> — that supplement was NOT retrieved this session, so diesel engine code, output, fluids and capacities are HELD, never borrowed from Silverado or other years. Gas/diesel interchange NEEDS CONFIRMATION by VIN, not claimed. Grey rows.'
},
{
partId: 'engine-oil', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Sierra 3500HD L8T Gas (5W-30 dexos1 Full Synthetic, 8.0 qt With Filter)',
oemBrand: 'GMC spec', oemPart: 'SAE 5W-30 dexos1, 8.0 qt (7.6 L) with filter',
rows: [
{ brand: 'GMC spec', part: '5W-30 dexos1 full synthetic oil', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '5W-30 dexos1 full synthetic oil', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.317: <b>full synthetic meeting dexos1, SAE 5W-30</b>; extreme cold below -29 C (-20 F) use <b>0W-30</b>. P.405 gas capacities: <b>8.0 qt (7.6 L) with filter</b>. P.317: below cross-hatch after at least 15 minutes off, add 1 qt and recheck; do not overfill. Pp.318-319: no additives/flushes, oil-life system. TRAP: diesel oil is in the unretrieved Duramax supplement and HELD — do not put gas dexos1 in a diesel by this entry. Grey rows.'
},
{
partId: 'spark-plugs', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Sierra 3500HD L8T Gas Only (Gap 0.037-0.043 in, Do Not Re-Gap)',
oemBrand: 'GMC spec', oemPart: 'Gap 0.95-1.10 mm preset — plug number HELD',
rows: [
{ brand: 'GMC spec', part: 'Spark plugs, set of 8 (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Spark plugs, set of 8 (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.406 L8T VIN 7: spark plug gap <b>0.95-1.10 mm (0.037-0.043 in)</b>, preset by manufacturer; <b>re-gapping is not recommended and can damage the plug</b>. Diesel has no spark plugs in this entry. Plug/coil/wire numbers were not in pages read and are HELD by VIN; price any hunt as a set of 8, counterfeit floor checked on seller evidence. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 Sierra 3500HD (Filter Life System, Passenger Side; Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Air cleaner/filter — number HELD',
rows: [
{ brand: 'GMC spec', part: 'Engine air filter (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Engine air filter (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.319: <b>Engine Air Filter Life System</b> — DIC message timing (at next oil change vs soon), system must be reset after change, reset in Park via DIC. P.320: filter on passenger side, replace with same part number or equivalent; p.321: never run with air cleaner/filter off. Gas vs diesel element split NEEDS CONFIRMATION by VIN (diesel supplement not retrieved); numbers HELD. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 Sierra 3500HD (Passenger Compartment Filter, p.195; Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Passenger compartment air filter — HELD',
rows: [
{ brand: 'GMC spec', part: 'Cabin air filter (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Cabin air filter (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual climate contents p.195 list a <b>Passenger Compartment Air Filter</b> as a serviced item; the element page detail and ACDelco number were not retrieved this session and are HELD rather than carried over from 2020-2024 Sierra entries or Silverado. Confirm by VIN before any hunt. Grey rows.'
},
{
partId: 'fuel', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Sierra 3500HD L8T Gas (87 Octane, E15 Max Unless Yellow FlexFuel Sticker)',
oemBrand: 'GMC spec', oemPart: '87+ unleaded ASTM D4814; E85 only if yellow sticker',
rows: [
{ brand: 'GMC spec', part: 'Regular unleaded 87+ (spec only)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Regular unleaded 87+ (spec only)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.273: <b>regular unleaded ASTM D4814, 87 (R+M)/2 or greater</b>; below 87 reduces performance/driveability. <b>Yellow sticker on fuel door = E85/FlexFuel may be used; no yellow sticker = no more than 15% ethanol</b>. Prohibited: methanol, methylal, ferrocene, aniline, MMT. TOP TIER recommended. Diesel fuel/DEF are in the unretrieved Duramax supplement and HELD. Grey rows.'
},
{
partId: 'fuel-tank', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 Sierra 3500HD (36.0 gal Most; Diesel Cab Splits; Chassis Cab 23.5 + 40.0)',
oemBrand: 'GMC spec', oemPart: '36.0 / 29.4 / 28.0 gal; chassis 23.5+40.0 — by VIN',
rows: [
{ brand: 'GMC spec', part: 'Fuel tank (by VIN/cab/box)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Fuel tank (by VIN/cab/box)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.405: 3500 standard box <b>36.0 gal except Double Cab diesel 29.4</b>; long box <b>36.0 except Regular Cab diesel 28.0</b>; <b>3500 chassis cab front 23.5 gal, rear 40.0 gal</b>. P.276 dual tanks: gauge averages both, refuel primary front first then auxiliary rear. Cab/box/engine decide the tank — interchange NEEDS CONFIRMATION by VIN. Tank/pump numbers HELD. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Fuel Filler — 2025 Sierra 3500HD (Pickup Capless vs Chassis Cab/Box Delete Cap)',
oemBrand: 'GMC spec', oemPart: 'Capless pickup; screw cap chassis/box-delete',
rows: [
{ brand: 'GMC spec', part: 'Fuel cap only if equipped (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Fuel cap only if equipped (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.274-275 pickup: <b>capless refueling system does not have a fuel cap</b>. P.276 chassis cab/box delete: turn cap counterclockwise, open slowly and wait for hiss, reinstall <b>clockwise until it clicks</b>; overfilling by more than three nozzle clicks can cause stalling/fuel-system damage. Two designs — look at your filler first; cap number HELD, wrong cap type warned against p.277. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Coolant — 2025 Sierra 3500HD L8T Gas (DEX-COOL 50/50, 15.4 qt; Diesel HELD)',
oemBrand: 'GMC spec', oemPart: 'DEX-COOL 50/50, gas system 15.4 qt (14.6 L)',
rows: [
{ brand: 'GMC spec', part: 'DEX-COOL coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEX-COOL coolant', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.402: <b>50/50 clean drinkable water and only DEX-COOL</b>. P.405 gas cooling system <b>15.4 qt (14.6 L)</b>, entire system/components. P.321: designed to remain <b>5 years or 150,000 mi</b>, whichever first; boiling protection to 129 C (265 F) p.322. Diesel cooling capacity/loops are in the unretrieved supplement and HELD — do not size a diesel fill from the gas 15.4 qt. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Automatic Transmission Fluid — 2025 Sierra 3500HD Gas (DEXRON ULV, No Dipstick)',
oemBrand: 'GMC spec', oemPart: 'DEXRON ULV ATF — capacity HELD',
rows: [
{ brand: 'GMC spec', part: 'DEXRON ULV automatic transmission fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEXRON ULV automatic transmission fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.402 gasoline table: <b>DEXRON ULV Automatic Transmission Fluid</b>. P.319: <b>no transmission fluid level dipstick</b>, special checking/changing procedure at dealer or in service manual; incorrect fluid may damage vehicle; change fluid and filter at scheduled intervals p.398. TRAP: transfer case takes DEXRON-VI, a different fluid (p.403). Diesel transmission fluid HELD to supplement; capacity/filter numbers HELD. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Transfer Case Fluid — 2025 Sierra 3500HD 4WD (DEXRON-VI, 2.4 qt)',
oemBrand: 'GMC spec', oemPart: 'DEXRON-VI, 2.4 qt (2.3 L)',
rows: [
{ brand: 'GMC spec', part: 'DEXRON-VI ATF (transfer case)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEXRON-VI ATF (transfer case)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.403: transfer case (four-wheel drive) <b>DEXRON-VI Automatic Transmission Fluid</b>; p.405 <b>2.3 L / 2.4 qt</b>. P.331: level to bottom of fill-plug hole on level surface, do not overtighten; do not directly power wash output seals. TRAP: gas automatic transmission itself is DEXRON ULV p.402 — do not swap the two bottles. Grey rows.'
},
{
partId: 'differential-fluid', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Front and Rear Axle Fluid — 2025 Sierra 3500HD (GM Says See Dealer; Spec HELD)',
oemBrand: 'GMC spec', oemPart: 'Axle lubricant — see dealer, spec HELD',
rows: [
{ brand: 'GMC spec', part: 'Axle fluid (dealer/VIN spec first)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Axle fluid (dealer/VIN spec first)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.402: front axle (4WD) and rear axle, and front/rear axle driveshaft splines, are all listed <b>See your dealer</b> — no viscosity or capacity printed in pages read, so both HELD rather than guessed from Silverado/2500 charts. P.331: check only if leak suspected or unusual noise; power washing seals can contaminate fluid. Single vs dual rear wheel axle split NEEDS CONFIRMATION by VIN. Grey rows.'
},
{
partId: 'power-steering-fluid', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Power Steering Fluid — 2025 Sierra 3500HD (Hydraulic GM Fluid, 2.1 qt)',
oemBrand: 'GMC spec', oemPart: 'GM Power Steering Fluid, 2.1 qt (2.0 L)',
rows: [
{ brand: 'GMC spec', part: 'GM power steering fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'GM power steering fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.402: hydraulic power steering <b>GM Power Steering Fluid, see dealer</b>; p.405 <b>2.0 L / 2.1 qt</b>. Pp.326-327: not necessary to regularly check unless leak suspected or unusual noise; never check/fill power steering with brake master cylinder cover off (contamination). This is hydraulic steering, not electric-only by car habit. Pump/gear/hose numbers HELD. Grey rows.'
},
{
partId: 'chassis-lubrication', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Chassis Lubrication — 2025 Sierra 3500HD (NLGI #2 LB/GC-LB; Severe Commercial Every Oil Change)',
oemBrand: 'GMC spec', oemPart: 'NLGI #2 Category LB or GC-LB',
rows: [
{ brand: 'GMC spec', part: 'NLGI #2 LB/GC-LB chassis grease', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'NLGI #2 LB/GC-LB chassis grease', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.402: <b>chassis lubricant meeting NLGI #2, Category LB or GC-LB</b>; <b>severe commercial use vehicles only: lubricate chassis components every oil change</b>. P.403: key lock cylinders, hinges and linkages take multi-purpose lubricant/Superlube, a different product. Fitting count/locations HELD to service information. Grey rows.'
},
{
partId: 'brake-fluid', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 Sierra 3500HD (GM Approved DOT 4 Only, Do Not Top Off)',
oemBrand: 'GMC spec', oemPart: 'DOT 4 hydraulic brake fluid',
rows: [
{ brand: 'GMC spec', part: 'DOT 4 brake fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DOT 4 brake fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.328: reservoir filled with <b>GM approved DOT 4</b> as indicated on cap; level between min/max in Park on level surface. <b>Do not top off</b> — level falls only from lining wear or a leak; adding fluid does not correct a leak and overfills when new linings go in. P.402 repeats DOT 4. Capacity HELD. Grey rows.'
},
{
partId: 'front-brake-pads', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Brake Pads and Wear Sensors — 2025 Sierra 3500HD (Axle Sets; Pad Life System)',
oemBrand: 'GMC spec', oemPart: 'Pads + wear sensors by axle — numbers HELD',
rows: [
{ brand: 'GMC spec', part: 'Brake pads with wear sensors (axle set, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Brake pads with wear sensors (axle set, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.328: brake pad life system <b>automatically detects significantly worn pads replaced</b> when new pads and wear sensors are installed; manual reset selects <b>front or rear pads</b> separately, repeat for other axle. Aftermarket pads without sensors require disabling the system; audible wear indicators still work. SRW vs DRW and front/rear hardware NEEDS CONFIRMATION by VIN; pad/rotor/caliper numbers HELD, price by axle set. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: '12-Volt Battery — 2025 Sierra 3500HD (Main + Auxiliary If Equipped; Original Negative Nut)',
oemBrand: 'GMC spec', oemPart: '12V battery — group/CCA HELD',
rows: [
{ brand: 'GMC spec', part: '12-volt battery (by VIN/position)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '12-volt battery (by VIN/position)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.329-330 battery service: extended storage remove black negative cable or trickle charge; <b>use the original nut to secure the negative cable, do not use a different nut</b>. Auxiliary battery section p.290: turn off equipment when not in use to prevent draining it, do not exceed maximum amperage. Main vs auxiliary position, gas vs diesel count, group and CCA were not in pages read and are HELD by VIN — interchange NEEDS CONFIRMATION. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Remote Key Battery — 2025 Sierra 3500HD (CR2450 Lithium)',
oemBrand: 'GMC spec', oemPart: 'CR2450 lithium',
rows: [
{ brand: 'GMC spec', part: 'CR2450', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'CR2450', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual remote key battery replacement (pp.19-20): replace with a <b>CR2450 lithium</b> or equivalent, correct type only — incorrect type can create explosion risk; mechanical key releases with side button. TRAP: not the common CR2032 by habit. Remote/key numbers HELD. Grey rows.'
},
{
partId: 'fuses-relays', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Fuses and Relays — 2025 Sierra 3500HD (Engine + Left and Right Instrument Panel Blocks)',
oemBrand: 'GMC spec', oemPart: 'Fuse ratings per block labels — amperages HELD',
rows: [
{ brand: 'GMC spec', part: 'Fuse assortment (match amperage)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Fuse assortment (match amperage)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual contents/pp.338-347: engine compartment block plus <b>instrument panel fuse block (left) p.343 and (right) p.345</b>; left access differs Work Truck/Custom vs base/uplevel, fuse puller on access door. P.338: borrow same-amperage fuse only; fuses not meeting GM original specifications are dangerous p.339. Individual amperages not transcribed here and HELD to labels. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'TPMS Sensors — 2025 Sierra 3500HD (Dual-Wheel Relearn Includes Outer Rear Tires)',
oemBrand: 'GMC spec', oemPart: 'TPMS sensors — number/frequency HELD',
rows: [
{ brand: 'GMC spec', part: 'TPMS sensor (by VIN, SRW/DRW)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'TPMS sensor (by VIN, SRW/DRW)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.353-358: TPMS with tire fill alert (overinflated more than 5 psi sounds horn multiple times); sensor relearn procedure proceeds to the <b>driver side outer rear tire</b> on duals, activation tool referenced. Missing/damaged sensors set malfunction light; non-GM sensors could be damaged/not covered p.353. Single- vs dual-rear-wheel sensor count/positions by equipment — confirm yours (count not asserted from pages read); sensor number/frequency HELD. Grey rows.'
},
{
partId: 'lug-nuts', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Wheel Nuts — 2025 Sierra 3500HD (140 lb ft / 190 Nm; Re-Check After Service)',
oemBrand: 'GMC spec', oemPart: '140 lb ft (190 Nm) — thread/seat HELD',
rows: [
{ brand: 'GMC spec', part: 'Wheel nuts (by VIN, SRW/DRW)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Wheel nuts (by VIN, SRW/DRW)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.405: <b>wheel nut torque 190 Nm / 140 lb ft</b>. P.360: when new, or whenever a wheel, wheel bolt or wheel nut is replaced/serviced, check torque after <b>160, 1,600 and 10,000 km</b>. P.375 dual wheels: have a technician check tightness of all wheels; tighten crisscross, remove rust/dirt from bolts and mounting surfaces. Thread, seat and nut numbers HELD. Grey rows.'
},
{
partId: 'spare-tire', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Full-Size Spare — 2025 Sierra 3500HD (Hoist Under Rear; Two Clicks; Size May Differ)',
oemBrand: 'GMC spec', oemPart: 'Full-size spare if equipped — size HELD',
rows: [
{ brand: 'GMC spec', part: 'Spare tire/wheel (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Spare tire/wheel (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.368-380: spare and tools (equipment under second-row or behind front seats), hoist through rear bumper, raise fully <b>until two clicks or it skips twice</b>, retainer centered; most models store valve stem down (manual AT4X illustration differs — confirm your model, AT4X fitment for 3500HD NEEDS CONFIRMATION). P.380: spare may be a different size than road tires. Size/pressure/TPMS status HELD to placard and VIN. Grey rows.'
},
{
partId: 'wiper-blades', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Wiper Blades — 2025 Sierra 3500HD (J-Hook Front; Type/Length Dealer — Sizes HELD)',
oemBrand: 'GMC spec', oemPart: 'Front J-hook blades — lengths HELD',
rows: [
{ brand: 'GMC spec', part: 'Wiper blades, front pair (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Wiper blades, front pair (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.333: blades come in different types, <b>for proper type and length see dealer</b>; lift latch in middle, pull blade down toward windshield to release from <b>J-hooked arm</b>; never let bare arm touch windshield. HUD/camera windshield replacement warnings same page. Lengths and numbers HELD rather than borrowed from 1500. Grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Exterior Lights — 2025 Sierra 3500HD (Base Bulbs vs Uplevel/LED Assemblies)',
oemBrand: 'GMC spec', oemPart: 'Base bulbs / LED assemblies — numbers HELD',
rows: [
{ brand: 'GMC spec', part: 'Light bulb or assembly (by VIN/trim)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Light bulb or assembly (by VIN/trim)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.335 design split: <b>base level</b> headlamp with replaceable turn-signal bulb (socket counterclockwise) and base taillamp (stoplamp/taillamp/turn, back-up, side marker), vs <b>uplevel headlamp — see dealer</b>; several LED lamps, dealer for any LED assembly. <b>Do not replace incandescent bulbs with aftermarket LED bulbs</b> — electrical damage. Bulb types and assembly numbers HELD; trim interchange NEEDS CONFIRMATION. Grey rows.'
},
// Batch 936: GMC Sierra 3500HD 2026 first layer — built 2026-12-13.
{
partId: 'engine-specs', make: 'GMC', model: 'Sierra 3500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 GMC Sierra 3500HD (6.6L V8 L8T — 401 hp / 464 lb-ft, VIN Code 7, Verified for 2026 in GM Sources; 3500HD Max Payload 7,290 lb and Max Gooseneck Towing 36,000 lb on DRW Regular Cab per GMC)',
oemBrand: 'GMC spec', oemPart: '6.6L V8 (L8T), VIN code 7 — 401 hp / 464 lb-ft',
rows: [
{ brand: 'GMC spec', part: '6.6L V8 (L8T), VIN code 7 — 401 hp / 464 lb-ft', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '6.6L V8 (L8T), VIN code 7 — 401 hp / 464 lb-ft', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 GMC Sierra/Sierra Denali 2500 HD/3500 HD Owner\'s Manual (86595935 C, read first-hand this run) prints at Engine Specifications (p.378): <b>6.6L V8 (L8T), VIN Code 7</b>, spark plug gap 0.95-1.10 mm preset. Output is not printed in the manual; GMC\'s own 2026 Sierra HD pages (gmc.com, read first-hand this run) rate the gas V8 at <b>401 hp and 464 lb-ft</b> with an Allison 10-speed automatic. <b>3500HD capability headlined from GMC\'s own 3500 HD spec highlights:</b> max available payload <b>7,290 lb</b> (Regular Cab), max available gooseneck/fifth-wheel towing <b>36,000 lb</b> (Regular Cab dual-rear-wheel), conventional towing up to 20,000 lb, max GCWR 43,900 lb (Regular Cab) — every rating is configuration-dependent; the door-jamb and trailering labels on YOUR truck govern. <b>Trap:</b> the same 6.6L displacement as the Duramax diesel — a completely different engine (own entries). Grey rows.'
},
{
partId: 'engine-oil', make: 'GMC', model: 'Sierra 3500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 GMC Sierra 3500HD (6.6L L8T — dexos1 SAE 5W-30 Full Synthetic, 8.0 qt With Filter, Verified for 2026 in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'SAE 5W-30 dexos1 full synthetic — 8.0 qt (7.6 L) with filter',
rows: [
{ brand: 'GMC spec', part: 'SAE 5W-30 dexos1 full synthetic — 8.0 qt (7.6 L) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'SAE 5W-30 dexos1 full synthetic — 8.0 qt (7.6 L) with filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s Recommended Fluids table (pp.373-374) requires <b>engine oil meeting the dexos1 specification</b> (ACDelco dexos1 full synthetic recommended), its Engine Oil section specifies SAE 5W-30 (0W-30 below -29 C), and its Capacities table (p.377) prints <b>Engine Oil with Filter 7.6 L / 8.0 qt</b>. Change on the Oil Life System, at least once a year. No additives or flushes. <b>Trap:</b> the Duramax takes 15W-40 CK-4/CJ-4 diesel oil — a different oil entirely (own entry). Grey rows.'
},
{
partId: 'fuel', make: 'GMC', model: 'Sierra 3500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Fuel — 2026 GMC Sierra 3500HD (6.6L L8T — 87 Octane ASTM D4814, E15 Maximum Unless Yellow FlexFuel Sticker, Verified for 2026 in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'Regular unleaded gasoline, ASTM D4814, 87 (R+M)/2 or greater; E85 only with yellow fuel-door sticker',
rows: [
{ brand: 'GMC spec', part: 'Regular unleaded gasoline, ASTM D4814, 87 (R+M)/2 or greater; E85 only with yellow fuel-door sticker', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Regular unleaded gasoline, ASTM D4814, 87 (R+M)/2 or greater; E85 only with yellow fuel-door sticker', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s Recommended Fuel section (p.272) recommends <b>regular unleaded gasoline meeting ASTM specification D4814 with a posted octane rating (R+M)/2 of 87 or greater</b> and warns below 87 reduces performance and driveability. TOP TIER Approved Gasoline is highly recommended, with ACDelco Fuel System Cleaner where it is unavailable (p.273). <b>Ethanol split:</b> only a truck with the <b>yellow sticker on the fuel door</b> may use E85/FlexFuel; without it, do not use gasoline over 15 percent ethanol by volume. Methanol, methylal, ferrocene, aniline and MMT fuels are prohibited. <b>Never put diesel in this truck.</b> Tank capacities are in the unscoped fuel-tank entry. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'GMC', model: 'Sierra 3500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 GMC Sierra 3500HD (6.6L L8T — ACDelco 41-114 / GM 12622441 CARRIED From This Catalog\'s Verified 2020-2024 GMC Layer; Gap 0.95-1.10 mm and 97,500 mi Interval Verified for 2026)',
oemBrand: 'ACDelco', oemPart: '41-114 (GM 12622441) — set of 8',
rows: [
{ brand: 'ACDelco', part: '41-114 (GM 12622441) — set of 8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: '41-114 (GM 12622441) — set of 8', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Plug entry — <b>number carried, service verified for 2026</b>: <b>ACDelco 41-114 / GM 12622441</b>, carried from this catalog\'s live GMC Sierra 3500HD spark-plug entry verified at 2020-2024 scope; basis stated plainly — it is labelled carried, NOT 2026-verified, because <b>the genuine 2026 manual prints no Maintenance Replacement Parts table and no plug number</b>. What IS verified for 2026 in that book: the <b>gap 0.95-1.10 mm (0.037-0.043 in), preset, re-gapping not recommended</b> (Engine Specifications, p.378), and the schedule line at <b>every 156 000 km (97,500 mi)</b>. Price any hunt as a <b>set of 8</b>; counterfeit risk on iridium plugs is judged on seller evidence, never price alone. The Duramax has no spark plugs. Grey rows.'
},
{
partId: 'oil-filter', make: 'GMC', model: 'Sierra 3500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 GMC Sierra 3500HD (6.6L L8T — ACDelco PF63 / GM 12707246 CARRIED From This Catalog\'s Verified 2023-2024 GMC Layer)',
oemBrand: 'ACDelco', oemPart: 'PF63 (GM 12707246)',
rows: [
{ brand: 'ACDelco', part: 'PF63 (GM 12707246)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'PF63 (GM 12707246)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Filter entry — <b>carried, basis stated plainly:</b> <b>ACDelco PF63 / GM 12707246</b>, carried from this catalog\'s live GMC Sierra 3500HD oil-filter entry verified at 2023-2024 scope (the 2020-2022 trucks took PF63E — do not back-apply it). Labelled carried for 2026, NOT 2026-verified: <b>the genuine 2026 manual (86595935 C, read first-hand this run) prints no parts table and no filter number anywhere</b> (full-text search this run). The service around it IS verified for 2026 in the gasoline engine-oil entry: dexos1 SAE 5W-30, 8.0 qt with filter, Oil Life System. <b>Trap:</b> the Duramax takes a different filter (own entry, held). Confirm by VIN. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 3500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 GMC Sierra 3500HD (6.6L L8T — ACDelco A3244C / GM 84121219 CARRIED From This Catalog\'s Verified 2023-2024 GMC Layer; Air Filter Life System Verified for 2026)',
oemBrand: 'ACDelco', oemPart: 'A3244C (GM 84121219)',
rows: [
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07J5LR4XV?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Filter entry — <b>carried, basis stated plainly:</b> <b>ACDelco A3244C / GM 84121219</b>, carried from this catalog\'s live GMC Sierra 3500HD engine-air-filter entry verified at 2023-2024 scope, where A3244C was the sole listed element (the 2020-2022 standard-cleaner A3246C was dropped and must not be carried forward). Labelled carried, NOT 2026-verified: the 2026 manual prints no filter number. The <b>Engine Air Filter Life System</b> service around it IS in the 2026 book — replace at the next oil change or at the earliest convenience on the DIC messages and reset the display after replacement. <b>Trap:</b> do not cross-order the diesel element on analogy (own entry). Confirm by VIN. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'GMC', model: 'Sierra 3500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 GMC Sierra 3500HD (6.6L L8T — DEX-COOL 50/50, 15.4 qt, Verified for 2026 in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'DEX-COOL coolant, 50/50 mixture — engine cooling system 15.4 qt (14.6 L)',
rows: [
{ brand: 'GMC spec', part: 'DEX-COOL coolant, 50/50 mixture — engine cooling system 15.4 qt (14.6 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEX-COOL coolant, 50/50 mixture — engine cooling system 15.4 qt (14.6 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s Recommended Fluids table (p.373) specifies a <b>50/50 mixture of clean, drinkable water and only DEX-COOL coolant</b>, and its Capacities table (p.377) prints the <b>engine cooling system at 14.6 L / 15.4 qt</b>. Drain and fill at 150,000 mi or six years per the manual\'s schedule. <b>Trap:</b> the Duramax system is 29.0 qt plus a separate 2.0 qt low-temperature circuit (own entries) — never size a diesel fill from this figure, and never mix green conventional coolant into DEX-COOL. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'GMC', model: 'Sierra 3500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 GMC Sierra 3500HD (6.6L L8T — DEXRON ULV, Verified for 2026 in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'DEXRON ULV Automatic Transmission Fluid — capacity HELD',
rows: [
{ brand: 'GMC spec', part: 'DEXRON ULV Automatic Transmission Fluid — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEXRON ULV Automatic Transmission Fluid — capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s Recommended Fluids table (p.373) specifies <b>DEXRON ULV Automatic Transmission Fluid</b> for the gasoline truck\'s Allison 10-speed automatic (GMC\'s 2026 pages pair the gas V8 with the Allison 10-speed). There is no owner dipstick check. <b>Trap:</b> DEXRON ULV is NOT interchangeable with DEXRON-VI — and this truck\'s transfer case takes DEXRON-VI (own entry), so the two cases on the same truck take two different fluids. Capacity and filter numbers HELD. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'GMC', model: 'Sierra 3500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Fuel Filler — 2026 GMC Sierra 3500HD Pickup (6.6L L8T — Capless Pickup Filler; 3500 Chassis Cab and Box-Delete Trucks Take a Screw Cap, Verified for 2026 in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'Capless filler (pickup); screw cap (chassis cab / box delete) — cap number HELD',
rows: [
{ brand: 'GMC spec', part: 'Capless filler (pickup); screw cap (chassis cab / box delete) — cap number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Capless filler (pickup); screw cap (chassis cab / box delete) — cap number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Filler entry — <b>verified for 2026, split headlined:</b> the genuine 2026 manual\'s Filling the Tank (Pickup Models) section (pp.274-275) states <b>the capless refueling system does not have a fuel cap</b> — two internal flapper doors, funnel adapter for portable containers, no more than three clicks of overfill. <b>The 3500-specific split:</b> the same book\'s Filling the Tank (Chassis Cab and Box Delete Models) section (p.276) covers a <b>screw cap</b> — open slowly, wait for the hiss, reinstall clockwise until it clicks — and on dual-tank chassis cabs, refuel the primary front tank first, then the auxiliary rear tank. Look at YOUR filler before ordering anything; cap number HELD by VIN. The Duramax filler arrangement is its own entry. Grey rows.'
},
{
partId: 'serpentine-belt', make: 'GMC', model: 'Sierra 3500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Drive Belt — 2026 GMC Sierra 3500HD (6.6L L8T — Routing Single AND Dual Generator Verified for 2026 in the 2026 Manual, Belt Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Engine drive belt — number HELD (see companion)',
rows: [
{ brand: 'GMC spec', part: 'Engine drive belt — number HELD (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Engine drive belt — number HELD (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Routing verified for 2026, number held:</b> the genuine 2026 manual\'s Engine Drive Belt Routing pages (pp.378-379) print <b>6.6L Engine (Single Generator) and 6.6L Engine (Dual Generator)</b> routings — check which fitment YOUR truck has before ordering, because the belts differ. No belt part number is printed in the 2026 book, so none is headlined. The Duramax runs a different two-belt arrangement (own entry). Grey rows.'
},
{
partId: 'engine-specs', make: 'GMC', model: 'Sierra 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 GMC Sierra 3500HD (6.6L Duramax Turbo Diesel L5P — 470 hp / 975 lb-ft, VIN Code Y, Verified for 2026 in GM Sources; DRW Max Gooseneck Towing 36,000 lb and Max Payload 7,290 lb per GMC)',
oemBrand: 'GMC spec', oemPart: '6.6L V8 turbo diesel (L5P), VIN code Y — 470 hp / 975 lb-ft',
rows: [
{ brand: 'GMC spec', part: '6.6L V8 turbo diesel (L5P), VIN code Y — 470 hp / 975 lb-ft', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '6.6L V8 turbo diesel (L5P), VIN code Y — 470 hp / 975 lb-ft', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Chevrolet/GMC 6.6L Duramax Diesel Engine Supplement (86595977 C, read first-hand this run) prints at p.65: <b>Engine 6.6L 8-Cylinder Turbo Diesel (L5P Engine), VIN Code Y, Type V8</b>. Output is not printed in the supplement; GM\'s own Powered Solutions L5P specification and GMC\'s 2026 Sierra HD pages rate this engine <b>470 hp at 2,800 rpm and 975 lb-ft at 1,600 rpm</b>, compression 16.0:1, common-rail direct injection, B20 compatible. <b>3500HD capability (GMC\'s own 3500 HD spec highlights, read first-hand this run):</b> with this engine in a <b>Regular Cab long-bed dual-rear-wheel</b> truck, max available gooseneck/fifth-wheel towing is <b>36,000 lb</b> and max available payload <b>7,290 lb</b>; Crew Cab DRW rates 31,440 lb gooseneck and 6,658 lb payload, Double Cab DRW 31,580 lb and 6,820 lb — configuration decides, and the truck\'s own labels govern. <b>Trap:</b> the same 6.6L displacement as the L8T gasoline V8 — a completely different engine. Grey rows.'
},
{
partId: 'engine-oil', make: 'GMC', model: 'Sierra 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 GMC Sierra 3500HD Duramax (SAE 15W-40 API CK-4/CJ-4, 10.0 qt With Filter, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'SAE 15W-40, API CK-4 or CJ-4 — 10.0 qt (9.5 L) with filter',
rows: [
{ brand: 'GMC spec', part: 'SAE 15W-40, API CK-4 or CJ-4 — 10.0 qt (9.5 L) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'SAE 15W-40, API CK-4 or CJ-4 — 10.0 qt (9.5 L) with filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Duramax supplement\'s Engine Oil section (pp.46-48) specifies <b>SAE 15W-40</b> (SAE 5W-40 may be used to improve cold starting below freezing), its Recommended Fluids table (p.61) requires <b>engine oils with the letters CJ-4 or CK-4</b>, and its Capacities table (p.64) prints <b>Engine Oil with Filter 9.5 L / 10.0 qt</b>. Change on the Oil Life System, at least once a year. <b>Traps:</b> the gasoline L8T takes dexos1 5W-30 — a different oil entirely; dexosD is the 3.0L Duramax\'s specification, not this 6.6L\'s. Grey rows.'
},
{
partId: 'fuel', make: 'GMC', model: 'Sierra 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Fuel and DEF — 2026 GMC Sierra 3500HD Duramax (Ultra Low Sulfur Diesel, B20 Maximum, DEF ISO 22241, DEF Tank 7.0 gal, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'Ultra Low Sulfur Diesel (under 15 ppm sulfur), biodiesel up to B20 maximum; DEF meeting ISO 22241 / API Diesel Exhaust Fluid mark — DEF tank 7.0 gal (26.5 L)',
rows: [
{ brand: 'GMC spec', part: 'Ultra Low Sulfur Diesel (under 15 ppm sulfur), biodiesel up to B20 maximum; DEF meeting ISO 22241 / API Diesel Exhaust Fluid mark — DEF tank 7.0 gal (26.5 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Ultra Low Sulfur Diesel (under 15 ppm sulfur), biodiesel up to B20 maximum; DEF meeting ISO 22241 / API Diesel Exhaust Fluid mark — DEF tank 7.0 gal (26.5 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Duramax supplement\'s Fuel for Diesel Engines section (p.20) requires <b>Ultra Low Sulfur Fuel — less than 15 ppm sulfur</b> — and states <b>do not use a diesel blend containing more than 20 percent biodiesel by volume</b>; TOP TIER Approved Diesel is recommended and no other aftermarket diesel additives are approved. DEF (pp.15-18, 61): use only <b>DEF meeting ISO 22241 or displaying the API Diesel Exhaust Fluid Certification Mark</b>; tank capacity <b>26.5 L / 7.0 gal</b> (p.64) — do not overfill. <b>Never put gasoline in this truck.</b> Fuel tank capacities are in the unscoped fuel-tank entry (36.0 gal most; 29.4 Double Cab Diesel; 28.0 Regular Cab Diesel long box; 3500 chassis cab 23.5 front plus 40.0 rear). Grey rows are placeholders only.'
},
{
partId: 'fuel-filter', make: 'GMC', model: 'Sierra 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Fuel Filter — 2026 GMC Sierra 3500HD Duramax (Frame-Rail Filter, Replace Every 22,500 mi / 2 Years — Number HELD, Service Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'Fuel filter element — number HELD (see companion)',
rows: [
{ brand: 'GMC spec', part: 'Fuel filter element — number HELD (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Fuel filter element — number HELD (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Service verified for 2026, number held:</b> the genuine 2026 Duramax supplement\'s Maintenance Schedule (p.60) replaces the fuel filter <b>every 36 000 km (22,500 mi), or every two years, or when the CHANGE FUEL FILTER message appears</b>, whichever comes first. Its Fuel Filter Replacement section (p.24) places <b>the filter on the driver side, inside the frame rail</b>, with a water drain valve and a priming procedure after every change; the DIC carries a Fuel Filter Life Remaining display. <b>No filter part number is printed in the 2026 supplement or the 2026 owner\'s manual</b>, so none is headlined — confirm by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'GMC', model: 'Sierra 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 GMC Sierra 3500HD Duramax (Changed With Every Oil Change — Number HELD, No Number Printed in Either 2026 Book)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly on the number:</b> the genuine 2026 Duramax supplement requires the filter be changed with the oil (Oil Life System, at least once a year; oil is SAE 15W-40 CK-4/CJ-4, 10.0 qt with filter — see the diesel engine-oil entry), but <b>neither the 2026 supplement nor the 2026 Sierra HD owner\'s manual prints an oil-filter part number or a Maintenance Replacement Parts table</b> (full-text search of both books this run), so none is headlined for 2026 and no earlier-year diesel filter number is carried into 2026 scope. <b>Trap:</b> the gasoline truck\'s PF63-family filter does not substitute — confirm the diesel element by VIN. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 GMC Sierra 3500HD Duramax (Air Filter Life System — Number HELD, Service Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'Engine air cleaner filter — number HELD (see companion)',
rows: [
{ brand: 'GMC spec', part: 'Engine air cleaner filter — number HELD (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Engine air cleaner filter — number HELD (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Service verified for 2026, number held:</b> the genuine 2026 Duramax supplement carries the <b>Engine Air Filter Life System</b> (pp.48-49): replace at the next oil change on REPLACE AT NEXT OIL CHANGE, at the earliest convenience on REPLACE ENGINE AIR FILTER SOON, and reset the display after replacement. <b>No air-filter part number is printed in either 2026 book</b>, so none is headlined and the gasoline truck\'s carried A3244C is NOT cross-applied to the diesel here — match the element coming out and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'GMC', model: 'Sierra 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 GMC Sierra 3500HD Duramax (DEX-COOL 50/50 — 29.0 qt, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'DEX-COOL coolant, 50/50 mixture — engine cooling system 29.0 qt (27.5 L)',
rows: [
{ brand: 'GMC spec', part: 'DEX-COOL coolant, 50/50 mixture — engine cooling system 29.0 qt (27.5 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEX-COOL coolant, 50/50 mixture — engine cooling system 29.0 qt (27.5 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Duramax supplement\'s Recommended Fluids table (p.61) specifies a <b>50/50 mixture of clean, drinkable water and DEX-COOL coolant only</b>, and its Capacities table (p.64) prints the <b>engine cooling system at 27.5 L / 29.0 qt</b> (read first-hand this run). Drain and fill at <b>150,000 mi or six years</b> (schedule, p.60). <b>2026 change flagged:</b> the 2025 supplement printed 30.1 qt for this system — the 2026 book\'s 29.0 qt governs 2026 trucks. The separate low-temperature circuit has its own entry. <b>Never mix green conventional coolant into DEX-COOL.</b> Grey rows.'
},
{
partId: 'intercooler-coolant', make: 'GMC', model: 'Sierra 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Low-Temperature Cooling Circuit Coolant — 2026 GMC Sierra 3500HD Duramax (DEX-COOL 50/50 — 2.0 qt, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'DEX-COOL coolant, 50/50 mixture — low temperature cooling circuit 2.0 qt (1.9 L)',
rows: [
{ brand: 'GMC spec', part: 'DEX-COOL coolant, 50/50 mixture — low temperature cooling circuit 2.0 qt (1.9 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEX-COOL coolant, 50/50 mixture — low temperature cooling circuit 2.0 qt (1.9 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Duramax supplement (pp.53-54) explains this second circuit — it <b>maintains the correct working temperature for the diesel fuel and the diesel exhaust fluid (DEF) injector</b> — is filled with the same <b>DEX-COOL 50/50 mixture</b>, and its Capacities table (p.64) prints <b>Low Temperature Cooling Circuit 1.9 L / 2.0 qt</b>. It is a SEPARATE circuit from the 29.0 qt engine system — do not lump the two capacities together. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'GMC', model: 'Sierra 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 GMC Sierra 3500HD Duramax (DEXRON ULV, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'DEXRON ULV Automatic Transmission Fluid — capacity HELD',
rows: [
{ brand: 'GMC spec', part: 'DEXRON ULV Automatic Transmission Fluid — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEXRON ULV Automatic Transmission Fluid — capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Duramax supplement\'s Recommended Fluids table (p.61) specifies <b>DEXRON ULV Automatic Transmission Fluid</b> for the diesel truck\'s Allison 10-speed automatic. <b>Trap:</b> DEXRON ULV is NOT interchangeable with DEXRON-VI — and this truck\'s transfer case takes DEXRON-VI (own entry), so the two cases on the same truck take two different fluids. Capacity and filter numbers HELD. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'GMC', model: 'Sierra 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Fuel and DEF Fillers — 2026 GMC Sierra 3500HD Duramax (Capped Diesel Filler, Blue DEF Cap Behind the Fuel/DEF Door — Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'Diesel filler cap plus blue DEF cap behind the fuel/DEF door — numbers HELD',
rows: [
{ brand: 'GMC spec', part: 'Diesel filler cap plus blue DEF cap behind the fuel/DEF door — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Diesel filler cap plus blue DEF cap behind the fuel/DEF door — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified for 2026</b>: the genuine 2026 Duramax supplement\'s DEF section (p.15) states <b>the blue DEF cap is behind the fuel/DEF door</b> and warns <b>do not remove the fuel and DEF caps at the same time</b> — the diesel truck HAS caps, and putting DEF in the fuel tank or diesel in the DEF tank is a costly error the shared door invites. <b>Split against the gasoline truck:</b> the L8T pickup is capless (own entry); chassis-cab and box-delete diesel trucks follow the supplement together with the manual\'s chassis-cab filling section. Cap numbers HELD by VIN. Grey rows.'
},
{
partId: 'catalytic-converter', make: 'GMC', model: 'Sierra 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Diesel Aftertreatment (DPF / SCR) — 2026 GMC Sierra 3500HD Duramax (Diesel Particulate Filter Plus DEF Selective Catalytic Reduction — Numbers HELD)',
oemBrand: 'GMC spec', oemPart: 'DPF and SCR aftertreatment system — numbers HELD',
rows: [
{ brand: 'GMC spec', part: 'DPF and SCR aftertreatment system — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DPF and SCR aftertreatment system — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>System verified for 2026, numbers held:</b> the genuine 2026 Duramax supplement covers the <b>Diesel Particulate Filter</b> (p.12 — self-cleaning regeneration, keep-driving and parked-regeneration messages) and the <b>SCR system fed by Diesel Exhaust Fluid</b> (pp.15-18, with the speed-limitation ladder when DEF runs out or goes bad). There is no gasoline-style catalytic converter on this truck — this entry exists so a Duramax owner is not sold one. DPF, SCR catalyst, injector and sensor numbers are not printed in the books read and are HELD by VIN. Grey rows.'
},
{
partId: 'serpentine-belt', make: 'GMC', model: 'Sierra 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Drive Belts — 2026 GMC Sierra 3500HD Duramax (Engine Belt Routing Single/Dual Generator Plus Separate Fan Drive Belt, Verified for 2026 — Belt Numbers HELD)',
oemBrand: 'GMC spec', oemPart: 'Engine drive belt plus fan drive belt — numbers HELD (see companion)',
rows: [
{ brand: 'GMC spec', part: 'Engine drive belt plus fan drive belt — numbers HELD (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Engine drive belt plus fan drive belt — numbers HELD (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Routing verified for 2026, numbers held:</b> the genuine 2026 Duramax supplement\'s Engine Drive Belt Routing page (p.65) prints <b>single-generator and dual-generator routings plus a separate Fan Drive Belt Routing</b> — this diesel runs TWO belts, and which engine belt a truck takes depends on its generator fitment. No belt part number is printed in the supplement or the owner\'s manual, so none is headlined. Match generator count and belt length off YOUR truck and confirm by VIN. Grey rows.'
},
{
partId: 'fuel-tank', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Fuel Tank — 2026 GMC Sierra 3500HD (36.0 gal Most; Diesel Cab Splits 29.4 / 28.0 gal; 3500 Chassis Cab Front 23.5 gal Plus Rear 40.0 gal, Verified for 2026 in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: '36.0 / 29.4 / 28.0 gal pickup; chassis cab 23.5 gal front plus 40.0 gal rear — by VIN',
rows: [
{ brand: 'GMC spec', part: '36.0 / 29.4 / 28.0 gal pickup; chassis cab 23.5 gal front plus 40.0 gal rear — by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '36.0 / 29.4 / 28.0 gal pickup; chassis cab 23.5 gal front plus 40.0 gal rear — by VIN', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tank entry — <b>verified for 2026</b>: the genuine 2026 manual\'s Capacities table (p.377) prints, for the 3500 Series: <b>Standard Box 36.0 gal except Double Cab Diesel 29.4 gal; Long Box 36.0 gal except Regular Cab Diesel 28.0 gal; 3500 Series Chassis Cab — Front Tank 23.5 gal, Rear Tank 40.0 gal</b>. <b>3500-specific:</b> unlike the 2500, the chassis-cab tanks ARE in scope for this truck — a dual-tank chassis cab carries both, the gauge averages both, and refuelling fills the primary front tank first (p.276). Cab, box and engine decide the tank — tank and pump numbers HELD by VIN. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 GMC Sierra 3500HD (ACDelco CF185 / GM 13508023 CARRIED From This Catalog\'s Verified 2020-2024 GMC Layer)',
oemBrand: 'ACDelco', oemPart: 'CF185 (GM 13508023)',
rows: [
{ brand: 'ACDelco', part: 'CF185 (GM 13508023)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00KUL71CE?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'CF185 (GM 13508023)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Filter entry — <b>carried, basis stated plainly:</b> <b>ACDelco CF185 / GM 13508023</b>, carried from this catalog\'s live GMC Sierra 3500HD cabin-air-filter entry verified at 2020-2024 scope, where the number was unchanged across those years. Labelled carried, NOT 2026-verified: the genuine 2026 manual prints no cabin-filter number. The filter lives behind the glove box. <b>Trap:</b> the 2019 HD truck\'s CF188 does not carry forward. Confirm by VIN. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Transfer Case Fluid — 2026 GMC Sierra 3500HD 4WD (DEXRON-VI, 2.4 qt, Verified for 2026 in the 2026 Manual and the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'DEXRON-VI ATF — 2.4 qt (2.3 L)',
rows: [
{ brand: 'GMC spec', part: 'DEXRON-VI ATF — 2.4 qt (2.3 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEXRON-VI ATF — 2.4 qt (2.3 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026 in both books</b>: the genuine 2026 owner\'s manual\'s Recommended Fluids table (p.374) specifies <b>DEXRON-VI Automatic Transmission Fluid</b> for the transfer case and its Capacities table (p.377) prints <b>Transfer Case Fluid 2.3 L / 2.4 qt</b>; the 2026 Duramax supplement\'s Capacities table (p.64) prints the same 2.4 qt for diesel trucks. <b>Trap:</b> the transmission takes DEXRON ULV; the transfer case takes DEXRON-VI — do not swap them. 4WD trucks only. Grey rows.'
},
{
partId: 'differential-fluid', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Front and Rear Axle Fluid — 2026 GMC Sierra 3500HD (Spec and Capacity HELD — the 2026 Manual Defers Axle Lubricant to the Dealer; DRW Rear Axle Noted)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly, deferral verified:</b> the genuine 2026 manual\'s Recommended Fluids table (pp.373-374) lists <b>Front Axle (Four-Wheel Drive) and Rear Axle: See your dealer</b>, and the front and rear axle driveshaft splines the same way — so neither a gear-oil spec nor a capacity is claimed here for either engine. <b>3500-specific:</b> single-rear-wheel and dual-rear-wheel trucks run different rear-axle assemblies and ratings (GMC lists rear GAWR up to 10,400 lb on DRW Crew Cab) — do not assume one fill or one lubricant covers both; confirm by VIN and RPO, including any locking-differential requirement, at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'power-steering-fluid', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Power Steering Fluid — 2026 GMC Sierra 3500HD (GM Power Steering Fluid, 2.1 qt, Verified for 2026 in the 2026 Manual and the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'GM Power Steering Fluid — 2.1 qt (2.0 L)',
rows: [
{ brand: 'GMC spec', part: 'GM Power Steering Fluid — 2.1 qt (2.0 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'GM Power Steering Fluid — 2.1 qt (2.0 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s Recommended Fluids table (p.373) lists the <b>Hydraulic Power Steering System: GM Power Steering Fluid — see your dealer</b>, and its Capacities table (p.377) prints <b>Hydraulic Power Steering Fluid 2.0 L / 2.1 qt</b>; the 2026 Duramax supplement prints the same fluid and capacity for diesel trucks (pp.61, 64). This HD truck keeps hydraulic steering — there IS a reservoir and a fluid to service, unlike GM\'s electric-steering half-tons. Grey rows.'
},
{
partId: 'brake-fluid', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 GMC Sierra 3500HD (GM Approved DOT 4, Verified for 2026 in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'DOT 4 hydraulic brake fluid',
rows: [
{ brand: 'GMC spec', part: 'DOT 4 hydraulic brake fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DOT 4 hydraulic brake fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual specifies <b>GM approved DOT 4 brake fluid</b> from a clean, sealed container (Brake Fluid section and Recommended Fluids table, p.373), changed every five years per the manual\'s schedule. Do not top off to hide wear — the level falls only from lining wear or a leak, and adding fluid overfills the reservoir when new linings go in. Capacity HELD. Grey rows.'
},
{
partId: 'chassis-lubrication', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Chassis Lubrication — 2026 GMC Sierra 3500HD (NLGI #2 Category LB or GC-LB, Verified for 2026 in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'Chassis lubricant meeting NLGI #2, Category LB or GC-LB',
rows: [
{ brand: 'GMC spec', part: 'Chassis lubricant meeting NLGI #2, Category LB or GC-LB', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Chassis lubricant meeting NLGI #2, Category LB or GC-LB', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual\'s Recommended Fluids table (p.373) specifies <b>chassis lubricant meeting requirements of NLGI #2, Category LB or GC-LB</b>. Hinges, lock cylinders and linkage take the separate Multi-Purpose Lubricant (Superlube) line in the same table — a different product. Fitting count and locations HELD to service information. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 GMC Sierra 3500HD (Type and Charge on the Underhood Label — the 2026 Manual Defers to the Label)',
oemBrand: 'GMC spec', oemPart: 'Refrigerant type and charge — see underhood label (see companion)',
rows: [
{ brand: 'GMC spec', part: 'Refrigerant type and charge — see underhood label (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Refrigerant type and charge — see underhood label (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Deferral verified for 2026:</b> the genuine 2026 manual\'s Capacities table (p.377) states, for the air conditioning system refrigerant type and charge amount, <b>see the refrigerant label under the hood — see your dealer for more information</b>. No refrigerant type or charge weight is printed in the book, so none is headlined here and no type is imported from another GM truck or year. Read YOUR truck\'s underhood label before any A/C service. Grey rows are placeholders only.'
},
{
partId: 'ac-desiccant', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'A/C Desiccant — 2026 GMC Sierra 3500HD (Replace Every Seven Years, Verified for 2026 in the 2026 Manual\'s Schedule — Desiccant Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Air conditioning desiccant — number HELD (see companion)',
rows: [
{ brand: 'GMC spec', part: 'Air conditioning desiccant — number HELD (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Air conditioning desiccant — number HELD (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Service verified for 2026, number held:</b> the genuine 2026 manual\'s Additional Required Services schedule carries <b>Replace Air Conditioning Desiccant every seven years</b> (to help the longevity and efficient operation of the air conditioning system). The desiccant part number is not printed in the book and is HELD — it is serviced with receiver/drier work by VIN. Refrigerant type and charge stay on the underhood label (own entry). Grey rows.'
},
{
partId: 'washer-fluid', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Windshield Washer Fluid — 2026 GMC Sierra 3500HD (Washer Solvent Meeting Regional Freeze Protection, Verified for 2026 — Capacity HELD)',
oemBrand: 'GMC spec', oemPart: 'Automotive windshield washer fluid meeting regional freeze protection — capacity HELD',
rows: [
{ brand: 'GMC spec', part: 'Automotive windshield washer fluid meeting regional freeze protection — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Automotive windshield washer fluid meeting regional freeze protection — capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified for 2026:</b> the genuine 2026 manual\'s Recommended Fluids table (p.374) specifies <b>automotive windshield washer fluid that meets regional freeze protection requirements</b>. Never use plain water where it can freeze, and never engine coolant. No reservoir capacity is printed in the 2026 book, so none is claimed; fill to the neck mark. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: '12V Battery — 2026 GMC Sierra 3500HD (Group, CCA and Count HELD — No Battery Rating Printed in Either 2026 Book)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held on rating and count:</b> neither the genuine 2026 owner\'s manual nor the 2026 Duramax supplement prints a battery group, cold-cranking-amp rating or battery count, so none is headlined — the manual defers the replacement specification to the label on the original battery. Gas and diesel trucks, and trucks with an auxiliary battery, do not necessarily match. Match the battery or batteries coming out of YOUR truck — group, CCA and terminal layout — and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Remote Key Battery — 2026 GMC Sierra 3500HD (CR2450 Lithium, Verified for 2026 in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'CR2450 lithium',
rows: [
{ brand: 'GMC spec', part: 'CR2450 lithium', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'CR2450 lithium', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Battery entry — <b>verified for 2026</b>: the genuine 2026 manual\'s remote key battery replacement section directs <b>replace with a CR2450 Lithium or equivalent</b>, positive side up, with the seal reseated in its groove. <b>Trap:</b> not the common CR2032 by habit — a CR2032 is thinner and can lose contact in this fob. Remote and key numbers HELD. Grey rows.'
},
{
partId: 'fuses-relays', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Fuses and Relays — 2026 GMC Sierra 3500HD (Ratings Per the Fuse Block Labels — Individual Amperages HELD)',
oemBrand: 'GMC spec', oemPart: 'Fuse ratings per block labels — amperages HELD',
rows: [
{ brand: 'GMC spec', part: 'Fuse ratings per block labels — amperages HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Fuse ratings per block labels — amperages HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held to the labels:</b> the genuine 2026 manual covers the engine compartment fuse block and the instrument panel fuse blocks and directs the reader to the ratings printed on the block labels and covers; no amperage table was transcribed as a verified 2026 record this run, so no individual fuse rating is headlined. Borrow only a same-amperage fuse in an emergency, and never fit a higher-rated fuse. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Tires — 2026 GMC Sierra 3500HD (SRW Four Tires / DRW Six Tires — Sizes HELD to the Door-Jamb Placard, DRW Service Verified for 2026 in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>DRW service verified for 2026, sizes held:</b> the genuine 2026 manual states GM recommends replacing worn tires in <b>complete sets of four (six for dual rear wheels)</b>, covers the dual-rear-wheel rotation patterns including polished forged aluminum duals, and carries a dedicated dual-wheel TPMS matching process (own entry). <b>3500-specific:</b> a dually runs six road tires on two different rear positions per side — inner and outer are not freely interchangeable on every wheel finish. No tire size is headlined here: the 2026 book\'s capacities section prints no size table for this layer, so the <b>door-jamb Tire and Loading Information placard on YOUR truck governs</b> size, load range and pressure. Grey rows are placeholders only.'
},
{
partId: 'lug-nuts', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Wheel Nuts — 2026 GMC Sierra 3500HD (140 lb ft / 190 Nm for SRW and DRW, Verified for 2026 in the 2026 Manual; Dual-Wheel Torque Re-Check at 100 / 1,000 / 6,000 Miles)',
oemBrand: 'GMC spec', oemPart: '140 lb ft (190 Nm) — thread/seat HELD',
rows: [
{ brand: 'GMC spec', part: '140 lb ft (190 Nm) — thread/seat HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '140 lb ft (190 Nm) — thread/seat HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Torque entry — <b>verified for 2026</b>: the genuine 2026 manual\'s Capacities table (p.378) prints a single line — <b>Wheel Nut Torque 190 Nm / 140 lb ft</b> — with <b>no separate dual-rear-wheel figure</b>; the same 140 lb ft governs SRW and DRW trucks. <b>DRW-specific service:</b> the manual\'s schedule directs, for <b>vehicles with dual wheels, check dual wheel nut torque at 100, 1,000 and 6,000 miles</b> of driving when the vehicle is new or a wheel is serviced, and its tire section covers dual-wheel tightening sequence and clean mounting surfaces. Thread, seat and nut part numbers HELD. Grey rows.'
},
{
partId: 'spare-tire', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Spare Tire — 2026 GMC Sierra 3500HD (Full-Size Spare If Equipped, Hoist Under Rear — Size HELD to the Placard)',
oemBrand: 'GMC spec', oemPart: 'Full-size spare if equipped — size HELD',
rows: [
{ brand: 'GMC spec', part: 'Full-size spare if equipped — size HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Full-size spare if equipped — size HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held on size:</b> no spare size or pressure was read as a verified 2026 record for this truck this run, so none is headlined. The spare and its hoist live under the rear of the truck; a dually\'s spare position and wheel finish differ from a single-rear-wheel truck\'s — confirm what YOUR truck carries, and its pressure, against the door-jamb placard before a trip. Grey rows are placeholders only.'
},
{
partId: 'tpms-sensor', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'TPMS Sensors — 2026 GMC Sierra 3500HD (Dual-Wheel Relearn Includes the Outer Rear Tires — Sensor Number and Frequency HELD)',
oemBrand: 'GMC spec', oemPart: 'TPMS sensors — number/frequency HELD',
rows: [
{ brand: 'GMC spec', part: 'TPMS sensors — number/frequency HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'TPMS sensors — number/frequency HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Service verified for 2026, number held:</b> the genuine 2026 manual carries a <b>dedicated TPMS sensor matching process for vehicles equipped with dual rear wheels</b> — each sensor\'s identification code is matched to a new tire/wheel position after rotation or replacement, proceeding through the outer rear tires on a dually — alongside the standard SRW process and the tire fill alert. <b>3500-specific:</b> a DRW truck has six sensor positions, an SRW truck four; count YOUR truck before ordering. Sensor part number and frequency are not printed in the book and are HELD by VIN. Grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Exterior Lights — 2026 GMC Sierra 3500HD (Base Bulbs vs Uplevel and LED Assemblies — Numbers HELD)',
oemBrand: 'GMC spec', oemPart: 'Base bulbs / LED assemblies — numbers HELD',
rows: [
{ brand: 'GMC spec', part: 'Base bulbs / LED assemblies — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Base bulbs / LED assemblies — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held on numbers, structure noted:</b> GMC\'s 2026 Sierra HD material shows LED projector headlamps with animated sequences on the line, and the genuine 2026 manual\'s lighting sections split owner-serviceable base lamps from dealer-service LED assemblies — but <b>no bulb number or assembly number is printed in the book</b>, so none is headlined. Do not replace an incandescent bulb with an aftermarket LED bulb. Trim and lamp level decide the part — confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 GMC Sierra 3500HD (Pad Number HELD — No Brake Part Numbers Printed in the 2026 Manual; SRW vs DRW Split Noted)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the genuine 2026 manual prints no brake pad part numbers, so none is headlined for 2026. The service system around them IS in the book: pads are replaced by axle set with their wear sensors under the brake pad life system. <b>3500-specific:</b> single-rear-wheel and dual-rear-wheel trucks do not automatically share front brake hardware — fitment is decided by VIN, GVWR and brake package; match the pads coming off the truck and confirm at a GM parts counter. Brake fluid is DOT 4 (own entry). Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 GMC Sierra 3500HD (Pad Number HELD — No Brake Part Numbers Printed in the 2026 Manual; DRW Rear Axle Noted)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> as with the front axle, no rear pad number is printed in the genuine 2026 manual, so none is headlined. <b>3500-specific:</b> a dual-rear-wheel truck\'s rear brakes serve a rear axle rated far above the single-rear-wheel truck\'s — never order SRW rear pads for a dually, or the reverse, on model name alone. Match by VIN and by the pads coming off. Grey rows are placeholders only.'
},
// Batch 945: GMC Sierra 3500HD 2026 second layer — built 2026-12-13.
{
partId: 'front-brake-rotors', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 GMC Sierra 3500HD (HELD — No Rotor Diameter / Thickness in the 2026 Owner\'s Manual)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: the genuine 2026 owner\'s manual (86595935 C, read first-hand this run) prints <b>no front rotor diameter, thickness or part number</b> — it only warns that improperly torqued wheel nuts can lead to <b>brake pulsation and rotor damage</b> and sets wheel nut torque at <b>140 lb ft (190 Nm)</b> (Capacities, p.378), and its Multi-Point Inspection checks the brake system (p.371). Rotor spec is stamped / service-manual data, held by VIN, SRW vs DRW and front axle rating. <b>Do not borrow a Silverado 3500HD rotor figure — no Chevrolet source was used for this GMC entry.</b> Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 GMC Sierra 3500HD (HELD — No Rotor Diameter / Thickness in the 2026 Owner\'s Manual)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: the genuine 2026 owner\'s manual (86595935 C, read first-hand this run) prints <b>no rear rotor diameter, thickness or part number</b>; it checks the brake system at Multi-Point Inspection (p.371) and warns uneven wheel-nut torque causes pulsation and rotor damage (wheel nuts <b>140 lb ft</b>, p.378). Rear rotors differ SRW vs DRW / dual-rear-wheel — held by VIN and axle. No Silverado figure borrowed. Grey rows.'
},
{
partId: 'brake-caliper', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Brake Caliper — 2026 GMC Sierra 3500HD (HELD — No Caliper Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a caliper number for the 2026 Sierra 3500HD. The genuine 2026 owner\'s manual (86595935 C) covers the brake system only as an inspection item (Multi-Point Inspection, Brakes — check brake system, p.371) with <b>DOT 4 hydraulic brake fluid</b> (Recommended Fluids, p.373). Caliper varies by position, SRW/DRW and brake package — held by VIN. Grey rows.'
},
{
partId: 'brake-hose', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Brake Hose — 2026 GMC Sierra 3500HD (HELD — No Hose Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a brake hose number. The genuine 2026 owner\'s manual (86595935 C, read first-hand this run) specifies the fluid the hose carries — <b>DOT 4 hydraulic brake fluid</b>, replaced every five years (pp.371, 373) — and no hose routing or length. Hose is position-specific (front/rear, left/right) — held by VIN. Grey rows.'
},
{
partId: 'brake-master-cylinder', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Brake Master Cylinder — 2026 GMC Sierra 3500HD (Brake Fluid Reservoir Verified in the 2026 Owner\'s Manual; Number HELD)',
oemBrand: 'GMC spec', oemPart: 'DOT 4 hydraulic brake fluid system — master cylinder number HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'DOT 4 hydraulic brake fluid system — master cylinder number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DOT 4 hydraulic brake fluid system — master cylinder number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'System <b>verified for 2026, number held</b>: the genuine 2026 owner\'s manual (86595935 C, read first-hand this run) locates the <b>brake fluid reservoir in the engine compartment overview (item 10, p.285)</b>, specifies <b>GM-approved DOT 4 brake fluid from a clean, sealed container</b> (Brake Fluid, p.299; Recommended Fluids, p.373) and requires brake fluid replacement <b>every five years</b> (p.371). No master cylinder number is printed — held by VIN and brake package. Grey rows.'
},
{
partId: 'brake-booster', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Brake Booster — 2026 GMC Sierra 3500HD (HELD — No Booster Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a booster number or type for the 2026 Sierra 3500HD. The genuine 2026 owner\'s manual (86595935 C) treats braking as a checked system (Multi-Point Inspection, p.371; DOT 4 fluid, p.373) and, on Duramax trucks, adds an <b>exhaust brake</b> (6.6L Duramax supplement 86595977 C, Brakes p.19) — that is engine braking, not the service-brake booster. Booster held by VIN and engine (L8T gas vs L5P diesel fitments may differ). Grey rows.'
},
{
partId: 'alternator', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Alternator (Generator) — 2026 GMC Sierra 3500HD (Single vs Dual Generator Routing Verified in the 2026 Owner\'s Manual; Rating and Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Single-generator and dual-generator configurations verified — alternator number HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'Single-generator and dual-generator configurations verified — alternator number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Single-generator and dual-generator configurations verified — alternator number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Configuration <b>verified for 2026, number and rating held</b>: the genuine 2026 owner\'s manual (86595935 C, read first-hand this run) prints <b>two different gas drive-belt routings — 6.6L Engine (Single Generator) and 6.6L Engine (Dual Generator)</b> (Engine Drive Belt Routing, pp.378-379), and the 6.6L Duramax supplement (86595977 C, p.65) prints a <b>dual-generator routing for the L5P diesel</b>. The manuals print <b>no alternator amp rating or part number</b>, so none is claimed — do not import a rating from a dealer listing or a Silverado page. Held by VIN, engine (L8T vs L5P) and single/dual fitment. Grey rows.'
},
{
partId: 'starter', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Starter Motor — 2026 GMC Sierra 3500HD (HELD — No Starter Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a starter number. The genuine 2026 owner\'s manual (86595935 C, read first-hand this run) lists only the <b>starter switch</b> among Multi-Point Inspection visible/functional checks (p.372) and the ENGINE START/STOP control — no starter motor spec. The Duramax supplement adds a <b>wait-to-start / glow-plug system</b> (86595977 C, p.4) that the gas L8T does not have, so cranking parts are <b>not interchangeable between L8T and L5P</b>. Held by VIN and engine. Grey rows.'
},
{
partId: 'water-pump', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Water Pump — 2026 GMC Sierra 3500HD (Cooling Capacities Verified Split by Engine in the 2026 Manuals; Pump Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Cooling system 15.4 qt gas (L8T) / 29.0 qt Duramax (L5P) — water pump number HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'Cooling system 15.4 qt gas (L8T) / 29.0 qt Duramax (L5P) — water pump number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Cooling system 15.4 qt gas (L8T) / 29.0 qt Duramax (L5P) — water pump number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'System <b>verified for 2026, pump number held</b>: gas cooling capacity is <b>14.6 L / 15.4 qt</b> in the genuine 2026 owner\'s manual (86595935 C, Capacities, p.377), while the 6.6L Duramax supplement (86595977 C, Capacities, p.64) gives the diesel a completely different <b>27.5 L / 29.0 qt engine cooling system plus a separate 1.9 L / 2.0 qt low-temperature cooling circuit</b>. <b>That split is the point: L8T and L5P cooling hardware is not interchangeable, and no pump number is printed in either book — held by VIN and engine.</b> Coolant in both is 50/50 DEX-COOL meeting GMW3420. Grey rows.'
},
{
partId: 'thermostat', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Thermostat — 2026 GMC Sierra 3500HD (HELD — No Thermostat Temperature or Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: neither the genuine 2026 owner\'s manual (86595935 C) nor the 6.6L Duramax supplement (86595977 C), both read first-hand this run, prints a thermostat opening temperature or part number. The gas book\'s coolant fill procedure runs the engine until the gauge reads <b>approximately 90 C (195 F)</b> (Cooling System, p.293) — that is a fill-check temperature, <b>not a thermostat rating, and it is not presented as one here</b>. Gas L8T and Duramax L5P thermostats are separate applications — held by VIN and engine. Grey rows.'
},
{
partId: 'radiator', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Radiator — 2026 GMC Sierra 3500HD (DEX-COOL System Verified in the 2026 Owner\'s Manual; Radiator Number HELD)',
oemBrand: 'GMC spec', oemPart: 'DEX-COOL (GMW3420) cooling system — radiator number HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'DEX-COOL (GMW3420) cooling system — radiator number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEX-COOL (GMW3420) cooling system — radiator number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'System <b>verified for 2026, number held</b>: the genuine 2026 owner\'s manual (86595935 C, Cooling System, pp.291-292, read first-hand this run) states the system is filled with <b>DEX-COOL coolant meeting GM Standard GMW3420, 50/50 with clean drinkable water, good for 5 years or 150,000 mi</b>, and warns anything else can damage the system. Capacities split by engine: <b>15.4 qt gas (L8T) vs 29.0 qt Duramax (L5P)</b> plus the diesel\'s separate low-temperature circuit (supplement p.64) — radiator fitment follows that split and cab/cooling package, held by VIN. No radiator number is printed in the manuals. Grey rows.'
},
{
partId: 'coolant-reservoir', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Coolant Surge Tank — 2026 GMC Sierra 3500HD (Surge Tank and Pressure Cap Verified in the 2026 Owner\'s Manual; Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Coolant surge tank, driver side of engine compartment — number HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'Coolant surge tank, driver side of engine compartment — number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Coolant surge tank, driver side of engine compartment — number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Part and location <b>verified for 2026, number held</b>: the genuine 2026 owner\'s manual (86595935 C, read first-hand this run) lists the <b>coolant surge tank and pressure cap as engine-compartment item 12 (p.285)</b>, places the surge tank <b>on the driver side of the engine compartment</b>, and sets the level at or above the indicated mark, filled to the full cold mark (Cooling System, pp.291-293). For Duramax trucks the supplement carries its own fill procedure — <b>do not use the gas fill procedure on an L5P</b>. Tank number is not printed — held by VIN. Grey rows.'
},
{
partId: 'radiator-cap', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Coolant Surge Tank Pressure Cap — 2026 GMC Sierra 3500HD (Pressure Cap Verified in the 2026 Owner\'s Manual; Rating and Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Surge tank pressure cap — pressure rating and number HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'Surge tank pressure cap — pressure rating and number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Surge tank pressure cap — pressure rating and number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Part <b>verified for 2026, rating held</b>: the genuine 2026 owner\'s manual (86595935 C, Cooling System, pp.291-293, read first-hand this run) covers the <b>coolant surge tank pressure cap</b> in detail — never turn it hot, turn slowly about one full turn, wait out a hiss, and refit it tightly or coolant loss and engine damage may occur. The book prints <b>no cap pressure rating or part number</b>, so none is claimed rather than guessed from a generic cap chart. This truck uses a surge-tank cap, not an old-style radiator-neck cap. Held by VIN. Grey rows.'
},
{
partId: 'upper-radiator-hose', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Upper Radiator Hose — 2026 GMC Sierra 3500HD (HELD — No Hose Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed an upper hose number, diameter or routing. The genuine 2026 owner\'s manual (86595935 C, read first-hand this run) mentions the <b>upper radiator hose only as a heat reference</b> — remove the pressure cap only when the system, including the upper radiator hose, is no longer hot (Cooling System, p.293) — and lists hoses among Multi-Point Inspection leak checks (p.372). Hose differs gas L8T vs Duramax L5P — held by VIN and engine. Grey rows.'
},
{
partId: 'lower-radiator-hose', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Lower Radiator Hose — 2026 GMC Sierra 3500HD (HELD — No Hose Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a lower hose number, diameter or routing. The genuine 2026 owner\'s manual (86595935 C) lists <b>hoses under Systems, Fluids and Visible Leak Inspection</b> at Multi-Point Inspection (p.372) and specifies the coolant they carry (50/50 DEX-COOL, GMW3420, p.292) — nothing more. Lower hose differs gas L8T vs Duramax L5P (the diesel also has a separate low-temperature circuit, supplement p.64) — held by VIN and engine. Grey rows.'
},
{
partId: 'cooling-fan', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Engine Cooling Fan — 2026 GMC Sierra 3500HD (Clutched Fan Verified in Both 2026 Manuals; Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Clutched engine cooling fan — number HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'Clutched engine cooling fan — number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Clutched engine cooling fan — number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Type <b>verified for 2026 in both books, number held</b>: the genuine 2026 owner\'s manual (86595935 C, Engine Fan, p.295, read first-hand this run) states <b>the vehicle has a clutched engine cooling fan</b> — the clutch engages under heavy loading, towing or high outside temperatures and the extra fan noise is normal, not transmission slip. The 6.6L Duramax supplement (86595977 C, Engine Fan, p.56) states the <b>same clutched-fan description for the diesel</b>. This is not an electric fan conversion candidate on the strength of these books. Fan and clutch numbers are not printed — held by VIN and engine. Grey rows.'
},
{
partId: 'shock-absorber', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Front Shock Absorber — 2026 GMC Sierra 3500HD (HELD — No Shock Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a front shock number, length or valving. The genuine 2026 owner\'s manual (86595935 C, read first-hand this run) lists <b>shocks and struts only as a Multi-Point Inspection visible-leak item (p.372)</b>. Front shocks differ by drive (2WD/4WD), cab and suspension package — held by VIN. Do not borrow a Silverado shock figure. Grey rows.'
},
{
partId: 'rear-shock-absorber', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Rear Shock Absorber — 2026 GMC Sierra 3500HD (HELD — No Shock Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a rear shock number, length or valving. The genuine 2026 owner\'s manual (86595935 C) lists <b>shocks and struts only as a Multi-Point Inspection visible-leak item (p.372)</b>. Rear shocks differ SRW vs DRW and by rear axle / suspension package — held by VIN. Grey rows.'
},
{
partId: 'control-arm', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Control Arm — 2026 GMC Sierra 3500HD (HELD — No Control Arm Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a control arm number. The genuine 2026 owner\'s manual (86595935 C, read first-hand this run) covers <b>steering components only as a Multi-Point Inspection check (p.372)</b> — no arm, bushing or ball-joint specification. Upper vs lower, left vs right and 2WD vs 4WD are separate parts — held by VIN and position. Grey rows.'
},
{
partId: 'ball-joint', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Ball Joint — 2026 GMC Sierra 3500HD (HELD — No Ball Joint Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a ball joint number or a wear specification. The genuine 2026 owner\'s manual (86595935 C) lists <b>steering components as a Multi-Point Inspection check only (p.372)</b>. Upper vs lower and load-carrying vs follower joints differ — held by VIN and position. Grey rows.'
},
{
partId: 'tie-rod-end', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Tie Rod End — 2026 GMC Sierra 3500HD (HELD — No Tie Rod Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a tie rod end number, thread or alignment specification. The genuine 2026 owner\'s manual (86595935 C, read first-hand this run) mentions alignment only as an <b>optional check at tire inspection (p.371)</b> and steering components as an inspection item (p.372). Inner vs outer, left vs right differ — held by VIN and position; an alignment follows replacement. Grey rows.'
},
{
partId: 'sway-bar-link', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Sway Bar Link — 2026 GMC Sierra 3500HD (HELD — No Link Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a sway bar link number or length, and the genuine 2026 owner\'s manual (86595935 C) does not name the stabilizer bar at all — steering/suspension appears only as Multi-Point Inspection checks (pp.371-372). Front vs rear and drive configuration differ — held by VIN and position. Grey rows.'
},
{
partId: 'wheel-hub-assembly', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Wheel Hub Assembly — 2026 GMC Sierra 3500HD (HELD — No Hub Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a hub assembly number, bearing specification or hub bolt torque. The genuine 2026 owner\'s manual (86595935 C, read first-hand this run) gives only the related <b>wheel nut torque — 140 lb ft (190 Nm)</b> (Capacities, p.378) and the dual-wheel torque re-checks at 100 / 1,000 / 6,000 mi for DRW trucks (Special Application Services, p.372). Hub differs front/rear, 2WD/4WD and SRW/DRW — held by VIN and position. Grey rows.'
},
{
partId: 'steering-rack', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Steering Gear — 2026 GMC Sierra 3500HD (HELD — No Steering Gear Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a steering gear number, and the genuine 2026 owner\'s manual (86595935 C) does not describe a rack-and-pinion unit for this HD truck — it covers <b>power steering as a fluid system (GM Power Steering Fluid, 2.1 qt capacity, pp.373, 377)</b> and steering components as an inspection item (p.372). The partId name is the catalog registry name; the actual gear type and number are held by VIN rather than asserted. Grey rows.'
},
{
partId: 'power-steering-pump', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Power Steering Pump — 2026 GMC Sierra 3500HD (Fluid and Capacity Verified in Both 2026 Manuals; Pump Number HELD)',
oemBrand: 'GMC spec', oemPart: 'GM Power Steering Fluid, 2.0 L / 2.1 qt system capacity — pump number HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'GM Power Steering Fluid, 2.0 L / 2.1 qt system capacity — pump number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'GM Power Steering Fluid, 2.0 L / 2.1 qt system capacity — pump number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'System <b>verified for 2026 in both books, pump number held</b>: the genuine 2026 owner\'s manual (86595935 C, read first-hand this run) locates the <b>power steering fluid reservoir in the engine compartment (item 7, p.285)</b>, specifies <b>GM Power Steering Fluid</b> (Recommended Fluids, p.373) and gives <b>hydraulic power steering capacity 2.0 L / 2.1 qt</b> (Capacities, p.377); the Duramax supplement (86595977 C, pp.61, 64) repeats the <b>same fluid and the same 2.1 qt capacity for the L5P diesel</b> — one of the few specs the two engines genuinely share, stated from both books, not assumed. Pump number is printed in neither — held by VIN. Grey rows.'
},
{
partId: 'fuel-pump', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Fuel Pump — 2026 GMC Sierra 3500HD (HELD — No Pump Number in the 2026 Manuals; Gas and Diesel Systems Differ)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a fuel pump number. The split matters: the gas L8T uses gasoline (see the live fuel entry), while the Duramax supplement (86595977 C, Fuel, pp.20-25, read first-hand this run) covers <b>diesel fuel, biodiesel limits, water-in-fuel and a replaceable fuel filter on a Fuel Filter Life system</b> — a high-pressure diesel injection supply is not a gasoline in-tank pump application. Pump held by VIN and engine; <b>never cross L8T and L5P fuel parts</b>. Grey rows.'
},
{
partId: 'fuel-injector', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Fuel Injector — 2026 GMC Sierra 3500HD (HELD — No Injector Number in the 2026 Manuals; Gas and Diesel Injectors Differ)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed an injector number for either engine. The genuine 2026 owner\'s manual (86595935 C) covers the gas fuel system only at owner level, and the Duramax supplement (86595977 C, pp.20-22) warns that <b>poor diesel fuel quality, water in fuel and wrong biodiesel</b> damage the diesel injection system — gas direct-injection and Duramax diesel injectors are entirely different parts. Held by VIN and engine (L8T vs L5P). Grey rows.'
},
{
partId: 'oxygen-sensor', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Oxygen Sensor — 2026 GMC Sierra 3500HD (HELD — Gas L8T Only Application; No Sensor Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly, with the split stated plainly: an oxygen sensor is a <b>gasoline L8T application</b> — the Duramax L5P diesel uses exhaust aftertreatment with <b>Diesel Exhaust Fluid meeting ISO 22241</b> and a particulate filter (supplement 86595977 C, pp.12-19, 61), not gasoline-style O2 sensing, so <b>do not order this partId for a diesel truck</b>. For the gas truck, the genuine 2026 owner\'s manual (86595935 C) prints no sensor number, position chart or thread spec — upstream vs downstream held by VIN and position. Grey rows.'
},
{
partId: 'muffler', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Muffler — 2026 GMC Sierra 3500HD (HELD — No Muffler Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a muffler number, inlet/outlet size or exhaust routing. The genuine 2026 owner\'s manual (86595935 C, read first-hand this run) lists the <b>exhaust system only as a Multi-Point Inspection visible/functional check (p.371)</b>. Exhaust differs gas L8T vs Duramax L5P (the diesel carries DPF/DEF aftertreatment, supplement 86595977 C) and by cab/bed — held by VIN, engine and configuration. Grey rows.'
},
{
partId: 'exhaust-manifold', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Exhaust Manifold — 2026 GMC Sierra 3500HD (HELD — No Manifold Number in the 2026 Manuals)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed an exhaust manifold number or torque sequence for either engine. The genuine 2026 owner\'s manual (86595935 C) checks the exhaust system at Multi-Point Inspection only (p.371), and the Duramax supplement (86595977 C) covers the diesel\'s <b>exhaust brake and aftertreatment</b> rather than manifold hardware. Gas L8T and turbocharged L5P manifolds are different parts — held by VIN, engine and side. Grey rows.'
},
{
partId: 'cv-axle', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'CV Axle / Front Drive Axle Shaft — 2026 GMC Sierra 3500HD 4WD (HELD — No Axle Shaft Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a front axle shaft number. The genuine 2026 owner\'s manual (86595935 C, read first-hand this run) covers the driven front axle only at owner level — <b>axle boots / driveshaft and u-joints are a Multi-Point Inspection check (p.372)</b>, front/rear axle lubricant is <b>dealer-specified (Recommended Fluids, p.373: front axle and rear axle — see your dealer)</b>, and this entry applies to <b>4WD trucks only</b>. Left vs right held by VIN and position. Grey rows.'
},
{
partId: 'u-joint', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Universal Joint — 2026 GMC Sierra 3500HD (Driveshaft U-Joints Verified as an Inspection Item in the 2026 Owner\'s Manual; Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Driveshaft u-joints — size and number HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'Driveshaft u-joints — size and number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Driveshaft u-joints — size and number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Item <b>verified as fitted for 2026, size held</b>: the genuine 2026 owner\'s manual (86595935 C, Multi-Point Inspection, p.372, read first-hand this run) lists <b>axle boots or driveshaft and u-joints</b> among the systems a trained technician inspects — confirming this HD truck\'s driveshaft u-joints are a service item, while printing <b>no u-joint size, series or part number</b>. Size differs by shaft position, drive and wheelbase — held by VIN and position, measured on the shaft in hand. Grey rows.'
},
{
partId: 'transmission-filter', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Transmission Filter — 2026 GMC Sierra 3500HD (Severe-Service Fluid and Filter Change Verified in the 2026 Owner\'s Manual; Filter Number HELD)',
oemBrand: 'GMC spec', oemPart: 'DEXRON ULV automatic transmission fluid — filter number HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'DEXRON ULV automatic transmission fluid — filter number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEXRON ULV automatic transmission fluid — filter number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Service <b>verified for 2026, filter number held</b>: the genuine 2026 owner\'s manual (86595935 C, read first-hand this run) requires, under <b>Additional Required Services — Severe Service, every 45,000 mi: change automatic transmission fluid and filter</b> (p.371), specifies <b>DEXRON ULV automatic transmission fluid</b> (Recommended Fluids, p.373) and notes the truck has <b>no transmission dipstick — fluid check/change is a special procedure</b> (p.288). The Duramax supplement (86595977 C, p.61) specifies the same DEXRON ULV for the diesel\'s transmission. Filter number is printed in neither book — held by VIN and transmission. Grey rows.'
},
{
partId: 'drive-belt', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Engine Drive Belt — 2026 GMC Sierra 3500HD (Belt Routing Verified for Single and Dual Generator in the 2026 Manuals; Belt Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Drive belt routing verified (single / dual generator) — belt number HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'Drive belt routing verified (single / dual generator) — belt number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Drive belt routing verified (single / dual generator) — belt number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Routing <b>verified for 2026, belt number held</b>: the genuine 2026 owner\'s manual (86595935 C, Engine Drive Belt Routing, pp.378-379, read first-hand this run) prints separate routings for the gas 6.6L with a <b>single generator and with dual generators</b>; the Duramax supplement (86595977 C, p.65) prints the <b>L5P dual-generator routing plus a separate fan drive belt routing</b>. Belt length therefore follows engine and generator count exactly — <b>a gas single-generator belt, a gas dual-generator belt and a diesel belt are three different applications</b>. No belt number or length is printed — held by VIN, engine and generator fitment. Grey rows.'
},
{
partId: 'belt-tensioner', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Drive Belt Tensioner — 2026 GMC Sierra 3500HD (HELD — No Tensioner Number in the 2026 Manuals)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a tensioner number. The genuine 2026 owner\'s manual (86595935 C) and the Duramax supplement (86595977 C) print <b>belt routings only (gas single/dual generator, pp.378-379; diesel dual generator plus fan belt, supplement p.65)</b> — no tensioner specification. Tensioner follows the routing: gas vs diesel and single vs dual generator are separate applications, held by VIN and engine. Grey rows.'
},
{
partId: 'idler-pulley', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Drive Belt Idler Pulley — 2026 GMC Sierra 3500HD (HELD — No Pulley Number in the 2026 Manuals)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed an idler pulley number or diameter. The 2026 manuals read first-hand this run (owner\'s manual 86595935 C, pp.378-379; Duramax supplement 86595977 C, p.65) show idlers only as part of the <b>printed belt routing diagrams, which differ by engine and generator count</b>. Pulley position and engine (L8T vs L5P) decide the part — held by VIN, engine and position in the routing. Grey rows.'
},
{
partId: 'ignition-coils', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Ignition Coils — 2026 GMC Sierra 3500HD Gas 6.6L V8 (L8T) Only (Spark Plug Service Verified in the 2026 Owner\'s Manual; Coil Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Gas L8T only — coil number HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'Gas L8T only — coil number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Gas L8T only — coil number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Gas-only, stated plainly: ignition coils exist on the <b>gas 6.6L V8 (L8T)</b> — the Duramax L5P diesel has <b>no ignition coils and no spark plugs</b> (it uses glow plugs / wait-to-start, supplement 86595977 C, p.4), so do not order this partId for a diesel. For the gas truck, the genuine 2026 owner\'s manual (86595935 C, read first-hand this run) verifies the ignition service around the coils: <b>replace spark plugs and inspect plug wires and/or boots every 97,500 mi</b> (Maintenance Schedule, p.370) with plug gap <b>0.95-1.10 mm (0.037-0.043 in), preset, do not re-gap</b> (Engine Specifications, p.378). Coil number is not printed — held by VIN. Grey rows.'
},
{
partId: 'valve-cover-gasket', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Valve Cover Gasket — 2026 GMC Sierra 3500HD (HELD — No Gasket Number in the 2026 Manuals)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a valve cover gasket number or material for either engine. The genuine 2026 owner\'s manual (86595935 C) and the Duramax supplement (86595977 C), both read first-hand this run, are owner-level books — engine sealing hardware is service-manual data. Gas L8T and Duramax L5P covers and gaskets are different parts — held by VIN, engine and side. Grey rows.'
},
{
partId: 'engine-mount', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Engine Mount — 2026 GMC Sierra 3500HD (HELD — No Mount Number in the 2026 Manuals)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed an engine mount number, durometer or torque. The 2026 manuals read first-hand this run (owner\'s manual 86595935 C; Duramax supplement 86595977 C) contain no mount specification. Mounts carry very different loads by engine — the <b>gas L8T and the Duramax L5P are not assumed interchangeable</b> — held by VIN, engine and position. Grey rows.'
},
{
partId: 'ac-compressor', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'A/C Compressor — 2026 GMC Sierra 3500HD (HELD — No Compressor Number in the 2026 Owner\'s Manual; Refrigerant Held to the Under-Hood Label)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: the genuine 2026 owner\'s manual (86595935 C, Capacities, p.377, read first-hand this run) deliberately prints <b>no refrigerant type, charge or compressor number</b> — it states: <b>for the air conditioning system refrigerant type and charge amount, see the refrigerant label under the hood; see your dealer for more information</b>. Following the book, the compressor number and the refrigerant charge are both held — to the under-hood label and the VIN, not to a generic chart. Grey rows.'
},
{
partId: 'ac-condenser', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'A/C Condenser — 2026 GMC Sierra 3500HD (HELD — No Condenser Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a condenser number or core size. The genuine 2026 owner\'s manual (86595935 C, read first-hand this run) routes all A/C refrigerant data to the <b>under-hood refrigerant label (Capacities, p.377)</b> and requires <b>A/C desiccant replacement every seven years</b> for system longevity (Maintenance Schedule, p.371) — condenser hardware itself is not specified. Held by VIN and cooling package. Grey rows.'
},
{
partId: 'blower-motor', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Blower Motor — 2026 GMC Sierra 3500HD (HELD — No Blower Motor Number in the 2026 Owner\'s Manual)',
oemBrand: 'GMC', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no primary source read this run printed a blower motor number or resistor/control specification. The genuine 2026 owner\'s manual (86595935 C, read first-hand this run) covers the climate system at control level only (Climate Controls, pp.192-196; single and dual automatic systems) — no blower hardware data. Front (and rear, if equipped) blowers differ — held by VIN and position. Grey rows.'
},
{
partId: 'ac-compressor', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'A/C Compressor — 2025 GMC Sierra 3500HD (HELD — No Compressor Number Verified for 2025)',
oemBrand: 'GMC', oemPart: 'A/C compressor (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'GMC', part: 'A/C compressor (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'A/C compressor (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no A/C compressor part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. The compressor is belt-driven on both engines, but the gas 6.6L and Duramax 6.6L applications are not assumed to share a compressor — confirm by engine and VIN. <b>Carried, labelled:</b> the live 2026 Sierra 3500HD layer holds this same part on this same basis: the 2026 manual prints no compressor number and routes refrigerant type and charge to the under-hood label — carried as corroboration only, never as a 2025 source. A Silverado 3500HD compressor is NEEDS CONFIRMATION for this truck, never asserted interchangeable. Grey rows are placeholders only.'
},
{
partId: 'ac-condenser', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'A/C Condenser — 2025 GMC Sierra 3500HD (HELD — No Condenser Number Verified for 2025)',
oemBrand: 'GMC', oemPart: 'A/C condenser (each, by VIN and cooling package) — number HELD',
rows: [
{ brand: 'GMC', part: 'A/C condenser (each, by VIN and cooling package) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'A/C condenser (each, by VIN and cooling package) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no A/C condenser part number or core size naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. Confirm by VIN and cooling package and match the condenser removed; desiccant and O-rings are owed in the audit with any condenser listing. <b>Carried, labelled:</b> the live 2026 Sierra 3500HD layer holds this same part on this same basis and notes the 2026 manual specifies no condenser hardware — carried as corroboration only, never as a 2025 source. A Silverado 3500HD condenser is NEEDS CONFIRMATION, never asserted interchangeable. Grey rows are placeholders only.'
},
{
partId: 'ac-desiccant', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'A/C Desiccant — 2025 GMC Sierra 3500HD (HELD — Desiccant Number HELD; Service Interval Carried, Labelled)',
oemBrand: 'GMC', oemPart: 'A/C desiccant (each, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'A/C desiccant (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'A/C desiccant (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no A/C desiccant part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed; the desiccant is serviced with receiver/drier work by VIN. <b>Carried, labelled:</b> the live 2026 Sierra 3500HD layer records, from the 2026 manual\'s Additional Required Services schedule, <b>replace air conditioning desiccant every seven years</b> — carried as the nearest book evidence for the service interval only, never as a 2025 source and never as a 2025 part number. Refrigerant type and charge stay on the underhood label (own entry). Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 GMC Sierra 3500HD (HELD — Type and Charge HELD — Underhood Label Governs)',
oemBrand: 'GMC', oemPart: 'A/C refrigerant (by system) — 2025 type/charge HELD',
rows: [
{ brand: 'GMC', part: 'A/C refrigerant (by system) — 2025 type/charge HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'A/C refrigerant (by system) — 2025 type/charge HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no refrigerant type or charge weight naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so neither is printed, and no R-1234yf/R-134a name or gram figure is borrowed from secondary guides or another model year. <b>Carried, labelled:</b> the live 2026 Sierra 3500HD layer records that the 2026 manual\'s Capacities table defers refrigerant type and charge to <b>the refrigerant label under the hood</b> — carried as corroboration of the label-governs rule only, never as a 2025 source. Read the label on YOUR truck before any A/C service; do not top up from a generic chart. Grey rows are placeholders only.'
},
{
partId: 'alternator', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Alternator (Generator) — 2025 GMC Sierra 3500HD (HELD — Rating and Number HELD — Single vs Dual Generator Splits)',
oemBrand: 'GMC', oemPart: 'Alternator / generator (each, by VIN, engine and single/dual fitment) — number HELD',
rows: [
{ brand: 'GMC', part: 'Alternator / generator (each, by VIN, engine and single/dual fitment) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Alternator / generator (each, by VIN, engine and single/dual fitment) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no alternator amp rating or part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed — do not import a rating from a dealer listing. Alternators split by engine (gas 6.6L vs Duramax 6.6L) and by single- vs dual-generator fitment; confirm by VIN. <b>Carried, labelled:</b> the live 2026 Sierra 3500HD layer records that the 2026 books print separate single- and dual-generator belt routings for both engines, and the existing 2025 engine-specs entry likewise records single- and dual-generator routings as separate designs — carried as corroboration of the split only, never as a 2025 rating or number. Grey rows are placeholders only.'
},
{
partId: 'ball-joint', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Ball Joint — 2025 GMC Sierra 3500HD (HELD — No Ball Joint Number Verified for 2025)',
oemBrand: 'GMC', oemPart: 'Ball joint (each position, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'Ball joint (each position, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Ball joint (each position, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no ball joint part number or wear specification naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. Upper vs lower and load-carrying vs follower joints differ, and whether a joint services separately from its control arm is service-manual data held with the number. The 2025 truck\'s front suspension is an independent short/long-arm design with torsion bars (GMC Pressroom specifications, read first-hand this run). <b>Carried, labelled:</b> the live 2026 Sierra 3500HD layer holds this same part on this same basis — carried as corroboration only, never as a 2025 source. Confirm by position and VIN. Grey rows are placeholders only.'
},
{
partId: 'belt-tensioner', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Drive Belt Tensioner — 2025 GMC Sierra 3500HD (HELD — No Tensioner Number Verified for 2025)',
oemBrand: 'GMC', oemPart: 'Drive belt tensioner (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'GMC', part: 'Drive belt tensioner (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Drive belt tensioner (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no belt tensioner part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. The tensioner follows the belt routing: gas vs Duramax diesel and single- vs dual-generator fitments are separate applications. <b>Carried, labelled:</b> the live 2026 Sierra 3500HD layer holds this same part on this same basis and records that the 2026 books print belt routings only, with no tensioner specification — carried as corroboration only, never as a 2025 source. Confirm by engine, generator fitment and VIN. Grey rows are placeholders only.'
},
{
partId: 'blower-motor', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Blower Motor — 2025 GMC Sierra 3500HD (HELD — No Blower Motor Number Verified for 2025)',
oemBrand: 'GMC', oemPart: 'Blower motor (each, by VIN and position) — number HELD',
rows: [
{ brand: 'GMC', part: 'Blower motor (each, by VIN and position) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Blower motor (each, by VIN and position) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no blower motor part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. Front (and rear, if equipped) blowers differ; separate a control/resistor complaint from the motor itself before ordering. <b>Carried, labelled:</b> the live 2026 Sierra 3500HD layer holds this same part on this same basis and notes the 2026 manual covers the climate system at control level only, with no blower hardware data — carried as corroboration only, never as a 2025 source. Confirm by position and VIN. Grey rows are placeholders only.'
},
{
partId: 'brake-booster', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Brake Booster — 2025 GMC Sierra 3500HD (HELD — No Booster Number Verified for 2025; Hydroboost Type Verified for 2025 in GMC Specifications)',
oemBrand: 'GMC', oemPart: 'Brake booster (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'GMC', part: 'Brake booster (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Brake booster (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no brake booster part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Verified for 2025:</b> GMC Pressroom\'s 2025 Sierra HD specifications (read first-hand this run) list the brake type as <b>hydraulic power-assisted Hydroboost brake booster, four-wheel disc brakes with ABS</b> — the booster type is Hydroboost, not vacuum. Booster fitment may still split by engine (gas vs Duramax); confirm by VIN. <b>Carried, labelled:</b> the live 2026 Sierra 3500HD layer holds the booster number on this same held basis, and notes the Duramax exhaust brake is engine braking, not the service-brake booster — carried as corroboration only. Grey rows are placeholders only.'
},
{
partId: 'brake-caliper', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Brake Caliper — 2025 GMC Sierra 3500HD (HELD — No Caliper Number Verified for 2025)',
oemBrand: 'GMC', oemPart: 'Front / rear brake caliper (each, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'Front / rear brake caliper (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Front / rear brake caliper (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no brake caliper part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. Calipers vary by position, single- vs dual-rear-wheel and brake package; confirm by position and VIN, with seal/hardware audit owed on any caliper listing. <b>Carried, labelled:</b> the existing 2025 front-brake-pads entry records the pad life system and axle-set service from the 2025 manual, and the live 2026 Sierra 3500HD layer holds calipers on this same held basis with DOT 4 fluid — carried as labelled context only, never as a 2025 caliper number. GMC Pressroom\'s 2025 specifications (read first-hand this run) confirm four-wheel disc brakes. Grey rows are placeholders only.'
},
{
partId: 'brake-hose', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Brake Hose — 2025 GMC Sierra 3500HD (HELD — No Hose Number Verified for 2025)',
oemBrand: 'GMC', oemPart: 'Brake hose (each position, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'Brake hose (each position, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Brake hose (each position, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no brake hose part number, routing or length naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. Hoses are position-specific (front/rear, left/right) — confirm by position and VIN. <b>Carried, labelled:</b> the existing 2025 brake-fluid entry records <b>GM approved DOT 4</b> fluid from the 2025 manual — the fluid this hose carries — and the live 2026 Sierra 3500HD layer holds hoses on this same held basis; both carried as labelled context only, never as a 2025 hose number. Grey rows are placeholders only.'
},
{
partId: 'brake-master-cylinder', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Brake Master Cylinder — 2025 GMC Sierra 3500HD (HELD — Number HELD — DOT 4 System Carried, Labelled)',
oemBrand: 'GMC', oemPart: 'Brake master cylinder (each, by VIN and brake package) — number HELD',
rows: [
{ brand: 'GMC', part: 'Brake master cylinder (each, by VIN and brake package) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Brake master cylinder (each, by VIN and brake package) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no brake master cylinder part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed; hold by VIN and brake package. <b>Carried, labelled:</b> the existing 2025 brake-fluid entry records from the 2025 manual that the reservoir is filled with <b>GM approved DOT 4</b> and must not be topped off to mask wear or a leak, and the live 2026 Sierra 3500HD layer records the reservoir location and five-year fluid replacement for 2026 — carried as labelled system context only, never as a 2025 master cylinder number. A Silverado master cylinder is NEEDS CONFIRMATION for this truck. Grey rows are placeholders only.'
},
{
partId: 'catalytic-converter', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Catalytic Converter / Diesel Aftertreatment — 2025 GMC Sierra 3500HD (HELD — Gas Converter Number HELD — Diesel Takes DPF/SCR, No Gasoline Converter)',
oemBrand: 'GMC', oemPart: 'Catalytic converter, gas only (each, by VIN) / diesel DPF-SCR (by VIN) — numbers HELD',
rows: [
{ brand: 'GMC', part: 'Catalytic converter, gas only (each, by VIN) / diesel DPF-SCR (by VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Catalytic converter, gas only (each, by VIN) / diesel DPF-SCR (by VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no catalytic converter part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Engine split:</b> a gasoline-style catalytic converter applies to the <b>6.6L gas V8 only</b>; the <b>Duramax 6.6L diesel has no gasoline-style converter</b> — it uses a diesel particulate filter (DPF) plus DEF selective catalytic reduction (SCR), and a Duramax owner must not be sold a gas converter. <b>Carried, labelled:</b> the live 2026 Sierra 3500HD Duramax entry records the DPF regeneration and SCR/DEF system from the 2026 Duramax supplement — carried as corroboration of the diesel split only, never as a 2025 source or number. Confirm by engine and VIN. Grey rows are placeholders only.'
},
{
partId: 'control-arm', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Control Arm — 2025 GMC Sierra 3500HD (HELD — No Control Arm Number Verified for 2025)',
oemBrand: 'GMC', oemPart: 'Control arm (each position/side, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'Control arm (each position/side, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Control arm (each position/side, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no control arm part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. Upper vs lower, left vs right and 2WD vs 4WD are separate parts, and whether a ball joint services separately from its arm is service-manual data held with the numbers. The 2025 truck\'s front suspension is an independent short/long-arm design with torsion bars (GMC Pressroom specifications, read first-hand this run). <b>Carried, labelled:</b> the live 2026 Sierra 3500HD layer holds this same part on this same basis — carried as corroboration only, never as a 2025 source. Confirm by position, side and VIN. Grey rows are placeholders only.'
},
{
partId: 'coolant-reservoir', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Coolant Reservoir (Surge Tank) — 2025 GMC Sierra 3500HD (HELD — Tank Number HELD — DEX-COOL System Carried, Labelled)',
oemBrand: 'GMC', oemPart: 'Coolant surge tank / reservoir (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'GMC', part: 'Coolant surge tank / reservoir (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Coolant surge tank / reservoir (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no coolant surge tank or pressure cap part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed; hold by VIN and engine. <b>Carried, labelled:</b> the existing 2025 coolant entry records from the 2025 manual <b>DEX-COOL 50/50</b> and a gas cooling-system capacity of 15.4 qt, with diesel capacity held to the supplement — the system this tank serves — and the live 2026 layer records the surge tank and pressure cap location for 2026; both carried as labelled context only, never as a 2025 tank number. Do not size a diesel fill from the gas figure. Grey rows are placeholders only.'
},
{
partId: 'cooling-fan', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Engine Cooling Fan — 2025 GMC Sierra 3500HD (HELD — Fan and Clutch Numbers HELD — Clutched Fan Carried, Labelled)',
oemBrand: 'GMC', oemPart: 'Engine cooling fan / fan clutch (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'GMC', part: 'Engine cooling fan / fan clutch (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Engine cooling fan / fan clutch (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no cooling fan or fan clutch part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed; hold by VIN and engine (gas vs Duramax fitments are not assumed to share a fan or clutch). <b>Carried, labelled:</b> the live 2026 Sierra 3500HD layer records, from both 2026 books, that the truck has a <b>clutched engine cooling fan</b> whose clutch engages under heavy loading, towing or high outside temperatures — carried as corroboration of fan type only, never as a 2025 source or number, and not a basis for an electric-fan conversion. Grey rows are placeholders only.'
},
{
partId: 'cv-axle', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'CV Axle / Front Drive Axle Shaft — 2025 GMC Sierra 3500HD (HELD — No Axle Shaft Number Verified for 2025 — 4WD Only)',
oemBrand: 'GMC', oemPart: 'CV axle / front drive axle shaft (each side, 4WD, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'CV axle / front drive axle shaft (each side, 4WD, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'CV axle / front drive axle shaft (each side, 4WD, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no front drive axle shaft part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. This entry applies to <b>4WD trucks only</b>; left vs right shafts differ — confirm by side and VIN. <b>Carried, labelled:</b> the live 2026 Sierra 3500HD layer holds this same part on this same basis and records axle boots and driveshaft/u-joints as an inspection item with dealer-specified axle lubricant — carried as corroboration only, never as a 2025 source. A Silverado 3500HD shaft is NEEDS CONFIRMATION for this truck, never asserted interchangeable. Grey rows are placeholders only.'
},
{
partId: 'drive-belt', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Drive Belt — 2025 GMC Sierra 3500HD (HELD — Belt Number HELD — Routing Splits by Engine and Generator Count)',
oemBrand: 'GMC', oemPart: 'Engine drive belt (each, by VIN, engine and generator fitment) — number HELD',
rows: [
{ brand: 'GMC', part: 'Engine drive belt (each, by VIN, engine and generator fitment) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Engine drive belt (each, by VIN, engine and generator fitment) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no drive belt part number or length naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. Belt application follows engine and generator count exactly — a gas single-generator belt, a gas dual-generator belt and a diesel belt are different applications, and the diesel also runs a separate fan drive belt. <b>Carried, labelled:</b> the existing 2025 engine-specs entry records single- and dual-generator belt routings as separate designs, and the live 2026 layer records the same routing splits verified in the 2026 books — carried as corroboration of the split only, never as a 2025 belt number or length. Confirm by engine, generator fitment and VIN. Grey rows are placeholders only.'
},
{
partId: 'engine-mount', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Engine Mount — 2025 GMC Sierra 3500HD (HELD — No Mount Number Verified for 2025)',
oemBrand: 'GMC', oemPart: 'Engine mount (each position, by VIN and engine) — number HELD',
rows: [
{ brand: 'GMC', part: 'Engine mount (each position, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Engine mount (each position, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no engine mount part number, durometer or torque naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. Mounts carry very different loads by engine — the <b>gas 6.6L and the Duramax 6.6L mounts are not assumed interchangeable</b> — hold by VIN, engine and position. <b>Carried, labelled:</b> the live 2026 Sierra 3500HD layer holds this same part on this same basis and records that the 2026 manuals contain no mount specification — carried as corroboration only, never as a 2025 source. Grey rows are placeholders only.'
},
{
partId: 'exhaust-manifold', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Exhaust Manifold — 2025 GMC Sierra 3500HD (HELD — No Manifold Number Verified for 2025)',
oemBrand: 'GMC', oemPart: 'Exhaust manifold (each side, by VIN and engine) — number HELD',
rows: [
{ brand: 'GMC', part: 'Exhaust manifold (each side, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Exhaust manifold (each side, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no exhaust manifold part number or torque sequence naming the 2025 Sierra 3500HD, for either engine, was verified in a primary GM source read first-hand this run, so none is printed. Gas 6.6L and turbocharged Duramax 6.6L manifolds are different parts — hold by VIN, engine and side, with gasket/bolt audit owed on any manifold listing. <b>Carried, labelled:</b> the live 2026 Sierra 3500HD layer holds this same part on this same basis and records that the 2026 books cover the exhaust system at inspection level and the diesel\'s exhaust brake/aftertreatment rather than manifold hardware — carried as corroboration only, never as a 2025 source. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Front Brake Rotors — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Front brake rotor (each, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'Front brake rotor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Front brake rotor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no front brake rotor part number, diameter or thickness naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Verified for 2025 this run (spec data, not a number):</b> MotorTrend\'s 2025 specs page lists <b>4-wheel antilock, 4-wheel disc brakes with DURALIFE rotors</b> for this truck. <b>Carried, labelled:</b> the live 2026 layer prints no rotor diameter, thickness or number either — it warns that improperly torqued wheel nuts can lead to brake pulsation and rotor damage and sets wheel nut torque at <b>140 lb ft (190 Nm)</b> — and the live 2025 layer\'s front-brake-pads entry records pads replaced as complete axle sets under a Brake Pad Life system; both carried as context only, never as a 2025 rotor source. Rotor fitment splits by SRW vs DRW and front axle rating; confirm by VIN, and never borrow a Silverado 3500HD rotor figure for this GMC. Grey rows are placeholders only.'
},
{
partId: 'fuel-injector', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Fuel Injectors — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Fuel injector (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'GMC', part: 'Fuel injector (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Fuel injector (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no fuel injector part number naming the 2025 Sierra 3500HD — for either engine — was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis and warns, from the 2026 Duramax supplement, that <b>poor diesel fuel quality, water in fuel and wrong biodiesel damage the diesel injection system</b> — gas direct-injection and Duramax common-rail diesel injectors are entirely different parts; carried as corroboration only, never as a 2025 source. The live 2025 layer\'s fuel entry records the gas side\'s fuel (regular unleaded 87 octane, E85 only where the truck is FlexFuel-equipped) — carried as system context only. Never cross L8T and L5P fuel parts; confirm by engine and VIN, and replace injectors in the quantity the job actually needs. Grey rows are placeholders only.'
},
{
partId: 'fuel-pump', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Fuel Pump — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Fuel pump (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'GMC', part: 'Fuel pump (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Fuel pump (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no fuel pump part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis and states the split that governs it — the gas L8T runs a gasoline fuel system, while the Duramax supplement covers <b>diesel fuel, biodiesel limits, water-in-fuel and a replaceable fuel filter on a Fuel Filter Life system</b>, so a high-pressure diesel injection supply is not a gasoline in-tank pump application — and the live 2025 layer\'s fuel-tank entry records tank sizes splitting by cab, bed and engine; both carried as context only, never as a 2025 pump source. Pump fitment follows engine, tank and VIN; never cross L8T and L5P fuel parts. Grey rows are placeholders only.'
},
{
partId: 'idler-pulley', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Drive Belt Idler Pulley — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Drive belt idler pulley (each position, by VIN and engine) — number HELD',
rows: [
{ brand: 'GMC', part: 'Drive belt idler pulley (each position, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Drive belt idler pulley (each position, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no idler pulley part number or diameter naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer shows idlers only as part of the <b>printed belt routing diagrams, which differ by engine and generator count</b>, with no pulley number or diameter in either 2026 book, and the live 2025 layer\'s engine-specs entry likewise records single- and dual-generator belt routings as separate designs — carried as corroboration only, never as a 2025 source. Pulley position, engine (L8T gas vs L5P diesel) and generator configuration decide the part; confirm by position, engine and VIN, and photograph the routing before removal. Grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Ignition Coils — 2025 GMC Sierra 3500HD, Gas L8T Only (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Ignition coil (gas L8T only, each, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'Ignition coil (gas L8T only, each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Ignition coil (gas L8T only, each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no ignition coil part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Engine split, stated plainly:</b> ignition coils exist on the <b>6.6L L8T gas V8 only</b> — the Duramax L5P diesel has no ignition coils and no spark plugs (it uses glow plugs / wait-to-start), so do not order this partId for a diesel truck. <b>Carried, labelled:</b> the live 2026 layer verifies the ignition service around the coils — <b>replace spark plugs and inspect plug wires and/or boots every 97,500 mi, plug gap 0.95-1.10 mm (0.037-0.043 in), preset, do not re-gap</b> — and the live 2025 layer\'s spark-plugs entry records that same preset gap for 2025; both carried as context only, never as a 2025 coil source. Coils are per-cylinder parts — price and replace in the quantity the job actually needs; confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'lower-radiator-hose', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Lower Radiator Hose — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Lower radiator hose (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'GMC', part: 'Lower radiator hose (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Lower radiator hose (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no lower radiator hose part number, diameter or routing naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer lists <b>hoses under Systems, Fluids and Visible Leak Inspection</b> at Multi-Point Inspection and specifies the coolant they carry as <b>50/50 DEX-COOL meeting GMW3420</b>, with the diesel also running a separate low-temperature circuit, and the live 2025 layer\'s coolant entry records <b>DEX-COOL only, 50/50, gas cooling system 15.4 qt</b> for 2025 — both carried as context only, never as a 2025 hose source. The lower hose differs gas L8T vs Duramax L5P; confirm by engine and VIN, and match the hose removed. Grey rows are placeholders only.'
},
{
partId: 'muffler', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Muffler — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Muffler (each, by VIN, engine and configuration) — number HELD',
rows: [
{ brand: 'GMC', part: 'Muffler (each, by VIN, engine and configuration) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Muffler (each, by VIN, engine and configuration) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no muffler part number, inlet/outlet size or exhaust routing naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer lists the <b>exhaust system only as a Multi-Point Inspection visible/functional check</b> and notes the diesel carries DPF/DEF aftertreatment rather than a gasoline-style exhaust — carried as corroboration only, never as a 2025 source. Exhaust differs gas L8T vs Duramax L5P and by cab/bed configuration; a diesel aftertreatment component is never a substitute for a gas muffler, or the reverse. Confirm by engine, configuration and VIN. Grey rows are placeholders only.'
},
{
partId: 'oxygen-sensor', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Oxygen Sensor — 2025 GMC Sierra 3500HD, Gas L8T Only (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Oxygen sensor (gas L8T only, each position, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'Oxygen sensor (gas L8T only, each position, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Oxygen sensor (gas L8T only, each position, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no oxygen sensor part number, position chart or thread spec naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Engine split, stated plainly:</b> an oxygen sensor is a <b>gasoline L8T application</b> — the Duramax L5P diesel uses exhaust aftertreatment with Diesel Exhaust Fluid and a particulate filter, not gasoline-style O2 sensing, so do not order this partId for a diesel truck. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis, recording <b>Diesel Exhaust Fluid meeting ISO 22241</b> on the diesel side from the 2026 Duramax supplement — carried as context only, never as a 2025 sensor source. Upstream vs downstream position decides the part; confirm by position and VIN. Grey rows are placeholders only.'
},
{
partId: 'power-steering-pump', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Power Steering Pump — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Power steering pump (each, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'Power steering pump (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Power steering pump (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no power steering pump part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Verified for 2025 this run (system data, not a number):</b> MotorTrend\'s 2025 specs page lists <b>Steering, Recirculating Ball with smart flow power steering system</b> for this truck — a hydraulic system, not electric-only. <b>Carried, labelled:</b> the live 2025 layer\'s power-steering-fluid entry records <b>GM Power Steering Fluid, 2.0 L / 2.1 qt system capacity</b> from the 2025 manual, and the live 2026 layer repeats that same fluid and capacity in both its books, for the diesel as well as the gas truck — both carried as system context only, never as a 2025 pump source. Pump fitment follows steering and brake-assist configuration; confirm by VIN, and do not assume an electric-steering part by car habit. Grey rows are placeholders only.'
},
{
partId: 'radiator', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Radiator — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Radiator (each, by VIN, engine and cooling package) — number HELD',
rows: [
{ brand: 'GMC', part: 'Radiator (each, by VIN, engine and cooling package) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Radiator (each, by VIN, engine and cooling package) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no radiator part number, core size or tank configuration naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer verifies the system the radiator serves — <b>DEX-COOL coolant meeting GM Standard GMW3420, 50/50 with clean drinkable water, good for 5 years or 150,000 mi</b>, with capacities splitting <b>15.4 qt gas (L8T) vs 29.0 qt Duramax (L5P)</b> plus the diesel\'s separate low-temperature circuit — and the live 2025 layer\'s coolant entry records that same DEX-COOL 50/50 fill and the gas 15.4 qt capacity for 2025, with the diesel capacity held there to its supplement; both carried as context only, never as a 2025 radiator source. Radiator fitment follows engine, cooling package and VIN; a gas radiator is never assumed onto the diesel. Grey rows are placeholders only.'
},
{
partId: 'radiator-cap', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Coolant Surge Tank Pressure Cap — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC spec', oemPart: 'Coolant surge tank pressure cap (each, by VIN) — number HELD',
rows: [
{ brand: 'GMC spec', part: 'Coolant surge tank pressure cap (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Coolant surge tank pressure cap (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no surge tank pressure cap part number or pressure rating naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so neither is printed — a rating is never guessed from a generic cap chart. <b>Carried, labelled:</b> the live 2026 layer records, from the 2026 owner\'s manual, that this truck uses a <b>coolant surge tank pressure cap, not an old-style radiator-neck cap</b> — never turn it hot, turn slowly about one full turn, wait out a hiss, and refit it tightly or coolant loss and engine damage may occur — and that the book prints no cap rating or number; the live 2025 layer\'s coolant entry records the system the cap seals as <b>DEX-COOL 50/50 only, gas cooling system 15.4 qt</b>, with diesel cooling held to the Duramax supplement there. Both carried as context only, never as a 2025 cap source. Confirm by VIN; a Duramax truck also has a separate low-temperature circuit to identify before ordering. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC spec', oemPart: 'Rear brake pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'GMC spec', part: 'Rear brake pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Rear brake pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no rear brake pad part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer warns that a dual-rear-wheel truck\'s rear brakes serve a rear axle rated far above the single-rear-wheel truck\'s — never order SRW rear pads for a dually, or the reverse, on model name alone — and the live 2025 layer\'s front-brake-pads entry records the 2025 system rules: <b>pads are replaced as complete axle sets with wear sensors, the Brake Pad Life system resets front and rear separately, and sensor-less aftermarket pads force that system off</b>. Both carried as context only, never as a 2025 rear-pad source. Pads split by SRW vs DRW and brake package; match by VIN and by the pads coming off. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC spec', oemPart: 'Rear brake rotor (each, by VIN) — number HELD',
rows: [
{ brand: 'GMC spec', part: 'Rear brake rotor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Rear brake rotor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no rear brake rotor part number, diameter or thickness naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed — no dimension is borrowed from the 2026 layer, the Silverado, or any other year. <b>Carried, labelled:</b> the live 2026 layer records that its manual prints no rear rotor diameter, thickness or part number, that rear rotors differ SRW vs DRW, and the related wheel-nut torque of <b>140 lb ft</b> with a warning that uneven wheel-nut torque causes pulsation and rotor damage; the live 2025 layer\'s brake-fluid entry records the system fluid as <b>GM approved DOT 4 only</b>. Both carried as context only, never as a 2025 rotor source. Rotors are replaced in axle pairs with pads as a set; confirm by axle, SRW/DRW and VIN, and measure the rotor coming off. Grey rows are placeholders only.'
},
{
partId: 'rear-shock-absorber', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Rear Shock Absorber — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Rear shock absorber (each, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'Rear shock absorber (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Rear shock absorber (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no rear shock absorber part number, length or valving naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis — its manual lists shocks and struts only as a Multi-Point Inspection visible-leak item — and records that rear shocks differ SRW vs DRW and by rear axle and suspension package; carried as corroboration only, never as a 2025 source. Confirm by VIN, wheel configuration and suspension package, and replace in axle pairs. Grey rows are placeholders only.'
},
{
partId: 'shock-absorber', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Front Shock Absorber — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Front shock absorber (each, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'Front shock absorber (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Front shock absorber (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no front shock absorber part number, length or valving naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer holds this same part on this same basis — its manual lists shocks and struts only as a Multi-Point Inspection visible-leak item — and records that front shocks differ by drive (2WD/4WD), cab and suspension package; carried as corroboration only, never as a 2025 source. Confirm by VIN, drive and suspension package, and replace in axle pairs. Grey rows are placeholders only.'
},
{
partId: 'starter', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Starter Motor — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Starter motor (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'GMC', part: 'Starter motor (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Starter motor (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no starter motor part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer records that its manual lists only the starter switch among inspection checks, and that the Duramax supplement adds a <b>wait-to-start / glow-plug system the gas L8T does not have, so cranking parts are not interchangeable between L8T and L5P</b>; the live 2025 layer\'s engine-specs entry identifies the gas engine as the <b>6.6L V8 (L8T), VIN code 7</b>, and holds the diesel details to the Duramax supplement. Both carried as context only, never as a 2025 starter source. Confirm by VIN and engine before ordering; test the battery, cables and grounds before condemning the starter. Grey rows are placeholders only.'
},
{
partId: 'steering-rack', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Steering Gear — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Steering gear (each, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'Steering gear (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Steering gear (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no steering gear part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. The partId name is the catalog registry name: <b>carried, labelled</b> — the live 2026 layer records that its manual does not describe a rack-and-pinion unit for this HD truck and instead covers power steering as a fluid system, and the live 2025 layer\'s power-steering-fluid entry verifies for 2025 a <b>hydraulic system using GM Power Steering Fluid, 2.1 qt (2.0 L)</b>, checked only when a leak or unusual noise is suspected. Both carried as context only, never as a 2025 gear source. The actual gear type and number are held by VIN rather than asserted; an alignment follows any gear replacement. Grey rows are placeholders only.'
},
{
partId: 'sway-bar-link', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Sway Bar Link — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Sway bar link (each position, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'Sway bar link (each position, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Sway bar link (each position, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no sway bar link part number or length naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer records that its manual does not name the stabilizer bar at all — steering and suspension appear only as Multi-Point Inspection checks — and that links differ front vs rear and by drive configuration; the live 2025 layer\'s chassis-lubrication entry records the grease these joints are serviced with where fitted as <b>NLGI #2, Category LB or GC-LB</b>. Both carried as context only, never as a 2025 link source. Confirm by position, drive and VIN, and match the link removed. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Thermostat — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC spec', oemPart: 'Thermostat (each, by VIN and engine) — number HELD',
rows: [
{ brand: 'GMC spec', part: 'Thermostat (each, by VIN and engine) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Thermostat (each, by VIN and engine) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no thermostat part number or opening temperature naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so neither is printed. <b>Carried, labelled:</b> the live 2026 layer records that neither of its manuals prints a thermostat opening temperature or part number, and that the gas book\'s coolant fill-check figure of approximately 90 C (195 F) is a fill-check temperature, <b>not a thermostat rating, and is not presented as one here</b>; the live 2025 layer\'s coolant entry records the system fluid as <b>DEX-COOL 50/50 only</b>. Both carried as context only, never as a 2025 thermostat source. Gas L8T and Duramax L5P thermostats are separate applications — confirm by VIN and engine, and replace the seal with the thermostat. Grey rows are placeholders only.'
},
{
partId: 'tie-rod-end', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Tie Rod End — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Tie rod end (each position/side, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'Tie rod end (each position/side, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Tie rod end (each position/side, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no tie rod end part number, thread or alignment specification naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2026 layer records that its manual mentions alignment only as an optional check at tire inspection and steering components as an inspection item, and that inner vs outer and left vs right ends differ; the live 2025 layer\'s chassis-lubrication entry records the chassis grease standard as <b>NLGI #2, Category LB or GC-LB, with severe-commercial lubrication every oil change</b>. Both carried as context only, never as a 2025 tie-rod source. Confirm by position, side and VIN, count the exposed threads before removal, and have the alignment set after replacement. Grey rows are placeholders only.'
},
// Batch 2613: GMC Sierra 3500HD 2025-2026 engine/transmission assemblies (340-tree reopen, 64 part types) - 2026-12-29
{
partId: 'engine-assembly', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132026 GMC Sierra 3500HD',
oemBrand: 'GMC (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2611-2615). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This truck takes the 6.6L V8 GAS or the 6.6L Duramax V8 DIESEL - GAS and DIESEL assemblies are NEVER interchangeable, and the two engines are dressed differently from each other. Order by the VIN engine code (8th digit) and fuel type; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132026 GMC Sierra 3500HD',
oemBrand: 'GMC (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2611-2615). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this truck actually takes: a 10-speed automatic only - units differ by engine (GAS vs DIESEL) and by 2WD vs 4WD and they do NOT interchange. Order by the unit actually fitted, engine and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2680: GMC Sierra 3500HD 2026 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-30
{
partId: 'engine-assembly', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 GMC Sierra 3500HD',
oemBrand: 'GMC (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2677-2681). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This truck takes the 6.6L V8 GAS (L8T) or the 6.6L V8 Duramax DIESEL (L5P) for 2026 - the gas and diesel assemblies do NOT interchange, and neither interchanges with the previous generation\'s assemblies without VIN verification. The Sierra 3500HD is the GMC twin of the Chevrolet Silverado 3500HD, but assemblies are ordered by this truck\'s VIN, never by the twin\'s listing alone. Order by the VIN engine code and fuel type; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 GMC Sierra 3500HD',
oemBrand: 'GMC (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2677-2681). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this truck actually takes: a 10-speed automatic (Allison-branded) only - units differ by gas vs diesel and by 2WD vs 4WD and they do NOT interchange. Order by the unit actually fitted, engine and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2687: GMC Sierra 3500HD 2025 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-30
{
partId: 'engine-assembly', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 GMC Sierra 3500HD',
oemBrand: 'GMC (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2687-2691). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This truck takes the 6.6L V8 GAS (L8T) or the 6.6L V8 Duramax DIESEL (L5P) for 2025 - the gas and diesel assemblies do NOT interchange, and the 2025 pick is separate from the 2026 pick built earlier. Order by the VIN engine code and fuel type; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 GMC Sierra 3500HD',
oemBrand: 'GMC (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2687-2691). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this truck actually takes: a 10-speed automatic (Allison-branded) only - units differ by gas vs diesel and by 2WD vs 4WD and they do NOT interchange. Order by the unit actually fitted, engine and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [941,942,943,944,945,946,11730,11731,11732,11733,11734,11735,11736,11737,11738,11739,11740,11741,11742,11743,11744,11745,11746,11747,11748,11749,11750,11751,11752,11753,19816,19817,19818,19819,19820,19821,19822,19823,19824,19825,19826,19827,19828,19829,19830,19831,19832,19833,19834,19835,19836,19837,19838,19839,19840,19841,19842,19843,19844,19845,19846,19847,19848,19849,19850,19851,19852,19853,19854,19855,19856,19857,20194,20195,20196,20197,20198,20199,20200,20201,20202,20203,20204,20205,20206,20207,20208,20209,20210,20211,20212,20213,20214,20215,20216,20217,20218,20219,20220,20221,20222,20223,20224,20225,20226,20227,20228,20229,20230,20231,20232,20233,20234,20235,25771,25772,25773,25774,25775,25776,25777,25778,25779,25780,25781,25782,25783,25784,25785,25786,25787,25788,25789,25790,25811,25812,25813,25814,25815,25816,25817,25818,25819,25820,25821,25822,25823,25824,25825,25826,25827,25828,25829,25830,54105,54106,54237,54238,54251,54252]);
