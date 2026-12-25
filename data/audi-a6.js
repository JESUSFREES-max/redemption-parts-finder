RPF_REGISTER("audi|a6", [
{
partId: 'oil-filter', make: 'Audi', model: 'A6', engine: '2.0L Turbo (45 TFSI)', y0: 2019, y1: 2024,
title: 'Oil Filter — 2019–2024 Audi A6 (2.0L Turbo (45 TFSI))',
oemBrand: 'Genuine VW/Audi', oemPart: '06L115562B',
rows: [
{ brand: 'Genuine VW/Audi', part: '06L115562B', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07Q635G7Q?tag=redemptionm06-20' },
{ brand: 'Genuine VW/Audi', part: '06L115562B', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 6013 z', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 835D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CH11498', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine Volkswagen Audi', part: '06L115562B', price: 'See today\'s price', where: 'ECS Tuning',
url: 'https://enthusiastautoholdingseah.onepath.io/4a4q6Z' }
],
companion: 'CARTRIDGE element — Audi <b>06L115562B</b> for the A6 C8 2.0T; the MANN application page lists the A6 (4A_/C8) as the main application for the <b>HU 6013 z</b> cross — verified for the A6, not assumed from the Q5. Maker-verified crosses: <b>MAHLE OX 835D</b>, <b>FRAM CH11498</b>. The 3.0T V6 takes a different filter (held — no primary source verified it by name this pass).'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'A6', y0: 2019, y1: 2024,
title: 'Engine Air Filter — 2019–2024 Audi A6 (C8, 2.0T + 3.0T)',
oemBrand: 'Genuine VW/Audi', oemPart: '4K0133844A',
rows: [
{ brand: 'Genuine VW/Audi', part: '4K0133844A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '4K0133844A', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 16 018', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LX 4959', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Hengst', part: 'E1828L', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CA12662', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel element — Audi <b>4K0133844A</b> (family also runs as 4K0133844E; US listings also report a D suffix), shared by the C8 2.0T and 3.0T; a Hengst listing names the A6 C8 45 TFSI explicitly. Maker-verified crosses: <b>MANN C 16 018</b>, <b>MAHLE LX 4959</b>, <b>Hengst E1828L</b>, <b>FRAM CA12662</b>. <b>Trap:</b> the B9 A4/Q5 filter 8W0133843C / MANN C 17 013 is NOT the A6 filter despite the shared platform — do not use it.'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'A6', y0: 2019, y1: 2024,
title: 'Cabin Air Filter — 2019–2024 Audi A6 (C8, 2.0T + 3.0T)',
oemBrand: 'Genuine VW/Audi', oemPart: '4M0819439',
rows: [
{ brand: 'Genuine VW/Audi', part: '4M0819439', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '4M0819439', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CU 31 003', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LA 1294', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CF12211', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which cabin filter does your A6 take?',
helpText: 'Audi charts TWO cabin filters for this car from the same OE family (4M0819439): the standard dust &amp; pollen filter and an activated-charcoal version that also traps odours. They are the same size and slot — the charcoal one is simply the better filter. If you don\'t know which your car came with, either fits; pick the charcoal one unless you specifically want the plain filter.',
options: [
{ label: 'Dust & pollen (Basic)', useEntry: true },
{ label: 'Charcoal (Comfort)', oemBrand: 'MANN-FILTER', oemPart: 'CUK 31 003',
rows: [
{ brand: 'MANN-FILTER', part: 'CUK 31 003', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'FP 31 003', price: '—', where: 'eBay', nolisting: true }
],
note: 'The charcoal version — maker-verified cross <b>MANN CUK 31 003</b> (FP 31 003 is the premium anti-allergen version), from MANN\'s official FreciousPlus data naming the A6 (4A_/C8) directly. The exact Audi suffix for the charcoal insert could not be pinned to US trim/PR codes from a primary source, so the verified maker numbers lead here.' }
]
},
companion: 'Behind/below the glove compartment. MANN\'s official data names the A6 (4A_/C8) against the <b>4M0819439</b> family — the same family as the Q5, verified for the A6 rather than assumed. Basic = MANN <b>CU 31 003</b>; charcoal = <b>CUK 31 003</b>. Same set for 2.0T and 3.0T cars.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'A6', engine: '2.0L Turbo (45 TFSI)', y0: 2021, y1: 2024,
title: 'Spark Plugs — 2021–2024 Audi A6 (2.0L Turbo (45 TFSI))',
oemBrand: 'Genuine VW/Audi', oemPart: '06K905601M',
rows: [
{ brand: 'NGK', part: 'SILFER8C7ES (94712)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILFER8C7ES (94712)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '06K905601M', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 4 — Audi <b>06K905601M</b> (06Q905601A also verified for this family) = NGK <b>SILFER8C7ES</b> (stock <b>94712</b>) for the Gen-4 A6 2.0T (DPAA engine code, the A6\'s US code, named in the NGK cross). <b>2019–2020 Gen-3 cars are NOT covered:</b> the Q5\'s Gen-3 plug candidate could not be verified for the A6/DLHB by name this pass, so it is held rather than carried over — confirm by VIN. 3.0T plugs likewise held.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'A6', y0: 2019, y1: 2024,
title: 'Coolant / Antifreeze — G12evo Premix — 2019–2024 Audi A6 (C8)',
oemBrand: 'Genuine VW/Audi', oemPart: 'G12E0501GRTU',
rows: [
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU (50/50 Premixed, 1 gal)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0GZ4XNX32?tag=redemptionm06-20' },
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/406192844454?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'The A6 C8 owner\'s manual names the coolant for this car: additive <b>G12evo (spec TL 774 L)</b> — the 2021 manual\'s cooling-system pages were read directly for this entry. This jug is the genuine G12evo coolant, <b>50/50 premixed</b>: pour it in straight, no water to add. ⚠️ NEVER orange Dex-Cool and never green universal coolant — the wrong chemistry gels when mixed and attacks this engine\'s seals.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'A6', y0: 2019, y1: 2024,
title: 'Brake Fluid (DOT 4 LV) — 2019–2024 Audi A6 (C8)',
oemBrand: 'Genuine VW/Audi', oemPart: 'B 000750M3',
rows: [
{ brand: 'Pentosin', part: 'DOT 4 LV', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Pentosin', part: 'DOT 4 LV', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'B 000750M3', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec from the A6\'s own owner\'s manual (2022 manual read directly): the brake fluid <b>must meet VW 501 14</b> — DOT 4 Low-Viscosity (ISO 4925 Class 6); if that fluid is not available the manual allows an equivalent meeting FMVSS 116 DOT 4, Class 6. Plain non-LV DOT 4 does NOT meet it; the LV fluid matters for the ABS/ESP pump, especially in the cold. Genuine 1-litre bottle: <b>B 000750M3</b>; Pentosin\'s DOT 4 LV is published against the same OE number. Audi\'s schedule: replace every <b>2 years</b> regardless of mileage.'
},
// Batch 398: Audi A6 (C8) depth — built 2026-12-08.
{
partId: 'oil-filter', make: 'Audi', model: 'A6', engine: '3.0L Turbo (55 TFSI)', y0: 2019, y1: 2025,
title: 'Oil Filter — 2019–2025 Audi A6 (55 TFSI 3.0L V6 EA839 — Audi 06M115561H, MANN HU 7049 z)',
oemBrand: 'Audi (OEM)', oemPart: '06M115561H (filter kit 06M198405F / 06M198405H)',
rows: [
{ brand: 'Audi (OEM)', part: '06M115561H', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 7049 z', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified for this car by name: <b>MANN-FILTER\'s HU 7049 z application lists the Audi A6 C8 (4A2) 55 TFSi Mild Hybrid quattro, 340 hp</b>, and the MANN cross for that filter is OE element <b>06M115561H</b> (kits 06M198405F/H). Top-mounted cartridge — not the 2.0 car\'s 06L115562B, which does NOT fit this engine. <b>Conflict disclosed:</b> a secondary spec site lists 06M115561B and a MANN HU 822 x cross for this car; that cross does not match MANN\'s own A6 C8 application, so it is not the pick here — <b>confirm the element suffix by VIN before ordering</b>. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Audi', model: 'A6', engine: '2.9L Turbo (S6)', y0: 2020, y1: 2025,
title: 'Oil Filter — 2020–2025 Audi S6 (2.9L V6 — Audi 06M115561H, MANN HU 7049 z)',
oemBrand: 'Audi (OEM)', oemPart: '06M115561H (filter kit 06M198405F / 06M198405H)',
rows: [
{ brand: 'Audi (OEM)', part: '06M115561H', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 7049 z', price: '—', where: 'eBay', nolisting: true }
],
companion: 'S6-scoped entry for the US 2.9L twin-turbo V6 (from 2020): <b>MANN-FILTER\'s HU 7049 z application names the A6 C8 S6 TFSI Mild Hybrid quattro, 450 hp, 2894 cc</b> alongside the 55 TFSI — the S6 shares the EA839-family cartridge, OE <b>06M115561H</b>. Same suffix caution as the 55 entry: a conflicting B-suffix listing circulates, so <b>confirm by VIN</b>. The earlier diesel S6 sold in some markets is a different engine and is NOT this entry. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'A6', engine: '3.0L Turbo (55 TFSI)', y0: 2019, y1: 2025,
title: 'Spark Plugs — 2019–2025 Audi A6 (55 TFSI 3.0L V6 — NGK 93560 SILKGR9A7ES, Audi 06M905606F)',
oemBrand: 'Audi (OEM)', oemPart: '06M905606F (NGK SILKGR9A7ES, stock 93560)',
rows: [
{ brand: 'Audi (OEM)', part: '06M905606F', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: '93560 (SILKGR9A7ES)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified for this car by name: <b>NGK catalog data names the A6 C8 (4A2) 55 TFSi Mild Hybrid quattro for NGK 93560, SILKGR9A7ES Laser Iridium</b>, OE <b>06M905606F</b> — M12×1.25 thread, 14 mm hex, six plugs. Audi\'s US maintenance schedule puts this engine\'s plugs at <b>every 40,000 miles or 6 years</b>. This finally publishes the 3.0 plug that Batch 123 had to hold: the earlier 06M905601-family lead is superseded by the verified 06M905606F cross above. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'A6', engine: '2.0L Turbo (45 TFSI)', y0: 2019, y1: 2020,
title: 'Spark Plugs — 2019–2020 Audi A6 (45 TFSI 2.0L Gen-3 DLHB — Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Spark plug part number HELD — see note (2021–2024 Gen-4 plug 06K905601M is in its own entry and does NOT cover these years)',
rows: [
{ brand: 'Audi spec', part: 'Spark plugs (number held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Spark plugs (number held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-number entry — the first two C8 years use the Gen-3 EA888 (DLHB), a different plug family from the 2021–2024 Gen-4 (DPAA) car whose verified plug (06K905601M / NGK 94712) is already in this catalog. The Gen-3 candidate, NGK 94833 (PLFER7A8EG), is verified for the Q5 with this engine family but <b>no primary source names it for the A6 C8 / DLHB</b>, so no number is printed. Audi\'s schedule interval for the 45 TFSI is <b>40,000 miles or 6 years</b>. <b>Order by VIN until an NGK or Audi catalog page names this car\'s plug.</b> Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'A6', engine: '2.9L Turbo (S6)', y0: 2020, y1: 2025,
title: 'Spark Plugs — 2020–2025 Audi S6 (2.9L V6 — Number HELD, 30,000-mi Interval Verified)',
oemBrand: 'Audi spec', oemPart: 'Spark plug part number HELD — see note (replace every 30,000 miles or 3 years per Audi schedule)',
rows: [
{ brand: 'Audi spec', part: 'Spark plugs S6 (number held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Spark plugs S6 (number held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-number entry — the interval is verified, the plug is not: <b>Audi of America\'s maintenance schedule names the S6 for spark plugs every 30,000 miles or 3 years</b> (shorter than the A6 45/55 TFSI\'s 40,000-mile interval — do not swap the schedules). The 55 TFSI\'s verified plug (06M905606F / NGK 93560) is a 3.0L single-turbo plug and is <b>NOT verified for the 2.9L twin-turbo S6</b>, so it is not borrowed here. <b>Confirm the S6 plug by VIN in the Audi or NGK catalog before ordering.</b> Grey rows are placeholders only.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'A6', engine: '2.0L Turbo (45 TFSI)', y0: 2019, y1: 2025,
title: 'Engine Oil — 2019–2025 Audi A6 (45 TFSI 2.0L — 5.2 L With Filter; Spec By Label, See Note)',
oemBrand: 'Audi spec', oemPart: '5.2 L (5.5 qt) with filter — oil standard per the engine-compartment label (Audi table lists VW 508 00 / 504 00 / 511 00 for the A6 family)',
rows: [
{ brand: 'Audi spec', part: 'Engine oil 2.0L (spec by label — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine oil 2.0L (spec by label — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Capacity verified from Audi\'s own fluid-capacity table for the A6 (4A): <b>2.0L — 5.2 L with filter</b>. <b>Spec conflict disclosed, not flattened:</b> that same Audi table lists VW 508 00, VW 504 00 and VW 511 00 across the A6 family without pinning one standard to this US engine, and secondary sources disagree — so no single spec is printed as settled. <b>Use only oil meeting the standard printed on YOUR car\'s engine-compartment label / owner\'s manual</b> (US 45 TFSI cars are commonly labeled for the 0W-20 VW 508 00 standard, but the label on your car governs). Change interval per Audi schedule: 10,000 miles or 1 year. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'A6', engine: '3.0L Turbo (55 TFSI)', y0: 2019, y1: 2025,
title: 'Engine Oil — 2019–2025 Audi A6 (55 TFSI 3.0L & S6 2.9L — 7.6 L With Filter; Spec By Label, See Note)',
oemBrand: 'Audi spec', oemPart: '7.6 L (8.0 qt) with filter, 3.0L and 2.9L — oil standard per the engine-compartment label (Audi table lists VW 508 00 / 504 00 / 511 00 for the A6 family)',
rows: [
{ brand: 'Audi spec', part: 'Engine oil V6 (spec by label — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine oil V6 (spec by label — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Capacity verified from Audi\'s fluid-capacity table for the A6 (4A): <b>3.0L — 7.6 L with filter, and the 2.9L S6 is also 7.6 L</b> (do not use the 2.0 car\'s 5.2 L figure on a V6). <b>Spec conflict disclosed:</b> Audi\'s table lists VW 508 00 / 504 00 / 511 00 for the family without assigning one standard to this engine, and outside sources split between them — <b>the standard on YOUR car\'s label governs</b>; an oil that meets the wrong VW standard is the wrong oil even at the right viscosity. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Audi', model: 'A6', y0: 2019, y1: 2025,
title: 'Front Brake Pads — 2019–2025 Audi A6 (C8 — PR-CODE SPLIT: Three Verified Families, See Note)',
oemBrand: 'Audi (OEM)', oemPart: 'PR-code split — 4K0698151E/AB family, 4K0698151S, or 4M0698151 family by brake PR code (see note)',
rows: [
{ brand: 'Brembo', part: 'P 85 164 / P 85 165 / P 85 170 (by PR code — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 85 164 / P 85 165 / P 85 170 (by PR code — see note)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P85165 (front axle set, 2-wheel — PR-CODE SPLIT: this pad family only; confirm your brake PR code before ordering)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fbrembo%2Fbrp85165' }
],
companion: 'Design split disclosed, not flattened — Brembo\'s catalog verifies <b>three different front-pad families</b> for the C8 depending on the brake PR code on your car\'s data label: <b>P 85 164</b> (OE 4K0698151E/AB + 8W0698151 family, ATE system, FMSI D1897), <b>P 85 165</b> (OE 4K0698151S, Akebono system, FMSI D1894), and <b>P 85 170</b> (OE 4M0698151 family, WVA 25908, the larger brake). They are NOT interchangeable. <b>Read the PR code from the trunk / service-book data label, or match the old pads, before ordering.</b> No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Audi', model: 'A6', y0: 2019, y1: 2025,
title: 'Rear Brake Pads — 2019–2025 Audi A6 (C8 — Shape HELD, PR-Code Split)',
oemBrand: 'Audi spec', oemPart: 'Rear pad shape HELD — varies with the same brake PR-code split as the front axle (see note)',
rows: [
{ brand: 'Audi spec', part: 'Rear brake pads (shape held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Rear brake pads (shape held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-shape entry: the C8\'s rear pads split with the same PR-code brake options as the front (see the front-pad entry — three verified front families), and no maker catalog page verified a single rear shape for US A6 cars this pass, so none is printed. The rear calipers carry the electric parking brake — <b>a scan tool is needed to retract the EPB before pushing the pistons back</b>. Match against your old pads and confirm by VIN / PR code before ordering. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Audi', model: 'A6', y0: 2019, y1: 2025,
title: 'Front Brake Rotors — 2019–2025 Audi A6 (C8 — Size HELD, PR-Code Split)',
oemBrand: 'Audi spec', oemPart: 'Front disc diameter HELD — varies by brake PR code (see note); OEM disc number HELD',
rows: [
{ brand: 'Audi spec', part: 'Front brake rotor (size held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Front brake rotor (size held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-size entry: because the C8 front brake is a PR-code option (three verified pad families — see the front-pad entry), the front disc diameter splits with it, and no primary source verified one diameter or OE disc number for US cars this pass. <b>Measure your disc and read the PR code before ordering</b> — a rotor bought for the wrong brake option will not fit the caliper bracket. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Audi', model: 'A6', y0: 2019, y1: 2025,
title: 'Rear Brake Rotors — 2019–2025 Audi A6 (C8 — Size HELD, PR-Code Split)',
oemBrand: 'Audi spec', oemPart: 'Rear disc diameter HELD — varies by brake PR code (see note); OEM disc number HELD',
rows: [
{ brand: 'Audi spec', part: 'Rear brake rotor (size held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Rear brake rotor (size held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-size companion to the front-rotor entry: the rear discs split with the same PR-code brake options, and no OE rear-disc number was verified for US A6 cars this pass, so none is printed. <b>Order by measured diameter + VIN / PR code</b>, and service the electric parking brake with a scan tool when the rear brakes are apart. Grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'Audi', model: 'A6', y0: 2019, y1: 2025,
title: 'Ignition Coils — 2019–2025 Audi A6 (C8 — VAG Pencil-Coil Family, Exact Suffix By VIN)',
oemBrand: 'Audi (OEM)', oemPart: 'Pencil-coil family 06H905110 / 06J905110 / 06L905110 (latest suffix 06H905110P in TecDoc cross data — confirm suffix by VIN)',
rows: [
{ brand: 'Audi (OEM)', part: '06H905110P (family — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Delphi', part: 'GN10632', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Both C8 engines use the shared VAG pencil coil: TecDoc cross data (Delphi GN10632, Febi 46603) ties the family <b>06H905110D–P / 06J905110 / 06L905110</b> to A6 applications, with <b>06H905110P</b> the latest suffix in that cross data. <b>Caution, disclosed:</b> the exact suffix Audi fitted changed over the model years and no primary source pinned one suffix to the C8 by engine this pass — <b>match the number on the coil that comes out of YOUR car, or confirm by VIN</b>, and replace a failed coil with the same maker as the rest of the set. Four coils on the 2.0, six on the V6 cars. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Audi', model: 'A6', y0: 2019, y1: 2025,
title: 'Wiper Blades — 2019–2025 Audi A6 (C8 — Sizes HELD)',
oemBrand: 'Audi spec', oemPart: 'Wiper blade sizes and part numbers HELD — see note',
rows: [
{ brand: 'Audi spec', part: 'Wiper blades (sizes held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Wiper blades (sizes held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — the A6 owner\'s manual pages read this pass cover wiper service position and blade replacement but <b>do not print the driver / passenger blade lengths or an Audi part number</b>, and no maker (Bosch) catalog page naming the C8\'s sizes was verified, so no size is claimed. <b>Measure the blades on YOUR car before ordering</b> — retailer size tables for this car disagree. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'Audi', model: 'A6', y0: 2019, y1: 2025,
title: 'Key Fob Battery — 2019–2025 Audi A6 (C8 — Cell Type HELD, Manual Says Match Original)',
oemBrand: 'Audi spec', oemPart: 'Vehicle key battery (cell type HELD — see note)',
rows: [
{ brand: 'Audi spec', part: 'Key battery (cell held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Key battery (cell held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — the 2020 A6 manual gives the full key-battery procedure (release the mechanical key, pop the battery tray, new cell with the + side up) and states the replacement <b>"must meet the same specifications as the original battery" — but the pages read do not name the cell type</b>, so the commonly listed coin cell is NOT claimed here. <b>Read the marking on the cell that comes out of YOUR key and match it exactly.</b> A dead key battery shows as the key LED no longer blinking. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Audi', model: 'A6', y0: 2019, y1: 2025,
title: 'Car Battery (12V) — 2019–2025 Audi A6 (C8 — Group HELD; 48V MHEV Warning)',
oemBrand: 'Audi spec', oemPart: '12V battery group size and part number HELD — see note',
rows: [
{ brand: 'Audi spec', part: '12V battery (group held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '12V battery (group held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry with a safety note that matters more than the group size: every US C8 is a mild hybrid — Audi\'s own rescue data confirms the car carries a <b>12V lead-acid battery (in the trunk) AND a separate 48V lithium-ion MHEV battery</b>; the 48V battery is not a DIY part and must be deactivated before electrical work. The owner\'s manual restricts 12V battery work to an authorized Audi dealer or service facility (the new battery must also be adapted / registered to the car), and <b>no battery-maker application naming the C8\'s group size was verified this pass</b>, so none is printed. <b>Read the group and rating off YOUR old battery and confirm by VIN.</b> Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'Audi', model: 'A6', y0: 2019, y1: 2025,
title: 'Tires — 2019–2025 Audi A6 (C8 — 245/45R18 / 255/40R19 / 255/35R20 by Trim; Placard Governs Pressure)',
oemBrand: 'Audi spec', oemPart: '245/45R18, 255/40R19 or 255/35R20 by trim — pressures on the tire placard (load- and speed-specific in the manual tables)',
rows: [
{ brand: 'Audi spec', part: 'Tire (size by trim — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Tire (size by trim — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry: the A6 manual\'s tire-pressure tables are organized by size, load and top speed — there is no single correct pressure for this car, so <b>the Tire and Loading Information placard on YOUR car\'s driver-door jamb governs</b>. US A6 fitments run <b>245/45R18, 255/40R19 and 255/35R20</b> by trim (S6 cars sit at the larger end). After any pressure change, store the pressures in the MMI so the TPMS baseline is right, as the manual instructs. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Audi', model: 'A6', y0: 2019, y1: 2025,
title: 'Wheel Bolts — 2019–2025 Audi A6 (C8 — Torque HELD, See Note)',
oemBrand: 'Audi spec', oemPart: 'Wheel bolt tightening torque HELD — see note',
rows: [
{ brand: 'Audi spec', part: 'Wheel bolts (torque held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Wheel bolts (torque held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no torque figure is printed here, on purpose:</b> the A6 manual\'s wheel-change pages read this pass did not yield a verified torque figure, and the widely circulated VAG figure of 120 N·m is therefore labeled <b>UNVERIFIED for this car in this catalog</b> rather than presented as fact. <b>Use the torque printed in YOUR car\'s owner\'s manual / wheel-change section</b>, tighten in a star pattern, and re-check after the first drive. Audi uses wheel BOLTS, not nuts — order bolts if replacing hardware. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'Audi', model: 'A6', y0: 2019, y1: 2025,
title: 'A/C Refrigerant — 2019–2025 Audi A6 (C8 — R1234yf, 510 ± 15 g; PR TV8: 620 ± 15 g)',
oemBrand: 'Audi spec', oemPart: 'R1234yf — 510 ± 15 g (620 ± 15 g with PR code TV8)',
rows: [
{ brand: 'Audi spec', part: 'R1234yf (charge by PR code — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'R1234yf (charge by PR code — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from Audi\'s fluid-capacity table for the A6 (4A): the C8 uses <b>R1234yf at 510 ± 15 g</b> — or <b>620 ± 15 g on cars with PR code TV8</b>, so check the data label / underhood A/C label before charging; the two charges are not interchangeable guesses. Compressor oil per the same table: Denso 110 ± 10 cc or Sanden 100 ± 10 cc by compressor fitted. <b>Never charge R-134a into this system.</b> A/C charging is weighed, licensed work. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Audi', model: 'A6', engine: '2.0L Turbo (45 TFSI)', y0: 2019, y1: 2025,
title: 'Transmission Fluid — 2019–2025 Audi A6 45 TFSI (7-Speed S tronic 0CK/0HL — Fluid Number HELD, Capacities Verified)',
oemBrand: 'Audi spec', oemPart: 'S tronic ATF refill 3.5 L (initial fill 4.35 L); MTF section 3.8 L — fluid part number HELD, see note',
rows: [
{ brand: 'Audi spec', part: 'S tronic fluid (number held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'S tronic fluid (number held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Structure and capacities verified from Audi\'s fluid-capacity table for the A6 (4A): the 45 TFSI drives through the <b>7-speed S tronic (0CK/0HL)</b>, a dual-circuit box — <b>ATF side: 4.35 L initial / 3.5 L refill; manual-gear (MTF) side: 3.8 L</b> — the two circuits take different fluids and are serviced separately. <b>The Audi fluid part numbers were not verified from a primary source this pass, so none is printed</b> — do not substitute a generic dual-clutch fluid on a capacity figure alone; confirm the fluid number by VIN. Also per Audi\'s schedule, this car\'s ribbed V-belt starter/generator drive (with tensioner) is a 60,000-mile replacement item. Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid', make: 'Audi', model: 'A6', engine: '3.0L Turbo (55 TFSI)', y0: 2019, y1: 2025,
title: 'Transmission Fluid — 2019–2025 Audi A6 55 TFSI & S6 (8-Speed Tiptronic 0D5 — Fluid Number HELD, Capacities Verified)',
oemBrand: 'Audi spec', oemPart: 'Tiptronic initial fill 8.6 L; service refill 3.6–4.0 L — fluid part number HELD, see note',
rows: [
{ brand: 'Audi spec', part: 'Tiptronic fluid (number held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Tiptronic fluid (number held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'V6-scoped companion to the 45 TFSI entry — different gearbox, do not cross the fluids: the 55 TFSI (and the S6) drive through the <b>8-speed Tiptronic (0D5)</b>, and Audi\'s fluid-capacity table gives <b>8.6 L initial fill but only a 3.6–4.0 L service refill</b> — a drain-and-fill changes roughly half the fluid, which is normal for this box. <b>The Audi ATF part number was not verified from a primary source this pass, so none is printed;</b> confirm by VIN before any service, and note the S6\'s quattro Sport rear axle has its own 60,000-mile ATF + differential-oil service in Audi\'s schedule. Grey rows are placeholders only.'
},
// Batch 1023: Audi A6 2026 first layer — built 2026-12-14.
{
partId: 'engine-specs', make: 'Audi', model: 'A6', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Audi A6 Sedan (3.0L V6 Turbo, 362 hp, 406 lb-ft, quattro, S tronic — Verified For 2026)',
oemBrand: 'Audi spec', oemPart: 'V6 24V direct-injection turbocharged, 2995 cc — 362 hp, 406 lb-ft, quattro, S tronic',
rows: [
{ brand: 'Audi spec', part: 'V6 24V direct-injection turbocharged, 2995 cc — 362 hp, 406 lb-ft, quattro, S tronic', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'V6 24V direct-injection turbocharged, 2995 cc — 362 hp, 406 lb-ft, quattro, S tronic', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi A6 Sedan inventory page (Audi USA, read first-hand this run): <b>Engine type V6 / 24V / Direct Injection / Turbocharged / Audi Valvelift System; displacement 2995 cc; max output 362 hp; max torque 406 lb-ft</b>; body Sedan, fuel Gas, drivetrain <b>quattro</b>, trim <b>TFSI quattro S tronic</b>; top speed 130 mph, 0-100 km/h 4.5 seconds. EPA FuelEconomy.gov 2026 A6 Sedan listing agrees: <b>6 cyl, 3.0 L, Automatic (AM-S7), AWD, Turbocharger Yes, SIDI</b>. <b>Traps:</b> this is a NEW generation — the four-cylinder exits the US sedan lineup in the sources read, so no 45 TFSI figure applies; the A6 Allroad (24 MPG, 19.3 gal tank on EPA) is a different body and its figures are NOT used; A6 e-tron is a separate electric model and S6/RS6 figures are fenced out entirely. Grey rows.'
},
{
partId: 'fuel', make: 'Audi', model: 'A6', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Audi A6 Sedan (Premium Verified For 2026; EPA 20 City / 29 Highway / 23 Combined; Tank Approx. 14.8 gal)',
oemBrand: 'Audi spec', oemPart: 'Premium gasoline — EPA 20 city / 29 highway / 23 combined mpg; tank approx. 14.8 gal',
rows: [
{ brand: 'Audi spec', part: 'Premium gasoline — EPA 20 city / 29 highway / 23 combined mpg; tank approx. 14.8 gal', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Premium gasoline — EPA 20 city / 29 highway / 23 combined mpg; tank approx. 14.8 gal', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified in TWO primary sources read first-hand this run. audiusa.com 2026 A6 page: <b>Fuel, Plus/Premium, EPA-estimated city 20 mpg, highway 29 mpg, combined 23 mpg</b>, and <b>fuel tank (approx.) 14.8 gal</b>. EPA FuelEconomy.gov 2026 Audi A6 Sedan: <b>Premium Gasoline, 23 combined (20 city / 29 highway), 4.3 gal/100 mi, AWD</b>. <b>Traps:</b> EPA also lists a 2026 A6 Allroad quattro at 21/30/24 MPG with a 19.3 gal tank — a different body, never quote it for this sedan; EPA\'s mobile page prints a 14.8-16.1 gal tank range, so the Audi USA approx. 14.8 gal figure is the one headlined and the filler-door sticker on the actual car governs grade. Grey rows.'
},
{
partId: 'tire', make: 'Audi', model: 'A6', y0: 2026, y1: 2026,
title: 'Tires — 2026 Audi A6 Sedan (255/40 R20 Option Verified For 2026 on Audi USA; Standard Size and Pressures HELD)',
oemBrand: 'Audi spec', oemPart: '255/40 R20 101H XL all-season run-flat tires (verified option) — standard size and pressures HELD, placard governs',
rows: [
{ brand: 'Audi spec', part: '255/40 R20 101H XL all-season run-flat tires (verified option) — standard size and pressures HELD, placard governs', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '255/40 R20 101H XL all-season run-flat tires (verified option) — standard size and pressures HELD, placard governs', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 A6 page (read first-hand this run) lists, on the car read, <b>20-inch multispoke wheels with 255/40 R20 101H XL all-season run flat tires</b> — that option fitment is verified for 2026. <b>HELD on the standard size and pressures:</b> no primary source read this run prints the base-wheel size or a pressure table, so neither is headlined — buy the size on the door-jamb placard of the car in hand and set pressures from that placard, checked cold. CARRIED CONTEXT (labelled, not 2026 verification): the live C8 layer\'s 245/45R18 / 255/40R19 / 255/35R20 sizes belong to the 2019-2025 car and are NOT carried as 2026 sizes. On a quattro car all four tires must match. Grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Audi', model: 'A6', y0: 2026, y1: 2026,
title: 'Exterior Lights — 2026 Audi A6 Sedan (LED Headlights and LED Taillights Verified For 2026; Unit Numbers HELD)',
oemBrand: 'Audi spec', oemPart: 'LED headlights and LED taillights with dynamic turn signals — lamp unit numbers HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'LED headlights and LED taillights with dynamic turn signals — lamp unit numbers HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'LED headlights and LED taillights with dynamic turn signals — lamp unit numbers HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 A6 page (read first-hand this run), standard equipment on the Premium car read: <b>LED headlights</b> and <b>LED taillights with dynamic turn signals</b> — there is no halogen or HID capsule bulb to order for this car. HELD on numbers: no primary source read this run prints a lamp-unit number, so none is headlined; a failed lamp is an assembly, ordered by VIN. Do not let a bulb finder sell you a capsule bulb for this car. Grey rows are placeholders only.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'A6', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Audi A6 Sedan (2026 Standard and Capacity HELD — Label Governs; Carried Context, See Companion)',
oemBrand: 'Audi spec', oemPart: 'Engine oil — 2026 VW standard and capacity HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Engine oil — 2026 VW standard and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine oil — 2026 VW standard and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no Audi primary source read this run prints the 2026 oil standard, viscosity or capacity, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2019-2025 A6 layer charts the earlier 3.0L V6 at <b>7.6 L with filter</b>, with Audi\'s table listing VW 508 00 / 504 00 / 511 00 for the family and <b>the standard on the car\'s engine-compartment label governing</b> — the 2026 car is a new generation, so confirm standard and fill on the actual car\'s label/book before buying. An oil meeting the wrong VW standard is the wrong oil even at the right viscosity. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Audi', model: 'A6', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Audi A6 Sedan (2026 Number HELD; Carried Context, See Companion)',
oemBrand: 'Audi spec', oemPart: 'Oil filter (each, by VIN) — 2026 number HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Oil filter (each, by VIN) — 2026 number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Oil filter (each, by VIN) — 2026 number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints a 2026 oil-filter number, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2019-2025 A6 3.0L layer verifies cartridge <b>06M115561H</b> (MANN HU 7049 z) for the earlier V6 — the 2026 engine is a new-generation application, so confirm by VIN and match the element removed before ordering; do not assume the carried number fits. <b>Trap:</b> 06L115562B is the earlier 2.0L car\'s filter and never fitted the V6. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'A6', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Audi A6 Sedan (Set of 6; 2026 Number and Gap HELD; Carried Context, See Companion)',
oemBrand: 'Audi spec', oemPart: 'Spark plugs, set of 6 — 2026 number and gap HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Spark plugs, set of 6 — 2026 number and gap HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Spark plugs, set of 6 — 2026 number and gap HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run names a plug, gap or interval for the 2026 car, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2019-2025 A6 3.0L layer verifies <b>06M905606F (NGK SILKGR9A7ES)</b>, set of 6, for the earlier V6 — confirm by VIN and match a plug removed before buying for a 2026 car. Job quantity is a <b>set of 6</b>, never a single headline. Counterfeit iridium plugs are judged on seller and listing evidence, never price alone. <b>Trap:</b> S6 plugs/intervals are a separate model entry and never transfer. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'A6', y0: 2026, y1: 2026,
title: 'Coolant — 2026 Audi A6 Sedan (2026 Additive and Capacity HELD; Carried Context, See Companion)',
oemBrand: 'Audi spec', oemPart: 'Coolant — 2026 additive standard and capacity HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Coolant — 2026 additive standard and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Coolant — 2026 additive standard and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 coolant additive standard or system capacity, so neither is headlined. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2019-2024 A6 C8 layer verifies <b>G12evo (TL 774 L)</b>, genuine premix jug G12E0501GRTU, from that car\'s manual — do not stretch that verification to the new-generation 2026 car; top up only with the additive named for the actual car, and never mix chemistries. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'A6', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Audi A6 Sedan (2026 Standard and Bottle Number HELD; Carried Context, See Companion)',
oemBrand: 'Audi spec', oemPart: 'Brake fluid — 2026 standard and number HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Brake fluid — 2026 standard and number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Brake fluid — 2026 standard and number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 brake-fluid standard or a bottle number, so neither is headlined. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2019-2024 A6 C8 layer verifies <b>VW 501 14 (DOT 4 LV), genuine bottle B 000750M3, replaced every 2 years</b> for the earlier car — confirm the standard for the actual 2026 car by VIN/book and use only sealed fluid. Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid', make: 'Audi', model: 'A6', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Audi A6 Sedan (7-Speed S tronic Type Verified For 2026; Fluid Number and Capacity HELD)',
oemBrand: 'Audi spec', oemPart: '7-speed S tronic — fluid number and capacity HELD, confirm by VIN',
rows: [
{ brand: 'Audi spec', part: '7-speed S tronic — fluid number and capacity HELD, confirm by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '7-speed S tronic — fluid number and capacity HELD, confirm by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 A6 page (read first-hand this run) names every car read <b>TFSI quattro S tronic</b> and its footer <b>7-Speed Automatic</b>; EPA lists the car as <b>Automatic (AM-S7)</b> — the 7-speed dual-clutch type is verified for 2026. <b>HELD on the fluid:</b> no primary source read this run pins the S tronic fluid number or capacity for 2026, so neither is headlined. <b>CRITICAL trap — nothing is carried here:</b> the live 2019-2025 V6 A6 drove through an 8-speed Tiptronic (0D5) with its own fills; that gearbox and its capacities do NOT apply to this 7-speed car, so no carried figure is offered. Grey rows are placeholders only.'
}
], [1287,1288,1289,1290,1291,1292,5324,5325,5326,5327,5328,5329,5330,5331,5332,5333,5334,5335,5336,5337,5338,5339,5340,5341,5342,5343,23253,23254,23255,23256,23257,23258,23259,23260,23261,23262]);
