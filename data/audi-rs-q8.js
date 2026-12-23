RPF_REGISTER("audi|rs q8", [
{
partId: 'oil-filter', make: 'Audi', model: 'RS Q8', y0: 2020, y1: 2024,
title: 'Oil Filter — 2020–2024 Audi RS Q8 (4M, 4.0L V8 TFSI, DHUB)',
oemBrand: 'MANN-FILTER', oemPart: 'HU 7049 z',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 7049 z', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B09X37ZCDQ?tag=redemptionm06-20' },
{ brand: 'MANN-FILTER', part: 'HU 7049 z', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 1184D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '06M115561H', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '06M198405F (Filter Kit)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE element — verified FOR THE RS Q8 BY NAME: MAHLE application data for <b>OX 1184D</b> names the <b>Q8 (4MN) RS Mild Hybrid quattro, 3996, 2019-09–</b> and gives OE refs 06M115561E / 06M115561H / kit 06M198405F, with MANN <b>HU 7049 z</b> as its cross — AUTODOC\'s HU 7049 z compatibility names the RS 600 hp car too. Oil: <b>VW 511 00, 0W-40</b> (5W-40 also approved), <b>9.5 L</b> with filter. <b>Conflicts disclosed:</b> MAHLE North America also lists an OX1348 for this car on a 2022 sheet — it conflicts with the TecDoc-verified OX 1184D, so OX1348 is not published; the FRAM cross is not printed either (CH12288 vs CH12129ECO conflict, carried from the SQ7 research). <b>Traps:</b> 079… numbers are the old 4.2 V8, 06E… is the supercharged V6, and 06L115562B / HU 6013 z is the 2.0T cartridge.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'RS Q8', y0: 2020, y1: 2024,
title: 'Engine Air Filter — 2020–2024 Audi RS Q8 (4M, 4.0L V8 TFSI)',
oemBrand: 'Genuine VW/Audi', oemPart: '4M0133843D',
rows: [
{ brand: 'Genuine VW/Audi', part: '4M0133843D', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '4M0133843D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LX 3295/8', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Engine airbox element — Audi <b>4M0133843D</b> (the D/E/G suffix family; exact suffix by VIN), verified FOR THE RS Q8 BY NAME: PartsGeek\'s MAHLE application listing names the <b>RS Q8</b> for this element, and MAHLE cross data for <b>LX 3295/8</b> carries engine code <b>DHUB</b> — this car\'s own V8 code. One element, not two. No MANN row is printed — no MANN number for the V8 element was verified by name. <b>Trap:</b> <b>4M0133843C / MANN C 38 011 is the V6-only element</b> (2.0 TFSI and 3.0 TFSI/TDI) and does NOT fit the V8.'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'RS Q8', y0: 2020, y1: 2024,
title: 'Cabin Air Filter — 2020–2024 Audi RS Q8 (4M)',
oemBrand: 'MANN-FILTER', oemPart: 'CUK 31 003',
rows: [
{ brand: 'MANN-FILTER', part: 'CUK 31 003', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 31 003', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CU 31 003', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which cabin filter type?',
helpText: 'Same housing, two media: the basic dust-and-pollen element (MANN <b>CU 31 003</b>) or the activated-charcoal version (MANN <b>CUK 31 003</b> — the charcoal one is the better pick for odor and exhaust fumes; the premium anti-allergen FP 31 003 fits the same housing). Audi OE family is <b>4M0819439</b> (A/B/C suffixes all appear in cross data — the exact current US suffix is held, so the verified MANN numbers lead). Verified at 4M platform level: MANN\'s own data lists the Q8 (4M) for CUK 31 003 / FP 31 003, and the RS Q8 shares that body and housing.',
options: [
{ label: 'Charcoal (CUK 31 003)', useEntry: true },
{ label: 'Basic dust & pollen (CU 31 003)', oemBrand: 'MANN-FILTER', oemPart: 'CU 31 003',
rows: [
{ brand: 'MANN-FILTER', part: 'CU 31 003', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CU 31 003', price: '—', where: 'eBay', nolisting: true }
],
note: 'Basic dust-and-pollen element for the same 4M0819439 housing.' }
]
},
companion: 'Below the glove compartment, 311 × 220 × 31 mm. Audi OE family <b>4M0819439</b>; MANN charcoal <b>CUK 31 003</b> leads, basic <b>CU 31 003</b> is the other verified option, premium FP 31 003 fits the same housing. All rows grey — the 31 003 family has no verified specific listing in the catalog yet.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'RS Q8', y0: 2020, y1: 2024,
title: 'Coolant / Antifreeze — 2020–2024 Audi RS Q8 (4M, 4.0L V8 TFSI)',
oemBrand: 'Genuine VW/Audi', oemPart: 'G12E0501GRTU',
rows: [
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0GZ4XNX32?tag=redemptionm06-20' },
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/406192844454?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: '<b>G12evo</b> coolant (VW TL 774-L) for every year of this car — Audi TSB 19-19-98 puts model year 2019+ on G12evo, and the RS Q8 launched in 2020, after the G13-to-G12evo changeover, so there is no G13 split year here. Genuine premix gallon <b>G12E0501GRTU</b> (50/50, ready to use); concentrate is G12E100M2. <b>Trap:</b> Zerex G40 is rated TL 774-G (G12++), NOT TL 774-L — it is not presented as the exact G12evo equivalent, so the genuine rows lead.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'RS Q8', y0: 2020, y1: 2024,
title: 'Brake Fluid — 2020–2024 Audi RS Q8 (4M)',
oemBrand: 'Genuine VW/Audi', oemPart: 'B 000750M3',
rows: [
{ brand: 'Genuine VW/Audi', part: 'B 000750M3', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'B 000750M3', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Pentosin', part: 'DOT 4 LV', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec: <b>DOT 4 Low-Viscosity to VW 501 14</b> (ISO 4925 Class 6), read in the Q8 family owner\'s manual — the RS Q8\'s own model family — with Audi\'s all-model 501 14 wording behind it. Genuine 1-litre bottle <b>B 000750M3</b>; Pentosin DOT 4 LV is published against the same OE number. Change every <b>2 years</b>. All rows grey — no verified specific listing for this bottle yet.'
},
{
partId: 'engine-specs', make: 'Audi', model: 'RS Q8', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Audi RS Q8 (591 hp / 590 lb-ft) and RS Q8 Performance (631 hp / 627 lb-ft) — RS Parts Held Where Noted',
oemBrand: 'Audi spec', oemPart: '4.0L V8 TFSI (EA825): RS Q8 591 hp / 590 lb-ft; RS Q8 Performance 631 hp / 627 lb-ft',
rows: [
{ brand: 'Audi spec', part: '4.0L V8 TFSI RS engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '4.0L V8 TFSI RS engine (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>The 2025 split, stated plainly:</b> for 2025 the RS Q8 comes in two states of tune on the same 4.0L twin-turbo V8 — the <b>standard RS Q8 at 591 hp and 590 lb-ft</b> and the <b>new RS Q8 Performance at 631 hp and 627 lb-ft</b> (KBB and MotorTrend 2025 coverage read this run; a few sources print 632 hp for the Performance — the split itself is not in doubt). EPA lists a 2025 RS Q8 Performance on premium gasoline, 22.5-gallon tank. <b>Parts caution:</b> RS-specific brakes, suspension and trim parts are NOT verified in this batch and stay held; only the items the live catalog already verified for the RS Q8 by name (oil, oil filter, air filter, cabin, coolant, brake fluid) are carried, each with its disclosure. Grey rows.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'RS Q8', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Audi SQ8 / RS Q8 (VW 511 00, SAE 0W-40, 9.5 L With Filter)',
oemBrand: 'Audi spec', oemPart: 'VW 511 00, SAE 0W-40 (5W-40 also approved), 9.5 L with filter',
rows: [
{ brand: 'Audi spec', part: 'VW 511 00 0W-40 motor oil (each bottle)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'VW 511 00 0W-40 motor oil (each bottle)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'V8 cars only. Disclosure: carried forward from this catalog\'s live SQ8 and RS Q8 entries, which verified for those cars by name: <b>VW 511 00, 0W-40 (5W-40 also approved), 9.5 L with filter</b> — nearly two litres more than the V6 car takes, and a different specification entirely, so a V6 oil order leaves a V8 short and wrong. The same underhood-sticker rule from the 2025 manual applies: the sticker on your car is the final word. Grey rows.'
},
{
partId: 'oil-filter', make: 'Audi', model: 'RS Q8', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Audi SQ8 / RS Q8 (MANN HU 7049 z, Audi 06M115561H Family)',
oemBrand: 'MANN-FILTER', oemPart: 'HU 7049 z (Audi 06M115561H family, kit 06M198405F)',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 7049 z', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B09X37ZCDQ?tag=redemptionm06-20' },
{ brand: 'MANN-FILTER', part: 'HU 7049 z', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 1184D', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MAHLE', part: 'OX 1184D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '06M115561H', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '06M115561H', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE element — the V8 cars use the SAME element as the V6 car. Disclosure: carried forward from this catalog\'s live SQ8 and RS Q8 entries, verified for those cars by name there (MAHLE data for the <b>OX 1184D</b> names the SQ8 quattro and the Q8 (4MN) RS Mild Hybrid quattro, OE refs 06M115561E / H, kit 06M198405F, MANN <b>HU 7049 z</b> cross). <b>Conflicts already disclosed in the live entries and kept:</b> MAHLE North America\'s OX1348 listing and the FRAM cross conflict with the TecDoc-verified OX 1184D, so neither is printed. <b>Traps:</b> 079-prefix numbers are the old 4.2 V8, 06E is the supercharged V6, and 06L115562B / HU 6013 z is the 2.0T cartridge. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'RS Q8', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 Audi SQ8 / RS Q8 (Audi 4M0133843D Family, MAHLE LX 3295/8)',
oemBrand: 'Genuine VW/Audi', oemPart: '4M0133843D (D/E/G suffix family — exact suffix by VIN)',
rows: [
{ brand: 'Genuine VW/Audi', part: '4M0133843D', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '4M0133843D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LX 3295/8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MAHLE', part: 'LX 3295/8', price: '—', where: 'eBay', nolisting: true }
],
companion: 'V8 cars only — a DIFFERENT element from the V6 car\'s. Disclosure: carried forward from this catalog\'s live SQ8 and RS Q8 entries, verified for those cars by name there (MAHLE cross data for <b>LX 3295/8</b> carries the V8 engine codes DCUE for the SQ8 and DHUB for the RS Q8; OE family <b>4M0133843D</b>, exact suffix by VIN). One element, not two. No MANN row is printed — no MANN number for the V8 element was verified by name. <b>Trap (from the live entries):</b> 4M0133843C / MANN C 38 011 is the V6-only element and does NOT fit the V8. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'RS Q8', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Audi SQ8 / RS Q8 — HELD (V8 Plug Not Verified By Name This Pass)',
oemBrand: 'Audi spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Audi spec', part: 'Spark plugs (by VIN — HELD)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Spark plugs (by VIN — HELD)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no primary or maker source read this run — and no live entry in this catalog — verifies the EA825 V8\'s spark plug for the SQ8 / RS Q8 by name, so no plug is headlined. <b>Do NOT carry the V6 car\'s plug across:</b> 06M905606F / NGK 93560 is verified for the 3.0L V6 only, and a V8 also needs eight plugs, not six. Order by VIN. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'Audi', model: 'RS Q8', y0: 2025, y1: 2025,
title: 'Tires — 2025 Audi RS Q8 (295/40 ZR22 / 295/35 ZR23 — SPEED-DEPENDENT Pressures, Placard Governs)',
oemBrand: 'Audi spec', oemPart: 'RS Q8 factory sizes per the manual table — pressure per B-pillar placard',
rows: [
{ brand: 'Audi spec', part: 'Tire (by size on the B-pillar placard)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Tire (by size on the B-pillar placard)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'From the 2025 manual\'s tire pressure table RS Q8 rows (read this run): factory sizes are <b>295/40 ZR22 112Y</b> and <b>295/35 ZR23 108Y</b> — wider than anything on the SQ8, and the RS rows are <b>speed-dependent</b>: each size carries three pressure rows keyed to the car\'s permitted top speed (155 / 174 / 190 mph), running as high as 46-49 psi at the 190 mph rating. There is no single RS pressure to quote — <b>the placard on the car, matched to its speed rating, governs</b>. Grey rows.'
},
// Batch 1145: Audi RS Q8 2026 first layer — built 2026-12-15.
{
partId: 'engine-specs', make: 'Audi', model: 'RS Q8', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Audi RS Q8 performance (4.0L Twin-Turbo V8, 3,996 cc, 631 hp / 627 lb-ft, 8-Speed Tiptronic — Verified For 2026; Performance-Only Lineup, EPA 16 MPG Combined)',
oemBrand: 'Audi spec', oemPart: '4.0L twin-turbo V8, 3,996 cc, 631 hp, 627 lb-ft, 8-speed Tiptronic, quattro AWD — EPA 2026: 16 MPG combined (14 city / 20 highway), Premium Gasoline',
rows: [
{ brand: 'Audi spec', part: '4.0L twin-turbo V8, 3,996 cc, 631 hp, 627 lb-ft, 8-speed Tiptronic, quattro AWD — EPA 2026: 16 MPG combined (14 city / 20 highway), Premium Gasoline', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '4.0L twin-turbo V8, 3,996 cc, 631 hp, 627 lb-ft, 8-speed Tiptronic, quattro AWD — EPA 2026: 16 MPG combined (14 city / 20 highway), Premium Gasoline', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 from two primary sources read first-hand this run. EPA FuelEconomy.gov certifies the <b>2026 Audi RS Q8 Performance</b> (EPA vehicle id 49895): <b>4.0 L, 8 cyl, Auto (S8), Premium Gasoline — 16 MPG combined (14 city / 20 highway), 360 miles range, $4,200 annual fuel cost, $7.03 cost to drive 25 miles, $101 cost to fill the tank, 22.5-gallon tank, MSRP $138,300</b>. Audi USA\'s own 2026 RS Q8 performance page gives: <b>Engine type Twin-turbo V8, Displacement 3,996 cc (86.0 x 86.0 mm), Max. output 631 HP, Max. torque 627 lb-ft, Eight-speed Tiptronic automatic transmission, quattro drive, fuel tank approx. 22.5 gal, top speed 155 mph, acceleration 0-100 km/h 3.4 seconds</b>, and repeats the EPA figures (Premium, 14 / 20 / 16 mpg). <b>Lineup change disclosed:</b> for 2026 both sources show the <b>Performance ONLY</b> — the standard 591 hp / 590 lb-ft RS Q8 in this catalog\'s live 2025 entry is NOT a 2026 US car in either source, so it is not headlined here. <b>Fences:</b> the SQ8 is a lower-output car on the same V8 family (500 hp / 568 lb-ft in its own layer) and the plain Q8 is a 3.0L V6 car (335 hp in its own layer) — neither car\'s output is this car\'s, and no figure from either is headlined here. Grey rows.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'RS Q8', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Audi RS Q8 (4M, 4.0L V8 TFSI — VW 511 00, 0W-40, 9.5 L With Filter — CARRIED From The Live 2025 Entry)',
oemBrand: 'Audi spec', oemPart: 'VW 511 00, SAE 0W-40 (5W-40 also approved), 9.5 L with filter — CARRIED from the live 2025 entry, not 2026-verified',
rows: [
{ brand: 'Audi spec', part: 'VW 511 00, SAE 0W-40 (5W-40 also approved), 9.5 L with filter — CARRIED from the live 2025 entry, not 2026-verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'VW 511 00, SAE 0W-40 (5W-40 also approved), 9.5 L with filter — CARRIED from the live 2025 entry, not 2026-verified', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Audi RS Q8 manual was read this run, so this spec is carried from the live 2025 Audi RS Q8 entry, where the record states: V8 cars only — <b>VW 511 00, 0W-40 (5W-40 also approved), 9.5 L with filter</b> — nearly two litres more than the V6 car takes, and a different specification entirely, so a V6 oil order leaves a V8 short and wrong; the underhood sticker on the individual car is the final word on the standard. The 2026 car keeps the same 4.0L twin-turbo V8 at the Performance tune (verified for 2026 in the engine-specs entry), but the oil standard and capacity are still carried, not 2026-verified. Filter: MANN HU 7049 z (entry in this batch). Grey rows.'
},
{
partId: 'oil-filter', make: 'Audi', model: 'RS Q8', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Audi RS Q8 (4M, 4.0L V8 TFSI, DHUB — MANN HU 7049 z — CARRIED From The Live 2025 Entry)',
oemBrand: 'MANN-FILTER', oemPart: 'HU 7049 z — CARRIED from the live 2025 entry, not 2026-verified',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 7049 z — CARRIED from the live 2025 entry, not 2026-verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 7049 z — CARRIED from the live 2025 entry, not 2026-verified', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Audi RS Q8 filter source was read this run, so this number is carried from the live 2025 Audi RS Q8 entry, where the record states: CARTRIDGE element <b>MANN HU 7049 z</b> (Audi <b>06M115561H</b> family, kit <b>06M198405F</b>), verified FOR THE RS Q8 BY NAME there — MAHLE application data for the <b>OX 1184D</b> names the Q8 (4MN) RS Mild Hybrid quattro, 3996, and gives OE refs 06M115561E / 06M115561H with the HU 7049 z as its cross. <b>Conflicts already disclosed in the live entries and kept:</b> MAHLE North America\'s OX1348 listing and the FRAM cross conflict with the TecDoc-verified OX 1184D, so neither is printed. <b>Traps:</b> 079-prefix numbers are the old 4.2 V8, 06E is the supercharged V6, and 06L115562B / HU 6013 z is the 2.0T cartridge. Confirm by VIN before ordering. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'RS Q8', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Audi RS Q8 (4M, 4.0L V8 TFSI) — HELD For 2026, As In The Live 2025 Entry',
oemBrand: 'Audi spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Audi spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026 — no plug number is printed, exactly as the live 2025 Audi RS Q8 entry holds it. Carried context, labelled: the live 2025 entry records that no primary or maker source verified the EA825 V8\'s spark plug for the RS Q8 by name, so no plug is headlined there or here. <b>Do NOT carry the V6 car\'s plug across:</b> the plug verified for the 3.0L V6 in the plain Q8 layer is a V6 part only, and a V8 also needs <b>eight plugs, not six</b>. The SQ8\'s plug situation is likewise held in its own layer and supplies nothing here. Order by VIN. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'RS Q8', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Audi RS Q8 (4M — MANN CUK 31 003 — CARRIED From The Live 2020–2024 Layer)',
oemBrand: 'MANN-FILTER', oemPart: 'CUK 31 003 — CARRIED from the live 2020-2024 layer, not 2026-verified',
rows: [
{ brand: 'MANN-FILTER', part: 'CUK 31 003 — CARRIED from the live 2020-2024 layer, not 2026-verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 31 003 — CARRIED from the live 2020-2024 layer, not 2026-verified', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Audi RS Q8 filter source was read this run, so this number is carried from the live 2020–2024 Audi RS Q8 layer (the live RS Q8 layer has no separate 2025 cabin-air-filter entry), where the record states: activated-charcoal element <b>MANN CUK 31 003</b>, below the glove compartment, <b>311 x 220 x 31 mm</b>; Audi OE family <b>4M0819439</b> (A/B/C suffixes in cross data — exact current US suffix held there, so the verified MANN numbers lead); the basic <b>CU 31 003</b> is the other verified option in the live entry and the premium FP 31 003 fits the same housing. Confirm by VIN before ordering. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'RS Q8', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Audi RS Q8 (4M, 4.0L V8 TFSI — G12evo Premix G12E0501GRTU — CARRIED From The Live 2020–2024 Layer)',
oemBrand: 'Genuine VW/Audi', oemPart: 'G12E0501GRTU — CARRIED from the live 2020-2024 layer, not 2026-verified',
rows: [
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU — CARRIED from the live 2020-2024 layer, not 2026-verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU — CARRIED from the live 2020-2024 layer, not 2026-verified', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Audi RS Q8 manual was read this run, so this spec is carried from the live 2020–2024 Audi RS Q8 layer, where the record states: <b>G12evo</b> coolant (VW TL 774-L) for every year of this car — Audi TSB 19-19-98 puts model year 2019+ on G12evo and the RS Q8 starts in 2020, so there is no G13 split year here; genuine premix gallon <b>G12E0501GRTU</b> (50/50, ready to use), concentrate G12E100M2. <b>Capacity HELD:</b> no RS Q8 coolant capacity is printed in the live layer, and none is printed here — top up to the reservoir mark. <b>Trap, carried:</b> Zerex G40 is rated TL 774-G (G12++), NOT TL 774-L, so it is not presented as the exact G12evo equivalent. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'RS Q8', y0: 2026, y1: 2026,
title: 'Brake Fluid (DOT 4 LV) — 2026 Audi RS Q8 (4M — B 000750M3 — CARRIED From The Live 2020–2024 Layer)',
oemBrand: 'Genuine VW/Audi', oemPart: 'B 000750M3 — CARRIED from the live 2020-2024 layer, not 2026-verified',
rows: [
{ brand: 'Genuine VW/Audi', part: 'B 000750M3 — CARRIED from the live 2020-2024 layer, not 2026-verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'B 000750M3 — CARRIED from the live 2020-2024 layer, not 2026-verified', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Audi RS Q8 manual was read this run, so this spec is carried from the live 2020–2024 Audi RS Q8 layer, where the record states: <b>DOT 4 Low-Viscosity to VW 501 14</b> (ISO 4925 Class 6), read in the Q8 family owner\'s manual with Audi\'s all-model 501 14 wording behind it; genuine 1-litre bottle <b>B 000750M3</b>; Pentosin DOT 4 LV is published against the same OE number; change every <b>2 years</b> (carried, not 2026-verified). Plain non-LV DOT 4 does NOT meet it — the LV fluid matters for the ABS/ESP pump, especially in the cold. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Audi', model: 'RS Q8', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Audi RS Q8 (4M, 8-Speed Tiptronic) — HELD For 2026 (No Live RS Q8 Entry At Any Year)',
oemBrand: 'Audi spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Audi spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026 — no fluid number and no capacity is printed. The live RS Q8 layer has <b>no transmission-fluid entry at any year</b>, and no source read this run pins a fluid for the RS Q8 by name. What IS verified for 2026 is the gearbox itself: Audi USA\'s 2026 RS Q8 page and the engine-specs entry in this batch confirm the <b>Eight-speed Tiptronic automatic transmission</b>. <b>Fence:</b> the plain Q8 (V6) family layer of this catalog carries a transmission-fluid number for the Q8 family — it is NOT imported here, because no RS Q8-named source verifies that number for the RS Q8, and sibling figures are not RS Q8 figures. Confirm the fluid by VIN / gearbox code before ordering, and never substitute a generic multi-vehicle ATF. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'RS Q8', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Audi RS Q8 (4M, 4.0L V8 TFSI, DHUB — 4M0133843D Family — CARRIED From The Live 2025 Entry)',
oemBrand: 'Genuine VW/Audi', oemPart: '4M0133843D — CARRIED from the live 2025 entry, not 2026-verified',
rows: [
{ brand: 'Genuine VW/Audi', part: '4M0133843D — CARRIED from the live 2025 entry, not 2026-verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '4M0133843D — CARRIED from the live 2025 entry, not 2026-verified', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Audi RS Q8 filter source was read this run, so this number is carried from the live 2025 Audi RS Q8 entry, where the record states: V8 cars only — engine airbox element, Audi <b>4M0133843D</b> (the <b>D/E/G suffix family; exact suffix by VIN</b>), verified FOR THE RS Q8 BY NAME there — MAHLE cross data for <b>LX 3295/8</b> carries engine code <b>DHUB</b>, this car\'s own V8 code. One element, not two. No MANN row is printed — no MANN number for the V8 element was verified by name. <b>Trap:</b> <b>4M0133843C / MANN C 38 011 is the V6-only element</b> (the plain Q8 car) and does NOT fit the V8. Grey rows.'
},
{
partId: 'tire', make: 'Audi', model: 'RS Q8', y0: 2026, y1: 2026,
title: 'Tires — 2026 Audi RS Q8 (295/35 R23 Verified For 2026 On Audi USA Page; 295/40 ZR22 + Speed-Dependent Pressures CARRIED From The Live 2025 Entry)',
oemBrand: 'Audi spec', oemPart: '295/35 R23 (verified for 2026, Audi USA) / 295/40 ZR22 — pressure per B-pillar placard, speed-dependent — CARRIED detail from the live 2025 entry',
rows: [
{ brand: 'Audi spec', part: '295/35 R23 (verified for 2026, Audi USA) / 295/40 ZR22 — pressure per B-pillar placard, speed-dependent — CARRIED detail from the live 2025 entry', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '295/35 R23 (verified for 2026, Audi USA) / 295/40 ZR22 — pressure per B-pillar placard, speed-dependent — CARRIED detail from the live 2025 entry', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 in part: Audi USA\'s 2026 RS Q8 performance page (read first-hand this run) lists <b>23-inch Pirelli P Zero 295/35 performance tires</b> and, in its Matte carbon package, <b>295/35 R23 108Y XL summer tires</b> — the 295/35 R23 fitment is therefore verified for 2026. CARRIED — labelled honestly: the rest of this headline is carried from the live 2025 Audi RS Q8 entry, where the 2025 manual\'s tire pressure table RS Q8 rows give factory sizes <b>295/40 ZR22 112Y</b> and <b>295/35 ZR23 108Y</b> — wider than anything on the SQ8 — with <b>speed-dependent</b> pressures: each size carries three pressure rows keyed to the car\'s permitted top speed (155 / 174 / 190 mph), running as high as 46-49 psi at the 190 mph rating. There is no single RS pressure to quote — <b>the placard on the car, matched to its speed rating, governs</b>. <b>Trap:</b> never borrow the SQ8\'s or the V6 Q8\'s sizes or pressures for an RS Q8. Grey rows.'
}
], [1586,1587,1588,1589,1590,15727,15730,15733,15736,15740,15751,24163,24164,24165,24166,24167,24168,24169,24170,24171,24172]);
