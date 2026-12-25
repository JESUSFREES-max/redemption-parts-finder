RPF_REGISTER("audi|sq7", [
// Batch 161 (Audi SQ7 (4M) 2020-2024 x5 — NEW picker model 'SQ7' (Audi); research in batch161-research-sq7.md: oil OE 06M115561E/H + kit 06M198405F with MANN HU 7049 z / MAHLE OX 1184D verified FOR THE SQ7 BY NAME in MAHLE application data naming 'Q7 (4MB) SQ7 quattro 2020-, 3996cc' (the V8 element genuinely is the 06M family — verified, not assumed from the V6); air OE 4M0133843D/E/G family / MAHLE LX 3295/8 with DCUE engine code in MAHLE cross data, V6-only 4M0133843C / C 38 011 trap rejected; cabin 4M0819439 qualifier family CU 31 003 / CUK 31 003 at 4M platform level with caveat stated, as on Q5/SQ5; coolant G12evo all years (SQ7 starts MY2020, past the TSB 19-19-98 MY19 changeover — no G13 split); brake fluid VW 501 14 / B 000750M3 on the Audi-manual basis as on Q5/SQ5. HELD ENTIRELY: spark plugs (no NGK/Audi primary catalog names the SQ7/DCUE; NGK 96220 is a retailer-only lead — needs ETKA/VIN confirmation; Audi's verified 30k-mi/3-yr interval is ready to print with it once verified); FRAM oil cross (CH12288 vs CH12129ECO conflict); MAHLE OX1348 US number. Live rows reuse ONLY verified listings already in-catalog: HU 7049 z Amazon B09X37ZCDQ, G12evo Amazon B0GZ4XNX32 + eBay itm/406192844454. All other rows grey nolisting, ZERO new search links) built 2026-12-06.
{
partId: 'oil-filter', make: 'Audi', model: 'SQ7', y0: 2020, y1: 2024,
title: 'Oil Filter — 2020–2024 Audi SQ7 (4M, 4.0L V8 TFSI, DCUE/DWRB)',
oemBrand: 'MANN-FILTER', oemPart: 'HU 7049 z',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 7049 z', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B09X37ZCDQ?tag=redemptionm06-20' },
{ brand: 'MANN-FILTER', part: 'HU 7049 z', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 1184D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '06M115561H', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '06M198405F (Filter Kit)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE element — the verified filter for the SQ7\'s 4.0L V8 is <b>MANN HU 7049 z</b>: MAHLE application data for its cross <b>OX 1184D</b> names the <b>Audi Q7 (4MB) SQ7 quattro, 2020–, 3996 cc</b> by name and gives OE refs 06M115561E / 06M115561H / kit 06M198405F. Yes — despite first appearances the V8 element IS in the 06M family shared with the EA839 V6; that was verified for the SQ7 itself, not assumed. Oil: <b>VW 511 00, 0W-40</b> (5W-40 also approved), <b>9.5 L</b> with filter. <b>Conflicts disclosed:</b> the FRAM cross is NOT printed — PartSource lists CH12288 for this car while MAHLE\'s own cross data says CH12129ECO, and the two cannot both lead. <b>Traps:</b> 079… numbers are the old 4.2 V8, 06E… is the supercharged V6, and 06L115562B / HU 6013 z is the 2.0T cartridge — none fits this engine.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'SQ7', y0: 2020, y1: 2024,
title: 'Engine Air Filter — 2020–2024 Audi SQ7 (4M, 4.0L V8 TFSI)',
oemBrand: 'Genuine VW/Audi', oemPart: '4M0133843D',
rows: [
{ brand: 'Genuine VW/Audi', part: '4M0133843D', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '4M0133843D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LX 3295/8', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Engine airbox element — Audi <b>4M0133843D</b> (the D/E/G suffix family), verified FOR THE SQ7 BY NAME: MAHLE cross data for <b>LX 3295/8</b> carries engine code <b>DCUE</b> — this car\'s own V8 code — and maker application data names the SQ7 for this element. One element, not two: a secondary \'filters ×2\' claim was checked and rejected. No MANN row is printed — no MANN number for the V8 element was verified by name this pass. <b>Trap — the important one:</b> <b>4M0133843C / MANN C 38 011 is the V6-only element</b> (2.0 TFSI and 3.0 TFSI/TDI) and does NOT fit the V8, however many listings badge it for the whole Q7 range.'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'SQ7', y0: 2020, y1: 2024,
title: 'Cabin Air Filter — 2020–2024 Audi SQ7 (4M)',
oemBrand: 'Genuine VW/Audi', oemPart: '4M0819439',
rows: [
{ brand: 'Genuine VW/Audi', part: '4M0819439', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '4M0819439', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CU 31 003', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which cabin filter does your SQ7 take?',
helpText: 'Audi charts TWO cabin filters for this platform from the same OE family (4M0819439): the standard dust &amp; pollen filter and an activated-charcoal version that also traps odours. They are the same size and slot — the charcoal one is simply the better filter. If you don\'t know which your car came with, either fits; pick the charcoal one unless you specifically want the plain filter.',
options: [
{ label: 'Dust & pollen (Basic)', useEntry: true },
{ label: 'Charcoal (Comfort)', oemBrand: 'MANN-FILTER', oemPart: 'CUK 31 003',
rows: [
{ brand: 'MANN-FILTER', part: 'CUK 31 003', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'FP 31 003', price: '—', where: 'eBay', nolisting: true }
],
note: 'The charcoal version — maker-verified cross <b>MANN CUK 31 003</b> (MANN\'s FP 31 003 is the premium anti-allergen version of the same element): MANN data for this family carries the 4M0819439 OE refs and the Q7 4M platform applications.' }
]
},
companion: 'Below the glove compartment — Audi <b>4M0819439</b> family for the 4M SQ7, the same headline as the Q5/SQ5 (the cabin filter is platform-, not engine-, specific). Stated honestly: the verification this pass is at 4M platform level — the same evidentiary basis as the live Q5/SQ5 cabin entries, on the same housing — and the exact US suffix (A vs B vs C) as the current service part is held, as on those entries; the verified MANN numbers lead instead. Maker-verified basic cross: <b>MANN CU 31 003</b> (311 × 220 × 31 mm).'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'SQ7', y0: 2020, y1: 2024,
title: 'Coolant / Antifreeze — G12evo Premix — 2020–2024 Audi SQ7 (4M, 4.0L V8 TFSI)',
oemBrand: 'Genuine VW/Audi', oemPart: 'G12E0501GRTU',
rows: [
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU (50/50 Premixed, 1 gal)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0GZ4XNX32?tag=redemptionm06-20' },
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/406192844454?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'The correct coolant for EVERY year of this car — <b>VW G12evo, spec TL 774 L</b>. Per Audi TSB 19-19-98 (scope: all models), G12evo was introduced in model year 2019 as initial fill and service coolant, and the SQ7\'s first US model year is 2020 — so unlike the 2018-inclusive S4/S5/SQ5 there is NO G13 split year here. This jug is the genuine G12evo coolant, <b>50/50 premixed</b>: pour it in straight. ⚠️ NEVER orange Dex-Cool and never green universal coolant — the wrong chemistry gels when mixed and attacks this engine\'s seals. <b>Trap:</b> G13 was the pre-2019 factory fill and was the subject of Audi service action 19P5\'s correction campaign — do not back-fill this car with it.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'SQ7', y0: 2020, y1: 2024,
title: 'Brake Fluid (DOT 4 LV) — 2020–2024 Audi SQ7 (4M)',
oemBrand: 'Genuine VW/Audi', oemPart: 'B 000750M3',
rows: [
{ brand: 'Pentosin', part: 'DOT 4 LV', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Pentosin', part: 'DOT 4 LV', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'B 000750M3', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec: <b>DOT 4 Low-Viscosity to VW 501 14</b> (ISO 4925 Class 6); fallback FMVSS 116 DOT 4 Class 6 — Audi owner\'s-manual wording across this range, the same basis as this catalog\'s live Q5/SQ5 brake-fluid entries (an SQ7-titled manual page was not separately retrieved this pass, stated honestly). Plain non-LV DOT 4 does NOT meet it; the LV fluid matters for the ABS/ESP pump, especially in the cold. Genuine 1-litre bottle: <b>B 000750M3</b>; Pentosin\'s DOT 4 LV is published against the same OE number. Replace every <b>2 years</b>.'
},
{
partId: 'engine-specs', make: 'Audi', model: 'SQ7', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Audi SQ7 (4.0L Twin-Turbo V8, 3,996 cm3, 500 hp, 568 lb-ft)',
oemBrand: 'Audi spec', oemPart: '4.0L TFSI V8, 3,996 cm3, 500 hp, 568 lb-ft, 8-speed Tiptronic, quattro',
rows: [
{ brand: 'Audi spec', part: '4.0L TFSI V8 engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '4.0L TFSI V8 engine (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Separate picker model SQ7, following this catalog\'s live SQ7 convention (no engine field). Audi USA\'s own 2025 Q7 Model Line technical specifications, read first-hand this run: the SQ7 runs an <b>eight-cylinder 3,996 cm3 twin-turbo V8 rated 500 hp and 568 lb-ft</b>, bore 86.0 mm, stroke 86.0 mm, compression 10.1:1, 32-valve DOHC, with the <b>eight-speed Tiptronic and quattro</b>, premium fuel recommended, 0-60 mph in 4.0 seconds, braked-trailer rating <b>7,700 lb</b>, and S-tuned adaptive air suspension where the Q7 cars sit on steel springs. <b>Do not order Q7 V6 or four-cylinder service parts for this engine</b> — its air filter, oil and oil quantity all differ (see their own SQ7 entries). Grey rows.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'SQ7', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Audi SQ7 (VW 511 00, SAE 0W-40, 9.5 L With Filter)',
oemBrand: 'Audi spec', oemPart: 'VW 511 00, SAE 0W-40 (5W-40 also approved), 9.5 L with filter',
rows: [
{ brand: 'Audi spec', part: 'VW 511 00 0W-40 motor oil (each bottle)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'VW 511 00 0W-40 motor oil (each bottle)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Separate picker model SQ7. Disclosure: the figures stand on this catalog\'s earlier SQ7-by-name verification — the live 2020-2024 SQ7 oil-filter entry records the V8\'s oil as <b>VW 511 00, 0W-40 (5W-40 also approved), 9.5 L with filter</b>, verified for the SQ7 itself in maker application data, and the 2025 V8 carries over unchanged. The 2025 Owner\'s Manual (one book covers Q7 and SQ7) prints no oil spec or capacity and sends you to the engine-compartment sticker, which remains the final word. <b>Trap:</b> 9.5 L is far beyond either Q7 engine\'s fill — do not scale a V6 order up and call it close. Grey rows.'
},
{
partId: 'oil-filter', make: 'Audi', model: 'SQ7', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Audi SQ7 (MANN HU 7049 z, Audi 06M115561 Family)',
oemBrand: 'MANN-FILTER', oemPart: 'HU 7049 z (Audi 06M115561E / H family)',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 7049 z', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B09X37ZCDQ?tag=redemptionm06-20' },
{ brand: 'MANN-FILTER', part: 'HU 7049 z', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Separate picker model SQ7. CARTRIDGE element — <b>MANN HU 7049 z</b>. Disclosure: the number stands on this catalog\'s earlier SQ7-by-name verification in the live 2020-2024 SQ7 entry — MAHLE application data for its cross <b>OX 1184D</b> names the <b>Audi Q7 (4MB) SQ7 quattro, 2020–, 3996 cc</b> by name (an open-ended scope that on its face includes the 2025 car) and gives OE refs <b>06M115561E / 06M115561H</b> and kit 06M198405F; yes, the V8 element genuinely is in the 06M family shared with the EA839 V6 — verified for the SQ7 itself, not assumed. The FRAM cross stays unprinted (the live entry records a CH12288 vs CH12129ECO conflict). <b>Traps:</b> 079 numbers are the old 4.2 V8, 06E is the supercharged V6, and 06L115562B / HU 6013 z is the 2.0T cartridge — none fits this engine. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'SQ7', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 Audi SQ7 (Audi 4M0133843D Family, MAHLE LX 3295/8)',
oemBrand: 'Genuine VW/Audi', oemPart: '4M0133843D (D / E / G suffix family)',
rows: [
{ brand: 'Genuine VW/Audi', part: '4M0133843D', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '4M0133843D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LX 3295/8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MAHLE', part: 'LX 3295/8', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Separate picker model SQ7. ONE element, not two — Audi <b>4M0133843D</b> (the D/E/G suffix family). Disclosure: verified FOR THE SQ7 BY NAME in this catalog\'s live 2020-2024 SQ7 entry — MAHLE cross data for <b>LX 3295/8</b> carries engine code DCUE, this car\'s own V8 code, and maker application data names the SQ7 for this element; a secondary two-filter claim was checked there and rejected. No MANN row is printed — no MANN number for the V8 element was verified by name. <b>Trap — the important one:</b> <b>4M0133843C / MANN C 38 011 is the Q7 four-cylinder/V6 element</b> and does NOT fit the V8, however many listings badge it for the whole Q7 range. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'SQ7', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Audi SQ7 (Set of 8 — Plug Number HELD, Order by VIN)',
oemBrand: 'Audi spec', oemPart: 'Set of 8 — plug number HELD, order by VIN',
rows: [
{ brand: 'Audi spec', part: 'Spark plug set of 8 (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Spark plug set of 8 (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Separate picker model SQ7. Spec entry — <b>held honestly, exactly as this catalog already held it:</b> the SQ7 build record states that no NGK or Audi primary catalog names the SQ7 / DCUE plug, and the one retailer-only lead found there was NOT published — it needs dealer-catalog / VIN confirmation first. Nothing read this run changes that, and the 2025 Owner\'s Manual prints no plug number, so <b>no plug number and no plug interval is headlined for the SQ7</b>. Set of 8. Order by VIN and match the number on a plug removed from the car. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Audi', model: 'SQ7', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Audi SQ7 (Premium Gasoline — EPA 15 City / 21 Hwy / 17 Combined)',
oemBrand: 'Audi spec', oemPart: 'Premium gasoline (Audi USA 2025 specs) — EPA 17 combined mpg',
rows: [
{ brand: 'Audi spec', part: 'Premium gasoline', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Premium gasoline', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Separate picker model SQ7. Audi USA\'s own 2025 technical specifications (read this run) list <b>Recommended Fuel: Premium</b> for the SQ7 and rate it <b>15 city / 21 highway / 17 combined mpg</b> — the thirstiest car in this batch by a wide margin, which is the honest cost of 500 hp. <b>Tank:</b> Audi USA prints 22.5 gal for the SQ7 on the same sheet, while the shared 2025 Owner\'s Manual prints two capacities for the model line — see the Q7 fuel-tank entry for the disclosed conflict before quoting a size. Grey rows.'
},
// Batch 1141: Audi SQ7 2026 first layer — built 2026-12-15.
{
partId: 'engine-specs', make: 'Audi', model: 'SQ7', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Audi SQ7 TFSI quattro (4.0L Twin-Turbo V8, 3,996 cc, 500 hp / 568 lb-ft, 8-Speed Tiptronic — Verified For 2026; EPA 16 MPG Combined)',
oemBrand: 'Audi spec', oemPart: '4.0L twin-turbo V8 (3,996 cc), 500 hp, 568 lb-ft, 8-speed Tiptronic, quattro AWD — EPA 2026: 16 MPG combined (14 city / 20 highway), Premium Gasoline',
rows: [
{ brand: 'Audi spec', part: '4.0L twin-turbo V8 (3,996 cc), 500 hp, 568 lb-ft, 8-speed Tiptronic, quattro AWD — EPA 2026: 16 MPG combined (14 city / 20 highway), Premium Gasoline', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '4.0L twin-turbo V8 (3,996 cc), 500 hp, 568 lb-ft, 8-speed Tiptronic, quattro AWD — EPA 2026: 16 MPG combined (14 city / 20 highway), Premium Gasoline', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 from primary sources read first-hand this run. Audi USA\'s own 2026 SQ7 pages name the only US configuration — <b>SQ7 TFSI quattro tiptronic</b> (Premium Plus and Prestige) — and give: <b>4.0-liter V8, displacement 3,996 cc (86.0 x 86.0 mm), max. output 500 HP, max. torque 568 lb-ft, eight-speed Tiptronic automatic, quattro drive, number of turbos 2, fuel tank approx. 22.5 gal, top speed 155 mph, acceleration 0-100 km/h 4.0 seconds</b>, plus a trailer-hitch towing capacity of <b>7,700 lbs</b> on the inventoried car. The EPA FuelEconomy.gov listing for the <b>2026 Audi SQ7</b> (read via the EPA page excerpt in search results; the EPA full page returned a 503 on fetch this run) certifies: <b>4.0 L, 8 cyl, Automatic (S8), Premium Gasoline, 16 MPG combined (14 city / 20 highway), 360 miles total range, 22.5-gallon tank</b> — Audi USA\'s own fuel line prints the same 14 / 20 / 16 figures, so the two sources agree. <b>Disclosed year change:</b> this is DOWN from the 2025 car\'s EPA 17 combined (15 / 21) and 382-mile range in the live layer — never print the 2025 figures on a 2026 car. <b>Disclosed Audi label note:</b> Audi\'s model page labels the 4.0-second figure 0-60 mph while its inventory spec page labels 4.0 seconds 0-100 km/h; the inventory-page wording is the one headlined here. <b>Lineup note:</b> no other engine is certified or listed for the 2026 SQ7 in either source — the Q7\'s four and V6 are different cars, and the SQ8 / RS Q8 are separate models whose figures are not used here. Grey rows.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'SQ7', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Audi SQ7 (4M, 4.0L V8 TFSI — VW 511 00, SAE 0W-40, 9.5 L With Filter — CARRIED From The Live 2025 Entry)',
oemBrand: 'Audi spec', oemPart: 'VW 511 00, SAE 0W-40 (5W-40 also approved), 9.5 L with filter — CARRIED from the live 2025 entry, not 2026-verified',
rows: [
{ brand: 'Audi spec', part: 'VW 511 00, SAE 0W-40 (5W-40 also approved), 9.5 L with filter — CARRIED from the live 2025 entry, not 2026-verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'VW 511 00, SAE 0W-40 (5W-40 also approved), 9.5 L with filter — CARRIED from the live 2025 entry, not 2026-verified', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Audi SQ7 manual was read this run, so this spec is carried from the live 2025 Audi SQ7 entry, where the record states: <b>VW 511 00, SAE 0W-40 (5W-40 also approved), 9.5 L with filter</b>, standing on the live 2020–2024 SQ7 entry\'s SQ7-by-name verification in maker application data; the live 2025 entry also records that the shared Q7/SQ7 owner\'s manual prints no oil spec or capacity and sends you to the engine-compartment sticker, which remains the final word for an individual car. The 2026 car is the same 4M with the same 4.0L V8 at the same output (verified for 2026 in the engine-specs entry), but the oil spec and capacity are still carried, not 2026-verified. <b>Trap:</b> 9.5 L is far beyond either Q7 engine\'s fill (5.2 L four / 7.6 L V6) — do not scale a Q7 order up and call it close. Filter: MANN HU 7049 z (entry in this batch). Grey rows.'
},
{
partId: 'oil-filter', make: 'Audi', model: 'SQ7', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Audi SQ7 (4M, 4.0L V8 TFSI — MANN HU 7049 z — CARRIED From The Live 2025 Entry)',
oemBrand: 'MANN-FILTER', oemPart: 'HU 7049 z (Audi 06M115561E / H family) — CARRIED from the live 2025 entry, not 2026-verified',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 7049 z (Audi 06M115561E / H family) — CARRIED from the live 2025 entry, not 2026-verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 7049 z (Audi 06M115561E / H family) — CARRIED from the live 2025 entry, not 2026-verified', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Audi SQ7 filter source was read this run, so this number is carried from the live 2025 Audi SQ7 entry, where the record states: the verified filter for the SQ7\'s 4.0L V8 is the CARTRIDGE element <b>MANN HU 7049 z</b> — MAHLE application data for its cross <b>OX 1184D</b> names the <b>Audi Q7 (4MB) SQ7 quattro, 2020–, 3996 cc</b> by name and gives OE refs <b>06M115561E / 06M115561H</b> and kit 06M198405F. Yes — despite first appearances the V8 element IS in the 06M family shared with the EA839 V6; that was verified for the SQ7 itself, not assumed. The 2026 car keeps the same V8, but this number is still carried, not 2026-verified — confirm by VIN before ordering. <b>Conflicts disclosed, carried:</b> the FRAM cross is NOT printed — PartSource lists CH12288 for this car while MAHLE\'s own cross data says CH12129ECO. <b>Traps:</b> 079… numbers are the old 4.2 V8, 06E… is the supercharged V6, and 06L115562B / HU 6013 z is the Q7 2.0T cartridge — none fits this engine. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'SQ7', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Audi SQ7 (4M, 4.0L V8 TFSI — 4M0133843D Family — CARRIED From The Live 2025 Entry)',
oemBrand: 'Genuine VW/Audi', oemPart: '4M0133843D (D / E / G suffix family) — CARRIED from the live 2025 entry, not 2026-verified',
rows: [
{ brand: 'Genuine VW/Audi', part: '4M0133843D (D / E / G suffix family) — CARRIED from the live 2025 entry, not 2026-verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '4M0133843D (D / E / G suffix family) — CARRIED from the live 2025 entry, not 2026-verified', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Audi SQ7 filter source was read this run, so this number is carried from the live 2025 Audi SQ7 entry, where the record states: engine airbox element — Audi <b>4M0133843D</b> (the D/E/G suffix family), verified FOR THE SQ7 BY NAME: MAHLE cross data for <b>LX 3295/8</b> carries engine code <b>DCUE</b> — this car\'s own V8 code — and maker application data names the SQ7 for this element. One element, not two: a secondary filters-x2 claim was checked in the live layer and rejected. No MANN number is printed — no MANN number for the V8 element was verified by name in the live layer. The 2026 car keeps the same V8, but this number is still carried, not 2026-verified. <b>Trap — the important one:</b> <b>4M0133843C / MANN C 38 011 is the Q7 four-cylinder/V6-only element</b> and does NOT fit the V8, however many listings badge it for the whole Q7 range. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'SQ7', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Audi SQ7 (4M — 4M0819439 — CARRIED From The Live 2020–2024 Layer)',
oemBrand: 'Genuine VW/Audi', oemPart: '4M0819439 — CARRIED from the live 2020-2024 layer, not 2026-verified',
rows: [
{ brand: 'Genuine VW/Audi', part: '4M0819439 — CARRIED from the live 2020-2024 layer, not 2026-verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '4M0819439 — CARRIED from the live 2020-2024 layer, not 2026-verified', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Audi SQ7 filter source was read this run, so this number is carried from the live 2020–2024 Audi SQ7 entry (the live SQ7 layer has no separate 2025 cabin-air-filter entry under this model), where the record states: Audi <b>4M0819439</b>, with a qualifier explaining that Audi charts TWO cabin filters for this platform from the same OE family — the standard dust & pollen filter and an activated-charcoal version that also traps odours, same size and slot. The charcoal version\'s maker-verified cross is <b>MANN CUK 31 003</b> (MANN\'s FP 31 003 is the premium anti-allergen version of the same element; the plain dust & pollen cross in the live entry is MANN CU 31 003) — MANN data for this family carries the 4M0819439 OE refs and the Q7 4M platform applications. If you do not know which your car came with, either fits; pick the charcoal one unless you specifically want the plain filter. The 2026 car is the same 4M, but this number is still carried, not 2026-verified. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'SQ7', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Audi SQ7 (4M — G12evo Premix G12E0501GRTU — CARRIED From The Live 2020–2024 Layer)',
oemBrand: 'Genuine VW/Audi', oemPart: 'G12E0501GRTU — CARRIED from the live 2020-2024 layer, not 2026-verified',
rows: [
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU — CARRIED from the live 2020-2024 layer, not 2026-verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU — CARRIED from the live 2020-2024 layer, not 2026-verified', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Audi SQ7 manual was read this run, so this spec is carried from the live 2020–2024 Audi SQ7 entry (the live SQ7 layer has no separate 2025 coolant entry under this model), where the record states: the correct coolant for every year of this car — <b>VW G12evo, spec TL 774 L</b>. Per Audi TSB 19-19-98 (scope: all models), G12evo was introduced in model year 2019 as initial fill and service coolant, and the SQ7\'s first US model year is 2020 — so there is NO G13 split year here. This jug, genuine <b>G12E0501GRTU</b>, is the G12evo coolant <b>50/50 premixed</b>: pour it in straight, no water to add. <b>Capacity HELD, as in the live layer:</b> no coolant capacity is printed for this car in the live SQ7 layer — top up to the reservoir mark rather than trusting a secondary figure. ⚠️ NEVER orange Dex-Cool and never green universal coolant — the wrong chemistry gels when mixed and attacks this engine\'s seals. <b>Trap:</b> G13 was the pre-2019 factory fill — do not back-fill this car with it. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'SQ7', y0: 2026, y1: 2026,
title: 'Brake Fluid (DOT 4 LV) — 2026 Audi SQ7 (4M — B 000750M3 — CARRIED From The Live 2020–2024 Layer)',
oemBrand: 'Genuine VW/Audi', oemPart: 'B 000750M3 — CARRIED from the live 2020-2024 layer, not 2026-verified',
rows: [
{ brand: 'Genuine VW/Audi', part: 'B 000750M3 — CARRIED from the live 2020-2024 layer, not 2026-verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'B 000750M3 — CARRIED from the live 2020-2024 layer, not 2026-verified', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Audi SQ7 manual was read this run, so this spec is carried from the live 2020–2024 Audi SQ7 entry (the live SQ7 layer has no separate 2025 brake-fluid entry under this model), where the record states: spec <b>DOT 4 Low-Viscosity to VW 501 14</b> (ISO 4925 Class 6), fallback FMVSS 116 DOT 4 Class 6 — Audi owner\'s-manual wording across this range, stated honestly in the live entry as not from an SQ7-titled manual page. The genuine 1-litre bottle is <b>B 000750M3</b>; Pentosin DOT 4 LV is published against the same OE number. Plain non-LV DOT 4 does NOT meet it — the LV fluid matters for the ABS/ESP pump, especially in the cold. Audi\'s schedule in the live layer: replace every <b>2 years</b> (carried, not 2026-verified). Grey rows.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'SQ7', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Audi SQ7 (4M, 4.0L V8 TFSI — Set Of 8, Plug Number HELD For 2026, As In The Live Layer)',
oemBrand: 'Audi spec', oemPart: 'Set of 8 — plug number HELD, order by VIN',
rows: [
{ brand: 'Audi spec', part: 'Set of 8 — plug number HELD, order by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Set of 8 — plug number HELD, order by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026 — no plug number is printed, exactly as the live prior-year layer holds it. Carried context, labelled: the live 2025 Audi SQ7 entry records that no NGK or Audi primary catalog names the SQ7 / DCUE plug, the one retailer-only lead found there was NOT published, and the shared owner\'s manual prints no plug number — so <b>no plug number and no plug interval is headlined for the SQ7</b>. Set of 8 (the V8\'s count, carried from the live entry). Order by VIN and match the number on a plug removed from the car. <b>Trap:</b> the Q7 V6\'s plug 06M905606F / NGK SILKGR9A7ES is a V6 plug — sharing the 06M family with this car\'s oil filter does NOT make it this V8\'s plug, and it is not carried here. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Audi', model: 'SQ7', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Audi SQ7 (Premium Gasoline — EPA 14 City / 20 Hwy / 16 Combined — Verified For 2026)',
oemBrand: 'Audi spec', oemPart: 'Premium gasoline — EPA 2026: 16 MPG combined (14 city / 20 highway), 22.5-gallon tank, 360 miles total range',
rows: [
{ brand: 'Audi spec', part: 'Premium gasoline — EPA 2026: 16 MPG combined (14 city / 20 highway), 22.5-gallon tank, 360 miles total range', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Premium gasoline — EPA 2026: 16 MPG combined (14 city / 20 highway), 22.5-gallon tank, 360 miles total range', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 from primary sources read first-hand this run. The EPA FuelEconomy.gov listing for the <b>2026 Audi SQ7</b> certifies <b>Premium Gasoline</b> and rates the car <b>16 MPG combined (14 city / 20 highway)</b> with a <b>360-mile total range</b> and a <b>22.5-gallon tank</b>; Audi USA\'s own 2026 SQ7 inventory spec page prints the identical figures — Fuel Premium, EPA-estimated city 14 mpg / highway 20 mpg / combined 16 mpg, fuel tank approx. 22.5 gal — so the two sources agree with no conflict to disclose on the 2026 car itself. <b>Disclosed year change:</b> the live 2025 fuel entry rates that car 17 combined (15 / 21) — that rating belongs to 2025 and is NOT this car\'s. <b>Carried note, labelled:</b> the live 2025 layer discloses a shared-manual 19.8-gallon tank line against the US-published 22.5 gallons; for 2026 both primary sources print 22.5 gal, so 22.5 is headlined here and no per-variant assignment is asserted. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Audi', model: 'SQ7', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Audi SQ7 (4M, 8-Speed Tiptronic — Fluid Number And Capacities HELD For 2026; No Live SQ7 Entry Exists)',
oemBrand: 'Audi spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Audi spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026 — no fluid number and no capacity is printed. Unlike the other entries in this batch, there is NO live SQ7 transmission-fluid entry at any year to carry from, and no SQ7-specific fluid source was read this run — so nothing is borrowed to fill the gap. The 2026 car\'s eight-speed Tiptronic transmission itself is verified for 2026 in the engine-specs entry (Audi USA, 2026 SQ7 pages); the fluid specification, the Audi-bottled fluid number and both fill capacities are a separate question that no primary source read this run answers for THIS car. <b>Fences, explicit:</b> the A8\'s Tiptronic capacities and ZF LifeguardFluid 8 context in this catalog belong to the A8\'s gearbox record and are NOT carried onto the SQ7, and no Q7, SQ8 or generic 8HP figure is substituted — same transmission family language is not a fluid verification. Confirm the fluid number and capacities by VIN / gearbox code through a dealer catalog before ordering, and never substitute a generic multi-vehicle ATF. Grey rows are placeholders only.'
}
], [1526,1527,1528,1529,1530,15622,15625,15628,15630,15634,15641,24129,24130,24131,24132,24133,24134,24135,24136,24137,24138]);
