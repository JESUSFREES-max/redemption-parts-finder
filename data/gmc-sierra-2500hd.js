RPF_REGISTER("gmc|sierra 2500hd", [
{
partId: 'oil-filter', make: 'GMC', model: 'Sierra 2500HD', y0: 2020, y1: 2022,
title: 'Oil Filter — 2020–2022 GMC Sierra 2500HD (6.6L V8 Gas)',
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
companion: 'Spin-on filter. GM\'s GMC HD manual tables list ACDelco <b>PF63E</b> (GM 12690385) on the 6.6L V8 gas row for 2020–2022. <b>Traps:</b> PF66 is the 1500 truck\'s 2.7L filter, and the 6.6L DIESEL (Duramax) takes PF26 — same displacement, different engine, different filter. 2023+ trucks take plain PF63 — see that entry.'
},
{
partId: 'oil-filter', make: 'GMC', model: 'Sierra 2500HD', y0: 2023, y1: 2024,
title: 'Oil Filter — 2023–2024 GMC Sierra 2500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF63',
rows: [
{ brand: "ACDelco", part: "PF63", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20" },
{ brand: "ACDelco", part: "PF63 (GM 12707246)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/236489362072?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter. The 2023–2024 GMC HD manuals list ACDelco <b>PF63</b> (GM 12707246) for the 6.6L gas V8 — GM dropped the E suffix for this truck at 2023, the same split the Enclave shows. Order the plain PF63 for 2023–2024.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 2500HD', y0: 2020, y1: 2022,
title: 'Engine Air Filter — 2020–2022 GMC Sierra 2500HD (6.6L V8 Gas)',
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
companion: 'Panel filter in the engine airbox. GM\'s GMC HD tables for 2020–2022 list TWO filters by air-cleaner option — <b>A3244C</b> (high-capacity) and <b>A3246C</b> (standard) — so this entry asks which your truck has. <b>2023–2024 trucks list A3244C only</b> (see that entry); do not carry A3246C forward. No aftermarket cross was verified from a maker catalog yet, so only genuine rows are shown.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 2500HD', y0: 2023, y1: 2024,
title: 'Engine Air Filter — 2023–2024 GMC Sierra 2500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: "ACDelco", part: "A3244C (GM 84121219)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/860135047928?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Panel filter in the engine airbox. The 2023–2024 GMC HD tables list ONLY <b>A3244C</b> (GM 84121219) for the 6.6L gas V8 — the standard-cleaner A3246C from the 2020–2022 tables is gone and must not be carried forward. No aftermarket cross was verified from a maker catalog yet, so only the genuine row is shown.'
},
{
partId: 'cabin-air-filter', make: 'GMC', model: 'Sierra 2500HD', y0: 2020, y1: 2024,
title: 'Cabin Air Filter — 2020–2024 GMC Sierra 2500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'CF185',
rows: [
{ brand: "ACDelco", part: "CF185", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B00KUL71CE?tag=redemptionm06-20" },
{ brand: "FRAM", part: "CF11966", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/306776942129?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "ACDelco", part: "CF185 (GM 13508023)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/157929799649?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Behind the glove box. GM\'s GMC HD tables list <b>13508023 / ACDelco CF185</b> unchanged across 2020–2024 for the gas HD trucks (rows mirror the verified Traverse set for the same filter).'
},
{
partId: 'spark-plugs', make: 'GMC', model: 'Sierra 2500HD', y0: 2020, y1: 2024,
title: 'Spark Plugs — 2020–2024 GMC Sierra 2500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '41-114',
rows: [
{ brand: "ACDelco", part: "41-114 (ONE plug — buy 8)", price: "See today's price", where: "Amazon",
url: "https://www.amazon.com/dp/B00DU255AU?tag=redemptionm06-20" },
{ brand: "ACDelco", part: "41-114 (GM 12622441)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/407351963198?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 8, iridium, gap 0.037–0.043 in. (0.95–1.10 mm) — preset by the manufacturer, re-gapping NOT recommended. GM\'s GMC HD tables list <b>12622441 / ACDelco 41-114</b> for the 6.6L gas V8 across 2020–2024 (the 2020 table\'s 6.6L row sits on the page after the break — it is listed, despite what partial reads suggest). <b>Trap:</b> 41-106-IP is the 1500 truck\'s 2.7L plug.'
},
// Batch 695: Sierra 2500HD 2026 depth — built 2026-12-10.
{
partId: 'engine-specs', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 GMC Sierra 2500HD (6.6L V8 L8T Gas, VIN Code 7; Duramax Is a Separate Supplement)',
oemBrand: 'GMC spec', oemPart: '6.6L V8 (L8T), VIN code 7 — output HELD',
rows: [
{ brand: 'GMC spec', part: '6.6L V8 L8T engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '6.6L V8 L8T engine (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2026 GMC Sierra/Sierra Denali 2500 HD/3500 HD manual 86595935 C p.378 Engine Specifications table lists one gasoline row: <b>6.6L V8 (L8T), VIN code 7</b> (eighth VIN character, p.376), spark plug gap 0.95-1.10 mm. Pp.378-379 print drive belt routing for <b>single generator AND dual generator</b> 6.6L trucks — check which your truck has before ordering belt-drive parts. <b>Both engines, honestly:</b> p.2 and pp.373/377 send every Duramax diesel fluid, capacity and belt question to the separate Duramax diesel supplement, which was NOT read for this batch, so no diesel figure is borrowed or guessed here. Horsepower/torque are not in the tables read and are HELD. Grey rows, hunts owed.'
},
{
partId: 'engine-oil', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Sierra 2500HD 6.6L Gas (dexos1 Full Synthetic 5W-30, 8.0 qt With Filter)',
oemBrand: 'GMC spec', oemPart: 'dexos1 SAE 5W-30, 8.0 qt (7.6 L) with filter',
rows: [
{ brand: 'GMC spec', part: 'dexos1 full synthetic 5W-30', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'dexos1 full synthetic 5W-30', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.286-288: <b>full synthetic meeting dexos1, SAE 5W-30</b>; below -29 C (-20 F) use SAE 0W-30. P.377: <b>8.0 qt (7.6 L) with filter</b>, approximate. P.373 recommends ACDelco dexos1 full synthetic. Oil Life System decides timing, change within 600 mi of the message and <b>at least once a year</b> (pp.288, 370); check every 400 mi, best accuracy after sitting two hours. No additives, no flushes (p.288). <b>Trap:</b> this is NOT the 0W-20 many GM half-tons take, and diesel oil is in the Duramax supplement, not this entry. Grey rows.'
},
{
partId: 'fuel', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Sierra 2500HD 6.6L Gas (87 Octane, E15 Max Unless Yellow FlexFuel Sticker)',
oemBrand: 'GMC spec', oemPart: 'Regular unleaded 87 or greater; E85 only with yellow sticker',
rows: [
{ brand: 'GMC spec', part: '87 octane regular unleaded', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '87 octane regular unleaded', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.272-274: <b>regular unleaded ASTM D4814, posted octane (R+M)/2 of 87 or greater</b>; below 87 reduces performance and driveability, heavy knocking on 87+ means the engine needs service. <b>Design split:</b> only a truck with the <b>yellow sticker on the fuel door</b> may use E85/FlexFuel (up to 85% ethanol, ASTM D5798); without it, nothing over 15% ethanol. No methanol, methylal, ferrocene, aniline or MMT fuels. TOP TIER recommended. Diesel fuel rules are in the Duramax supplement. Grey rows.'
},
{
partId: 'fuel-tank', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Fuel Tank — 2026 Sierra 2500HD (36.0 gal Most; 29.4 Double Cab Diesel Standard Box, 28.0 Regular Cab Diesel Long Box)',
oemBrand: 'GMC spec', oemPart: '36.0 gal (136.3 L) most 2500 — see splits',
rows: [
{ brand: 'GMC spec', part: 'Fuel tank (by cab, box and VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Fuel tank (by cab, box and VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.377 capacities, 2500 Series lines: standard box <b>36.0 gal (136.3 L)</b> except Double Cab Diesel at <b>29.4 gal (111.3 L)</b>; long box <b>36.0 gal</b> except Regular Cab Diesel at <b>28.0 gal (106.0 L)</b>. The 23.5/40.0 gal front/rear tanks on that page are <b>3500 chassis cab only</b> — do not order them for a 2500 pickup. Tank, pump and sender numbers HELD by VIN; cab, box and engine decide the tank. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Fuel Filler — 2026 Sierra 2500HD Gas Pickup (Capless, Two Flapper Doors; Chassis/Box-Delete Has a Cap)',
oemBrand: 'GMC spec', oemPart: 'Capless pickup system — no cap to buy',
rows: [
{ brand: 'GMC spec', part: 'Capless filler / funnel adapter (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Capless filler / funnel adapter (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.274-276: gasoline pickup models are <b>capless</b> — two internal flapper doors, insert the nozzle fully so both open, wait five seconds before removing it, and use the <b>capless funnel adapter</b> for a portable container or fuel may spill and damage the system. Overfilling past three nozzle clicks can cause stalling and fuel-system damage. <b>Split:</b> chassis cab and box-delete models (p.276) DO have a screw fuel cap. Diesel filling is in the Duramax supplement. Do not buy a universal cap for a capless pickup. Grey rows.'
},
{
partId: 'spark-plugs', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Sierra 2500HD 6.6L Gas (Gap 0.037-0.043 in Preset, Replace 97,500 mi)',
oemBrand: 'GMC spec', oemPart: 'Gap 0.95-1.10 mm preset — plug number HELD',
rows: [
{ brand: 'GMC spec', part: 'Spark plugs, set of 8 (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Spark plugs, set of 8 (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.378: 6.6L V8 (L8T) spark plug gap <b>0.95-1.10 mm (0.037-0.043 in)</b>, preset by the manufacturer — re-gapping is not recommended and can damage the plug. P.370 normal service: <b>replace spark plugs every 97,500 mi (156 000 km)</b>, inspect wires and/or boots; extreme service may need them sooner (p.371 footnote). The manual prints <b>no plug part number</b>, so the 2020-2024 catalog number in this Finder is NOT carried forward to 2026 unverified. Number HELD. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Sierra 2500HD 6.6L Gas (Air Filter Life System, Eight-Screw Housing)',
oemBrand: 'GMC spec', oemPart: 'Passenger-side air cleaner — filter number HELD',
rows: [
{ brand: 'GMC spec', part: 'Engine air filter (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Engine air filter (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.289-290: Engine Air Filter Life System times the change — replace at the next oil change on that message, at earliest convenience on REPLACE SOON, then <b>reset the system</b>. Housing is on the passenger side, <b>eight screws</b> on the cover; never run the engine with the housing open, and do not clean the filter or components with water or compressed air. No filter number is printed, and the 2020-2024 high-capacity/standard split in this Finder is NOT assumed for 2026. Number HELD by VIN/RPO. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Sierra 2500HD (22,500 mi or 24 Months, Behind Lower Glove Box)',
oemBrand: 'GMC spec', oemPart: 'Passenger compartment filter — number HELD',
rows: [
{ brand: 'GMC spec', part: 'Cabin air filter (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Cabin air filter (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.370: replace the passenger compartment air filter <b>every 22,500 mi (36 000 km) or 24 months</b>, sooner with heavy traffic, poor air quality, high dust or allergens, or on reduced airflow, fogging or odors. Access starts by opening the <b>lower glove box door completely</b> (Passenger Compartment Air Filter, p.197). No filter number is printed in the pages read, so none is guessed from earlier years. Number HELD. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Coolant — 2026 Sierra 2500HD 6.6L Gas (DEX-COOL 50/50 Only, 15.4 qt System)',
oemBrand: 'GMC spec', oemPart: 'DEX-COOL GMW3420 50/50, 15.4 qt (14.6 L)',
rows: [
{ brand: 'GMC spec', part: 'DEX-COOL coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEX-COOL coolant', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.291, 373, 377: cooling system <b>15.4 qt (14.6 L)</b> for the entire system and components; <b>only a 50/50 mix of DEX-COOL meeting GM Standard GMW3420 and clean drinkable water</b> — anything else can damage the system and is not covered. That mix protects to -37 C (-34 F). P.370: drain and fill every <b>150,000 mi or six years</b> (the coolant text also says designed to remain 5 years or 150,000 mi — follow the schedule and the earlier date if in doubt, both are printed). Diesel capacity is in the supplement. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Sierra 2500HD 6.6L Gas (DEXRON ULV, No Dipstick; Severe 45,000 mi With Filter)',
oemBrand: 'GMC spec', oemPart: 'DEXRON ULV ATF — capacity/filter number HELD',
rows: [
{ brand: 'GMC spec', part: 'DEXRON ULV automatic transmission fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEXRON ULV automatic transmission fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.373 gasoline fluids table: automatic transmission takes <b>DEXRON ULV</b>. Pp.289-290: <b>no transmission fluid dipstick</b>, usually no need to check level, fluid loss means a leak or overheating, and checking/changing is a special procedure GM sends to the dealer or service manual. P.371 severe service: <b>change automatic transmission fluid and filter every 45,000 mi</b>. <b>Big trap:</b> the transfer case on this same truck takes DEXRON-VI — ULV and VI are not interchangeable entries. Capacity and filter number HELD; diesel transmission fluid is in the Duramax supplement. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Transfer Case Fluid — 2026 Sierra 2500HD 4WD Gas (DEXRON-VI, 2.4 qt; 50,000 mi Normal, 25,000 Severe)',
oemBrand: 'GMC spec', oemPart: 'DEXRON-VI ATF, 2.4 qt (2.3 L)',
rows: [
{ brand: 'GMC spec', part: 'DEXRON-VI automatic transmission fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEXRON-VI automatic transmission fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.374: transfer case (four-wheel drive) <b>DEXRON-VI Automatic Transmission Fluid</b>; p.377 capacity <b>2.4 qt (2.3 L)</b> approximate. P.370 normal: change every <b>50,000 mi</b> if equipped with 4WD; p.371 severe/extreme: <b>25,000 mi</b>. Do not directly power wash the transfer case or front/rear axle output seals — high-pressure water can overcome seals and contaminate fluid. <b>Trap:</b> transmission is DEXRON ULV, transfer case is DEXRON-VI. 2WD trucks have no transfer case. Grey rows.'
},
{
partId: 'front-axle-fluid', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Front Axle Fluid — 2026 Sierra 2500HD 4WD Gas (Manual Says See Your Dealer — Spec HELD)',
oemBrand: 'GMC spec', oemPart: 'Front axle lubricant — spec/capacity HELD',
rows: [
{ brand: 'GMC spec', part: 'Front axle fluid (dealer/VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Front axle fluid (dealer/VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.373 gasoline fluids table, complete line for this job: <b>Front Axle (Four-Wheel Drive) and Rear Axle — See your dealer</b>, and driveshaft splines likewise. No viscosity, GL rating, limited-slip requirement or capacity is printed in the owner book pages read, so <b>no 75W-90 or any other gear oil is claimed here</b> from habit or from a Silverado or earlier Sierra. Verify by VIN in GM service information before draining anything. Grey rows.'
},
{
partId: 'rear-axle-fluid', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Rear Axle Fluid — 2026 Sierra 2500HD Gas (Manual Says See Your Dealer — Spec and Locker Needs HELD)',
oemBrand: 'GMC spec', oemPart: 'Rear axle lubricant — spec/capacity HELD',
rows: [
{ brand: 'GMC spec', part: 'Rear axle fluid (dealer/VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Rear axle fluid (dealer/VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.373: front and rear axle lubricant is <b>See your dealer</b> — no viscosity, capacity, or friction-modifier rule is printed in the owner book. Rear axle ratio and locking-differential equipment vary by build, and the wrong fluid or additive call can hurt a locking rear end, so this entry deliberately holds the spec rather than borrowing an earlier HD or half-ton figure. Confirm by VIN/RPO in GM service information. Grey rows.'
},
{
partId: 'brake-fluid', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Sierra 2500HD (DOT 4 Only, Replace Every Five Years)',
oemBrand: 'GMC spec', oemPart: 'DOT 4 hydraulic brake fluid',
rows: [
{ brand: 'GMC spec', part: 'DOT 4 brake fluid, sealed container', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DOT 4 brake fluid, sealed container', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.373: hydraulic brake system <b>DOT 4</b>; Brake Fluid section p.299 says use only <b>GM approved DOT 4 from a clean, sealed container</b>. P.371 owner checks: <b>replace brake fluid every five years</b>. Brake Pad Life System (p.298) estimates front/rear pad life and must be reset after pad replacement; aftermarket pads without wear sensors may require turning it off. Pad, rotor and sensor numbers HELD — DOT 3 from an older truck is not the printed spec here. Grey rows.'
},
{
partId: 'power-steering-fluid', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Power Steering Fluid — 2026 Sierra 2500HD Gas (Hydraulic, GM Fluid, 2.1 qt — Not Electric Steering)',
oemBrand: 'GMC spec', oemPart: 'GM Power Steering Fluid, 2.1 qt (2.0 L)',
rows: [
{ brand: 'GMC spec', part: 'GM power steering fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'GM power steering fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.296, 373, 377: this HD truck has a <b>hydraulic</b> power steering system with a reservoir and dipstick in the engine compartment (overview p.286, item 7), <b>GM Power Steering Fluid, see your dealer</b>, capacity <b>2.1 qt (2.0 L)</b> approximate; check between ADD and FULL and do not overfill. <b>Trap:</b> do not tell an owner it is sealed electric steering like many half-tons, and do not substitute ATF on generic GM logic — the book names GM power steering fluid. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 Sierra 2500HD (Type and Charge on Underhood Label Only; Desiccant Every Seven Years)',
oemBrand: 'GMC spec', oemPart: 'Refrigerant per underhood label — type/charge HELD',
rows: [
{ brand: 'GMC spec', part: 'A/C refrigerant (per underhood label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'A/C refrigerant (per underhood label)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.377 capacities table refuses to print it: for refrigerant <b>type and charge amount, see the refrigerant label under the hood</b>, dealer for more information. So no R-1234yf/R-134a claim and no charge weight is made here without that label. P.371: <b>replace the air conditioning desiccant every seven years</b> — GM calls the service complex and sends it to the dealer. Compressor, condenser and desiccant numbers HELD by VIN. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: '12-Volt Battery — 2026 Sierra 2500HD Gas (Under Hood, Auxiliary Battery Position Shown)',
oemBrand: 'GMC spec', oemPart: '12V battery plus auxiliary position — group/CCA HELD',
rows: [
{ brand: 'GMC spec', part: '12-volt battery (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '12-volt battery (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual engine compartment overview pp.285-286: <b>item 3 Battery, item 9 Auxiliary Battery</b>, positive terminal under cover and a remote negative location for jump starting (p.351); battery section p.300. Group size, CCA, AGM/flooded call and part numbers are NOT in the pages read and are HELD — single vs dual/auxiliary equipment must be checked on the actual truck, and a diesel dual-battery setup is not assumed for a gas truck. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Sierra 2500HD (CR2450 Lithium, Positive Up — Not CR2032)',
oemBrand: 'GMC spec', oemPart: 'CR2450 lithium or equivalent',
rows: [
{ brand: 'GMC spec', part: 'CR2450', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'CR2450', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.19-20: replace soon on REPLACE BATTERY IN REMOTE KEY; mechanical key blade opens the cover, pull the seal tab, no metal object on the old battery, new battery <b>positive side facing up, CR2450 Lithium or equivalent</b>, reseat the seal in its groove or liquids can damage the circuitry. <b>Trap:</b> CR2450 is thicker than the CR2032 in many other vehicles — do not order by habit. Remote key number HELD. Grey rows.'
},
{
partId: 'fuses-relays', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Fuses and Relays — 2026 Sierra 2500HD (Engine Block + Left and Right Instrument Panel Blocks)',
oemBrand: 'GMC spec', oemPart: 'Three fuse blocks — match size and rating',
rows: [
{ brand: 'GMC spec', part: 'Blade fuse assortment (match block chart)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Blade fuse assortment (match block chart)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.309-317: fuses and circuit breakers in the <b>engine compartment fuse block (p.311), instrument panel fuse block left (p.315) and right (p.317)</b>; fuse puller and spare fuses on an instrument panel end cap. Replace a bad fuse only with <b>identical size and rating</b>, never exceed the specified amperage. Individual circuit amperages live in those block charts and are not transcribed or guessed here — match the chart for your exact block. Grey rows.'
},
{
partId: 'tire', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Tires — 2026 Sierra 2500HD (Size and Cold Pressure Are on the B-Pillar Label, Per Truck)',
oemBrand: 'GMC spec', oemPart: 'OE size/pressure per Tire and Loading label',
rows: [
{ brand: 'GMC spec', part: 'Tire (per B-pillar label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Tire (per B-pillar label)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.211, 324: a <b>vehicle-specific Tire and Loading Information label on the center pillar (B-pillar)</b> shows original equipment tire size and correct cold inflation pressures, and that recommended pressure is the minimum needed to support maximum load capacity. HD sizes, load ranges and pressures vary by trim, wheel and GVWR, so <b>no single size or psi is printed as universal here</b>. Rotate every 7,500 mi (p.369), reset TPMS and set front/rear pressures to the label after rotation. Load range is part of the spec on a 2500. Grey rows.'
},
{
partId: 'lug-nuts', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Wheel Nuts — 2026 Sierra 2500HD (140 lb ft / 190 Nm)',
oemBrand: 'GMC spec', oemPart: '140 lb ft (190 Nm) — thread/seat HELD',
rows: [
{ brand: 'GMC spec', part: 'Wheel nuts (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Wheel nuts (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.378 capacities table: <b>wheel nut torque 190 Nm, 140 lb ft</b>. Vehicle Care warns improperly tightened nuts can lead to brake pulsation and rotor damage — evenly tighten in the proper sequence to specification, including with accessory locking nuts. The dual-wheel torque recheck at 100/1,000/6,000 mi (p.372) is for dual-wheel trucks, not a single-rear-wheel 2500 routine by assumption. Thread, seat style and nut number HELD; 140 lb ft is well above half-ton habit. Grey rows.'
},
{
partId: 'spare-tire', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Spare Tire — 2026 Sierra 2500HD (Full-Size Spare If Equipped, Check Pressure Regularly)',
oemBrand: 'GMC spec', oemPart: 'Full-size spare if equipped — size per label',
rows: [
{ brand: 'GMC spec', part: 'Full-size spare tire (per label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Full-size spare tire (per label)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.350 Full-Size Spare Tire: if the vehicle came with a <b>full-size spare</b> it was fully inflated when new but loses air over time — check inflation regularly per Tire Pressure p.324 and load limits. If the full-size spare is part of rotation, store the tire rotated into the spare position securely and test that it does not move. Exact spare size/wheel follow the B-pillar label and build and are HELD here; confirm what is actually under your truck before buying a carrier or sealant kit. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'TPMS Sensors — 2026 Sierra 2500HD (Sensors in Road Wheels, Excluding Spare; GM OE Replacements)',
oemBrand: 'GMC spec', oemPart: 'TPMS sensors — number/frequency HELD',
rows: [
{ brand: 'GMC spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.326-330: TPMS sensors are mounted onto each tire and wheel assembly <b>excluding the spare</b>, monitor pressure and transmit to the vehicle; reset the system after rotation and set pressures to the label. Wheel Replacement p.336: replace wheels, wheel bolts, wheel nuts or <b>TPMS sensors with new GM original equipment parts</b>. Sensor part number and frequency are not printed and are HELD — do not borrow a Sierra 1500 sensor by platform logic. Grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Exterior Lights — 2026 Sierra 2500HD (Base Bulbs vs Mid/Uplevel LED — Check Trim First)',
oemBrand: 'GMC spec', oemPart: 'Base replaceable bulbs; LED assemblies by VIN',
rows: [
{ brand: 'GMC spec', part: 'Light bulb or LED assembly (by trim/VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Light bulb or LED assembly (by trim/VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.306-309, both designs: the truck <b>may have incandescent bulbs and LED lights</b>; do not replace incandescent bulbs with aftermarket LED replacement bulbs (electrical damage), and LED assembly replacement goes to the dealer. <b>Base</b> headlight/taillight bulbs have owner procedures; <b>midlevel and uplevel headlights and uplevel taillights are dealer/LED</b>. Center high-mounted stoplight procedure printed is regular cab only. No bulb numbers are printed in pages read, so none are guessed — trim decides everything. Grey rows.'
},
// Batch 932: GMC Sierra 2500HD 2026 completion layer — built 2026-12-13.
{
partId: 'engine-specs', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 GMC Sierra 2500HD (6.6L Duramax Turbo Diesel L5P — 470 hp / 975 lb-ft, VIN Code Y, Verified for 2026 in GM Sources)',
oemBrand: 'GMC spec', oemPart: '6.6L V8 turbo diesel (L5P), VIN code Y — 470 hp / 975 lb-ft',
rows: [
{ brand: 'GMC spec', part: '6.6L V8 turbo diesel (L5P), VIN code Y — 470 hp / 975 lb-ft', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '6.6L V8 turbo diesel (L5P), VIN code Y — 470 hp / 975 lb-ft', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Chevrolet/GMC 6.6L Duramax Diesel Engine Supplement (86595977 C, GMNA-Localizing-U.S./Canada-19458018, read first-hand this run) prints at p.65: <b>Engine 6.6L 8-Cylinder Turbo Diesel (L5P Engine), VIN Code Y, Type V8</b>. Output is not printed in the supplement; GM\'s own Powered Solutions L5P specification (GM, read first-hand this run) rates this engine <b>470 hp @ 2,800 rpm and 975 lb-ft @ 1,600 rpm, as tested in the Chevrolet Silverado HD and GMC Sierra HD</b>, compression 16.0:1, common-rail direct injection, B20 compatible. <b>Trap:</b> the same 6.6L displacement as the L8T gasoline V8 — a completely different engine; and do not import the 3.0L Duramax (LZ0) figures from the Sierra 1500. Grey rows.'
},
{
partId: 'engine-oil', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 GMC Sierra 2500HD Duramax (SAE 15W-40 API CK-4/CJ-4, 10.0 qt With Filter, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'SAE 15W-40, API CK-4 or CJ-4 — 10.0 qt (9.5 L) with filter',
rows: [
{ brand: 'GMC spec', part: 'SAE 15W-40, API CK-4 or CJ-4 — 10.0 qt (9.5 L) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'SAE 15W-40, API CK-4 or CJ-4 — 10.0 qt (9.5 L) with filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Duramax supplement\'s Engine Oil section (pp.46-48) specifies <b>SAE 15W-40 viscosity grade</b> (SAE 5W-40 may be used to improve cold starting below freezing), its Recommended Fluids table (p.61) requires <b>engine oils with the letters CJ-4 or CK-4</b>, and its Capacities table (p.64) prints <b>Engine Oil with Filter 9.5 L / 10.0 qt</b>. Change on the Oil Life System, at least once a year (supplement schedule, p.60). No additives or flushes. <b>Traps:</b> the gasoline L8T takes dexos1 5W-30 — a different oil entirely; and dexosD is the 3.0L Duramax\'s specification, not this 6.6L\'s. Grey rows.'
},
{
partId: 'fuel', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Fuel and DEF — 2026 GMC Sierra 2500HD Duramax (Ultra Low Sulfur Diesel, B20 Maximum, DEF ISO 22241, DEF Tank 7.0 gal, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'Ultra Low Sulfur Diesel (under 15 ppm sulfur), biodiesel up to B20 maximum; DEF meeting ISO 22241 / API Diesel Exhaust Fluid mark — DEF tank 7.0 gal (26.5 L)',
rows: [
{ brand: 'GMC spec', part: 'Ultra Low Sulfur Diesel (under 15 ppm sulfur), biodiesel up to B20 maximum; DEF meeting ISO 22241 / API Diesel Exhaust Fluid mark — DEF tank 7.0 gal (26.5 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Ultra Low Sulfur Diesel (under 15 ppm sulfur), biodiesel up to B20 maximum; DEF meeting ISO 22241 / API Diesel Exhaust Fluid mark — DEF tank 7.0 gal (26.5 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Duramax supplement\'s Fuel for Diesel Engines section (p.20) requires <b>Ultra Low Sulfur Fuel — less than 15 ppm sulfur</b> — and states <b>do not use a diesel blend containing more than 20% biodiesel by volume</b>; TOP TIER Approved Diesel is recommended, with ACDelco Fuel System Cleaner where it is unavailable, and no other aftermarket diesel additives. DEF (pp.15-18, 61): use only <b>DEF meeting ISO 22241 or displaying the API Diesel Exhaust Fluid Certification Mark</b>; tank capacity <b>26.5 L / 7.0 gal</b> (p.64) — do not overfill. <b>Never put gasoline in this truck.</b> Fuel tank capacities are in the live unscoped fuel-tank entry (36.0 gal most; 29.4 Double Cab Diesel standard box; 28.0 Regular Cab Diesel long box). Grey rows are placeholders only.'
},
{
partId: 'fuel-filter', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Fuel Filter — 2026 GMC Sierra 2500HD Duramax (Frame-Rail Filter, Replace Every 22,500 mi / 2 Years — Number HELD, Service Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'Fuel filter element — number HELD (see companion)',
rows: [
{ brand: 'GMC spec', part: 'Fuel filter element — number HELD (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Fuel filter element — number HELD (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Service verified for 2026, number held:</b> the genuine 2026 Duramax supplement\'s Maintenance Schedule (p.60) replaces the fuel filter <b>every 36 000 km (22,500 mi), or every two years, or when the CHANGE FUEL FILTER message appears</b>, whichever comes first — sooner with biodiesel, dust, off-road or extended towing. Its Fuel Filter Replacement section (p.24) places <b>the filter on the driver side, inside the frame rail</b>, with a water drain valve (drain water whenever the Water in Fuel message shows) and a priming procedure after every change; the DIC carries a Fuel Filter Life Remaining display. <b>No filter part number is printed in the 2026 supplement or the 2026 owner\'s manual</b>, so none is headlined — confirm by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 GMC Sierra 2500HD Duramax (Changed With Every Oil Change — Number HELD, No Number Printed in Either 2026 Book)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly on the number:</b> the genuine 2026 Duramax supplement requires the filter be changed with the oil (Oil Life System, at least once a year; oil is SAE 15W-40 CK-4/CJ-4, 10.0 qt with filter — see the diesel engine-oil entry), but <b>neither the 2026 supplement nor the 2026 Sierra HD owner\'s manual prints an oil-filter part number or a Maintenance Replacement Parts table</b> (full-text search of both books this run), so none is headlined for 2026. <b>Trap:</b> the gasoline truck\'s PF63-family filter does not substitute — confirm the diesel element by VIN. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 GMC Sierra 2500HD Duramax (Air Filter Life System — Number HELD, Service Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'Engine air cleaner filter — number HELD (see companion)',
rows: [
{ brand: 'GMC spec', part: 'Engine air cleaner filter — number HELD (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Engine air cleaner filter — number HELD (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Service verified for 2026, number held:</b> the genuine 2026 Duramax supplement carries the <b>Engine Air Filter Life System</b> (pp.48-49): replace at the next oil change on REPLACE AT NEXT OIL CHANGE, at the earliest convenience on REPLACE ENGINE AIR FILTER SOON, and reset the display after replacement; the diesel Maintenance Schedule (p.60) repeats the rule. <b>No air-filter part number is printed in either 2026 book</b>, so none is headlined — the gasoline entry in this catalog is scoped to the L8T\'s own air cleaner record; do not cross-order between the two engines without matching the element coming out. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 GMC Sierra 2500HD Duramax (DEX-COOL 50/50 — 29.0 qt, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'DEX-COOL coolant, 50/50 mixture — engine cooling system 29.0 qt (27.5 L)',
rows: [
{ brand: 'GMC spec', part: 'DEX-COOL coolant, 50/50 mixture — engine cooling system 29.0 qt (27.5 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEX-COOL coolant, 50/50 mixture — engine cooling system 29.0 qt (27.5 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Duramax supplement\'s Recommended Fluids table (p.61) specifies a <b>50/50 mixture of clean, drinkable water and DEX-COOL coolant only</b>, and its Capacities table (p.64) prints the <b>engine cooling system at 27.5 L / 29.0 qt</b>. Drain and fill at <b>150,000 mi or six years</b> (schedule, p.60). <b>2026 change flagged:</b> the 2025 supplement printed 30.1 qt for this system — the 2026 book\'s 29.0 qt governs 2026 trucks; do not fill to the older figure. The separate low-temperature circuit has its own entry. <b>Never mix green conventional coolant into DEX-COOL.</b> Grey rows.'
},
{
partId: 'intercooler-coolant', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Low-Temperature Cooling Circuit Coolant — 2026 GMC Sierra 2500HD Duramax (DEX-COOL 50/50 — 2.0 qt, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'DEX-COOL coolant, 50/50 mixture — low temperature cooling circuit 2.0 qt (1.9 L)',
rows: [
{ brand: 'GMC spec', part: 'DEX-COOL coolant, 50/50 mixture — low temperature cooling circuit 2.0 qt (1.9 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEX-COOL coolant, 50/50 mixture — low temperature cooling circuit 2.0 qt (1.9 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Duramax supplement (pp.53-54) explains this second circuit — it <b>maintains the correct working temperature for the diesel fuel and the diesel exhaust fluid (DEF) injector</b> — is filled with the same <b>DEX-COOL 50/50 mixture</b>, and its Capacities table (p.64) prints <b>Low Temperature Cooling Circuit 1.9 L / 2.0 qt</b>. It is a SEPARATE circuit from the 29.0 qt engine system, with its own surge-tank service procedure in the supplement — do not lump the two capacities together. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 GMC Sierra 2500HD Duramax (DEXRON ULV, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'DEXRON ULV Automatic Transmission Fluid — capacity HELD',
rows: [
{ brand: 'GMC spec', part: 'DEXRON ULV Automatic Transmission Fluid — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEXRON ULV Automatic Transmission Fluid — capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Duramax supplement\'s Recommended Fluids table (p.61) specifies <b>DEXRON ULV Automatic Transmission Fluid</b> for the diesel truck\'s 10-speed automatic — the same ULV specification the 2026 owner\'s manual prints for the gasoline truck, now verified for the diesel in the diesel\'s own book. <b>Trap:</b> DEXRON ULV is NOT interchangeable with DEXRON-VI — and note this truck\'s transfer case takes DEXRON-VI (own entry), so the two cases on the same truck take two different fluids. Capacity and filter numbers HELD. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Transfer Case Fluid — 2026 GMC Sierra 2500HD Duramax 4WD (Capacity 2.4 qt Verified for 2026 in the Duramax Supplement — DEXRON-VI Per the 2026 Owner\'s Manual Fluids Table)',
oemBrand: 'GMC spec', oemPart: 'DEXRON-VI ATF — 2.4 qt (2.3 L)',
rows: [
{ brand: 'GMC spec', part: 'DEXRON-VI ATF — 2.4 qt (2.3 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEXRON-VI ATF — 2.4 qt (2.3 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>capacity verified for 2026 in the diesel\'s own book</b>: the genuine 2026 Duramax supplement\'s Capacities table (p.64) prints <b>Transfer Case Fluid 2.3 L / 2.4 qt</b>. The fluid SPEC comes from the 2026 Sierra HD owner\'s manual\'s Recommended Fluids table (pp.373-374, verified in this catalog\'s live gasoline entry): <b>DEXRON-VI ATF</b> for the transfer case — the supplement does not re-list the spec, and the carry is stated here plainly rather than hidden. <b>Trap:</b> the transmission takes DEXRON ULV; the transfer case takes DEXRON-VI — do not swap them. 4WD trucks only. Grey rows.'
},
{
partId: 'front-axle-fluid', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Front Axle Fluid — 2026 GMC Sierra 2500HD Duramax 4WD (Spec and Capacity HELD — the 2026 Books Defer Axle Lubricant to the Dealer)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly, deferral verified:</b> the 2026 Sierra HD owner\'s manual\'s Recommended Fluids table (pp.373-374) lists the front axle lubricant as <b>see your dealer</b>, and the genuine 2026 Duramax supplement\'s Capacities table (p.64) prints no front-axle line — so neither a spec nor a capacity is claimed here for the diesel, exactly as this catalog holds it for the gasoline truck. Confirm the lubricant by VIN/RPO at a GM parts counter before service. 4WD trucks only. Grey rows are placeholders only.'
},
{
partId: 'rear-axle-fluid', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Rear Axle Fluid — 2026 GMC Sierra 2500HD Duramax (Spec and Capacity HELD — the 2026 Books Defer Axle Lubricant to the Dealer)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly, deferral verified:</b> as with the front axle, the 2026 owner\'s manual\'s fluids table (pp.373-374) defers the rear axle lubricant to the dealer and the 2026 Duramax supplement prints no rear-axle capacity, so no gear-oil weight or fill figure is headlined for the diesel. <b>Lead refused:</b> 75W-90/75W-85 GL-5 lines circulating for HD axles are not printed in either 2026 book for this truck and are not used here. Confirm by VIN/RPO, including whether the truck carries a locking differential, before filling. Grey rows are placeholders only.'
},
{
partId: 'power-steering-fluid', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Power Steering Fluid — 2026 GMC Sierra 2500HD Duramax (GM Power Steering Fluid, 2.1 qt, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'GM Power Steering Fluid — 2.1 qt (2.0 L)',
rows: [
{ brand: 'GMC spec', part: 'GM Power Steering Fluid — 2.1 qt (2.0 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'GM Power Steering Fluid — 2.1 qt (2.0 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Duramax supplement\'s Recommended Fluids table (p.61) lists the <b>Hydraulic Power Steering System: GM Power Steering Fluid — see your dealer</b>, and its Capacities table (p.64) prints <b>Hydraulic Power Steering Fluid 2.0 L / 2.1 qt</b>. This HD truck keeps hydraulic steering — there IS a reservoir and a fluid to service, unlike GM\'s electric-steering half-tons. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Fuel and DEF Fillers — 2026 GMC Sierra 2500HD Duramax (Capped Diesel Filler, Blue DEF Cap Behind the Fuel/DEF Door — Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GMC spec', oemPart: 'Diesel filler cap plus blue DEF cap behind the fuel/DEF door — numbers HELD',
rows: [
{ brand: 'GMC spec', part: 'Diesel filler cap plus blue DEF cap behind the fuel/DEF door — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Diesel filler cap plus blue DEF cap behind the fuel/DEF door — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified for 2026</b>: the genuine 2026 Duramax supplement\'s DEF section (p.15) states <b>the blue DEF cap is behind the fuel/DEF door</b> and warns <b>do not remove the fuel and DEF caps at the same time</b> — the diesel truck HAS caps, and putting DEF in the fuel tank or diesel in the DEF tank is a costly error the shared door invites. <b>Split against the gasoline truck:</b> the L8T pickup is capless (live gasoline entry); the Duramax filler arrangement is this capped one. Cap numbers HELD by VIN. Grey rows.'
},
{
partId: 'complete-transmission', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Complete Transmission — 2026 GMC Sierra 2500HD Duramax (Allison-Branded 10-Speed Automatic — Assembly Number HELD)',
oemBrand: 'GMC spec', oemPart: '10-speed automatic (Allison-branded) — assembly number HELD',
rows: [
{ brand: 'GMC spec', part: '10-speed automatic (Allison-branded) — assembly number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '10-speed automatic (Allison-branded) — assembly number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Unit verified, number held:</b> for 2026 the Duramax pairs with the <b>Allison-branded 10-speed automatic</b> (GMC\'s 2026 Sierra HD material; the 2026 Duramax supplement verifies its fluid — DEXRON ULV, p.61 — and its exhaust-brake integration, pp.19-20). No transmission assembly or RPO number was read in a 2026 primary source this run, so none is printed — a used or remanufactured unit must be matched by VIN and RPO, never by the Allison name alone. <b>Trap:</b> the gasoline truck\'s 10-speed is a different unit record in this catalog. Grey rows.'
},
{
partId: 'catalytic-converter', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Diesel Aftertreatment (DPF / SCR) — 2026 GMC Sierra 2500HD Duramax (Diesel Particulate Filter Plus DEF Selective Catalytic Reduction — Numbers HELD)',
oemBrand: 'GMC spec', oemPart: 'DPF and SCR aftertreatment system — numbers HELD',
rows: [
{ brand: 'GMC spec', part: 'DPF and SCR aftertreatment system — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DPF and SCR aftertreatment system — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>System verified for 2026, numbers held:</b> the genuine 2026 Duramax supplement covers the <b>Diesel Particulate Filter</b> (p.12 — self-cleaning regeneration, keep-driving and parked-regeneration messages) and the <b>SCR system fed by Diesel Exhaust Fluid</b> (pp.15-18, with the speed-limitation ladder when DEF runs out or goes bad). There is no gasoline-style catalytic converter on this truck — this entry exists so a Duramax owner is not sold one. DPF, SCR catalyst, injector and sensor numbers are not printed in the books read and are HELD by VIN. Grey rows.'
},
{
partId: 'serpentine-belt', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Drive Belts — 2026 GMC Sierra 2500HD Duramax (Engine Belt Routing Single/Dual Generator Plus Separate Fan Drive Belt, Verified for 2026 — Belt Numbers HELD)',
oemBrand: 'GMC spec', oemPart: 'Engine drive belt plus fan drive belt — numbers HELD (see companion)',
rows: [
{ brand: 'GMC spec', part: 'Engine drive belt plus fan drive belt — numbers HELD (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Engine drive belt plus fan drive belt — numbers HELD (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Routing verified for 2026, numbers held:</b> the genuine 2026 Duramax supplement\'s Engine Drive Belt Routing page (p.65) prints <b>single-generator and dual-generator routings plus a separate Fan Drive Belt Routing (secondary/auxiliary drive)</b> — this diesel runs TWO belts, and which engine belt a truck takes depends on its generator fitment. No belt part number is printed in the supplement or the owner\'s manual, so none is headlined. Match generator count and belt length off YOUR truck and confirm by VIN. Grey rows.'
},
{
partId: 'thermostat', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Thermostat — 2026 GMC Sierra 2500HD Duramax (Number and Opening Temperature HELD — No Thermostat Data Printed in Either 2026 Book)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> neither the genuine 2026 Duramax supplement (cooling sections pp.51-55) nor the 2026 Sierra HD owner\'s manual prints a thermostat part number or opening temperature for the L5P, so none is headlined. The system it serves IS verified: DEX-COOL 50/50, 29.0 qt engine circuit plus the 2.0 qt low-temperature circuit (own entries). Confirm the thermostat by VIN at a GM parts counter — do not borrow a gasoline L8T or 3.0L Duramax thermostat on displacement or brand analogy. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: '12V Battery — 2026 GMC Sierra 2500HD Duramax (Group, CCA and Count HELD — No Battery Rating Printed in the 2026 Supplement)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held on rating and count:</b> the genuine 2026 Duramax supplement prints no battery group, cold-cranking-amp rating or battery count, so none is headlined at diesel scope — the gasoline truck\'s battery record in this catalog (live entry) does not transfer to the diesel. Match the battery or batteries coming out of YOUR truck — group, CCA and terminal layout — and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'fuel-pump', make: 'GMC', model: 'Sierra 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Fuel Pump (Lift Pump) — 2026 GMC Sierra 2500HD Duramax (Number HELD — No Pump Number Printed in Either 2026 Book)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the genuine 2026 Duramax supplement covers fuel delivery operation — the frame-rail filter, water drain and the priming procedure after filter service (pp.22-27) — but prints no lift-pump or high-pressure-pump part number, and the owner\'s manual prints none either, so none is headlined. A weak-supply diagnosis starts with the filter and water drain the supplement actually documents, not a pump purchase. Confirm any pump by VIN. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 GMC Sierra 2500HD (6.6L L8T — ACDelco PF63 / GM 12707246 CARRIED From This Catalog\'s Verified 2023-2024 GMC Layer)',
oemBrand: 'ACDelco', oemPart: 'PF63 (GM 12707246)',
rows: [
{ brand: 'ACDelco', part: 'PF63 (GM 12707246)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'PF63 (GM 12707246)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Carried, basis stated plainly:</b> <b>ACDelco PF63 / GM 12707246</b>, carried from this catalog\'s live GMC Sierra 2500HD oil-filter entry verified at 2023-2024 scope (the 2020-2022 cars took PF63E — do not back-apply it). It is labelled carried for 2026, NOT 2026-verified: <b>the genuine 2026 Sierra HD owner\'s manual (86595935 C, read first-hand this run) prints no Maintenance Replacement Parts table and no filter number anywhere</b>. The service around it IS verified for 2026 in the live gasoline engine-oil entry: dexos1 SAE 5W-30 full synthetic, 8.0 qt with filter, Oil Life System. <b>Trap:</b> the Duramax takes a different filter (own entry, held). Confirm by VIN. Grey rows.'
},
{
partId: 'ignition-coils', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Ignition Coils — 2026 GMC Sierra 2500HD (6.6L L8T — Coil Number HELD, No Number Printed in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the genuine 2026 Sierra HD owner\'s manual prints the L8T\'s spark plug gap (0.95-1.10 mm, preset — live spark-plug entry) but <b>no ignition-coil part number</b>, so none is headlined for 2026. The L8T runs one coil per cylinder — eight — and a coil is bought by VIN after a misfire diagnosis swaps coils to confirm the fault follows the coil. Do not carry a 5.3L/6.2L half-ton coil number onto this 6.6L on analogy. Grey rows are placeholders only.'
},
{
partId: 'serpentine-belt', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Drive Belt — 2026 GMC Sierra 2500HD (6.6L L8T — Routing Single AND Dual Generator Verified for 2026 in the 2026 Manual, Belt Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Engine drive belt — number HELD (see companion)',
rows: [
{ brand: 'GMC spec', part: 'Engine drive belt — number HELD (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Engine drive belt — number HELD (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Routing verified for 2026, number held:</b> the genuine 2026 Sierra HD owner\'s manual (pp.378-379, per this catalog\'s live engine-specs entry) prints drive belt routing for <b>single-generator AND dual-generator</b> 6.6L trucks — check which fitment YOUR truck has before ordering, because the belts differ. No belt part number is printed in the 2026 book, so none is headlined. The Duramax runs a different two-belt arrangement (own entry). Grey rows.'
},
{
partId: 'thermostat', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Thermostat — 2026 GMC Sierra 2500HD (6.6L L8T — Number and Opening Temperature HELD, No Thermostat Data Printed in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the genuine 2026 Sierra HD owner\'s manual prints no thermostat part number or opening temperature for the L8T, so none is headlined. The system it serves IS verified for 2026 in the live coolant entry: DEX-COOL (GMW3420) 50/50, 15.4 qt. Confirm the thermostat and its housing arrangement by VIN — do not borrow a half-ton 5.3L/6.2L thermostat on analogy. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Water Pump — 2026 GMC Sierra 2500HD (6.6L L8T — Pump Number HELD, No Number Printed in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no water-pump part number is printed in the genuine 2026 Sierra HD owner\'s manual, so none is headlined for 2026. Coolant service around it is verified: DEX-COOL 50/50, 15.4 qt system, drain and fill at 150,000 mi / six years per the manual\'s schedule. Confirm the pump, its gasket arrangement and the belt fitment (single vs dual generator) by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'alternator', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Alternator / Generator — 2026 GMC Sierra 2500HD (6.6L L8T — Single and Dual Generator Fitments Exist, Amperage and Number HELD)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held on amperage and number:</b> the genuine 2026 manual\'s belt-routing pages (pp.378-379) prove this truck is built in <b>single-generator and dual-generator</b> versions, but no generator amperage or part number was read in a 2026 primary source this run, so none is headlined. Count the generators on YOUR truck and match the rating label on the unit coming off; confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'starter', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Starter Motor — 2026 GMC Sierra 2500HD (6.6L L8T — Starter Number HELD, No Number Printed in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no starter part number is printed in the genuine 2026 Sierra HD owner\'s manual, so none is headlined for 2026. Confirm by VIN and match the unit coming off the truck — HD starters are not interchangeable with the half-ton 5.3L/6.2L units on brand analogy. Grey rows are placeholders only.'
},
{
partId: 'complete-transmission', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Complete Transmission — 2026 GMC Sierra 2500HD (6.6L L8T — 10-Speed Automatic, Assembly Number HELD)',
oemBrand: 'GMC spec', oemPart: '10-speed automatic — assembly number HELD',
rows: [
{ brand: 'GMC spec', part: '10-speed automatic — assembly number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '10-speed automatic — assembly number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Unit verified, number held:</b> the L8T pairs with a <b>10-speed automatic</b> for 2026 (GMC\'s 2026 Sierra HD material), and the 2026 manual verifies its fluid — DEXRON ULV, with no owner dipstick check (live transmission-fluid entry). No transmission assembly number was read in a 2026 primary source this run, so none is printed — match a used or remanufactured unit by VIN and RPO. <b>Trap:</b> the Duramax\'s Allison-branded 10-speed is a different unit record (own entry). Grey rows.'
},
{
partId: 'catalytic-converter', make: 'GMC', model: 'Sierra 2500HD', motor: 'Gas', engine: '6.6L V8 (L8T)', y0: 2026, y1: 2026,
title: 'Catalytic Converter — 2026 GMC Sierra 2500HD (6.6L L8T — Converter Number HELD, No Number Printed in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no catalytic-converter part number is printed in the genuine 2026 Sierra HD owner\'s manual, so none is headlined for 2026. Converter fitment on an HD gasoline truck is decided by VIN, cab/bed and emissions certification (federal vs California) — confirm at a GM parts counter before ordering, and never fit a half-ton converter on analogy. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 GMC Sierra 2500HD (Pad Number HELD — No Brake Part Numbers Printed in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the genuine 2026 Sierra HD owner\'s manual prints no brake pad part numbers, so none is headlined for 2026. HD pad fitment is decided by VIN, GVWR and brake package — match the pads coming off the truck and confirm at a GM parts counter. The one brake figure the 2026 book does verify is the fluid: DOT 4, changed every five years (live brake-fluid entry). Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 GMC Sierra 2500HD (Pad Number HELD — No Brake Part Numbers Printed in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> as with the front axle, no rear pad number is printed in the genuine 2026 manual, so none is headlined. A 2500HD is single-rear-wheel — do not order 3500HD dually rear brake parts for it. Match by VIN and by the pads coming off. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 GMC Sierra 2500HD (Rotor Number and Dimensions HELD — None Printed in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no front rotor part number or dimension was read in a 2026 GMC primary source this run, so none is printed. Measure the rotor coming off (diameter and thickness) and confirm by VIN — HD rotor fitments split by GVWR and brake package. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 GMC Sierra 2500HD (Rotor Number and Dimensions HELD — None Printed in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no rear rotor number or dimension was read in a 2026 GMC primary source this run, so none is printed. Single-rear-wheel truck — 3500HD dually rotors do not apply. Measure and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Windshield Washer Fluid — 2026 GMC Sierra 2500HD (Washer Solvent Meeting Regional Freeze Protection — Capacity HELD)',
oemBrand: 'GMC spec', oemPart: 'Automotive windshield washer fluid meeting regional freeze protection — capacity HELD',
rows: [
{ brand: 'GMC spec', part: 'Automotive windshield washer fluid meeting regional freeze protection — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Automotive windshield washer fluid meeting regional freeze protection — capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified convention, capacity held:</b> use automotive windshield washer solvent rated for your climate\'s freeze protection — never plain water where it can freeze, and never engine coolant. No reservoir capacity was read in a 2026 primary source this run, so none is printed; fill to the neck mark. Grey rows are placeholders only.'
},
{
partId: 'ac-desiccant', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'A/C Desiccant — 2026 GMC Sierra 2500HD (Replace Every Seven Years, Verified for 2026 in the 2026 Manual\'s Schedule — Desiccant Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Air conditioning desiccant — number HELD (see companion)',
rows: [
{ brand: 'GMC spec', part: 'Air conditioning desiccant — number HELD (see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Air conditioning desiccant — number HELD (see companion)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Service verified for 2026, number held:</b> the genuine 2026 Sierra HD owner\'s manual\'s Additional Required Services schedule carries <b>Replace Air Conditioning Desiccant every seven years</b> (to help the longevity and efficient operation of the air conditioning system). The desiccant part number is not printed in the book and is HELD — it is serviced with receiver/drier work by VIN. Refrigerant type and charge stay on the underhood label (live ac-refrigerant entry). Grey rows.'
},
{
partId: 'wiper-blades', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Wiper Blades — 2026 GMC Sierra 2500HD (Blade Lengths HELD — the 2026 Manual Defers Wiper Sizes to the Dealer)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the genuine 2026 manual\'s Wiper Blade Replacement section (p.304) gives the replacement procedure but defers blade sizes to the dealer/parts counter, so no length is headlined for 2026 — measure the blades on YOUR truck or confirm by VIN. Do not carry a Sierra 1500 blade length onto the HD truck on analogy. Grey rows are placeholders only.'
},
{
partId: 'wheel-rim', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Wheels — 2026 GMC Sierra 2500HD (Wheel Number and Size HELD — Placard and Build Govern, No Universal HD Wheel)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no wheel part number or single fitment size is claimed for 2026 — HD wheels split by trim, GVWR and tire package, and the truck\'s Tire and Loading label governs its tires (live tire entry). The one wheel figure verified in the 2026 book is lug torque: <b>140 lb-ft (190 Nm)</b> (live lug-nuts entry). Match bolt pattern, offset and load rating off the wheel coming off and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'spare-tire-kit', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Spare Tire Carrier / Hoist — 2026 GMC Sierra 2500HD (Carrier Number HELD — Full-Size Spare Coverage Is in the Live Spare-Tire Entry)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the genuine 2026 manual covers the full-size spare and its changing procedure (live spare-tire entry), but no spare-carrier/hoist part number is printed in the book, so none is headlined. Confirm the hoist and cable assembly by VIN and cab/bed before ordering. Grey rows are placeholders only.'
},
{
partId: 'radiator', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Radiator — 2026 GMC Sierra 2500HD (Radiator Number HELD — No Number Printed in the 2026 Books)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> neither 2026 book prints a radiator part number, and the two engines\' cooling systems differ fundamentally (gasoline 15.4 qt; Duramax 29.0 qt plus a separate low-temperature circuit), so no radiator is headlined at unscoped 2026 scope. Order by VIN and engine — a gasoline radiator and a Duramax radiator are not interchangeable. Grey rows are placeholders only.'
},
{
partId: 'ac-compressor', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'A/C Compressor — 2026 GMC Sierra 2500HD (Compressor Number HELD — No Number Printed in the 2026 Manual)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no A/C compressor part number is printed in the genuine 2026 manual, so none is headlined. Refrigerant type and charge are read off the underhood label on YOUR truck (live ac-refrigerant entry), and the desiccant is on a seven-year schedule (own entry). Confirm the compressor by VIN. Grey rows are placeholders only.'
},
{
partId: 'shock-absorber', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Shock Absorbers — 2026 GMC Sierra 2500HD (Shock Numbers HELD — Fitment Splits by Suspension Package)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no shock-absorber part number was read in a 2026 GMC primary source this run, and HD shock fitment splits by suspension package (including off-road packages) and cab/bed, so none is headlined. Match by VIN and suspension RPO, front and rear separately. Grey rows are placeholders only.'
},
{
partId: 'side-mirror', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Side Mirrors — 2026 GMC Sierra 2500HD (Mirror Numbers HELD — Trailering Mirror Fitments Split by Trim and Options)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no mirror part number was read in a 2026 GMC primary source this run, and HD trailering-mirror fitments split by trim, power/heat/signal and camera options, so none is headlined. Match the mirror on YOUR truck feature-for-feature and confirm by VIN, left and right separately. Grey rows are placeholders only.'
},
// Batch 1209 entries — 2025 GMC Sierra 2500HD GAP layer for this picker model: 10 entries scoped 2025 ONLY (y0:2025, y1:2025), make 'GMC', model 'Sierra 2500HD' (the EXACT live picker strings — index.html picker line: 'GMC': ['Hummer EV Pickup', 'Savana', 'Sierra 1500', 'Sierra 2500HD', 'Sierra 3500HD', 'Acadia', 'Yukon', 'Yukon XL', 'Canyon', 'Terrain']).
// COVERAGE AUDIT FIRST-HAND THIS RUN: parsed site/index.html via node/jsdom in ~/workspace/parts-finder/qa (VERIFIED array evaluated, NOT regex grep — field order varies; audit script qa/audit1209.js, dump qa/dump1209.js). Total catalog: 24,524 entries. Model 'Sierra 2500HD' with make 'GMC': 72 entries — scopes 2020-2022 (2), 2023-2024 (2), 2020-2024 (2) and 2026-2026 (66). ZERO entries cover 2025 (y0<=2025<=y1 count: 0). 2025 IS THE REMAINING GAP AND THIS BATCH SCOPES 2025 ONLY. Sibling check: Chevrolet Silverado 2500HD and GMC Sierra 3500HD each hold a 24-entry 2025 layer — the Sierra 2500HD is the only HD truck of the three with no 2025 layer.
// EXISTENCE / EPA NOTE — READ FIRST: EPA FuelEconomy.gov lists NO 2025 Sierra 2500HD. That is the heavy-duty exemption, NOT non-existence: the EPA 2025 GMC Sierra listing read first-hand this run contains only Sierra 1500 configurations (2.7L / 3.0L diesel / 5.3L / 6.2L / EV) — vehicles over 8,500 lb GVWR are not EPA fuel-economy rated, and the 2025 Sierra 2500HD's GVWR starts at 10,000 lb (GMC pressroom). Existence and headline specs rest instead on GMC's own primary sources: the GMC Pressroom '2025 GMC SIERRA 2500 HD & 3500 HD SPECIFICATIONS' page (read first-hand this run) and the GM owner's-manual family for the 2025 Sierra HD (the genuine 2025 GMC Sierra HD book, part fragment 87855255 A, whose readings already stand in this catalog's live 2025 Sierra 3500HD layer). NO MPG figure exists for this truck and none is printed anywhere below.
// ENGINE-SPLIT CONVENTION — DISCLOSED SUBSTITUTION: the live 2026 Sierra 2500HD layer splits most core partIds into separate gas (6.6L V8 L8T, motor Gas) and diesel (6.6L Duramax L5P, motor Diesel) entries — 17 entries across these same 10 partIds. This batch is scoped to exactly 10 entries, so it instead follows the OTHER live HD convention in this catalog: the live 2025 GMC Sierra 3500HD layer's unsplit form (oemBrand 'GMC spec', NO engine/motor fields, gas headline with the diesel fenced inside the companion). Gas and diesel figures are NEVER blended below: every figure is labelled with its engine, diesel figures that cannot be separated cleanly are HELD, and the 2026-style per-engine split entries for 2025 are owed a later pass, disclosed here, not silently dropped. DISCLOSED OMISSIONS: the remaining live 2026 partIds (fuel-filter, fuel-tank splits, transfer-case / axle fluids, intercooler-coolant, DEF/aftertreatment splits and all hard-part entries) are NOT built in this batch and are owed the same later 2025 pass.
// SOURCES READ FIRST-HAND THIS RUN (primary only): (1) GMC Pressroom, '2025 GMC SIERRA 2500 HD & 3500 HD SPECIFICATIONS' (pressroom.gmc.com, maker's own press site, read in full): 2500 HD configurations Regular Cab Long Bed / Double Cab Standard & Long Bed / Crew Cab Standard & Long Bed, 2WD & 4WD; engines — 6.6L V-8 gasoline or E85 FlexFuel, 401 hp / 299 kW @ 5200, 464 lb-ft / 629 Nm @ 4000, compression 10.8:1, direct injection; Duramax 6.6L V-8 Turbo-Diesel, 470 hp / 350 kW @ 2800, 975 lb-ft / 1322 Nm @ 1600, compression 16.0:1, common-rail direct injection; transmission — Allison 10L1000 10-speed automatic for the range, final drive 3.73 (gas) / 3.42 (diesel); fuel tank capacity — gas 36 gal / 136 L in every cab; diesel 28 gal / 106 L Regular Cab, 29.4 gal / 111 L Double Cab standard bed (36 long bed), 36 gal / 136 L Crew Cab; base GVWR for the 2500 HD starts at 10,000 lb. (2) EPA FuelEconomy.gov 2025 GMC Sierra PowerSearch / by-model listing, read first-hand: 25 Sierra vehicles, every one a Sierra 1500 or Sierra EV configuration — NO Sierra 2500HD / HD listing exists (HD exemption, see above). No 2025 Sierra HD owner's manual PDF was read first-hand this run; manual-derived figures below are therefore CARRIED from this model's OWN adjacent live layers and labelled as such, never presented as 2025 verification.
// DISCLOSURE RULE: VERIFIED-2025 = 3 entries whose headline rests on a 2025 primary source read first-hand above (engine-specs and fuel on the GMC Pressroom 2025 specifications; transmission-fluid on the pressroom-verified Allison 10L1000 assignment for 2025 — its fluid spec is CARRIED and its capacity HELD, as in the live layers). CARRIED = 6 entries whose headline spec is carried from the Sierra 2500HD's OWN adjacent live layers (the 2026 layer, which read the genuine 2026 Sierra HD book and the 2026 Duramax supplement first-hand, and the 2020-2024 layers) and labelled CARRIED in title, oemPart and companion, NEVER as 2025 verification (engine-oil, oil-filter, cabin-air-filter, spark-plugs, coolant-antifreeze, brake-fluid) — each is also consistent with the live 2025 sibling layers (Silverado 2500HD / Sierra 3500HD), which read the 2025 HD books, and the companions say so. HELD = 1 entry whose oemPart itself is HELD for 2025 (engine-air-filter — the same hold the live 2026 Sierra 2500HD layers and the live 2025 Sierra 3500HD layer carry). HELD components elsewhere: the diesel oil-filter number, the transmission-fluid capacity/filter number, and every bottle number the live layers hold.
// KEY TRAPS: (a) TWO 6.6L ENGINES, NOTHING SHARED BY DISPLACEMENT — the L8T gasoline V8 (401 hp) and the L5P Duramax diesel (470 hp) share only the 6.6L number; oil, filters, coolant capacity, fuel and plugs all differ and are fenced per engine below. (b) NO EPA MPG EXISTS — any MPG figure printed for a 2025 Sierra 2500HD anywhere is not an EPA rating; the fuel entry carries tank capacities and fuel rules only. (c) GAS TRUCKS CHANGED GEARBOX ERA AT 2024 — the pressroom assigns the Allison 10-speed to BOTH 2025 engines; the 2020-2023 gas truck's 6-speed practice never scopes onto a 2025 car. (d) OIL-FILTER SUFFIX — 2023+ gas trucks take plain PF63; the 2020-2022 PF63E and the diesel's different filter never cross. (e) COOLANT CAPACITY IS ENGINE-SPLIT BY ROUGHLY 2:1 — gas 15.4 qt vs diesel 30.1 qt for 2025 (the 2026 supplement prints 29.0 qt for 2026 — a 2026 figure, never a 2025 fill). (f) E85 IS A STICKER, NOT A TRIM — the pressroom lists the gas engine as 'gasoline or E85 FlexFuel'; only a truck with the yellow fuel-door sticker may use E85. Grey nolisting Amazon+eBay only, rows identical to oemBrand/oemPart, no urls/prices anywhere, hunts owed with dated value records before any live row.

{
partId: 'engine-specs', make: 'GMC', model: 'Sierra 2500HD', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 GMC Sierra 2500HD (Two 6.6L V8s — Gas 401 hp / 464 lb-ft Or Duramax Diesel 470 hp / 975 lb-ft, Allison 10-Speed — Verified For 2025)',
oemBrand: 'GMC spec', oemPart: '6.6L V8 gasoline (401 hp / 464 lb-ft) or Duramax 6.6L V8 turbo-diesel (470 hp / 975 lb-ft) — Allison 10L1000 10-speed automatic; the two engines are split in companion',
rows: [
{ brand: 'GMC spec', part: '6.6L V8 gasoline (401 hp / 464 lb-ft) or Duramax 6.6L V8 turbo-diesel (470 hp / 975 lb-ft) — Allison 10L1000 10-speed automatic; the two engines are split in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '6.6L V8 gasoline (401 hp / 464 lb-ft) or Duramax 6.6L V8 turbo-diesel (470 hp / 975 lb-ft) — Allison 10L1000 10-speed automatic; the two engines are split in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2025 from the maker\'s own primary source read first-hand this run. The GMC Pressroom \'2025 GMC SIERRA 2500 HD & 3500 HD SPECIFICATIONS\' page lists exactly two engines for the 2500 HD: <b>6.6L V-8 gasoline or E85 FlexFuel — 401 hp (299 kW) @ 5,200 rpm, 464 lb-ft (629 Nm) @ 4,000 rpm</b>, compression 10.8:1, direct fuel injection; and <b>Duramax 6.6L V-8 Turbo-Diesel — 470 hp (350 kW) @ 2,800 rpm, 975 lb-ft (1,322 Nm) @ 1,600 rpm</b>, compression 16.0:1, common-rail direct fuel injection. Both drive through the <b>Allison 10L1000 10-speed automatic</b>; final drive 3.73 (gas) / 3.42 (diesel). Configurations: Regular Cab Long Bed, Double Cab Standard/Long Bed, Crew Cab Standard/Long Bed, 2WD and 4WD; base GVWR starts at 10,000 lb — which is also why no EPA fuel-economy rating exists for this truck (see the fuel entry). <b>Carried context, labelled:</b> this catalog\'s live layers name the gas engine <b>L8T, VIN code 7</b> and the diesel <b>L5P, VIN code Y</b> (verified in the live 2026 Sierra 2500HD layer\'s manual/supplement readings and in the live 2025 sibling layers) — the pressroom page itself does not print the RPO/VIN codes, so they are carried labels, not pressroom verification. <b>The displacement trap:</b> the two 6.6L engines share nothing serviceable by that number alone — every entry below fences its figures by engine. Grey rows.'
},
{
partId: 'engine-oil', make: 'GMC', model: 'Sierra 2500HD', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 GMC Sierra 2500HD (Gas: dexos1 5W-30, 8.0 qt / Diesel: 15W-40 CK-4/CJ-4, 10.0 qt — CARRIED From The Sierra 2500HD\'s Own Live Layers, Split By Engine)',
oemBrand: 'GMC spec', oemPart: 'Gas: dexos1 full synthetic SAE 5W-30, 8.0 qt with filter / Diesel: SAE 15W-40 API CK-4 or CJ-4, 10.0 qt with filter — CARRIED, see companion',
rows: [
{ brand: 'GMC spec', part: 'Gas: dexos1 full synthetic SAE 5W-30, 8.0 qt with filter / Diesel: SAE 15W-40 API CK-4 or CJ-4, 10.0 qt with filter — CARRIED, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Gas: dexos1 full synthetic SAE 5W-30, 8.0 qt with filter / Diesel: SAE 15W-40 API CK-4 or CJ-4, 10.0 qt with filter — CARRIED, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2025 verification. SOURCE LAYERS: carried from the Sierra 2500HD\'s OWN live layers — the 2026 layer, whose entries rest on the genuine 2026 Sierra HD owner\'s manual and the genuine 2026 Duramax supplement read first-hand for that batch. No 2025 Sierra HD manual was read first-hand this run. CARRIED CONTEXT (labelled, split by engine, never blended): <b>GAS (L8T): full synthetic meeting dexos1, SAE 5W-30</b> (SAE 0W-30 below -29 C / -20 F), <b>8.0 qt (7.6 L) with filter</b>, changed on the Oil Life System and at least once a year, no additives or flushes. <b>DIESEL (Duramax L5P): SAE 15W-40, API CK-4 or CJ-4</b> (SAE 5W-40 may be used to improve cold starting below freezing), <b>10.0 qt (9.5 L) with filter</b>, same Oil Life System rule. Corroboration inside this catalog: the live 2025 sibling layers (Silverado 2500HD split entries; Sierra 3500HD gas entry) read the same figures in the 2025 HD books — recorded here as consistency, not as this batch\'s verification. <b>Traps:</b> dexos1 gas oil and CK-4 diesel oil are not interchangeable, and dexosD is the 3.0L Duramax 1500\'s specification, not this 6.6L\'s. Confirm in the 2025 book for your VIN before buying. Grey rows.'
},
{
partId: 'oil-filter', make: 'GMC', model: 'Sierra 2500HD', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 GMC Sierra 2500HD Gas (ACDelco PF63 — GM 12707246, Each — CARRIED; Diesel Filter Number HELD)',
oemBrand: 'ACDelco', oemPart: 'PF63 (GM 12707246) (each) — gas truck; diesel filter number HELD, see companion',
rows: [
{ brand: 'ACDelco', part: 'PF63 (GM 12707246) (each) — gas truck; diesel filter number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'PF63 (GM 12707246) (each) — gas truck; diesel filter number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED for the gas truck — labelled honestly, not 2025 verification. SOURCE LAYERS: <b>ACDelco PF63 / GM 12707246</b> is carried from the Sierra 2500HD\'s OWN live layers — verified there at 2023-2024 scope in the GMC HD manual tables and carried again in the live 2026 gas oil-filter entry (which states plainly that the 2026 book prints no filter table). The job quantity label is <b>each</b> — one spin-on filter per oil change, bought with the oil (gas: dexos1 5W-30, 8.0 qt — see the engine-oil entry). <b>HELD for the diesel:</b> no Duramax oil-filter number is headlined for 2025 — the live 2026 diesel entry holds its number because neither 2026 book prints one, and the older live companion\'s diesel note (PF26, from the 2020-2022-era tables) is NOT carried forward unverified. <b>Traps:</b> PF63E is the 2020-2022 gas filter (the E suffix was dropped at 2023); PF66 is the Sierra 1500\'s 2.7L filter. Buy genuine or quality-brand — counterfeit filters are judged on seller and listing evidence at hunt time, never on price alone. Confirm by VIN. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 2500HD', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 GMC Sierra 2500HD (Air Filter Life System — Number HELD For Both Engines)',
oemBrand: 'GMC spec', oemPart: 'Engine air filter (each, by VIN/engine) — number HELD for 2025, see companion',
rows: [
{ brand: 'GMC spec', part: 'Engine air filter (each, by VIN/engine) — number HELD for 2025, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Engine air filter (each, by VIN/engine) — number HELD for 2025, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2025: no primary source read this run prints a 2025 Sierra 2500HD engine air filter number, so none is headlined for either engine — the same hold the live 2026 Sierra 2500HD layers carry for BOTH engines (their books print no air-filter number; service runs on the <b>Engine Air Filter Life System</b> — replace at the next oil change on that message, at the earliest convenience on REPLACE SOON, then reset the system) and the same hold the live 2025 Sierra 3500HD layer carries. <b>Do-not-carry:</b> the gas truck\'s 2020-2024 element (A3244C, GM 84121219 — with the 2020-2022 standard-cleaner A3246C already gone by 2023-2024) was verified for those years only; the live 2026 layer explicitly does NOT assume it forward, and neither does this entry. Whether the gas and diesel trucks share one element for 2025 is not stated in any source read — interchange <b>NEEDS CONFIRMATION</b> by VIN. The job quantity label is <b>each</b>. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'GMC', model: 'Sierra 2500HD', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 GMC Sierra 2500HD (ACDelco CF185 — GM 13508023, Each — CARRIED From The Sierra 2500HD\'s Own 2020-2024 Layer)',
oemBrand: 'ACDelco', oemPart: 'CF185 (GM 13508023) (each) — CARRIED, see companion',
rows: [
{ brand: 'ACDelco', part: 'CF185 (GM 13508023) (each) — CARRIED, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'CF185 (GM 13508023) (each) — CARRIED, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2025 verification. SOURCE LAYER: <b>GM 13508023 / ACDelco CF185</b> is carried from the Sierra 2500HD\'s OWN live 2020-2024 cabin-air-filter entry, where the GMC HD tables list it unchanged across 2020-2024 for the gas HD trucks. Service context carried from the live 2026 layer (2026 book): replace the passenger compartment air filter <b>every 22,500 mi (36,000 km) or 24 months</b>, sooner with heavy traffic, poor air quality, high dust or allergens, or on reduced airflow, fogging or odours; access starts by opening the lower glove box door completely. <b>Honest tension, disclosed:</b> the live 2026 entry HOLDS the filter number because the 2026 book prints none, and the live 2025 Sierra 3500HD entry holds it too — so this carried number rests on the 2020-2024 tables alone and must be confirmed by VIN before buying; if the 2025 book is later read and prints no number, this entry downgrades to HELD like its neighbours. The job quantity label is <b>each</b>. Grey rows.'
},
{
partId: 'spark-plugs', make: 'GMC', model: 'Sierra 2500HD', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 GMC Sierra 2500HD Gas Only (Set Of 8 — ACDelco 41-114, GM 12622441, Gap 0.95-1.10 mm Preset — CARRIED; The Duramax Diesel Has No Spark Plugs)',
oemBrand: 'ACDelco', oemPart: '41-114 (GM 12622441) (set of 8), gap 0.95-1.10 mm (0.037-0.043 in), preset — CARRIED, see companion',
rows: [
{ brand: 'ACDelco', part: '41-114 (GM 12622441) (set of 8), gap 0.95-1.10 mm (0.037-0.043 in), preset — CARRIED, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: '41-114 (GM 12622441) (set of 8), gap 0.95-1.10 mm (0.037-0.043 in), preset — CARRIED, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2025 verification. SOURCE LAYERS: <b>GM 12622441 / ACDelco 41-114</b> is carried from the Sierra 2500HD\'s OWN live 2020-2024 spark-plug entry (GMC HD tables, 6.6L gas V8); the gap and interval are carried from the live 2026 gas entry (2026 book): <b>gap 0.95-1.10 mm (0.037-0.043 in), preset by the manufacturer — re-gapping is not recommended</b> and can damage the plug; normal service <b>replace every 97,500 mi (156,000 km)</b>, inspect wires and/or boots. <b>Honest tension, disclosed:</b> the live 2026 entry carries the gap/interval but HOLDS the plug number because the 2026 book prints none — the number here rests on the 2020-2024 tables, so confirm by VIN before buying. The job quantity is a <b>set of 8</b> for the gas V8; a single plug is never the job. <b>Diesel fence:</b> the Duramax has no spark plugs (it uses glow plugs, a different partId owed its own pass) — nothing in this entry applies to a diesel truck. <b>Trap:</b> 41-106-IP is the Sierra 1500\'s 2.7L plug. Buy the genuine plug — counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'GMC', model: 'Sierra 2500HD', y0: 2025, y1: 2025,
title: 'Coolant / Antifreeze — 2025 GMC Sierra 2500HD (DEX-COOL 50/50 — Gas System 15.4 qt / Diesel Engine Circuit 30.1 qt — CARRIED, Split By Engine)',
oemBrand: 'GMC spec', oemPart: 'DEX-COOL 50/50 only — gas system 15.4 qt (14.6 L) / diesel engine circuit 30.1 qt (28.5 L) — CARRIED, see companion',
rows: [
{ brand: 'GMC spec', part: 'DEX-COOL 50/50 only — gas system 15.4 qt (14.6 L) / diesel engine circuit 30.1 qt (28.5 L) — CARRIED, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEX-COOL 50/50 only — gas system 15.4 qt (14.6 L) / diesel engine circuit 30.1 qt (28.5 L) — CARRIED, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2025 verification. SOURCE LAYERS: carried from the Sierra 2500HD\'s OWN live 2026 layers (genuine 2026 Sierra HD book and 2026 Duramax supplement, read first-hand for that batch), with the 2025 diesel figure stated inside the 2026 layer itself. CARRIED CONTEXT (labelled, split by engine, never blended): <b>GAS: only a 50/50 mix of DEX-COOL meeting GM Standard GMW3420 and clean drinkable water; system 15.4 qt (14.6 L)</b> for the entire system and components; drain and fill every <b>150,000 mi or six years</b>. <b>DIESEL: DEX-COOL 50/50 only; engine cooling system 30.1 qt (28.5 L) for 2025</b> — the live 2026 diesel entry prints 29.0 qt for 2026 and flags in its own companion that <b>the 2025 supplement printed 30.1 qt</b>; the 2026 figure must never be used as a 2025 fill, and this 30.1 qt must never be scoped onto a 2026 truck. The diesel also has a separate low-temperature circuit (2.0 qt in the live sibling layers) with its own entry owed — do not top it from this entry\'s figure. Corroboration inside this catalog: the live 2025 Silverado 2500HD split coolant entries read the same 15.4 qt / 30.1 qt figures in the 2025 HD books. Never mix conventional green coolant into DEX-COOL. A drain-and-fill takes less than total system capacity. Grey rows.'
},
{
partId: 'brake-fluid', make: 'GMC', model: 'Sierra 2500HD', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 GMC Sierra 2500HD (DOT 4, Replace Every Five Years — CARRIED From The Sierra 2500HD\'s Own Live Layers)',
oemBrand: 'GMC spec', oemPart: 'DOT 4 hydraulic brake fluid (each bottle) — CARRIED, see companion',
rows: [
{ brand: 'GMC spec', part: 'DOT 4 hydraulic brake fluid (each bottle) — CARRIED, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DOT 4 hydraulic brake fluid (each bottle) — CARRIED, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2025 verification. SOURCE LAYERS: carried from the Sierra 2500HD\'s OWN live 2026 brake-fluid entry (2026 book: hydraulic brake system <b>DOT 4</b>; use only GM approved DOT 4 from a clean, sealed container; <b>replace brake fluid every five years</b>). Corroboration inside this catalog: the live 2025 sibling layers (Silverado 2500HD and Sierra 3500HD) read the same DOT 4 / five-year rule in the 2025 HD books — recorded as consistency, not as this batch\'s verification. This entry carries NO engine field, matching the live HD layers (the brake system is not engine-split). <b>Traps:</b> DOT 3 from an older truck is not the printed spec here, and DOT 5 silicone is never the fluid. No GM bottle number is printed in the live layers, so none is headlined. The job quantity label is <b>each bottle</b>. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'GMC', model: 'Sierra 2500HD', y0: 2025, y1: 2025,
title: 'Transmission Fluid — 2025 GMC Sierra 2500HD (Allison 10-Speed Verified For 2025 — DEXRON ULV CARRIED; Capacity And Filter Number HELD)',
oemBrand: 'GMC spec', oemPart: 'DEXRON ULV automatic transmission fluid — CARRIED; capacity/filter number HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'DEXRON ULV automatic transmission fluid — CARRIED; capacity/filter number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEXRON ULV automatic transmission fluid — CARRIED; capacity/filter number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2025: the gearbox itself — the GMC Pressroom 2025 specifications read first-hand this run assign the <b>Allison 10L1000 10-speed automatic</b> to the 2025 Sierra 2500HD range, gas and diesel alike (final drive 3.73 gas / 3.42 diesel). <b>CARRIED fluid spec, labelled:</b> <b>DEXRON ULV</b> is carried from the Sierra 2500HD\'s OWN live 2026 layers, where both the gasoline book\'s fluids table and the Duramax supplement\'s fluids table print DEXRON ULV for this gearbox family; the live 2025 sibling layers read the same ULV spec in the 2025 books. Service context carried with it: <b>no transmission fluid dipstick</b> — checking/changing is a special procedure for the dealer or service manual; severe service changes fluid and filter every <b>45,000 mi</b>. <b>HELD honestly:</b> no source read prints a 2025 capacity or filter number, so neither is printed here. <b>Big trap:</b> DEXRON ULV is NOT interchangeable with DEXRON-VI — and this same truck\'s transfer case takes DEXRON-VI, so the two cases on one truck take two different fluids. <b>Era trap:</b> the 2020-2023 GAS truck\'s 6-speed practice never scopes onto a 2025 truck. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'GMC', model: 'Sierra 2500HD', y0: 2025, y1: 2025,
title: 'Fuel — 2025 GMC Sierra 2500HD (No EPA MPG Rating Exists — HD Exemption; Gas Tank 36.0 gal / Diesel 36.0, 29.4 Or 28.0 gal By Cab — Verified For 2025)',
oemBrand: 'GMC spec', oemPart: 'Gas: regular unleaded 87+ (E85 only with yellow sticker), tank 36.0 gal / Diesel: ultra-low-sulfur diesel, B20 max, tank 36.0 gal (Crew), 29.4 gal (Double Cab standard bed), 28.0 gal (Regular Cab) — see companion',
rows: [
{ brand: 'GMC spec', part: 'Gas: regular unleaded 87+ (E85 only with yellow sticker), tank 36.0 gal / Diesel: ultra-low-sulfur diesel, B20 max, tank 36.0 gal (Crew), 29.4 gal (Double Cab standard bed), 28.0 gal (Regular Cab) — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Gas: regular unleaded 87+ (E85 only with yellow sticker), tank 36.0 gal / Diesel: ultra-low-sulfur diesel, B20 max, tank 36.0 gal (Crew), 29.4 gal (Double Cab standard bed), 28.0 gal (Regular Cab) — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2025 from the maker\'s own primary source read first-hand this run, with the EPA position stated plainly. <b>NO EPA MPG RATING EXISTS FOR THIS TRUCK:</b> the EPA FuelEconomy.gov 2025 GMC Sierra listing read this run contains only Sierra 1500 / Sierra EV configurations — heavy-duty trucks over 8,500 lb GVWR are not EPA fuel-economy rated, and the pressroom puts the 2025 Sierra 2500HD\'s base GVWR at 10,000 lb and up. Any MPG number attached to this truck anywhere is not an EPA figure and none is printed here. <b>Tank capacities — GMC Pressroom 2025 specifications, verified:</b> GAS <b>36 gal / 136 L in every cab</b>; DIESEL <b>28 gal / 106 L Regular Cab, 29.4 gal / 111 L Double Cab standard bed (36 gal long bed), 36 gal / 136 L Crew Cab</b> — ordering or planning by year and engine alone gets the wrong tank on the two smaller diesel cabs. <b>Fuel rules — carried context, labelled:</b> carried from the Sierra 2500HD\'s OWN live layers (2026 books): GAS takes <b>regular unleaded ASTM D4814, posted octane (R+M)/2 of 87 or greater</b>, TOP TIER recommended, no more than 15% ethanol unless the truck carries the <b>yellow sticker on the fuel door</b> (only then E85/FlexFuel); DIESEL takes <b>ultra-low-sulfur diesel (under 15 ppm sulfur), no blend over 20% biodiesel (B20 max)</b>, with DEF meeting ISO 22241 in its separate 7.0 gal tank (its own entry owed). <b>Never put gasoline in the diesel truck, and never diesel in the gas truck.</b> This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
},
// Batch 2700: GMC Sierra 2500HD 2026 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-30
{
partId: 'engine-assembly', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 GMC Sierra 2500HD',
oemBrand: 'GMC (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2697-2701). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This truck takes the 6.6L V8 GAS (L8T) or the 6.6L Duramax V8 DIESEL (L5P) for 2026 - the two assemblies do NOT interchange, and the 2026 pick is separate from the other Sierra 2500HD year entries. Order by the VIN engine code; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'GMC', model: 'Sierra 2500HD', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 GMC Sierra 2500HD',
oemBrand: 'GMC (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2697-2701). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this truck actually takes: a 10-speed Allison-branded automatic only - units differ by gas vs diesel engine and by 2WD vs 4WD and they do NOT interchange. Order by the unit actually fitted, engine and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [925,926,927,928,929,930,11459,11460,11461,11462,11463,11464,11465,11466,11467,11468,11469,11470,11471,11472,11473,11474,11475,11476,11477,11478,11479,11480,11481,11482,19648,19649,19650,19651,19652,19653,19654,19655,19656,19657,19658,19659,19660,19661,19662,19663,19664,19665,19666,19667,19668,19669,19670,19671,19672,19673,19674,19675,19676,19677,19678,19679,19680,19681,19682,19683,19684,19685,19686,19687,19688,19689,24541,24542,24543,24544,24545,24546,24547,24548,24549,24550,54277,54278]);
