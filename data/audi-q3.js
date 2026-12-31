RPF_REGISTER("audi|q3", [
// Batch 123 (Audi Q3 F3 2.0T 2019-2024 x4 — plugs scoped 2019-2021 ONLY, 2022-2024 US plugs HELD on conflicting aggregator crosses with no Q3-by-name primary source; Audi A6 C8 x4 — 2.0T oil, both-engines air + cabin qualifier, Gen-4 plugs 2021-2024 ONLY with Gen-3 HELD; every number verified for the Q3 / A6 BY NAME in maker catalog + dealer-catalog-grade data (research batch123-research-q3.md / batch123-research-a6.md); NO verified Amazon ASIN and NO verified eBay item for any part in this batch — every row honestly grey under the verified-listing-only rule, logged in demand-gaps.md) merged 2026-12-04, DEPLOY PENDING.
{
partId: 'oil-filter', make: 'Audi', model: 'Q3', y0: 2019, y1: 2024,
title: 'Oil Filter — 2019–2024 Audi Q3 (2.0T)',
oemBrand: 'Genuine VW/Audi', oemPart: '06L115562B',
rows: [
{ brand: 'Genuine VW/Audi', part: '06L115562B', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07Q635G7Q?tag=redemptionm06-20' },
{ brand: 'Genuine VW/Audi', part: '06L115562B', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 6013 z', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 835D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CH11498ECO', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine Volkswagen Audi', part: '06L115562B', price: 'See today\'s price', where: 'ECS Tuning',
url: 'https://enthusiastautoholdingseah.onepath.io/4a4q6Z' }
],
companion: 'CARTRIDGE element — Audi <b>06L115562B</b> for the Q3 F3 2.0T, confirmed for the Q3 by name in MANN\'s official application table (Q3 (F3) 45 TFSI), not assumed from the Q5. Maker-verified crosses: <b>MANN HU 6013 z</b>, <b>MAHLE OX 835D</b>, <b>FRAM CH11498ECO</b>. <b>Trap:</b> the older 8U Q3 (2011–2018) and the B8 A4 spin-on 06J115403Q do NOT fit the F3.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'Q3', y0: 2019, y1: 2024,
title: 'Engine Air Filter — 2019–2024 Audi Q3 (2.0T)',
oemBrand: 'Genuine VW/Audi', oemPart: '5Q0129620B',
rows: [
{ brand: 'Genuine VW/Audi', part: '5Q0129620B', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '5Q0129620B', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 30 005', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LX 3502', price: '—', where: 'eBay', nolisting: true },
{ brand: 'WIX', part: 'WA9759', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CA11499', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Mahle', part: '5Q0129620B', price: 'See today\'s price', where: 'ECS Tuning',
url: 'https://enthusiastautoholdingseah.onepath.io/KBQWox' }
],
companion: 'Panel element — Audi <b>5Q0129620B</b> (the family also runs as 5Q0129620D) for the US Q3 F3 2.0T. Maker-verified crosses: <b>MANN C 30 005</b>, <b>MAHLE LX 3502</b>, <b>WIX WA9759</b>, <b>FRAM CA11499</b>. <b>Trap:</b> 5Q0129620C with MANN C 30 004 / FRAM CA13058 is the DIESEL (TDI) variant — same airbox family, wrong element for the US gasoline car.'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'Q3', y0: 2019, y1: 2024,
title: 'Cabin Air Filter — 2019–2024 Audi Q3 (2.0T)',
oemBrand: 'Genuine VW/Audi', oemPart: '5Q0819644',
rows: [
{ brand: 'Genuine VW/Audi', part: '5Q0819644', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '5Q0819644', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CU 26 009', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LA 888', price: '—', where: 'eBay', nolisting: true },
{ brand: 'WIX', part: 'WP10159', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CF11643', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which cabin filter does your Q3 take?',
helpText: 'Audi charts TWO cabin filters for this car from the same OE family (5Q0819644): the standard dust &amp; pollen filter and an activated-charcoal version that also traps odours. They are the same size and slot — the charcoal one is simply the better filter. If you don\'t know which your car came with, either fits; pick the charcoal one unless you specifically want the plain filter.',
options: [
{ label: 'Dust & pollen (Basic)', useEntry: true },
{ label: 'Charcoal (Comfort)', oemBrand: 'MANN-FILTER', oemPart: 'CUK 26 009',
rows: [
{ brand: 'MANN-FILTER', part: 'CUK 26 009', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'FP 26 009', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LAK 888', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CFA11643', price: '—', where: 'eBay', nolisting: true }
],
note: 'The charcoal version — maker-verified crosses <b>MANN CUK 26 009</b> (FP 26 009 is the premium anti-allergen version), <b>MAHLE LAK 888</b> and <b>FRAM CFA11643</b>, all verified for the Q3 F3. Which Audi suffix in the 5Q0819644 family maps to which US trim could not be pinned from a primary source, so the verified maker numbers lead here.' }
]
},
companion: 'Behind/below the glove compartment. The Q3 is an MQB car — its cabin family is <b>5Q0819644</b> (MANN <b>CU 26 009</b> basic / <b>CUK 26 009</b> charcoal), NOT the Q5\'s MLB 4M0819439 family, which does not fit. <b>Trap:</b> the 8U Q3 cabin filter (CUK 2939 family) does NOT fit the F3.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'Q3', y0: 2019, y1: 2021,
title: 'Spark Plugs — 2019–2021 Audi Q3 (2.0T)',
oemBrand: 'Genuine VW/Audi', oemPart: '06K905601L',
rows: [
{ brand: 'NGK', part: 'ILFER7C8EG (91898)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'ILFER7C8EG (91898)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '06K905601L', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 4 — Audi <b>06K905601L</b> = NGK <b>ILFER7C8EG</b> (stock <b>91898</b>), from NGK\'s official catalogue Q3 line (production 10/2018–12/2021 cars). <b>2022–2024 cars are NOT covered:</b> the US engine codes for those years (DSPA/DSNA) have no NGK catalogue rows and aggregator crosses conflict, so no plug is printed for them rather than guessed — confirm by VIN at an Audi dealer. Do NOT import the Q5 Gen-4 plug (94712) — no Q3-by-name source supports it.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'Q3', y0: 2019, y1: 2024,
title: 'Coolant / Antifreeze — G12evo Premix — 2019–2024 Audi Q3 (2.0T)',
oemBrand: 'Genuine VW/Audi', oemPart: 'G12E0501GRTU',
rows: [
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU (50/50 Premixed, 1 gal)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0GZ4XNX32?tag=redemptionm06-20' },
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/406192844454?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'The Q3 F3 owner\'s manual names the coolant for this car: additive <b>G12evo</b> (spec <b>TL 774 L</b>) — in an emergency the manual says add NO other additive, only distilled water, and restore the G12evo mix as soon as possible. This jug is the genuine G12evo coolant, <b>50/50 premixed</b>: pour it in straight, no water to add. ⚠️ NEVER orange Dex-Cool and never green universal coolant — the wrong chemistry gels when mixed and attacks this engine\'s seals.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'Q3', y0: 2019, y1: 2024,
title: 'Brake Fluid (DOT 4 LV) — 2019–2024 Audi Q3 (2.0T)',
oemBrand: 'Genuine VW/Audi', oemPart: 'B 000750M3',
rows: [
{ brand: 'Pentosin', part: 'DOT 4 LV', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Pentosin', part: 'DOT 4 LV', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'B 000750M3', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec from the Q3\'s own owner\'s manual (2020 manual read directly): the brake fluid <b>must meet VW 501 14</b> — DOT 4 Low-Viscosity (ISO 4925 Class 6); if that fluid is not available the manual allows an equivalent meeting FMVSS 116 DOT 4, Class 6. Plain non-LV DOT 4 does NOT meet it; the LV fluid matters for the ABS/ESP pump, especially in the cold. Genuine 1-litre bottle: <b>B 000750M3</b>; Pentosin\'s DOT 4 LV is published against the same OE number. Audi\'s schedule: replace every <b>2 years</b> regardless of mileage.'
},
// Batch 633: Audi Q3 depth — built 2026-12-10.
{
partId: 'engine-specs', make: 'Audi', model: 'Q3', y0: 2019, y1: 2019,
title: 'Engine Specifications — 2019 Audi Q3 DHHA 2.0L TFSI (228 hp, 258 lb-ft)',
oemBrand: 'Audi spec', oemPart: 'DHHA 1984 cc turbo four, 9.6:1, firing order 1-3-4-2',
rows: [
{ brand: 'Audi spec', part: 'DHHA engine specs', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'DHHA engine specs', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Audi of America eSelf-Study Program 990893 (2019 Q3 Introduction, released May 10, 2019): US launch engine DHHA, 1984 cc four-cylinder, 82.5 mm bore x 92.8 mm stroke, 4 valves/cylinder, 9.6 compression, <b>228 hp at 5,000-6,700 rpm and 258 lb-ft at 1,700-4,400 rpm</b>, Continental Simos 18.1, 250 bar maximum injection pressure, LEV III/Tier 3 30. MQB A2, standard quattro with electro-hydraulically controlled rear coupling, 8-speed automatic. <b>Scope warning:</b> this is the documented 2019 US launch engine only — later 40/45 TFSI engine codes and outputs were not primary-verified to the same standard this pass and are not back-filled from aggregators. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'Q3', y0: 2019, y1: 2020,
title: 'Engine Oil — 2019–2020 Audi Q3 2.0L TFSI (VW 508 00 0W-20, 5.7 L)',
oemBrand: 'Audi / VW spec', oemPart: 'VW 508 00 / 509 00 0W-20 — 5.7 L (6.0 qt) with filter, approximate',
rows: [
{ brand: 'Audi / VW spec', part: 'VW 508 00 0W-20', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi / VW spec', part: 'VW 508 00 0W-20', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Audi of America US maintenance schedules filed with NHTSA: MY2019 (revised 2019-05-22) lists Q3 2.0L TFSI at <b>5.7 L (6.0 qt), standard 508</b>, and its oil chart identifies 508 00/509 00 as 0W-20 Long Life IV; MY2020 lists both Q3 40 TFSI B-cycle and Q3 45 TFSI at the same 5.7 L / 508. Quantities are approximate with filter — fill to the repair-manual procedure and dipstick, not blind. <b>Traps:</b> the longitudinal Q5 45 on the same chart is 5.2 L, and generic 5W-40 VW 502 advice for older Audis is not this car. 2021-2024 Q3 chart lines were not primary-read this pass, so this entry stops at 2020 rather than assuming. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'Audi', model: 'Q3', y0: 2020, y1: 2020,
title: 'Fuel — 2020 Audi Q3 quattro (EPA Regular Gasoline, 15.9 gal; Filler Sticker Controls)',
oemBrand: 'Audi / EPA spec', oemPart: 'Regular gasoline per EPA — 15.9 gal tank; exact AKI from filler-door sticker',
rows: [
{ brand: 'Audi / EPA spec', part: 'Fuel (filler-door sticker)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi / EPA spec', part: 'Fuel (filler-door sticker)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'FuelEconomy.gov 2020 Q3 quattro 2.0L turbo AWD stop-start: <b>regular gasoline, 15.9-gallon tank</b>. Audi SSP 990893 gives the 2019 saddle tank as 60 L (15.8/15.85 gal in its own tables — rounding-level, disclosed). The F3 owner manual is sticker-dependent: under a Regular heading the minimum is 87 AKI and Audi recommends 91 AKI premium to achieve rated horsepower and torque, but other headings exist, so <b>the sticker inside your filler door controls</b> — neither universal 87 nor universal 91-required is claimed here. Unleaded only, TOP TIER recommended. Secondary 16.2-gallon claims rejected against EPA and Audi. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel-filter', make: 'Audi', model: 'Q3', y0: 2019, y1: 2019,
title: 'Fuel Filter — 2019 Audi Q3 (Lifetime, Integrated in Delivery Module — No Service Filter)',
oemBrand: 'Audi (OEM)', oemPart: 'No separate service filter — integrated lifetime filter in fuel delivery module',
rows: [
{ brand: 'Audi (OEM)', part: 'Integrated lifetime fuel filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: 'Integrated lifetime fuel filter', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Audi SSP 990893 fuel-tank section: molded two-chamber 60 L saddle tank, suction-jet pump feeding the main chamber, and a <b>reservoir with integrated fuel filter in the delivery module, marked lifetime</b>. There is no scheduled external canister filter to buy for the documented 2019 car, and Audi US maintenance schedules read this pass list no Q3 gasoline fuel-filter interval. <b>Trap:</b> diesel-market F3 and older 8U filters sold under a bare Q3 label do not belong here. If fuel delivery is diagnosed faulty, the module is a VIN/ETKA part — no number was primary-verified this pass. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Audi', model: 'Q3', y0: 2019, y1: 2020,
title: 'Transmission Fluid — 2019–2020 Audi Q3 09P 8-Speed Aisin (NOT DSG; Fluid Number Held)',
oemBrand: 'Audi (OEM)', oemPart: '09P / AQ450 8A torque-converter automatic — ATF number HELD, confirm by VIN',
rows: [
{ brand: 'Audi (OEM)', part: '09P ATF (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: '09P ATF (number held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Audi SSP 990893: the US Q3 gearbox is the <b>09P 8-speed automatic, factory designation AQ450 8A, developed and manufactured by Aisin AW</b>, with planetary gear sets, multi-plate clutches and auxiliary hydraulic pump V475 for stop/start. Audi MY2020 US schedule S tronic fluid applications do <b>not</b> list the Q3. <b>Held honestly:</b> secondary sources name an ATF number and 7.0 L dry / roughly 3.0-3.5 L service figures, but no Audi capacity chart or catalog line was read, so no number or capacity is printed as fitment. Never buy DSG/S tronic fluid or a 40,000-mile DSG kit for this US car; pan, filter and gasket numbers are likewise VIN/ETKA-held. No verified specific listing yet — grey rows.'
},
{
partId: 'differential-fluid', make: 'Audi', model: 'Q3', y0: 2019, y1: 2020,
title: 'AWD Clutch Fluid — 2019–2020 Audi Q3 quattro (Every 3 Years; Fluid Number Held)',
oemBrand: 'Audi (OEM)', oemPart: 'Electro-hydraulic rear coupling fluid — 3-year interval, OE number HELD',
rows: [
{ brand: 'Audi (OEM)', part: 'AWD clutch fluid (held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: 'AWD clutch fluid (held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Audi of America MY2019 and MY2020 US maintenance schedules both list the Q3 explicitly: <b>AWD clutch fluid every 3 years regardless of mileage</b>. SSP 990893 describes an electro-hydraulically controlled drive coupling on the rear final drive. <b>Held:</b> secondary Haldex sources split between two VW fluid families and warn generations are not simply interchangeable, and no Audi catalog/capacity line for the F3 Q3 was read — so no fluid number, capacity, filter or strainer claim is printed. The coupling and rear final drive are separate fills; servicing one does not service the other, and ATF or generic gear oil never goes in the coupling. Confirm by VIN in ETKA. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-differential-fluid', make: 'Audi', model: 'Q3', y0: 2019, y1: 2019,
title: 'Rear Differential Fluid — 2019 Audi Q3 (Separate From AWD Clutch; Spec Held)',
oemBrand: 'Audi (OEM)', oemPart: 'Rear final-drive gear oil — spec, number and capacity HELD',
rows: [
{ brand: 'Audi (OEM)', part: 'Rear final-drive oil (held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: 'Rear final-drive oil (held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'SSP 990893 establishes the rear final drive with its electro-hydraulic coupling, and Audi schedules time the <b>coupling</b> fluid at 3 years — they do not thereby specify the final-drive gear oil. Dealer-compilation capacities and generic 75W-90 claims were found, but no Audi primary chart naming this unit, so <b>no viscosity, OE number or capacity is printed</b>. Two settled warnings: coupling fluid and final-drive oil are different fluids in different chambers, and neither is the 09P ATF. Identify the final-drive code and fluid by VIN before draining anything. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Audi', model: 'Q3', y0: 2020, y1: 2020,
title: 'Tires — 2020 Audi Q3 Factory Sizes and Pressures (17–20 in; B-Pillar Label Controls)',
oemBrand: 'Audi spec', oemPart: '215/65R17 99H; 235/55R18 100H/V; 235/50R19 99H/V; 255/45R19 104Y; 255/40R20 101Y',
rows: [
{ brand: 'Audi spec', part: 'Factory-size tires (see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Factory-size tires (see note)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2020 Audi Q3 owner manual 83A012721BB tire table, 2.0L: 215/65 R17 99H at <b>38 psi front/rear normal and maximum</b>; 235/55 R18 100H or 100V, 235/50 R19 99H or 99V, 255/45 R19 104Y and 255/40 R20 101Y each <b>33 psi normal, 38 psi maximum load</b>. Normal load is up to three people; the B-pillar label on your car controls if it differs. Audi: all four AWD tires same brand, construction and tread pattern, replace at least both on an axle with same design/size/rolling circumference, and do not use run-flats. <b>Trap:</b> SSP 990893 contains a 244/40 typo in prose while its own wheel table says 255/40 — the manual table governs. No verified specific listing yet — grey rows.'
},
{
partId: 'tpms-sensor', make: 'Audi', model: 'Q3', y0: 2019, y1: 2020,
title: 'TPMS — 2019–2020 Audi Q3 (Indirect ABS-Based; No Wheel Sensors to Buy)',
oemBrand: 'Audi spec', oemPart: 'Second-generation indirect TPMS via ABS — no in-wheel pressure sensors',
rows: [
{ brand: 'Audi spec', part: 'No TPMS wheel sensor fitted', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'No TPMS wheel sensor fitted', price: '—', where: 'eBay', nolisting: true },
],
companion: 'SSP 990893: the 2019 Q3 uses <b>second-generation tire pressure monitoring functioning from ABS Control Module information</b>, identical in design and service to the 2015 A3 system. The 2020 manual explains ABS sensors compare tread circumference and vibration characteristics and can identify one affected tire; pressures must be stored again after pressure changes or tire replacement via MMI VEHICLE, Settings and Service, Tire pressure monitoring, Store tire pressure. <b>Do not buy conventional 315/433 MHz in-wheel TPMS sensors from a generic Q3 catalog.</b> ESC faults and snow chains can affect the system. No verified specific listing yet — grey rows.'
},
{
partId: 'spare-tire', make: 'Audi', model: 'Q3', y0: 2019, y1: 2019,
title: 'Spare Tire — 2019 Audi Q3 (Space-Saving Standard; Exact Size Held)',
oemBrand: 'Audi (OEM)', oemPart: 'Space-saving spare, tool kit and jack standard — exact size HELD',
rows: [
{ brand: 'Audi (OEM)', part: 'Space-saving spare (size held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: 'Space-saving spare (size held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'SSP 990893: <b>a space-saving spare tire, tool kit and car jack are standard equipment</b> on the 2019 US Q3 — not a sealant-only car as documented. F3 manual restrictions: short-term only, pressure from the tire-pressure sticker, no snow chains on the compact spare, <b>maximum 50 mph (80 km/h)</b>, never more than one compact spare, and never mount a normal tire on the compact rim or substitute another vehicle type spare. Exact spare size and wheel number were not primary-verified, so none is guessed — read the sidewall in the well. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Audi', model: 'Q3', y0: 2019, y1: 2019,
title: '12V Battery — 2019 Audi Q3 North America (72 Ah; Group and OE Number Held)',
oemBrand: 'Audi (OEM)', oemPart: '72 Ah / 280A as printed in SSP 990893 — group size and OE number HELD',
rows: [
{ brand: 'Audi (OEM)', part: '72 Ah battery (group held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: '72 Ah battery (group held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'SSP 990893 power supply: battery in the engine compartment under an insulating blanket, and <b>the North American Q3 is equipped with a 72 Ah/280A battery and 140A alternator</b> (280A reproduced exactly as Audi printed it; rating standard not stated there, so it is not converted to a CCA claim). The F3 manual requires matching size, power, maintenance and safety standards, vent on the negative-terminal side with the positive-side vent closed, and dealer/facility replacement because of the complex power supply. <b>Held:</b> secondary H7 and 000915105-family claims conflicted and no ETKA line was read — group, AGM/EFB designation and OE number come from your battery label and VIN, with energy-management coding handled per repair manual. No verified specific listing yet — grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Audi', model: 'Q3', y0: 2019, y1: 2019,
title: 'Power Steering Fluid — 2019 Audi Q3 (None: Electromechanical EPS)',
oemBrand: 'Audi spec', oemPart: 'No hydraulic fluid — electromechanical power steering, parallel axle drive',
rows: [
{ brand: 'Audi spec', part: 'No power steering fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'No power steering fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'SSP 990893 steering system: <b>electromechanical power steering (EPS) with parallel axle drive</b>, revised for MQB, with a mechanically adjustable column. There is no hydraulic pump, reservoir or CHF 11S-style fluid service on the documented car. <b>Trap:</b> generic Audi fluid charts and older hydraulic-Audi advice do not create a reservoir on an F3. Steering faults are electrical/mechanical diagnosis — battery voltage, rack, column electronics and alignment — not a fluid top-off. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Audi', model: 'Q3', y0: 2019, y1: 2019,
title: 'Front Brake Rotors — 2019 Audi Q3 North America (340 x 30 mm, TRW C60; Number Held)',
oemBrand: 'Audi (OEM)', oemPart: '340 mm diameter x 30 mm thick, TRW C60 single-piston — OE/PR number HELD',
rows: [
{ brand: 'Audi (OEM)', part: '340x30 front rotor (held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: '340x30 front rotor (held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'SSP 990893 brake table for the North American 2019 Q3, minimum 17-inch wheel: <b>TRW C60 floating caliper, one piston, 13.38 in (340 mm) disc, 1.18 in (30 mm) thick</b>, diagonal split circuits, wear indicators standard. That settles size for the documented US launch car and rejects 288/312 mm European MQB rotors sold under a bare Q3 label. <b>Held:</b> no ETKA PR-code line was read, and aggregator crosses mix several 340 mm OE families, so no OE or Brembo/ATE number is printed as fitment. Verify later years and any 40 TFSI by PR codes on the vehicle data sticker, VIN, and measuring diameter/thickness before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Audi', model: 'Q3', y0: 2019, y1: 2019,
title: 'Rear Brake Rotors — 2019 Audi Q3 North America (310 x 22 mm EPB; Number Held)',
oemBrand: 'Audi (OEM)', oemPart: '310 mm x 22 mm, Continental FNc-M42/12/11 EPB — OE/PR number HELD',
rows: [
{ brand: 'Audi (OEM)', part: '310x22 rear rotor (held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: '310x22 rear rotor (held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'SSP 990893: rear <b>Continental FNc-M42/12/11 electromechanical-parking-brake floating caliper, one piston, 12.20 in (310 mm) disc, 0.86 in (22 mm) thick</b>, minimum 17-inch wheel, third-generation EPB similar to A3. Secondary catalogs also show 310x22 with a PR-2ER qualifier for some years, but that PR code was not Audi-primary-read, so it is a check item, not printed fitment. <b>Traps:</b> 272 mm MQB rear discs in broad European listings, and forcing EPB pistons back without the proper service procedure. Confirm PR sticker, VIN and measurement. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Audi', model: 'Q3', y0: 2019, y1: 2019,
title: 'Front Brake Pads — 2019 Audi Q3 (TRW C60, 340 mm, Wear Indicators; Pad Number Held)',
oemBrand: 'Audi (OEM)', oemPart: 'TRW C60 pad shape for 340x30 — OE and maker numbers HELD pending PR code',
rows: [
{ brand: 'Audi (OEM)', part: 'TRW C60 front pads (held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: 'TRW C60 front pads (held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'SSP 990893 verifies the system, not a pad number: <b>TRW C60 single-piston floating calipers on 340x30 mm discs, brake pad wear indicators standard</b>. Manufacturer/aggregator data read this pass showed at least two MQB front pad shapes (about 160x65 mm and 175x70 mm families) across 5Q0/8V0/3Q0 numbers without a clean US F3 PR-code line, so <b>both-design warning applies and neither is chosen by guess</b>. How to verify: PR codes from the vehicle data sticker/service documentation, VIN in ETKA, photograph caliper and old pad backing plate, and confirm wear-sensor provision. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Audi', model: 'Q3', y0: 2019, y1: 2019,
title: 'Rear Brake Pads — 2019 Audi Q3 (Continental FNc-M42 EPB, 310 mm; Pad Number Held)',
oemBrand: 'Audi (OEM)', oemPart: 'FNc-M42 EPB pad shape for 310x22 — OE and maker numbers HELD pending PR code',
rows: [
{ brand: 'Audi (OEM)', part: 'FNc-M42 rear pads (held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: 'FNc-M42 rear pads (held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'SSP 990893 verifies <b>Continental FNc-M42/12/11 EPB calipers on 310x22 mm discs</b> and third-generation electromechanical parking brake. Secondary FMSI and 5Q0-family leads mixed Teves/Continental naming and broad European applications without an Audi PR line, so no pad number is printed. How to verify: PR sticker plus VIN, caliper casting photograph, old pad shape and disc measurement. <b>Service warning:</b> retract the EPB with the documented diagnostic procedure — never pry or wind the motor-driven piston by force, and follow the repair manual for basic setting afterward. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-master-cylinder', make: 'Audi', model: 'Q3', y0: 2019, y1: 2019,
title: 'Brake Master Cylinder — 2019 Audi Q3 (Aluminum Tandem, 25.4 mm; Number Held)',
oemBrand: 'Audi (OEM)', oemPart: 'Aluminum tandem master cylinder, 1.0 in (25.4 mm) bore — OE number HELD',
rows: [
{ brand: 'Audi (OEM)', part: '25.4 mm master cylinder (held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: '25.4 mm master cylinder (held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'SSP 990893: <b>aluminum tandem master brake cylinder with 1.0 in (25.4 mm) diameter</b>, 11-inch single servo booster, non-contact Hall sensor for brake lights, diagonal split circuits and MK100 ESC (separate versions with and without adaptive cruise control). Material note is Audi-stated aluminum — no plastic-versus-metal aftermarket claim is needed or made. No ETKA number was read, and ACC equipment may affect adjacent ESC hardware, so confirm by VIN and equipment codes. No verified specific listing yet — grey rows.'
},
{
partId: 'thermostat', make: 'Audi', model: 'Q3', y0: 2023, y1: 2024,
title: 'Thermostat / N493 Actuator — 2023–2024 Audi Q3 19PP Cars (06L121111P)',
oemBrand: 'Audi (OEM)', oemPart: '06L121111P thermostat + 06K133073 gasket + WHT004973 round seal x2 (19PP criteria 01)',
rows: [
{ brand: 'Audi (OEM)', part: '06L121111P', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: '06L121111P', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Audi of America Update 19PP, released 2024-11-21, via NHTSA: specific-production 2023-2024 Q3 (390 USA, 63 Canada) where the oil seal inside the thermostat may wear or deform and leak; remedy is replacing the engine temperature regulation actuator N493. Q3 criteria 01 parts: <b>06L121111P thermostat, 06K133073 gasket, WHT004973 round seal quantity 2</b>. Eligibility only if 19PP appears in ELSA on the repair day — <b>this number is campaign-scoped, not automatically every 2019-2024 Q3 or engine code</b>. Audi notes quick-connector O-rings are reusable unless damaged or leaking. Check ELSA/VIN before buying; campaign cars may be dealer work. No verified specific listing yet — grey rows.'
},
{
partId: 'water-pump', make: 'Audi', model: 'Q3', y0: 2023, y1: 2024,
title: 'Water Pump — 2023–2024 Audi Q3 (N493 Thermal System; Pump and Metal Option Held)',
oemBrand: 'Audi (OEM)', oemPart: 'Coolant pump separate from N493 actuator in 19PP — pump OE number HELD',
rows: [
{ brand: 'Audi (OEM)', part: 'Water pump (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: 'Water pump (number held)', price: '—', where: 'eBay', nolisting: true },
],
companion: '19PP repair path places the Q3 under EA888 Generation III cooling, Coolant Pump/Coolant Thermostat, and replaces the <b>N493 actuator</b> — it does not name a Q3 water-pump number, so 06L121111P must not be sold here as a pump. Secondary crosses link many 06L121012-family pumps and one retailer claimed aluminum while a VEMO catalog described synthetic housing with metal impeller for its own broad application; <b>no manufacturer material evidence verified an all-metal US F3 housing</b>. Routes checked: Audi TSB, aggregator crosses, generic retailer, VEMO/Spareto. Metal-over-plastic pick therefore held, not invented — diagnose pump versus actuator versus seals, then ETKA by VIN. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Audi', model: 'Q3', y0: 2019, y1: 2020,
title: 'A/C Refrigerant — 2019–2020 Audi Q3 F3 (R1234yf; Charge by Underhood Label)',
oemBrand: 'Audi / NRF spec', oemPart: 'R1234yf — exact charge and oil quantity HELD to OE label',
rows: [
{ brand: 'Audi / NRF spec', part: 'R1234yf', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi / NRF spec', part: 'R1234yf', price: '—', where: 'eBay', nolisting: true },
],
companion: 'NRF filling chart: Q3 II F3B from 07.2018 uses <b>R1234yf</b>, with Denso, Delphi or Sanden compressor possibilities, and capacity explicitly marked See OE. A dealer compilation suggested a gram charge and compressor-maker oil split, but no Audi chart or underhood label was read, so <b>no charge weight or oil quantity is printed</b>. Identify the fitted compressor maker before adding oil, recover and charge by the label on the car, and never substitute R134a. No verified specific listing yet — grey rows.'
},
{
partId: 'headlight-bulb', make: 'Audi', model: 'Q3', y0: 2019, y1: 2019,
title: 'Headlight Bulb — 2019 Audi Q3 (None: LED Headlights and Taillights Standard)',
oemBrand: 'Audi spec', oemPart: 'No halogen/HID bulb — LED standard, Full LED on Premium Plus/Prestige',
rows: [
{ brand: 'Audi spec', part: 'LED assembly (no bulb)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'LED assembly (no bulb)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'SSP 990893: <b>LED headlights and taillights are standard</b> on the new 2019 Q3; available Full LED headlights on Premium Plus and Prestige add a unique DRL signature. There is no H7, D3S or other replaceable headlight bulb to order for the documented US car, whatever generic bulb finders say. A failed lamp is assembly/module diagnosis by VIN and equipment level — standard LED and Full LED are different designs and no assembly number was primary-verified this pass. No verified specific listing yet — grey rows.'
},
{
partId: 'evap-canister', make: 'Audi', model: 'Q3', y0: 2021, y1: 2022,
title: 'EVAP Canister / Fuel Tank — 2021–2022 Audi Q3 Recall 22V-673 (Inspect First)',
oemBrand: 'Audi (OEM)', oemPart: 'Recall 20DS inspection — canister/tank numbers HELD, dealer remedy',
rows: [
{ brand: 'Audi (OEM)', part: 'Recall inspection (parts held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: 'Recall inspection (parts held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'NHTSA recall 22V-673, Audi 20DS: certain 2021-2022 Q3, 13,004 units, where an internal fuel-tank vent pipe may have been damaged; dealers inspect and replace the charcoal canister and/or fuel tank if necessary. <b>This is a recall-inspection entry, not a parts recommendation:</b> no canister or tank OE number was primary-verified, and buying a canister before the VIN recall check can waste money and mask the tank fault. Run the VIN, follow the dealer remedy, and treat EVAP codes on affected cars in that light first. No verified specific listing yet — grey rows.'
},
// Batch 832: Audi Q3 2025 — built 2026-12-12.
{
partId: 'engine-specs', make: 'Audi', model: 'Q3', engine: '2.0L TFSI 40', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Audi Q3 40 TFSI (2.0L Turbo Four, 184 hp, 221 lb-ft)',
oemBrand: 'Audi spec', oemPart: '2.0L TFSI four-cylinder, 184 hp, 221 lb-ft, 8-speed Tiptronic, quattro',
rows: [
{ brand: 'Audi spec', part: '2.0L TFSI engine, 40 TFSI tune (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '2.0L TFSI engine, 40 TFSI tune (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The base tune of the one engine in this car: a <b>2.0L turbocharged TFSI four rated 184 hp and 221 lb-ft</b>, with the <b>eight-speed Tiptronic and quattro</b> standard. The EPA FuelEconomy.gov listing read this run rates this configuration at <b>22 city / 29 highway / 25 combined mpg</b> with a 398-mile range and the shared 15.9-gallon tank. <b>Lineup disclosure:</b> 2025 model-year reporting read this run says the US retail trim walk was rationalized to the 45 TFSI for 2025, while the EPA still lists this 40 configuration for the 2025 model year — both facts are stated here rather than either tune being deleted; confirm the tune from the VIN and the vehicle data label before ordering tune-specific parts. Service parts in this batch are shared between the tunes unless an entry says otherwise. Grey rows.'
},
{
partId: 'engine-specs', make: 'Audi', model: 'Q3', engine: '2.0L TFSI 45', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Audi Q3 45 TFSI (2.0L Turbo Four, 228 hp, 251 lb-ft — 2025 Figure, See Note)',
oemBrand: 'Audi spec', oemPart: '2.0L TFSI four-cylinder, 228 hp, 251 lb-ft, 8-speed Tiptronic, quattro',
rows: [
{ brand: 'Audi spec', part: '2.0L TFSI engine, 45 TFSI tune (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '2.0L TFSI engine, 45 TFSI tune (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The strong tune: a <b>2.0L turbocharged TFSI four rated 228 hp and 251 lb-ft</b>, compression 9.6:1, with the <b>eight-speed Tiptronic and quattro</b>, 0-60 mph in <b>7.1 seconds</b> and a 130 mph top track speed per the Audi dealer-channel 2025 specification pages read this run. The EPA rates this configuration (Q3 S-Line quattro) at <b>20 city / 28 highway / 23 combined mpg</b>, 366-mile range. <b>Torque conflict, disclosed:</b> this catalog\'s 2019 car prints 258 lb-ft for its 228 hp engine and general sources repeat 258, but every 2025-specific source read this run prints <b>251 lb-ft at 4,500 rpm</b> for the 2025 car — the 2025 figure is headlined here, and the Audi USA hosted spec sheet was not reached this run, so the figure stands on dealer-channel and VIN-level 2025 data. Grey rows.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Audi Q3 (VW 508 00 0W-20 As Printed For This Engine, 5.7 L / 6.0 qt With Filter — Sticker Governs)',
oemBrand: 'Audi spec', oemPart: 'VW 508 00 / 509 00 0W-20 — 5.7 L (6.0 qt) with filter, approximate, grade per underhood sticker',
rows: [
{ brand: 'Audi spec', part: 'Engine oil to the spec on the engine-compartment sticker (each bottle)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine oil to the spec on the engine-compartment sticker (each bottle)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure first: the <b>2025 Owner\'s Manual (printed pp.222-225, read this run) prints NO oil specification and NO capacity</b> — it says to use an oil meeting the standard on the sticker in the front of the engine compartment and points to Audi USA\'s maintenance pages for capacities. The figures headlined stand on this catalog\'s earlier Q3-by-name verification: the live 2019-2020 Q3 entry records <b>VW 508 00 / 509 00 0W-20, 5.7 L (6.0 qt) with filter, approximate</b> for this engine, and the powertrain carries over for 2025. The 2025 book\'s one hard number: in an emergency, at most <b>0.5 qt</b> of a VW 504 00 / ACEA C3 / ACEA C4 / API SP / ILSAC GF-6A oil may be added, one time only. Unlike the Q7, this car HAS a <b>physical dipstick</b> — check warm, on level ground, after about five minutes. Oil consumption may be up to 0.5 qt per 600 miles per the book. Grey rows.'
},
{
partId: 'oil-filter', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Audi Q3 (Audi 06L115562B, MANN HU 6013 z)',
oemBrand: 'Genuine VW/Audi', oemPart: '06L115562B',
rows: [
{ brand: 'Genuine VW/Audi', part: '06L115562B', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07Q635G7Q?tag=redemptionm06-20' },
{ brand: 'Genuine VW/Audi', part: '06L115562B', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 6013 z', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07P9DZS9K?tag=redemptionm06-20' },
{ brand: 'MANN-FILTER', part: 'HU 6013 z', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE element (not a spin-on) — Audi <b>06L115562B</b>. Disclosure: the number stands on this catalog\'s earlier Q3-by-name verification in the live 2019-2024 Q3 entry (maker application data names the Q3 (F3) for this cartridge and its MANN cross <b>HU 6013 z</b>), and the 2.0T carries over unchanged for 2025; the 2025 Owner\'s Manual prints no filter number. <b>Trap:</b> the older spin-on filters from the first-generation Q3 do NOT fit this car. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 Audi Q3 (Audi 5Q0129620B)',
oemBrand: 'Genuine VW/Audi', oemPart: '5Q0129620B',
rows: [
{ brand: 'Genuine VW/Audi', part: '5Q0129620B', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '5Q0129620B', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Flat panel element — Audi <b>5Q0129620B</b>. Disclosure: verified for the Q3 by name in this catalog\'s live 2019-2024 entry (maker and dealer-catalog data name the Q3 (F3) 2.0T for this element), and the airbox carries over for 2025; the 2025 Owner\'s Manual prints no filter number. The 5Q0 prefix is correct for this car — it is a shared transverse-platform element, not a misprint for a 4M0 or 83A number. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 Audi Q3 (Audi 5Q0819644)',
oemBrand: 'Genuine VW/Audi', oemPart: '5Q0819644',
rows: [
{ brand: 'Genuine VW/Audi', part: '5Q0819644', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '5Q0819644', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cabin element — Audi family <b>5Q0819644</b>. Disclosure: verified for the Q3 by name in this catalog\'s live 2019-2024 entry (maker application data names the Q3 (F3) for this cabin family), and the HVAC housing carries over for 2025. Plain and activated-carbon versions exist under this family — match the version fitted. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'Q3', engine: '2.0L TFSI 40', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Audi Q3 40 TFSI (Set of 4 — Plug Number HELD, Order by VIN)',
oemBrand: 'Audi spec', oemPart: 'Set of 4 — plug number HELD for 2025, order by VIN',
rows: [
{ brand: 'Audi spec', part: 'Spark plug set of 4 (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Spark plug set of 4 (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly, exactly as this catalog already held it:</b> the only Q3 plug verification in this catalog (06K905601L, live 2019-2021 entry) covers the early cars, and the batch 123 build note records that 2022-2024 US Q3 plugs were HELD on conflicting aggregator crosses with no Q3-by-name primary source. No primary source read this run names a plug for the 2025 car and the 2025 Owner\'s Manual prints no plug number, so that number is <b>NOT carried forward to 2025</b>. Set of 4. Order by VIN and match the number on a plug removed from the car. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'Q3', engine: '2.0L TFSI 45', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Audi Q3 45 TFSI (Set of 4 — Plug Number HELD, Order by VIN)',
oemBrand: 'Audi spec', oemPart: 'Set of 4 — plug number HELD for 2025, order by VIN',
rows: [
{ brand: 'Audi spec', part: 'Spark plug set of 4 (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Spark plug set of 4 (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> the 45 TFSI is a different tune of the same engine, and a plug verified for an early car or for the 40 tune is not asserted for this tune in 2025. This catalog held the 2022-2024 US Q3 plugs for lack of a Q3-by-name primary source, nothing read this run supplies one for 2025, and the 2025 Owner\'s Manual prints no plug number — so <b>no plug number is headlined</b>. Set of 4. Order by VIN and match the number on a plug removed from the car. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Coolant / Antifreeze — 2025 Audi Q3 (G12evo, TL 774 L — Premix Jug G12E0501GRTU)',
oemBrand: 'Genuine VW/Audi', oemPart: 'G12E0501GRTU (G12evo premix, TL 774 L)',
rows: [
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0GZ4XNX32?tag=redemptionm06-20' },
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU', price: '—', where: 'eBay', nolisting: true }
],
companion: 'First-hand 2025 confirmation: the <b>2025 Owner\'s Manual Cooling system section (read this run)</b> names the coolant additive for this car — <b>G12evo (TL 774 L)</b>, mixed with distilled water only; the printed mixture table gives <b>min 40 / max 45 percent in warm regions and min 50 / max 55 percent in cold regions</b>, and if G12evo is unavailable in an emergency the book says use distilled water only and add NO other additive. This jug is the genuine G12evo coolant, <b>50/50 premixed</b> (the jug number stands on this catalog\'s live 2019-2024 Q3 verification): pour it in straight, no water to add. Level must sit between the expansion-tank markings with the engine cold; never add coolant to an empty tank. <b>Never</b> orange Dex-Cool and never green universal coolant. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 Audi Q3 (VW 501 14, DOT 4 LV Class 6 — Bottle B 000750M3)',
oemBrand: 'Genuine VW/Audi', oemPart: 'B 000750M3 (VW 501 14)',
rows: [
{ brand: 'Genuine VW/Audi', part: 'B 000750M3', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'B 000750M3', price: '—', where: 'eBay', nolisting: true }
],
companion: 'First-hand 2025 confirmation: the <b>2025 Owner\'s Manual Brake fluid section (read this run)</b> states the brake fluid <b>must meet the standard VW 501 14</b>, and if that fluid is not available an equivalent meeting <b>FMVSS 116 DOT 4, Class 6</b> may be used — that is DOT 4 Low-Viscosity (ISO 4925 Class 6); plain non-LV DOT 4 does NOT meet it. Genuine 1-litre bottle <b>B 000750M3</b> (number stands on this catalog\'s live 2019-2024 Q3 verification). The book sends the change interval to the dealer / Warranty and Maintenance booklet — no interval is headlined here from the owner book alone. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Transmission Fluid — 2025 Audi Q3 (8-Speed Tiptronic 09P, NOT a DSG — Fluid Number HELD, Order by VIN)',
oemBrand: 'Audi spec', oemPart: '09P 8-speed torque-converter automatic — ATF number HELD, confirm by VIN',
rows: [
{ brand: 'Audi spec', part: 'Tiptronic ATF (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Tiptronic ATF (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Every 2025 Q3 runs the <b>eight-speed Tiptronic torque-converter automatic</b> with quattro — there is NO S tronic dual-clutch in the US Q3, so no S tronic fluid or dual-clutch interval from the smaller Audis applies here. Disclosure: the gearbox identification (09P / AQ450) stands on this catalog\'s live 2019-2020 Q3-by-name verification, which already <b>held the ATF number</b>, and no source read this run pins a fluid number for the 2025 car — so <b>no number is headlined</b>. Any fluid service is a fill-for-level procedure done with VIN-specified fluid at the specified temperature. Grey rows are placeholders only.'
},
{
partId: 'differential-fluid', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'AWD Clutch / Differential Fluid — 2025 Audi Q3 quattro (Fluid Number HELD, Order by VIN)',
oemBrand: 'Audi spec', oemPart: 'Electro-hydraulic rear coupling (AWD clutch) fluid — OE number HELD',
rows: [
{ brand: 'Audi spec', part: 'AWD clutch fluid (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'AWD clutch fluid (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly, as the live catalog already held it:</b> the live 2019-2020 Q3 entry verifies the system (an electro-hydraulic rear coupling that engages the rear axle on demand) and a <b>3-year service interval</b> for its fluid, with the OE fluid number itself held. The 2025 Owner\'s Manual prints no driveline fluid number, and no 2025-by-name source read this run pins one, so <b>no number is carried forward</b>. This coupling fluid is NOT the rear final-drive gear oil — the two are separate fluids in separate units (see the rear differential entry). Order by VIN. Grey rows are placeholders only.'
},
{
partId: 'rear-differential-fluid', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Rear Differential Fluid — 2025 Audi Q3 quattro (Separate From the AWD Clutch — Spec, Number and Capacity HELD)',
oemBrand: 'Audi spec', oemPart: 'Rear final-drive gear oil — spec, number and capacity HELD',
rows: [
{ brand: 'Audi spec', part: 'Rear final-drive gear oil (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Rear final-drive gear oil (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly, exactly as the live 2019 Q3 entry held it:</b> the rear final drive is a separate unit from the AWD clutch coupling and takes its own gear oil, and neither the live verification nor any source read this run pins its specification, OE number or capacity for this car. The 2025 Owner\'s Manual prints no driveline fluid figures. <b>Do not</b> fill the final drive with coupling fluid, ATF or a generic gear oil on a guess — confirm the specification by VIN before draining anything. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Audi', model: 'Q3', engine: '2.0L TFSI 40', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Audi Q3 40 TFSI (Unleaded, Minimum 87 AKI, Premium 91 AKI Recommended for Rated Output — EPA 22 City / 29 Hwy / 25 Combined)',
oemBrand: 'Audi spec', oemPart: 'Unleaded gasoline, min 87 AKI — premium 91 AKI recommended for rated output, E15 maximum',
rows: [
{ brand: 'Audi spec', part: 'Unleaded gasoline (grade per filler-door label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Unleaded gasoline (grade per filler-door label)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'First-hand 2025 wording: the <b>2025 Owner\'s Manual Fuel section (printed p.215, read this run)</b> states the correct grade is on the <b>inside of the fuel filler door</b>, prints the Regular heading at <b>minimum 87 AKI / 91 RON</b>, and adds that <b>Audi recommends premium gasoline with minimum 91 AKI / 95 RON to achieve the rated horsepower and torque</b>; ethanol up to <b>15 percent (E15)</b> may be used and E30-E100 must not be used. The EPA rates this configuration at <b>22 city / 29 highway / 25 combined mpg</b>. <b>Label conflict flagged:</b> spec tables disagree on whether this car is labelled Regular or Premium — the filler door on your car is the final word, exactly as the book says. Grey rows.'
},
{
partId: 'fuel', make: 'Audi', model: 'Q3', engine: '2.0L TFSI 45', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Audi Q3 45 TFSI (Unleaded, Minimum 87 AKI, Premium 91 AKI Recommended for Rated Output — EPA 20 City / 28 Hwy / 23 Combined)',
oemBrand: 'Audi spec', oemPart: 'Unleaded gasoline, min 87 AKI — premium 91 AKI recommended for rated output, E15 maximum',
rows: [
{ brand: 'Audi spec', part: 'Unleaded gasoline (grade per filler-door label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Unleaded gasoline (grade per filler-door label)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Same first-hand 2025 fuel wording as the 40 car: the <b>2025 Owner\'s Manual (printed p.215)</b> puts the grade on the <b>filler-door label</b>, minimum <b>87 AKI</b>, with <b>premium 91 AKI recommended to achieve the rated horsepower and torque</b> — on the 228 hp tune that recommendation is the difference between rated output and reduced output, and E15 is the maximum ethanol content. The EPA rates this configuration (Q3 S-Line quattro) at <b>20 city / 28 highway / 23 combined mpg</b> with a 366-mile range. Unleaded only — one fill of leaded fuel permanently damages the catalytic converter per the book. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 Audi Q3 (15.9 gal / 60 L)',
oemBrand: 'Audi spec', oemPart: 'Fuel tank — 15.9 gal (60 L)',
rows: [
{ brand: 'Audi spec', part: 'Fuel tank (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Fuel tank (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Two primary sources agree exactly: the <b>2025 Owner\'s Manual Technical data (printed p.281, read this run)</b> lists the fuel tank at <b>15.9 gal (60 L)</b>, and the <b>EPA lists 15.9 gallons</b> for both 2025 configurations (the range arithmetic checks: 15.9 gal at 25 combined is the 398-mile figure, and at 23 combined the 366-mile figure). No conflict to disclose on this item. A replacement tank is ordered by VIN regardless. Grey rows.'
},
{
partId: 'fuel-filter', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Fuel Filter — 2025 Audi Q3 (No Separate Service Filter — Integrated Lifetime Filter in the Fuel Delivery Module)',
oemBrand: 'Audi spec', oemPart: 'No separate service filter — integrated lifetime filter in fuel delivery module',
rows: [
{ brand: 'Audi spec', part: 'Fuel delivery module (by VIN, only on failure)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Fuel delivery module (by VIN, only on failure)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'There is <b>no fuel filter to buy or schedule</b> for this car: disclosure — this stands on this catalog\'s live 2019 Q3-by-name verification, which records the filter as an <b>integrated lifetime element inside the fuel delivery module</b> with no periodic replacement, and the design carries over for 2025; the 2025 Owner\'s Manual lists no fuel-filter service. A fuel-delivery fault is a module diagnosis, ordered by VIN — do not let a parts counter sell you an inline filter for this car. Grey rows.'
},
{
partId: 'tire', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Tires / Wheels — 2025 Audi Q3 (215/65R17, 235/55R18, 235/50R19, 255/45R19, 255/40R20 — 33 psi Normal Load, 38 psi Max Load, No Run-Flats)',
oemBrand: 'Audi spec', oemPart: 'Tires per the 2025 manual pressure table — wheel/rim part number HELD',
rows: [
{ brand: 'Audi spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'First-hand 2025 figures: the <b>2025 Owner\'s Manual tire pressure table (read this run)</b> lists <b>235/55 R18 100H, 235/50 R19 99H, 215/65 R17 99H, 255/45 R19 104Y, 255/40 R20 101Y and 255/45 R19 104V</b> — the same sizes this catalog verified for the 2020 car — at <b>33 psi front and rear at normal load (up to 3 people)</b> for every size except the 17-inch, which is <b>38 psi</b>, and <b>38 psi front and rear at maximum load</b> for all sizes. The <b>B-pillar label governs</b> if it differs. Two book warnings that matter: <b>do NOT use run-flat tires on this vehicle</b>, and on a quattro car all four tires must be the same brand, construction and tread pattern. <b>Held:</b> every wheel/rim part number — order rims by VIN. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Wheel Bolts — 2025 Audi Q3 (Bolts, Not Lug Nuts — Tighten to 100 ft-lb / 140 Nm)',
oemBrand: 'Audi spec', oemPart: 'Wheel bolts, clean and free of grease — 100 ft lbs (140 Nm)',
rows: [
{ brand: 'Audi spec', part: 'Wheel bolts (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Wheel bolts (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'First-hand 2025 confirmation: the <b>2025 Owner\'s Manual, Changing a tire / Finishing (printed p.264, read this run)</b> states <b>the wheel bolts must be tightened to 100 ft lbs (140 Nm)</b>, tightened in a diagonal pattern and checked as soon as possible with a torque wrench; the Wheels section adds that the bolts and hub threads must be <b>clean, free of grease, and loosen/tighten easily</b>, and that only bolts fitting the rim may be used. <b>Trap:</b> the Q7\'s 160 Nm figure (batch 828) is a DIFFERENT car\'s number — never carry it across; and these are bolts, not lug nuts, despite the partId name. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Tire Pressure Monitoring — 2025 Audi Q3 (Indirect, ABS-Based — No In-Wheel Sensors to Buy)',
oemBrand: 'Audi spec', oemPart: 'Second-generation indirect TPMS via ABS — no in-wheel pressure sensors',
rows: [
{ brand: 'Audi spec', part: 'No TPMS sensor exists for this car (indirect system)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'No TPMS sensor exists for this car (indirect system)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'First-hand 2025 confirmation: the <b>2025 Owner\'s Manual Tire pressure monitoring system section (printed p.252, read this run)</b> states that <b>using the ABS sensors, the system compares the tire tread circumference and vibration characteristics</b> of the individual tires — this is an <b>indirect</b> system and there are <b>no pressure sensors in the wheels to replace or program</b>, exactly as this catalog verified for the 2019-2020 car. After any pressure change or tire change, correct all four pressures cold and <b>store them again</b> in the MMI (VEHICLE &gt; Settings &amp; Service &gt; Tire pressure monitoring &gt; Store tire pressure) — an unstored change is the commonest cause of a false warning. Grey rows are placeholders only.'
},
{
partId: 'spare-tire', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Spare Tire — 2025 Audi Q3 (Space-Saving Spare — Exact Size HELD, Check the Well)',
oemBrand: 'Audi spec', oemPart: 'Space-saving spare, tool kit and jack — exact size HELD',
rows: [
{ brand: 'Audi spec', part: 'Space-saving spare wheel and tire (by size in the well)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Space-saving spare wheel and tire (by size in the well)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: the space-saving spare fitment stands on this catalog\'s live 2019 Q3-by-name verification (space-saving spare, tool kit and jack standard, exact size already held there), and the 2025 Owner\'s Manual (read this run) covers the compact spare in its tire-changing procedure and warns that the MIL may appear when driving on it. The <b>exact spare size stays HELD</b> — no source read this run prints it for the 2025 car, so read the size off the spare in the well before ordering a replacement. A compact spare is temporary: same circumference class only in an emergency on a quattro car, and replace it with a regular tire as soon as possible per the book. Torque its bolts to 140 Nm (see the wheel-bolt entry). Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: '12V Battery — 2025 Audi Q3 (TL 825 06 / VW 7 50 73 Standard, Adaptation Required — Group / OE Number HELD)',
oemBrand: 'Audi spec', oemPart: '12 volt vehicle battery to TL 825 06 and VW 7 50 73 — group size and OE number HELD, match the fitted battery',
rows: [
{ brand: 'Audi spec', part: '12V battery (by label on the battery fitted)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '12V battery (by label on the battery fitted)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'First-hand 2025 standards: the <b>2025 Owner\'s Manual Battery section (read this run)</b> states a replacement 12 volt lead-acid battery must be maintenance-free and <b>conform to TL 825 06 and VW 7 50 73 (October 2014 or newer)</b>, that <b>multiple batteries with different technologies may be installed</b> (vehicle battery plus an auxiliary battery), that an <b>adaptation must be performed</b> when the battery is replaced, and that charging and jump starting happen ONLY at the <b>engine-compartment connections, never directly on the battery</b>. <b>Held, exactly as the live 2019 entry held it:</b> group size and OE number (that entry\'s 72 Ah note stands on a service-training source, not a fitment catalog). Match the label on the battery fitted and have the replacement adapted to the car. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Key Fob Battery — 2025 Audi Q3 (CR 2032, + Facing Up — Pry the Cover Off With a Coin)',
oemBrand: 'Audi spec', oemPart: 'CR 2032 (3 V cell)',
rows: [
{ brand: 'Audi spec', part: 'CR 2032 key fob cell (each)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'CR 2032 key fob cell (each)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'First-hand 2025 confirmation: the <b>2025 Owner\'s Manual Keys section (read this run)</b> states <b>the replacement battery in the vehicle key must meet the same specifications as the original battery (battery type CR 2032)</b>. Procedure from the same section: <b>pry the cover off of the key using a coin</b>, insert the new battery with the <b>+ facing up</b>, and press the cover back on until it clicks into place. <b>Trap:</b> this pry-with-a-coin procedure is the opposite of the Q7 book\'s do-not-pry wording (batch 828) — follow the book for the car in your hand. No programming is needed after the swap; if the remote still does not work, synchronize the key per the book. Grey rows.'
},
{
partId: 'front-brake-pads', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Front Brake Pads — 2025 Audi Q3 (TRW C60 Caliper, 340 mm Disc — Pad Number HELD, Match the Old Pad)',
oemBrand: 'Audi spec', oemPart: 'Front brake pads for TRW C60 / 340 mm — number HELD, order by VIN / PR code',
rows: [
{ brand: 'Audi spec', part: 'Front brake pads (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Front brake pads (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly, as this catalog already held it:</b> the live 2019 Q3 entry verifies the hardware this pad must fit — a <b>TRW C60 single-piston caliper on a 340 x 30 mm disc</b>, with wear indicators — and held the OE and maker pad numbers pending the brake PR code; no primary source read this run names a 2025 pad set, so <b>no pad number is published</b>. Match the old pad\'s shape exactly and order by VIN or brake PR code. New pads need the book\'s break-in care (the 2025 manual covers new brake pads under Brakes). Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 Audi Q3 (Electric Parking Brake, 310 mm Disc — Pad Number HELD, Match the Old Pad)',
oemBrand: 'Audi spec', oemPart: 'Rear brake pads for Continental FNc-M42 EPB / 310 mm — number HELD, order by VIN / PR code',
rows: [
{ brand: 'Audi spec', part: 'Rear brake pads (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Rear brake pads (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly, as this catalog already held it:</b> the live 2019 Q3 entry verifies the rear hardware — a <b>Continental FNc-M42 caliper with electromechanical parking brake on a 310 x 22 mm disc</b> — and held the pad numbers pending the PR code; nothing read this run names a 2025 rear pad set, so <b>no number is published</b>. The parking brake is electromechanical (2025 manual, Brakes section): the rear calipers must be retracted with a scan tool / service mode, never forced with a clamp. Match the old pad\'s shape and order by VIN or brake PR code. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Front Brake Rotors — 2025 Audi Q3 (340 x 30 mm, TRW C60 — OE Number HELD, Measure)',
oemBrand: 'Audi spec', oemPart: 'Front rotor 340 mm diameter x 30 mm thick, TRW C60 — OE/PR number HELD',
rows: [
{ brand: 'Audi spec', part: 'Front brake rotors (by VIN / measured size)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Front brake rotors (by VIN / measured size)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: the size stands on this catalog\'s live 2019 Q3 North America verification — <b>340 mm diameter x 30 mm thick, TRW C60 single-piston caliper</b> — with the OE/PR number already held there; the brake hardware carries over for 2025 and no source read this run changes it, but the number itself stays <b>HELD</b>. <b>Measure the rotor diameter across the face with the wheel off, confirm thickness, and order by VIN or PR code</b> rather than trusting a listing\'s year range. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 Audi Q3 (310 x 22 mm, EPB — OE Number HELD, Measure)',
oemBrand: 'Audi spec', oemPart: 'Rear rotor 310 mm x 22 mm, Continental FNc-M42 EPB — OE/PR number HELD',
rows: [
{ brand: 'Audi spec', part: 'Rear brake rotors (by VIN / measured size)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Rear brake rotors (by VIN / measured size)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: the size stands on this catalog\'s live 2019 Q3 North America verification — <b>310 mm x 22 mm vented rear with the Continental FNc-M42 electromechanical-parking-brake caliper</b> — with the OE/PR number already held there; it carries over for 2025 on that disclosed basis and the number stays <b>HELD</b>. Measure the disc fitted and order by VIN or PR code. Rear work needs the EPB service mode (see the rear pads entry). Grey rows are placeholders only.'
},
{
partId: 'brake-master-cylinder', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Brake Master Cylinder — 2025 Audi Q3 (Aluminum Tandem, 25.4 mm Bore — OE Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Aluminum tandem master cylinder, 1.0 in (25.4 mm) bore — OE number HELD',
rows: [
{ brand: 'Audi spec', part: 'Brake master cylinder (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Brake master cylinder (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: the description stands on this catalog\'s live 2019 Q3 verification — an <b>aluminum tandem master cylinder with a 25.4 mm (1.0 in) bore</b>, its OE number already held there — and carries over for 2025 on that basis; no source read this run names a 2025 number, so the number stays <b>HELD</b>. A master cylinder is a by-VIN part: match the reservoir, ports and booster interface on the unit removed before ordering. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Thermostat / N493 Actuator — 2025 Audi Q3 (Number HELD for 2025 — the 2023-2024 19PP Answer Is NOT Extended)',
oemBrand: 'Audi spec', oemPart: 'Thermostat / thermal-management actuator — number HELD for 2025, order by VIN',
rows: [
{ brand: 'Audi spec', part: 'Thermostat / actuator (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Thermostat / actuator (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly, and the trap is named:</b> this catalog\'s live thermostat entry verifies <b>06L121111P</b> (with its gasket and seals) for <b>2023-2024 Q3 cars meeting the 19PP criteria ONLY</b> — a scoped verification, not a range-wide one. No source read this run confirms that the 2025 car meets the same criteria or takes the same actuator, and the 2025 Owner\'s Manual prints no thermostat number, so the number is <b>NOT headlined for 2025</b>. Confirm the thermal-system criteria and part by VIN before ordering; a coolant leak at the front of this engine family is a module diagnosis (actuator, pump, seals), not a guess at one part. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Water Pump — 2025 Audi Q3 (Pump OE Number HELD, Order by VIN)',
oemBrand: 'Audi spec', oemPart: 'Coolant pump — OE number HELD, order by VIN',
rows: [
{ brand: 'Audi spec', part: 'Water pump (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Water pump (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly, as the live catalog already held it:</b> the live 2023-2024 Q3 entry records that in the 19PP thermal system the coolant pump is <b>separate from the N493 actuator</b> and held the pump OE number; nothing read this run names a pump for the 2025 car, so <b>no number is published</b>. On this engine family the pump and thermostat/actuator area is the known coolant-leak zone — diagnose which component is leaking, replace the seals the job disturbs, and refill with G12evo coolant (see the coolant entry) using a vacuum fill to avoid air pockets. Order by VIN. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 Audi Q3 (Type and Charge on the Engine-Compartment Sticker — HELD)',
oemBrand: 'Audi spec', oemPart: 'Refrigerant type/charge HELD (sticker governs)',
rows: [
{ brand: 'Audi spec', part: 'A/C refrigerant (by underhood sticker)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'A/C refrigerant (by underhood sticker)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The <b>2025 Owner\'s Manual (Fluids in the A/C system, printed p.90, read this run)</b> does NOT print a refrigerant type or charge for this car: the <b>sticker in the engine compartment provides the type and amount</b> of refrigerant and refrigerant oil, the book warns the <b>refrigerant is flammable</b> and that the system must only be serviced by qualified technicians, and the evaporator note (replacements must comply with SAE J2842 HFO-1234yf and R744) tells you the era, not your car\'s fill. Disclosure: this catalog\'s live 2019-2020 F3 entry records R1234yf for the early cars with the charge held to the OE label — that type is <b>not re-headlined for 2025</b> on the strength of the early cars alone. Read the sticker before any A/C work; this is a recover-and-charge-by-weight job, not a top-off can. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Headlights — 2025 Audi Q3 (LED — No Replaceable Bulb, Assembly by VIN, Number HELD)',
oemBrand: 'Audi spec', oemPart: 'LED headlights — no bulb number, assembly by VIN (HELD)',
rows: [
{ brand: 'Audi spec', part: 'Headlight assembly (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Headlight assembly (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: this stands on this catalog\'s live 2019 Q3 verification — <b>LED headlights and taillights standard</b> (full LED on the higher trims) with <b>no halogen or HID bulb to order</b> — and the 2025 car carries the same LED arrangement; the 2025 Owner\'s Manual\'s bulb section covers only the bulbs the car actually has replaceable. A failed headlight is an <b>assembly, ordered by VIN</b> (assembly number HELD — no primary source read this run pins it, and trim-level lamp internals differ). Do not let a bulb finder sell you a capsule bulb for this car. Grey rows are placeholders only.'
},
{
partId: 'power-steering-fluid', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Power Steering Fluid — 2025 Audi Q3 (None: Electromechanical Power Steering)',
oemBrand: 'Audi spec', oemPart: 'No hydraulic fluid — electromechanical power steering',
rows: [
{ brand: 'Audi spec', part: 'No power steering fluid exists for this car', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'No power steering fluid exists for this car', price: '—', where: 'eBay', nolisting: true }
],
companion: 'There is <b>no power steering fluid to buy, check or top up</b> on this car: the steering is <b>electromechanical</b>, exactly as this catalog verified for the 2019 Q3, and the 2025 Owner\'s Manual Steering section (read this run) describes the electric system with no fluid reservoir or fluid check. A steering-feel or assistance fault on this car is an electrical / rack diagnosis, not a fluid problem. Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Windshield Washer Fluid — 2025 Audi Q3 (System Capacity 5.0 qt / 4.8 L — Fluid Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Windshield/headlamp washer system 5.0 qt (4.8 L) — fluid number HELD',
rows: [
{ brand: 'Audi spec', part: 'Windshield washer fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Windshield washer fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'First-hand 2025 figure: the <b>2025 Owner\'s Manual Technical data (printed p.281, read this run)</b> lists the <b>windshield/headlamp washer system at 5.0 qt (4.8 L)</b>. Washer fluid only in the washer reservoir — never coolant additive or antifreeze. <b>Held:</b> the genuine fluid number — no source read this run pins one for this car, and ordinary winter-grade washer fluid is the service fill. Grey rows.'
},
{
partId: 'serpentine-belt', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Drive Belts / Timing — 2025 Audi Q3 (Timing Chain, No Scheduled Interval — Belt Numbers HELD)',
oemBrand: 'Audi spec', oemPart: 'Timing chain drive (no scheduled replacement) — accessory belt numbers HELD',
rows: [
{ brand: 'Audi spec', part: 'Drive belt / timing parts (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Drive belt / timing parts (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The 2.0L TFSI in both tunes is a <b>timing-chain</b> engine — there is no timing belt on this car and no scheduled chain replacement interval is published in the sources read this run (chain work is diagnosis-led, ordered by VIN and engine code). <b>Held:</b> every accessory/serpentine belt number — no primary source read this run names a 2025 belt, and no belt figure is carried across from another Audi model. Inspect the belt, tensioner and idlers by condition. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Wiper Blades — 2025 Audi Q3 (Blade Sizes HELD, Order by VIN)',
oemBrand: 'Audi spec', oemPart: 'Wiper blades — sizes HELD, order by VIN',
rows: [
{ brand: 'Audi spec', part: 'Wiper blade set (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Wiper blade set (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2025 Owner\'s Manual Vision / Windshield wipers section (read this run) covers wiper operation and service position but prints no blade length or number, and no primary source read this run verifies sizes for the 2025 car, so sizes stay <b>HELD</b> rather than copied from a retailer fitment chart — measure the blades fitted (front pair and the rear blade) or order by VIN. Grey rows are placeholders only.'
},
{
partId: 'fuses-relays', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Fuses and Relays — 2025 Audi Q3 (Ratings by Fuse-Box Diagram — No Universal Rating Published)',
oemBrand: 'Audi spec', oemPart: 'Fuses — rating per the fuse-box diagram for the car',
rows: [
{ brand: 'Audi spec', part: 'Fuse assortment (rating per fuse-box diagram)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Fuse assortment (rating per fuse-box diagram)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2025 Owner\'s Manual has a dedicated Fuses section (printed p.270 in the contents, read this run), but the fuse assignments and ratings for the individual car could not be verified as a publishable universal table this run, so <b>no fuse rating or location is published here</b>. Replace a fuse only with the rating printed on the fuse-box diagram / assignment for the actual car, and treat a repeatedly blowing fuse as a fault to diagnose, not a rating to increase. Grey rows are placeholders only.'
},
// Batch 1010: Audi Q3 2026 first layer — built 2026-12-14.
{
partId: 'engine-specs', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Audi Q3 S line quattro (2.0L Turbo Four, 255 hp, 273 lb-ft, 7-Speed S tronic)',
oemBrand: 'Audi spec', oemPart: '2.0L TFSI four-cylinder, 255 hp, 273 lb-ft, 7-speed S tronic, quattro',
rows: [
{ brand: 'Audi spec', part: '2.0L TFSI four-cylinder, 255 hp, 273 lb-ft, 7-speed S tronic, quattro', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '2.0L TFSI four-cylinder, 255 hp, 273 lb-ft, 7-speed S tronic, quattro', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi Q3 inventory vehicle pages (Audi USA, read first-hand this run): engine type <b>I-4 DOHC / 16V / Direct Injection / Turbocharged</b>, displacement <b>1984 cc</b>, max output <b>255 hp</b>, max torque <b>273 lb-ft</b>, top speed <b>130 mph</b>, acceleration 0-100 km/h <b>5.5 seconds</b>, EPA-estimated <b>22 city / 29 highway / 25 combined mpg</b>, and the car is listed as <b>TFSI quattro S tronic</b> in a single <b>S line quattro</b> configuration with a <b>7-speed automatic S tronic</b>. <b>Generation trap:</b> this is the all-new third-generation car — the 2025 car\'s 40 TFSI (184 hp) and 45 TFSI (228 hp) tunes, and its eight-speed Tiptronic, do NOT describe this car and no 2025 figure is carried forward as 2026 verification. Grey rows, reference entry.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Audi Q3 (2026 Grade and Capacity HELD — Sticker Governs)',
oemBrand: 'Audi spec', oemPart: 'Engine oil — 2026 VW standard and capacity HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Engine oil — 2026 VW standard and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine oil — 2026 VW standard and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 oil standard, viscosity or capacity for this all-new car, so none is printed. The 2025 layer\'s VW 508 00 0W-20 and 5.7 L figures stood on a prior-generation carryover that does NOT exist for 2026 — they are pointed at, not stretched. Use only an oil meeting the standard on the sticker in the front of the engine compartment of the actual car, and take capacity from Audi USA maintenance information for the VIN. Verified context (audiusa.com 2026 Audi Q3 inventory vehicle pages (Audi USA, read first-hand this run)): Audi Signature Care covers scheduled maintenance for model year 2026 vehicles for 3 years or 30,000 miles. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Audi Q3 (2026 Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Oil filter (each, by VIN) — 2026 number HELD',
rows: [
{ brand: 'Audi spec', part: 'Oil filter (each, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Oil filter (each, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints a 2026 oil filter number, so none is printed. This catalog verifies Audi 06L115562B for the prior-generation Q3 at earlier scopes only — that number is NOT carried forward to the all-new 2026 car: confirm by VIN before ordering, and match the element removed. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Audi Q3 (2026 Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Engine air filter (each, by VIN) — 2026 number HELD',
rows: [
{ brand: 'Audi spec', part: 'Engine air filter (each, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine air filter (each, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 element number, so none is printed. The prior-generation element 5Q0129620B verified for the earlier Q3 is NOT carried forward — the 2026 car is a new generation with a new airbox until a primary source proves otherwise. Confirm by VIN or by matching the element removed. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Audi Q3 (2026 Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Cabin air filter (each, by VIN) — 2026 number HELD',
rows: [
{ brand: 'Audi spec', part: 'Cabin air filter (each, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Cabin air filter (each, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 cabin element number, so none is printed. The prior-generation 5Q0819644 family is NOT carried forward to the all-new car. Confirm by VIN or by matching the filter removed, including whether the fitted version is plain or activated carbon. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Audi Q3 (Set of 4; 2026 Number and Gap HELD)',
oemBrand: 'Audi spec', oemPart: 'Spark plugs, set of 4 — 2026 number and gap HELD',
rows: [
{ brand: 'Audi spec', part: 'Spark plugs, set of 4 — 2026 number and gap HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Spark plugs, set of 4 — 2026 number and gap HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run names a plug, gap or interval for the 2026 car, so none is printed. This catalog already held US Q3 plugs for 2022-2024 and for 2025 for lack of a Q3-by-name primary source — that hold continues, it is not cured by the new generation. Job quantity <b>set of 4</b>, never a single headline. Order by VIN and match the number on a plug removed. Counterfeit iridium plugs are judged on seller and listing evidence, never price alone. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Coolant — 2026 Audi Q3 (2026 Additive and Capacity HELD)',
oemBrand: 'Audi spec', oemPart: 'Coolant — 2026 additive standard and capacity HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Coolant — 2026 additive standard and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Coolant — 2026 additive standard and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 coolant additive standard or system capacity, so neither is printed. The G12evo (TL 774 L) verification in this catalog belongs to the prior-generation car and is NOT carried forward to the all-new 2026 car on resemblance. Top up only with the additive named for the actual car and check the level cold between the expansion-tank markings. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Audi Q3 (2026 Standard and Bottle Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Brake fluid — 2026 standard and number HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Brake fluid — 2026 standard and number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Brake fluid — 2026 standard and number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 brake fluid standard or a bottle number, so neither is printed. The VW 501 14 / B 000750M3 verification in this catalog belongs to the prior-generation car and is NOT carried forward. Use only the fluid standard specified for the actual car by VIN, from a sealed container. Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Audi Q3 (7-Speed S tronic Dual-Clutch Verified; Fluid Number HELD)',
oemBrand: 'Audi spec', oemPart: '7-speed S tronic dual-clutch — ATF/fluid number HELD, confirm by VIN',
rows: [
{ brand: 'Audi spec', part: '7-speed S tronic dual-clutch — ATF/fluid number HELD, confirm by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '7-speed S tronic dual-clutch — ATF/fluid number HELD, confirm by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi Q3 inventory vehicle pages (Audi USA, read first-hand this run): the 2026 car is <b>TFSI quattro S tronic</b> with a <b>7-speed automatic S tronic</b>. <b>Generation trap, the biggest one on this car:</b> the prior-generation US Q3 used an eight-speed Tiptronic torque-converter automatic and this catalog correctly warned there was no S tronic in that car — the reverse is true for 2026, so no Tiptronic fluid, procedure or interval from the old car applies here. No Audi primary source read this run pins the S tronic fluid number, so it is HELD by VIN. Grey rows.'
},
{
partId: 'differential-fluid', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'AWD Clutch / Differential Fluid — 2026 Audi Q3 quattro (2026 Number and Interval HELD)',
oemBrand: 'Audi spec', oemPart: 'AWD coupling fluid — 2026 number and interval HELD',
rows: [
{ brand: 'Audi spec', part: 'AWD coupling fluid — 2026 number and interval HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'AWD coupling fluid — 2026 number and interval HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> quattro is standard on the 2026 car (audiusa.com 2026 Audi Q3 inventory vehicle pages (Audi USA, read first-hand this run)), but no Audi primary source read this run pins the AWD coupling fluid number or a service interval for the new generation, so neither is printed and the prior-generation 3-year interval note is NOT carried forward. This coupling fluid is NOT the rear final-drive gear oil. Order by VIN. Grey rows are placeholders only.'
},
{
partId: 'rear-differential-fluid', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Rear Differential Fluid — 2026 Audi Q3 quattro (Spec, Number and Capacity HELD)',
oemBrand: 'Audi spec', oemPart: 'Rear final-drive gear oil — spec, number and capacity HELD',
rows: [
{ brand: 'Audi spec', part: 'Rear final-drive gear oil — spec, number and capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Rear final-drive gear oil — spec, number and capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> the rear final drive is a separate unit from the AWD coupling and takes its own gear oil, and no Audi primary source read this run pins its specification, number or capacity for 2026, so none is printed. Do not fill it with coupling fluid, transmission fluid or a generic gear oil on a guess — confirm by VIN before draining anything. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Audi Q3 (Regular / Unleaded Verified on Audi USA; EPA 22 City / 29 Highway / 25 Combined)',
oemBrand: 'Audi spec', oemPart: 'Regular unleaded gasoline — grade label on the filler door governs',
rows: [
{ brand: 'Audi spec', part: 'Regular unleaded gasoline — grade label on the filler door governs', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Regular unleaded gasoline — grade label on the filler door governs', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi Q3 inventory vehicle pages (Audi USA, read first-hand this run): fuel consumption is listed as <b>Fuel, Regular/Unleaded</b> with <b>EPA-estimated 22 city / 29 highway / 25 combined mpg</b> — the 2026 car is EPA-rated on regular, a change from the prior-generation layer where premium was recommended for rated output, so do not copy the old premium wording onto this car. The filler-door label on the actual car is still the final word on grade, and unleaded only. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Fuel Tank — 2026 Audi Q3 (Approx. 16.4 gal Verified on Audi USA; Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Fuel tank (each, by VIN) — approx. 16.4 gal verified; number HELD',
rows: [
{ brand: 'Audi spec', part: 'Fuel tank (each, by VIN) — approx. 16.4 gal verified; number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Fuel tank (each, by VIN) — approx. 16.4 gal verified; number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi Q3 inventory vehicle pages (Audi USA, read first-hand this run): <b>Fuel tank (approx.) 16.4 gal</b>. <b>Generation trap:</b> the prior-generation car\'s 15.9 gal (60 L) tank figure does NOT apply to this car — the 2026 tank is larger on Audi USA\'s own listing. Tank part number HELD by VIN. Grey rows.'
},
{
partId: 'fuel-filter', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Fuel Filter — 2026 Audi Q3 (2026 Arrangement HELD)',
oemBrand: 'Audi spec', oemPart: 'Fuel filter — 2026 arrangement HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Fuel filter — 2026 arrangement HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Fuel filter — 2026 arrangement HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run describes the 2026 fuel filter arrangement, so none is asserted. The prior-generation verification (an integrated lifetime element in the fuel delivery module, no separate service filter) is NOT carried forward to the all-new car on resemblance. A fuel-delivery fault is a diagnosis first, ordered by VIN — do not buy an inline filter for this car on a generic listing. Grey rows are placeholders only.'
},
{
partId: 'fuel-filler-cap', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Fuel Filler Cap — 2026 Audi Q3 (2026 Cap Arrangement HELD)',
oemBrand: 'Audi spec', oemPart: 'Fuel filler cap (each, by VIN) — 2026 arrangement HELD',
rows: [
{ brand: 'Audi spec', part: 'Fuel filler cap (each, by VIN) — 2026 arrangement HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Fuel filler cap (each, by VIN) — 2026 arrangement HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run describes the 2026 filler arrangement, so neither a cap nor a capless claim is asserted for this car. Read the filler door and neck on the actual car before ordering anything. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Tires — 2026 Audi Q3 (255/45R19 and 255/40R20 Verified on Audi USA; Pressures HELD)',
oemBrand: 'Audi spec', oemPart: 'Tire (each, by size) — Audi USA sizes verified; pressures HELD',
rows: [
{ brand: 'Audi spec', part: 'Tire (each, by size) — Audi USA sizes verified; pressures HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Tire (each, by size) — Audi USA sizes verified; pressures HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi Q3 inventory vehicle pages (Audi USA, read first-hand this run): cars are listed with <b>255/45 R19 100H all-season tires</b> and with <b>20-inch wheels wearing 255/40 R20 97H all-season tires</b>. <b>Generation trap:</b> the prior-generation pressure table and its size list (including 215/65R17 and 235-section sizes) do NOT describe this car and no pressure figure is carried forward — buy the size on the door-jamb placard of the car in hand and set pressures from that placard, checked cold. On a quattro car all four tires must match in brand, construction and tread pattern. Brand/model beyond size HELD. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Wheel Bolts — 2026 Audi Q3 (2026 Torque HELD)',
oemBrand: 'Audi spec', oemPart: 'Wheel bolts (set, by VIN) — 2026 torque HELD',
rows: [
{ brand: 'Audi spec', part: 'Wheel bolts (set, by VIN) — 2026 torque HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Wheel bolts (set, by VIN) — 2026 torque HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 wheel bolt torque, so none is printed. The prior-generation 100 ft lbs (140 Nm) figure is NOT carried forward to the all-new car. These are bolts, not lug nuts, despite the partId name — confirm the torque for the actual car before tightening, tighten in a diagonal pattern and re-check with a torque wrench. Grey rows are placeholders only.'
},
{
partId: 'tpms-sensor', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Tire Pressure Monitoring — 2026 Audi Q3 (System Listed on Audi USA; Type HELD)',
oemBrand: 'Audi spec', oemPart: 'TPMS — system listed; 2026 sensor/type HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'TPMS — system listed; 2026 sensor/type HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'TPMS — system listed; 2026 sensor/type HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi Q3 inventory vehicle pages (Audi USA, read first-hand this run): the standard equipment list includes a <b>Tire-pressure monitoring system</b>. <b>HELD on the type:</b> no Audi primary source read this run states whether the 2026 system is direct (in-wheel sensors) or indirect (ABS-based), so neither is asserted — the prior-generation indirect verification is NOT carried forward, and a later model year\'s system must never be read back onto 2026. Confirm the system type by VIN before selling a sensor. Grey rows are placeholders only.'
},
{
partId: 'spare-tire', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Spare Tire — 2026 Audi Q3 (2026 Fitment and Size HELD)',
oemBrand: 'Audi spec', oemPart: 'Spare tire — 2026 fitment and size HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Spare tire — 2026 fitment and size HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Spare tire — 2026 fitment and size HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run states whether the 2026 US car carries a spare, a repair kit, or neither, and no size is printed, so none is asserted. The prior-generation space-saving-spare fitment is NOT carried forward. Check what the actual car carries in the well before ordering anything. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: '12V Battery — 2026 Audi Q3 (2026 Standard, Group and Number HELD)',
oemBrand: 'Audi spec', oemPart: '12V battery (each, by label) — 2026 standard, group and number HELD',
rows: [
{ brand: 'Audi spec', part: '12V battery (each, by label) — 2026 standard, group and number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '12V battery (each, by label) — 2026 standard, group and number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 battery standard, group size or OE number, so none is printed. The prior-generation TL 825 06 / VW 7 50 73 wording is NOT carried forward. Match the fitted battery label, tray size and terminal layout, confirm by VIN, and expect an adaptation/registration procedure on this class of car until the 2026 procedure is verified. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Audi Q3 (2026 Cell Type HELD)',
oemBrand: 'Audi spec', oemPart: 'Key battery (each) — 2026 cell type HELD',
rows: [
{ brand: 'Audi spec', part: 'Key battery (each) — 2026 cell type HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Key battery (each) — 2026 cell type HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 key battery type, so none is printed. The prior-generation CR 2032 verification is NOT carried forward to the new key — read the cell fitted in the actual key before buying a replacement. Grey rows are placeholders only.'
},
{
partId: 'key-fob', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Remote Key — 2026 Audi Q3 (Audi Advanced Key Listed; 2026 Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Remote key (each, by VIN) — 2026 number HELD',
rows: [
{ brand: 'Audi spec', part: 'Remote key (each, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Remote key (each, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi Q3 inventory vehicle pages (Audi USA, read first-hand this run): the standard equipment list includes <b>Audi advanced key</b>. <b>HELD on the number:</b> no Audi primary source read this run prints a key or transmitter number, so none is printed. A replacement key is a programming job, not just a part sale — confirm by VIN and budget the provisioning procedure. (The key BATTERY is its own held entry in this batch.) Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 Audi Q3 (Axle Set; 2026 Number and Disc Size HELD)',
oemBrand: 'Audi spec', oemPart: 'Front pads (axle set, by VIN) — 2026 number HELD',
rows: [
{ brand: 'Audi spec', part: 'Front pads (axle set, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Front pads (axle set, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints a front pad number or disc size for the new generation, so neither is printed. The prior-generation TRW C60 / 340 mm verification does NOT describe this car until a primary source proves it. Pads are replaced as an <b>axle set</b> with their wear hardware; match the old pad shape and confirm by VIN or brake PR code. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 Audi Q3 (Axle Set; Electromechanical Parking Brake Verified; Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Rear pads (axle set, by VIN) — 2026 number HELD',
rows: [
{ brand: 'Audi spec', part: 'Rear pads (axle set, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Rear pads (axle set, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi Q3 inventory vehicle pages (Audi USA, read first-hand this run): the standard equipment list includes an <b>Electromechanical parking brake</b> — rear calipers must be retracted with a scan tool / service mode, never forced with a clamp. <b>HELD on the number:</b> no Audi primary source read this run prints a rear pad number or disc size, and the prior-generation 310 mm figure is NOT carried forward. Job label <b>axle set</b>; match the old pad and confirm by VIN or PR code. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 Audi Q3 (2026 Size and Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Front brake rotor (each / pair) — 2026 size and number HELD',
rows: [
{ brand: 'Audi spec', part: 'Front brake rotor (each / pair) — 2026 size and number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Front brake rotor (each / pair) — 2026 size and number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints a front rotor size or number for 2026, so neither is printed and the prior-generation 340 x 30 mm figure is NOT carried forward. Measure the disc on the actual car (diameter and thickness) and confirm by VIN or PR code before ordering; rotors are replaced in <b>pairs</b>. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Audi Q3 (2026 Size and Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Rear brake rotor (each / pair) — 2026 size and number HELD',
rows: [
{ brand: 'Audi spec', part: 'Rear brake rotor (each / pair) — 2026 size and number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Rear brake rotor (each / pair) — 2026 size and number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints a rear rotor size or number for 2026, so neither is printed and the prior-generation 310 x 22 mm figure is NOT carried forward. Rear rotors work with the electromechanical parking brake (see the rear pads entry). Measure the disc fitted and confirm by VIN or PR code; rotors are replaced in <b>pairs</b>. Grey rows are placeholders only.'
},
{
partId: 'brake-master-cylinder', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Brake Master Cylinder — 2026 Audi Q3 (2026 Bore and Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Brake master cylinder (each, by VIN) — 2026 bore and number HELD',
rows: [
{ brand: 'Audi spec', part: 'Brake master cylinder (each, by VIN) — 2026 bore and number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Brake master cylinder (each, by VIN) — 2026 bore and number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 master cylinder bore or OE number, so neither is printed and the prior-generation 25.4 mm description is NOT carried forward. A master cylinder is a by-VIN part: match the reservoir, ports and booster interface on the unit removed before ordering. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Thermostat / Thermal Management — 2026 Audi Q3 (2026 Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Thermostat / thermal-management actuator — 2026 number HELD, order by VIN',
rows: [
{ brand: 'Audi spec', part: 'Thermostat / thermal-management actuator — 2026 number HELD, order by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Thermostat / thermal-management actuator — 2026 number HELD, order by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly, and the trap is named:</b> this catalog verifies a thermostat actuator number only for scoped prior-generation cars (2023-2024, criteria-limited) — that scoped verification is NOT extended to the all-new 2026 car. No Audi primary source read this run names a 2026 thermostat or actuator number, so none is printed. A coolant leak at the front of this engine family is a module diagnosis (actuator, pump, seals), not a guess at one part. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Water Pump — 2026 Audi Q3 (2026 Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Coolant pump — 2026 OE number HELD, order by VIN',
rows: [
{ brand: 'Audi spec', part: 'Coolant pump — 2026 OE number HELD, order by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Coolant pump — 2026 OE number HELD, order by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run names a coolant pump for the 2026 car, so no number is printed and no prior-generation pump claim is carried forward. Diagnose which component is leaking, replace the seals the job disturbs, and refill with the coolant specified for the actual car (see the held coolant entry). Order by VIN. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 Audi Q3 (Type and Charge HELD — Sticker Governs)',
oemBrand: 'Audi spec', oemPart: 'Refrigerant type and charge HELD — sticker governs, see companion',
rows: [
{ brand: 'Audi spec', part: 'Refrigerant type and charge HELD — sticker governs, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Refrigerant type and charge HELD — sticker governs, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 refrigerant type or charge, so neither is asserted and the prior-generation type is NOT re-headlined for 2026. Read the type and charge from the sticker in the engine compartment of the actual car and charge by weight, never by pressure alone. Pressurised system — qualified technicians only. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Headlights — 2026 Audi Q3 (LED Headlights Verified on Audi USA — No Replaceable Bulb)',
oemBrand: 'Audi spec', oemPart: 'LED headlights — no bulb number, assembly by VIN (HELD)',
rows: [
{ brand: 'Audi spec', part: 'LED headlights — no bulb number, assembly by VIN (HELD)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'LED headlights — no bulb number, assembly by VIN (HELD)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi Q3 inventory vehicle pages (Audi USA, read first-hand this run): the standard equipment list includes <b>LED headlights</b> and <b>LED taillights with dynamic turn signals and animation</b> — there is no halogen or HID capsule bulb to order for this car. A failed headlight is an assembly, ordered by VIN (assembly number HELD — no Audi primary source read this run pins it). Do not let a bulb finder sell you a capsule bulb for this car. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Headlamp Assembly — 2026 Audi Q3 (LED Verified; Assembly Number HELD)',
oemBrand: 'Audi spec', oemPart: 'LED headlamp assembly (each side, by VIN) — 2026 number HELD',
rows: [
{ brand: 'Audi spec', part: 'LED headlamp assembly (each side, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'LED headlamp assembly (each side, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD on the number:</b> LED headlights are verified for this car (see the headlight entry), but no Audi primary source read this run prints a lamp assembly number, so none is printed. Service is at the lamp-unit level, by side, confirmed by VIN. Grey rows are placeholders only.'
},
{
partId: 'power-steering-fluid', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Power Steering Fluid — 2026 Audi Q3 (2026 Steering Fluid Arrangement HELD)',
oemBrand: 'Audi spec', oemPart: 'Power steering — 2026 arrangement HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Power steering — 2026 arrangement HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Power steering — 2026 arrangement HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> audiusa.com 2026 Audi Q3 inventory vehicle pages (Audi USA, read first-hand this run) lists <b>Progressive steering</b> for this car but does not state a fluid arrangement, so neither a fluid nor a no-fluid claim is asserted for 2026 and the prior-generation electromechanical verification is NOT carried forward on resemblance. Confirm the steering type by VIN before buying any fluid — a steering fault is a diagnosis first. Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Windshield Washer Fluid — 2026 Audi Q3 (2026 Capacity HELD)',
oemBrand: 'Audi spec', oemPart: 'Windshield washer fluid (each bottle) — 2026 capacity HELD',
rows: [
{ brand: 'Audi spec', part: 'Windshield washer fluid (each bottle) — 2026 capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Windshield washer fluid (each bottle) — 2026 capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 washer system capacity, so none is printed and the prior-generation 5.0 qt figure is NOT carried forward. Use a proper automotive washer fluid rated for the temperatures the car will see, never plain water alone in freezing weather, and never coolant additive in the washer reservoir. Fill to the neck. Grey rows.'
},
{
partId: 'serpentine-belt', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Drive Belts / Timing — 2026 Audi Q3 (2026 Belt and Timing Arrangement HELD)',
oemBrand: 'Audi spec', oemPart: 'Drive belt / timing — 2026 arrangement and numbers HELD',
rows: [
{ brand: 'Audi spec', part: 'Drive belt / timing — 2026 arrangement and numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Drive belt / timing — 2026 arrangement and numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run states the 2026 timing drive type or names an accessory belt number, so neither is asserted and the prior-generation timing-chain statement is NOT carried forward to the new engine tune on resemblance. Inspect the belt, tensioner and idlers by condition and confirm the timing arrangement by VIN and engine code before any timing work. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Wiper Blades — 2026 Audi Q3 (2026 Sizes and Numbers HELD)',
oemBrand: 'Audi spec', oemPart: 'Wiper blades (set, by VIN) — 2026 sizes and numbers HELD',
rows: [
{ brand: 'Audi spec', part: 'Wiper blades (set, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Wiper blades (set, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints 2026 blade sizes or numbers, so neither is printed rather than copied from a retailer fitment chart. Match the blades coming off the car (length per side and connector type) or confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades-front', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Front Wiper Blades — 2026 Audi Q3 (2026 Sizes and Numbers HELD)',
oemBrand: 'Audi spec', oemPart: 'Front wiper blades (pair, by VIN) — 2026 sizes and numbers HELD',
rows: [
{ brand: 'Audi spec', part: 'Front wiper blades (pair, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Front wiper blades (pair, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> as with the wiper set entry, no 2026 front blade size or number was primary-verified this run. Blades are a <b>pair</b> — the two sides are not assumed to be the same length. Match the blades fitted or confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades-rear', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Rear Wiper Blade — 2026 Audi Q3 (2026 Size and Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Rear wiper blade (each, by VIN) — 2026 size and number HELD',
rows: [
{ brand: 'Audi spec', part: 'Rear wiper blade (each, by VIN) — 2026 size and number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Rear wiper blade (each, by VIN) — 2026 size and number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 rear blade size or number was primary-verified this run, and no earlier-year figure is carried across. Match the blade coming off the car or confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'fuses-relays', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Fuses and Relays — 2026 Audi Q3 (Ratings by Fuse-Box Diagram — No Universal Rating Published)',
oemBrand: 'Audi spec', oemPart: 'Fuses — rating per the fuse-box diagram for the car',
rows: [
{ brand: 'Audi spec', part: 'Fuses — rating per the fuse-box diagram for the car', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Fuses — rating per the fuse-box diagram for the car', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — no Audi primary source read this run verifies the 2026 fuse assignments or ratings as a publishable universal table, so <b>no fuse rating or location is published here</b>. Replace a fuse only with the rating printed on the fuse-box diagram / assignment for the actual car, and treat a repeatedly blowing fuse as a fault to diagnose, not a rating to increase. Grey rows are placeholders only.'
},
{
partId: 'turbocharger', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Turbocharger — 2026 Audi Q3 (Turbocharged Engine Verified; Unit Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Turbocharger (each, by VIN) — 2026 number HELD',
rows: [
{ brand: 'Audi spec', part: 'Turbocharger (each, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Turbocharger (each, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi Q3 inventory vehicle pages (Audi USA, read first-hand this run): the one 2026 engine is <b>Turbocharged</b> (I-4 DOHC / 16V / Direct Injection / Turbocharged) — the turbo exists on every 2026 US car. <b>HELD on the number:</b> no Audi primary source read this run pins a turbocharger unit number to the 2026 car, so none is printed and no prior-generation unit is carried forward. Confirm by VIN, and plan the oil/coolant feed seals the job disturbs once the number is confirmed. Grey rows are placeholders only.'
},
// Batch 2644: Audi Q3 2026 engine/transmission assemblies (340-tree reopen, 40 part types) - 2026-12-29
{
partId: 'engine-assembly', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 Audi Q3',
oemBrand: 'Audi (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Audi (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Audi source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2641-2645). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV takes the 2.0L turbocharged I4 GAS only for the redesigned 2026 US Q3 - there is no hybrid or diesel US Q3 on this generation, and the new-generation assembly does NOT interchange with the previous-generation Q3 assembly. Order by the VIN engine code and trim; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 Audi Q3',
oemBrand: 'Audi (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Audi (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Audi source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2641-2645). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: a 7-speed S tronic dual-clutch automatic only, quattro AWD only in the US - the DCT unit does NOT interchange with the previous generation\'s conventional automatic. Order by the unit actually fitted; mechatronic coding and adaptation relearn with capable Audi tooling after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2778: Audi Q3 2025 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-30
{
partId: 'engine-assembly', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 Audi Q3',
oemBrand: 'Audi (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Audi (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Audi source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2777-2781). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV (second generation, final year before the redesign) takes ONE GAS engine family for 2025 - the 2.0L turbocharged 4-cylinder - in the two tunes this catalog carries for the year, which do NOT interchange as complete assemblies without verification: the 40 TFSI (184 hp, 221 lb-ft) and the 45 TFSI (228 hp). No diesel, hybrid or electric version of this pick for 2025 in the US. Order by the VIN engine code and the tune actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 Audi Q3',
oemBrand: 'Audi (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Audi (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Audi source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2777-2781). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: an 8-speed Tiptronic torque-converter automatic (09P) on every 2025 trim - NOT a DSG/dual-clutch (the catalog\'s own 2025 Q3 transmission-fluid entry states the same 8-speed Tiptronic 09P, NOT a DSG call). quattro all-wheel drive is standard on this pick - no front-wheel-drive version. Order by the unit actually fitted and tune; TCM programming and adaptation relearn with a capable scan tool (VCDS/ODIS-class) after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [1281,1282,1283,1284,1285,1286,10048,10049,10050,10051,10052,10053,10054,10055,10056,10057,10058,10059,10060,10061,10062,10063,10064,10065,10066,10067,10068,10069,15775,15776,15777,15778,15779,15780,15781,15782,15783,15784,15785,15786,15787,15788,15789,15790,15791,15792,15793,15794,15795,15796,15797,15798,15799,15800,15801,15802,15803,15804,15805,15806,15807,15808,15809,15810,15811,22847,22848,22849,22850,22851,22852,22853,22854,22855,22856,22857,22858,22859,22860,22861,22862,22863,22864,22865,22866,22867,22868,22869,22870,22871,22872,22873,22874,22875,22876,22877,22878,22879,22880,22881,22882,22883,22884,22885,22886,54167,54168,54433,54434]);
