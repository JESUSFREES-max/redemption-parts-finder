RPF_REGISTER("land rover|defender", [
// Batch 258: Land Rover Defender L663 2020-24 (10) + Range Rover Sport L494 2018-22 (10) — built 2026-12-07.
{
partId: 'oil-filter', make: 'Land Rover', model: 'Defender', engine: '2.0L Ingenium (P300)', y0: 2020, y1: 2024,
title: 'Oil Filter — 2020–2024 Land Rover Defender (P300, 2.0L Ingenium, cartridge)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR073669',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 6024 z', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 6024 z', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 1138D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR073669', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE element for the P300 2.0 Ingenium — <b>LR073669</b> (Jaguar form JDE37128), verified for the Defender 90/110 New Gen (L663) 2.0L by name in Atlantic British\'s oil-change kit fitment (\'2.0L Ingenium I4 Engines Only\'), with MANN HU 6024 z / MAHLE OX 1138D maker crosses. <b>Trap:</b> the P400 3.0 I6 takes a different element (next entry) — do not order this one for a six-cylinder car. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Land Rover', model: 'Defender', engine: '3.0L Ingenium I6 (P400)', y0: 2020, y1: 2024,
title: 'Oil Filter — 2020–2024 Land Rover Defender (P400, 3.0L Ingenium I6, cartridge)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR133455',
rows: [
{ brand: 'MAHLE', part: 'OX 1338D', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MAHLE', part: 'OX 1338D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR133455', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE element for the P400 3.0 Ingenium I6 — <b>LR133455</b>, from JLR\'s own recall service instruction N939, which lists this exact element for Ingenium I6 cars and names the Defender (2020–2025) in the affected population. (The filter CAP, LR133514, is a separate service part — not the filter.) MAHLE OX 1338D is a cross-listing cross. <b>Trap:</b> the P300 2.0 car takes LR073669, not this element. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Land Rover', model: 'Defender', y0: 2020, y1: 2024,
title: 'Engine Air Filter — 2020–2024 Land Rover Defender (L663, all petrol engines)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR129322',
rows: [
{ brand: 'MANN-FILTER', part: 'C 35017', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 35017', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR129322', price: '—', where: 'eBay', nolisting: true }
],
companion: 'One element for the whole L663 petrol range — <b>LR129322</b> (346 x 163 x 58 mm). Purflux\'s own maker sheet for its A2745 lists the Defender (L663) P300, P400 MHEV and P525 together for this element and prints ROVER LR129322 in its OE cross block, with MANN C 35017 / Hengst E2184L crosses. No engine split on this car — P300 and P400 take the same filter. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Land Rover', model: 'Defender', y0: 2020, y1: 2024,
title: 'Cabin Air Filter — 2020–2024 Land Rover Defender (L663)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR133345',
rows: [
{ brand: 'MANN-FILTER', part: 'CUK 21016 (carbon)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 21016 (carbon)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR133345', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cabin filter <b>LR133345</b> (206 x 202 x 35 mm) — Purflux\'s own maker sheet for its CF12888 names \'LAND ROVER DEFENDER (L663)\' and prints ROVER LR133345 with the MANN CUK 21016 cross. Fits 90, 110 and 130. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Land Rover', model: 'Defender', engine: '2.0L Ingenium (P300)', y0: 2020, y1: 2024,
title: 'Spark Plugs — 2020–2024 Land Rover Defender (P300 2.0 / P400 3.0 I6 — same NGK plug, pick your engine)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR091617 (P300) — pick your engine below',
rows: [
{ brand: 'NGK', part: 'SILZKAR8G7Y (93710)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKAR8G7Y (93710)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR091617', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which engine does your Defender have? (plug quantity differs)',
helpText: 'Both Defender petrol engines take the SAME NGK plug — the difference is how many you need: the P300 2.0 four-cylinder takes 4, the P400 3.0 six-cylinder takes 6. The engine is on the door-jamb / under-bonnet data and your registration paperwork.',
options: [
{ label: 'P300 — 2.0L four-cylinder (set of 4)', useEntry: true },
{ label: 'P400 — 3.0L six-cylinder (set of 6)', oemBrand: 'NGK (OE plug)', oemPart: 'SILZKAR8G7Y (93710)',
rows: [
{ brand: 'NGK', part: 'SILZKAR8G7Y (93710)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKAR8G7Y (93710)', price: '—', where: 'eBay', nolisting: true }
],
note: 'Set of 6. NGK\'s application list names the Defender (L663) P400 I6 MHEV (PT306) for the <b>SILZKAR8G7Y</b> — the same 12 mm plug as the P300. A specialist JLR listing gives the Land Rover pack reference as LR178881 for these Defender plugs; that number rests on that one specialist source, so the maker-verified NGK part is the ordering number here.' }
]
},
companion: 'Set of 4 for the P300. Plug <b>LR091617</b> — NGK\'s application list names the Defender (L663) P300 Si4 (PT204) for the 12 mm <b>SILZKAR8G7Y</b> (factory gap 0.7 mm per NGK spec data), and LR091617 is the Ingenium platform\'s OE plug number. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Land Rover', model: 'Defender', y0: 2020, y1: 2024,
title: 'Coolant / Antifreeze — 2020–2024 Land Rover Defender (STJLR.651.5003)',
oemBrand: 'Land Rover spec', oemPart: 'STJLR.651.5003 (50/50 OAT)',
rows: [
{ brand: 'Land Rover spec', part: 'STJLR.651.5003 coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: 'STJLR.651.5003 coolant', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — JLR specification <b>STJLR.651.5003</b>, a 50/50 mix of water and long-life OAT antifreeze year-round, from JLR\'s own TOPIx handbook fluids page. Colour is typically orange/pink — do NOT buy by colour. <b>Never</b> top up with conventional antifreeze. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Land Rover', model: 'Defender', y0: 2020, y1: 2024,
title: 'Brake Fluid — 2020–2024 Land Rover Defender (DOT 4, ISO 4925 Class 6)',
oemBrand: 'Land Rover spec', oemPart: 'DOT 4 ISO 4925 Class 6',
rows: [
{ brand: 'Land Rover spec', part: 'DOT 4 Class 6 brake fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: 'DOT 4 Class 6 brake fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>DOT 4 meeting ISO 4925 Class 6</b> (low-viscosity), Land Rover brake fluid recommended, per the current JLR handbook fluid table. <b>Honest scope:</b> that table is a JLR-wide handbook spec, not an L663-specific page — flagged here as such. Replace on a time schedule regardless of mileage. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Land Rover', model: 'Defender', y0: 2020, y1: 2024,
title: 'Transmission Fluid — 2020–2024 Land Rover Defender (ZF 8HP, LifeguardFluid 8)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR023288 (ZF LifeguardFluid 8)',
rows: [
{ brand: 'ZF', part: 'LifeguardFluid 8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ZF', part: 'LifeguardFluid 8', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR023288', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Defender\'s ZF 8-speed (8HP) takes <b>ZF LifeguardFluid 8</b> ONLY: ZF\'s own approved-oils list for the 8HP names \'Land Rover Oil No. LR023288\' among the only approved oils, and L663 lubricant guides state the same pairing for this car by name. Level is set at a specified fluid temperature with the engine running — workshop procedure, not a dipstick fill. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Land Rover', model: 'Defender', engine: '2.0L Ingenium (P300)', y0: 2020, y1: 2024,
title: 'Engine Oil — 2020–2024 Land Rover Defender (P300 / P400 petrol, 0W-20)',
oemBrand: 'Land Rover spec', oemPart: 'SAE 0W-20 — STJLR.51.5122 (superseded by STJLR.03.5006)',
rows: [
{ brand: 'Land Rover spec', part: '0W-20 STJLR.03.5006', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: '0W-20 STJLR.03.5006', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — both Defender petrol engines take <b>SAE 0W-20 meeting STJLR.51.5122</b>; JLR\'s service note supersedes that approval with <b>STJLR.03.5006</b> — any oil carrying the current STJLR.03.5006 approval is the correct fill (the Defender L663 2.0 oil-change kit oil is exactly this spec). <b>Capacity:</b> 7.4 qt with filter is quoted for the P300 2.0 by the kit maker; the P400 capacity was not handbook-verified this pass, so no P400 capacity is printed — fill to the level check. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Land Rover', model: 'Defender', y0: 2020, y1: 2024,
title: 'Front Brake Pads — 2020–2024 Land Rover Defender (brake-package split — both designs)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR134644 (standard brakes) — pick your brake package below',
rows: [
{ brand: 'Brembo', part: 'P 44 028', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 44 028', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR134644', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P44028 (front axle set, 2-wheel — brake-package split: this design only; confirm your brake package before ordering)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fbrembo%2Fbrp44028' }
],
qualifier: {
question: 'Which front brakes does your Defender have? (brake package)',
helpText: 'Front pads split by BRAKE PACKAGE, not trim: standard brakes take one pad, the Brembo package (380 mm front discs, Brembo-branded calipers) takes a completely different one. Measure the front disc diameter — about 380 mm plus a Brembo caliper settles it. When in doubt, the brake package is on the build data a Land Rover parts counter can read from your VIN.',
options: [
{ label: 'Standard brakes', useEntry: true },
{ label: 'Brembo brakes (380 mm discs)', oemBrand: 'Land Rover (OEM)', oemPart: 'LR160069',
rows: [
{ brand: 'Brembo', part: 'P 44 023', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 44 023', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR160069', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P44023 (front axle set, 2-wheel — brake-package split: this design only; confirm your brake package before ordering)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fbrembo%2Fbrp44023' }
],
note: 'The Brembo-package car: <b>LR160069</b> — the current number in the chain LR016684 &gt; LR020362 &gt; LR083935 &gt; LR093886 &gt; LR114004 &gt; LR160069, tied to the Defender L663 with 380 mm Brembo brakes by a Hella/JLR listing that also names Brembo <b>P 44 023</b> as the alternative; Brembo\'s own fitment for P 44 023 lists LR160069 among its OE references.' }
]
},
companion: 'The standard-brake car: <b>LR134644</b> (family incl. LR128251 / LR134638) — Delphi\'s maker cross data names the Defender (L663) P300 and P400 I6 rows for this pad family and crosses it to Brembo <b>P 44 028</b> (WVA 22485/22486). No verified specific listing yet — grey rows.'
},
// Batch 829: Land Rover Defender 2025 — built 2026-12-12.
{
partId: 'engine-specs', make: 'Land Rover', model: 'Defender', engine: '2.0L Ingenium (P300)', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Land Rover Defender 90/110 P300 (2.0L Turbo I4, 296 hp, 295 lb-ft)',
oemBrand: 'Land Rover spec', oemPart: '2.0L turbocharged I4 (P300), 296 hp, 295 lb-ft, 8-speed automatic',
rows: [
{ brand: 'Land Rover spec', part: '2.0L turbo I4 engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Land Rover dealer specification tables for the 2025 car, read this run: <b>2.0L turbocharged 4-cylinder, 296 hp at 5,500 rpm, 295 lb-ft</b>, 8-speed ZF automatic, full-time AWD. EPA (fueleconomy.gov, read this run): Defender 90 P300 <b>18 city / 21 highway / 19 combined mpg</b>, 452-mile range; Defender 110 P300 18/20/19. <b>Body trap:</b> this 2.0L car is the 90 and 110 ONLY — the Defender 130 badged P300 is a different engine entirely (see the 130 P300 entry). No diesel, PHEV or EV Defender is sold in the US for 2025. Grey rows.'
},
{
partId: 'engine-specs', make: 'Land Rover', model: 'Defender', engine: '3.0L Ingenium I6 (P400)', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Land Rover Defender P400 (3.0L Ingenium I6 MHEV, 395 hp, 406 lb-ft)',
oemBrand: 'Land Rover spec', oemPart: '3.0L turbo + electric supercharger I6 MHEV (P400), 395 hp, 406 lb-ft',
rows: [
{ brand: 'Land Rover spec', part: '3.0L I6 MHEV engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Land Rover dealer specification tables for the 2025 car, read this run: <b>3.0L turbocharged and supercharged 6-cylinder mild hybrid (MHEV), 395 hp at 5,500-6,500 rpm, 406 lb-ft</b>, 8-speed automatic, sold in the 90, 110 and 130. EPA: 90 and 110 P400 <b>18/20-21/19 mpg</b>, 130 P400 18/20/19. The 48V mild-hybrid system is part of this engine — it is NOT a plug-in hybrid and there is no charge port for the traction system. Grey rows.'
},
{
partId: 'engine-specs', make: 'Land Rover', model: 'Defender', engine: '3.0L Ingenium I6 (P300)', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Land Rover Defender 130 P300 ONLY (3.0L Ingenium I6, 296 hp, 374 lb-ft — NOT the 2.0L Four)',
oemBrand: 'Land Rover spec', oemPart: '3.0L I6 (P300 tune, Defender 130 only), 296 hp, 374 lb-ft',
rows: [
{ brand: 'Land Rover spec', part: '3.0L I6 engine, P300 tune (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: '<b>The biggest trap in the 2025 Defender range:</b> the Defender 130 car badged P300 does NOT use the 2.0L four — Land Rover dealer and press specification data read this run agree it is the <b>3.0L turbocharged and supercharged I6 in a 296 hp / 374 lb-ft tune</b>. EPA lists it separately as the Defender 130 P300 MHEV 3.0L, <b>17 city / 20 highway / 18 combined mpg</b>. Order every engine part for a 130 P300 as a SIX-cylinder car — the 2.0L oil filter, plugs-by-quantity and oil answers in this catalog do NOT apply to it. Grey rows.'
},
{
partId: 'engine-specs', make: 'Land Rover', model: 'Defender', engine: '5.0L V8 Supercharged (P500)', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Land Rover Defender 110/130 P500 (5.0L Supercharged V8, 493 hp, 450 lb-ft)',
oemBrand: 'Land Rover spec', oemPart: '5.0L supercharged V8 (P500), 493 hp, 450 lb-ft',
rows: [
{ brand: 'Land Rover spec', part: '5.0L supercharged V8 engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Land Rover dealer specification tables for the 2025 car, read this run: <b>5.0L supercharged V8, 493 hp, 450 lb-ft</b>, 8-speed automatic, sold in the Defender 110 and 130 (there is no P500 Defender 90). EPA: 130 5.0L <b>14 city / 19 highway / 16 combined mpg</b>. This is the detuned tune of the same 5.0L supercharged V8 — do not assume every P525 service part carries over; order V8 parts by VIN and tune. Grey rows.'
},
{
partId: 'engine-specs', make: 'Land Rover', model: 'Defender', engine: '5.0L V8 Supercharged (P525)', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Land Rover Defender 90/110 P525 (5.0L Supercharged V8, 518 hp, 461 lb-ft)',
oemBrand: 'Land Rover spec', oemPart: '5.0L supercharged V8 (P525), 518 hp, 461 lb-ft',
rows: [
{ brand: 'Land Rover spec', part: '5.0L supercharged V8 engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Land Rover dealer specification tables for the 2025 car, read this run: <b>5.0L supercharged V8, 518 hp at 6,500 rpm, 461 lb-ft</b>, 8-speed automatic, sold as the Defender V8 in the 90 and 110. EPA: 90 5.0L <b>15/19/16 mpg</b>, 381-mile range; 110 5.0L 14/18/16. <b>Trap:</b> P525 (518 hp) and P500 (493 hp) are two tunes of one engine family sold in different bodies — a part verified for one tune is not automatically verified for the other. Grey rows.'
},
{
partId: 'engine-specs', make: 'Land Rover', model: 'Defender', engine: '4.4L Twin-Turbo V8 (P635 OCTA)', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Land Rover Defender 110 OCTA / P635 (4.4L Twin-Turbo V8 MHEV, 626 hp, 553 lb-ft, 110 ONLY)',
oemBrand: 'Land Rover spec', oemPart: '4.4L twin-turbo V8 MHEV (P635 OCTA), 626 hp, 553 lb-ft, Defender 110 only',
rows: [
{ brand: 'Land Rover spec', part: '4.4L twin-turbo V8 engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'New for 2025 and 110 ONLY: the OCTA uses a <b>4.4L twin-turbocharged mild-hybrid V8 of BMW design, 626 hp, 553 lb-ft, 0-60 mph in 3.8 seconds</b>, per Land Rover launch material reported this run, with hydraulically interlinked 6D Dynamics suspension, a wider and higher stance and 33-inch factory tires. EPA: Defender 110 MHEV 4.4L <b>15/19/17 mpg</b>. <b>Traps:</b> this is NOT the 5.0L supercharged V8 — almost no 5.0L service part should be assumed to fit — and OCTA-specific chassis, brake and cooling parts differ from every other Defender. Grey rows.'
},
{
partId: 'engine-oil', make: 'Land Rover', model: 'Defender', engine: '2.0L Ingenium (P300)', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Land Rover Defender P300 / P400 (0W-20, STJLR.03.5006 — Capacity HELD)',
oemBrand: 'Land Rover spec', oemPart: 'SAE 0W-20 — STJLR.51.5122, superseded by STJLR.03.5006 — capacity HELD',
rows: [
{ brand: 'Land Rover spec', part: '0W-20 STJLR.03.5006 motor oil', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — the Ingenium petrol cars take <b>SAE 0W-20 meeting STJLR.51.5122, superseded by STJLR.03.5006</b>, exactly as verified in this catalog for the 2020-2024 Defender; Castrol EDGE Professional is the exclusively recommended product in the Owner Handbook technical-specifications section read this run (lrdefender.org rendering of the L663 handbook). <b>Capacity HELD:</b> the handbook capacities table is printed as an image in every rendering reachable this run and no figure in it could be read first-hand, so NO capacity is published here — fill to the electronic level check, never to a remembered litre figure. The Defender 130 P300 is a six-cylinder car and takes this same I6 oil answer, not a 2.0L one. Grey rows.'
},
{
partId: 'engine-oil', make: 'Land Rover', model: 'Defender', engine: '5.0L V8 Supercharged (P500)', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Land Rover Defender V8 / OCTA (0W-30 STJLR.03.5007 per Dealer Channel — Handbook Figure HELD)',
oemBrand: 'Land Rover spec', oemPart: 'SAE 0W-30 — STJLR.03.5007 per Land Rover dealer channel — confirm by VIN',
rows: [
{ brand: 'Land Rover spec', part: '0W-30 STJLR.03.5007 motor oil (confirm by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: '<b>Disclosure first:</b> Land Rover dealer service pages read this run state the 5.0L supercharged V8 (P500/P525) and the 4.4L OCTA take <b>Castrol EDGE Professional 0W-30 meeting STJLR.03.5007</b>, while the Ingenium cars take 0W-20 — but the 2025 Owner Handbook oil table itself could not be read first-hand this run (image-only rendering), so this V8 figure stands on the dealer channel, NOT on the handbook, and must be confirmed against the car handbook or by VIN before a fill. <b>Trap:</b> do NOT put the Ingenium 0W-20 answer into a V8 car on the strength of the shared Defender name. Capacity HELD. Grey rows.'
},
{
partId: 'oil-filter', make: 'Land Rover', model: 'Defender', engine: '2.0L Ingenium (P300)', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Land Rover Defender P300 90/110 (2.0L Ingenium Cartridge, LR073669)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR073669',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 6024 z', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR073669', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARTRIDGE element — <b>LR073669</b> (Jaguar form JDE37128), verified in this catalog for the Defender 90/110 2.0L by name (Atlantic British oil-change kit fitment, MANN HU 6024 z / MAHLE OX 1138D maker crosses) through 2024; the 2025 90/110 P300 is the unchanged 2.0L Ingenium car and no source read this run shows a filter change. <b>Traps:</b> the P400 I6 takes LR133455, and the Defender 130 P300 is a SIX-cylinder car — it takes the I6 element, never this one. Grey rows.'
},
{
partId: 'oil-filter', make: 'Land Rover', model: 'Defender', engine: '3.0L Ingenium I6 (P400)', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Land Rover Defender P400 and 130 P300 (3.0L Ingenium I6 Cartridge, LR133455)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR133455',
rows: [
{ brand: 'MAHLE', part: 'OX 1338D', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR133455', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARTRIDGE element — <b>LR133455</b>, from JLR own recall service instruction N939, which lists this element for Ingenium I6 cars and names the Defender in a population running through 2025 — the strongest year evidence in this batch. MAHLE OX 1338D is the cross verified in this catalog. Covers the P400 in all bodies AND the Defender 130 P300, which is this same I6 in a lower tune. The filter CAP, LR133514, is a separate service part. Grey rows.'
},
{
partId: 'oil-filter', make: 'Land Rover', model: 'Defender', engine: '5.0L V8 Supercharged (P500)', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Land Rover Defender V8 / OCTA (Number HELD, Order by VIN)',
oemBrand: 'Land Rover spec', oemPart: 'Cartridge — V8 and OCTA filter numbers HELD, order by VIN',
rows: [
{ brand: 'Land Rover spec', part: 'Oil filter cartridge (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — <b>held honestly:</b> no primary source read this run names an oil-filter number for the 2025 5.0L supercharged V8 cars or for the 4.4L OCTA, and the two engines are unrelated designs (JLR supercharged V8 vs BMW-design twin-turbo V8), so no number is carried across from either engine family or from the Ingenium cars. Order by VIN and match the number on the element removed. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 Land Rover Defender Ingenium and 5.0L V8 (LR129322 — OCTA Excluded)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR129322',
rows: [
{ brand: 'MANN-FILTER', part: 'C 35017', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR129322', price: '—', where: 'eBay', nolisting: true },
],
companion: 'One element for the L663 petrol range — <b>LR129322</b> (346 x 163 x 58 mm): Purflux own maker sheet for its A2745 lists the Defender (L663) P300, P400 MHEV and P525 together for this element and prints ROVER LR129322 in its OE cross block, with MANN C 35017 / Hengst E2184L crosses, as verified in this catalog through 2024. <b>Excluded:</b> the 4.4L OCTA, new for 2025 with uprated cooling and intake hardware, is NOT asserted for this element — order the OCTA element by VIN. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 Land Rover Defender (LR133345, 90 / 110 / 130)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR133345',
rows: [
{ brand: 'MANN-FILTER', part: 'CUK 21016 (carbon)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR133345', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Cabin filter <b>LR133345</b> (206 x 202 x 35 mm) — Purflux own maker sheet for its CF12888 names LAND ROVER DEFENDER (L663) and prints ROVER LR133345 with the MANN CUK 21016 carbon cross, as verified in this catalog through 2024; the cabin and HVAC housing did not change for 2025. Fits 90, 110 and 130, including the OCTA. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Land Rover', model: 'Defender', engine: '2.0L Ingenium (P300)', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Land Rover Defender P300 / P400 (NGK SILZKAR8G7Y — Set of 4 or 6 by Engine)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR091617 / NGK SILZKAR8G7Y (93710)',
rows: [
{ brand: 'NGK', part: 'SILZKAR8G7Y (93710)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR091617', price: '—', where: 'eBay', nolisting: true },
],
companion: 'One plug for both Ingenium petrol engines — NGK <b>SILZKAR8G7Y (93710)</b>, Land Rover <b>LR091617</b>, factory gap 0.7 mm per NGK spec data, as verified by name for the Defender (L663) P300 and P400 in this catalog through 2024. <b>Quantity is the trap:</b> set of 4 for the 2.0L P300 (90/110), set of 6 for the 3.0L P400 — and set of 6 for the Defender 130 P300, which is the six-cylinder car despite its badge. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Land Rover', model: 'Defender', engine: '5.0L V8 Supercharged (P500)', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Land Rover Defender V8 / OCTA (Set of 8 — Number HELD, Order by VIN)',
oemBrand: 'Land Rover spec', oemPart: 'Set of 8 — V8 and OCTA plug numbers HELD, order by VIN',
rows: [
{ brand: 'Land Rover spec', part: 'Spark plug set of 8 (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — <b>held honestly:</b> both V8 engines take 8 plugs, but no primary source read this run names a plug for the 2025 5.0L supercharged cars or the 4.4L OCTA, and the Ingenium plug SILZKAR8G7Y is NOT asserted for either V8. The 5.0L and 4.4L engines are unrelated designs — do not assume they share a plug either. Order by VIN and match the number on a plug removed from the car. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Coolant / Antifreeze — 2025 Land Rover Defender (STJLR.651.5003, 50/50 OAT)',
oemBrand: 'Land Rover spec', oemPart: 'STJLR.651.5003 (50/50 OAT)',
rows: [
{ brand: 'Land Rover spec', part: 'STJLR.651.5003 coolant', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — JLR specification <b>STJLR.651.5003</b>, a 50/50 mix of water and long-life OAT antifreeze year-round, from JLR own TOPIx handbook fluids page as verified in this catalog through 2024; the handbook read this run confirms coolant level as a weekly owner check. Colour is typically orange/pink — do NOT buy by colour, and never top up with conventional antifreeze. Capacity HELD: the handbook capacities table could not be read first-hand this run. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 Land Rover Defender (DOT 4, ISO 4925 Class 6)',
oemBrand: 'Land Rover spec', oemPart: 'DOT 4 ISO 4925 Class 6',
rows: [
{ brand: 'Land Rover spec', part: 'DOT 4 Class 6 brake fluid', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — <b>DOT 4 meeting ISO 4925 Class 6</b> (low-viscosity), Land Rover brake fluid recommended, per the JLR handbook fluid table verified in this catalog through 2024; the handbook read this run confirms brake-fluid level as a weekly owner check. Honest scope: that table is a JLR-wide handbook spec, not an L663-specific page. Replace on a time schedule regardless of mileage, OCTA included. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Transmission Fluid — 2025 Land Rover Defender (ZF 8HP, LifeguardFluid 8, LR023288)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR023288 (ZF LifeguardFluid 8)',
rows: [
{ brand: 'ZF', part: 'LifeguardFluid 8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR023288', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the Defender ZF 8-speed (8HP) takes <b>ZF LifeguardFluid 8</b> ONLY: ZF own approved-oils list for the 8HP names Land Rover Oil No. LR023288 among the only approved oils, as verified in this catalog through 2024, and every 2025 Defender — Ingenium, 5.0L V8 and OCTA — uses an 8-speed ZF automatic with a twin-speed transfer box per the 2025 specification data read this run. Level is set at a specified fluid temperature with the engine running — workshop procedure, not a dipstick fill. Grey rows.'
},
{
partId: 'fuel', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Land Rover Defender (Premium Unleaded 91 AKI Recommended, 87 AKI Minimum, E15 Maximum)',
oemBrand: 'Land Rover spec', oemPart: 'Premium unleaded, 91 AKI recommended / 87 AKI minimum, up to E15',
rows: [
{ brand: 'Land Rover spec', part: 'Premium unleaded gasoline, 91 AKI', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Owner Handbook, Fuel and Refueling — Gasoline Engined Vehicles, read first-hand this run (lrdefender.org rendering of the L663 handbook): <b>the manufacturer recommends premium unleaded gasoline with a minimum octane rating of 91 AKI</b>; if premium is unavailable, unleaded down to a minimum of <b>87 AKI</b> may be used with reduced performance and possible knock; <b>fuels containing up to 15 percent ethanol (E10 and E15) may be used — never E85</b>, never leaded fuel or lead substitutes, and avoid methanol fuel. EPA lists every 2025 Defender variant on Premium Gasoline. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 Land Rover Defender (23.8 US gal, All Bodies and Engines)',
oemBrand: 'Land Rover spec', oemPart: '23.8 US gal fuel tank',
rows: [
{ brand: 'Land Rover spec', part: 'Fuel tank, 23.8 US gal (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Tank capacity <b>23.8 US gallons</b> per EPA fueleconomy.gov data read this run, which prints that tank size across the 2025 Defender range (90 P300 range 452 miles at 19 combined mpg is the arithmetic check: 23.8 gal). The 2025 specification tables read this run likewise print 23.8 gal for the 90, 110 and 130 in every engine. Handbook note, read this run: if the car runs dry, a minimum of 1.1 US gallons (4 L) is required to restart. Grey rows.'
},
{
partId: 'tire', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Tires — 2025 Land Rover Defender (Factory Sizes 255/70R18, 255/65R19, 255/60R20, 275/45R22 — Pressures on the Door Label)',
oemBrand: 'Land Rover spec', oemPart: '255/70R18 / 255/65R19 / 255/60R20 / 275/45R22 by trim and wheel',
rows: [
{ brand: 'Land Rover spec', part: 'Tire (size per door label and wheel fitted)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Factory fitments in the 2025 specification data read this run: <b>255/70R18, 255/65R19, 255/60R20 and 275/45R22</b> all-season or off-road tires by trim and wheel, with the OCTA on exclusive 20 in and 22 in designs and 33-inch tires. <b>Pressures HELD as numbers:</b> the Owner Handbook Tire Pressures section, read this run, directs the driver to the tire pressure label on the car — pressures split by size, load and body, so NO single psi figure is published here; read the door-pillar label on the actual car. Check pressures cold, weekly, per the handbook owner-maintenance schedule. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Wheel / Lug Nuts — 2025 Land Rover Defender (Torque 140 Nm / 103 lb-ft, 5x120)',
oemBrand: 'Land Rover spec', oemPart: 'Wheel nuts — torque 140 Nm (103 lb-ft)',
rows: [
{ brand: 'Land Rover spec', part: 'Wheel nut set (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Torque <b>140 Nm (103 lb-ft)</b> for the road and spare wheel nuts, from JLR own Defender Vehicle Recovery Guide (Publication Part No. LRL 18 03 68 201, read this run: tighten the spare wheel lug nuts to 103 lb-ft / 140 Nm), consistent with the L663 handbook wheel-changing section. Bolt pattern 5x120 with a 72.6 mm centre bore per the L663 fitment data read this run. <b>Trap:</b> classic Defender (1983-2016) torque and nut figures are completely different — never mix the two generations. A locking wheel nut is fitted per the handbook — keep its key with the tool kit under the loadspace floor. Grey rows.'
},
{
partId: 'spare-tire', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Spare Tire — 2025 Land Rover Defender (Full-Size Spare, Rear-Door Mounted)',
oemBrand: 'Land Rover spec', oemPart: 'Full-size spare wheel and tire, rear-door mounted',
rows: [
{ brand: 'Land Rover spec', part: 'Full-size spare wheel and tire (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'The 2025 specification data read this run lists a <b>full-size spare tire mounted outside the rear</b> on an aluminum spare wheel across the range — this car does not rely on a sealant kit as its primary spare. The Owner Handbook read this run covers the full-size spare wheel and tire change, the tool kit beneath the loadspace floor and a supplied spare-wheel alignment tool. Match the spare size to the road tires fitted; an OCTA spare is OCTA-specific. Torque the spare nuts to 140 Nm (see the lug-nut entry). Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'TPMS Sensor — 2025 Land Rover Defender (Sensor Number HELD, Order by VIN)',
oemBrand: 'Land Rover spec', oemPart: 'TPMS sensor — number HELD, order by VIN',
rows: [
{ brand: 'Land Rover spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — the Owner Handbook TPMS section, read first-hand this run, states the system <b>provides a low pressure warning and does not re-inflate the tires</b>, and that pressures should be checked regularly with an accurate gauge when cold. <b>Sensor part number HELD:</b> no primary source read this run names the 2025 sensor, so none is published — order by VIN and match the frequency and number on the sensor removed. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: '12V Battery — 2025 Land Rover Defender (Size / Number HELD, Order by VIN)',
oemBrand: 'Land Rover spec', oemPart: '12V battery — size and number HELD, order by VIN',
rows: [
{ brand: 'Land Rover spec', part: '12V battery (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — the Owner Handbook Vehicle Battery section, read this run, covers battery care, jump-lead connection, battery removal and the battery monitoring system, but prints no battery size or part number in the text reachable this run, so both stay <b>HELD</b> — order by VIN and match the rating on the battery fitted. The P400, 130 P300 and OCTA mild-hybrid systems are separate from the 12V battery and are NOT owner-service parts. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Key Fob (Smart Key) Battery — 2025 Land Rover Defender (CR2032, Positive Side UP)',
oemBrand: 'Land Rover spec', oemPart: 'CR2032, positive (+) side upward',
rows: [
{ brand: 'Land Rover spec', part: 'CR2032 smart key battery', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Owner Handbook, Smart Key Battery Replacement, read first-hand this run: fit a <b>new and unused CR2032 battery with the positive (+) side upward</b>; use the emergency key blade to separate the smart key body, avoid touching the new battery (finger moisture and oil reduce life and corrode contacts), and if the low-battery warning does not clear, the replacement battery was not new. Replace the batteries in ALL smart keys when the warning appears. Grey rows.'
},
{
partId: 'wiper-blades', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Wiper Blades — 2025 Land Rover Defender (Blade Sizes HELD, Order by VIN)',
oemBrand: 'Land Rover spec', oemPart: 'Wiper blades — sizes HELD, order by VIN',
rows: [
{ brand: 'Land Rover spec', part: 'Wiper blade set (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — the Owner Handbook Wipers and Washers section, read this run, covers wiper operation, the rain sensor and the winter park position, but no blade length or number could be verified first-hand this run, so sizes stay <b>HELD</b> rather than copied from a retailer fitment chart — measure the blades fitted or order by VIN. Set the winter park position before lifting blades in freezing weather, per the handbook. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Windshield Washer Fluid — 2025 Land Rover Defender (Non-Freezing Washer Fluid, Weekly Level Check)',
oemBrand: 'Land Rover spec', oemPart: 'Non-freezing windshield washer fluid',
rows: [
{ brand: 'Land Rover spec', part: 'Windshield washer fluid', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Owner Handbook owner-maintenance schedule, read first-hand this run: windshield washer fluid level is a <b>WEEKLY check</b>, alongside engine oil, coolant, brake fluid and tire pressures. JLR handbook fluid data verified in this catalog specifies non-freezing windshield washer fluid for all vehicles. Reservoir capacity HELD — the handbook capacities table could not be read first-hand this run, so no litre figure is published. Grey rows.'
},
{
partId: 'front-brake-pads', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Front Brake Pads — 2025 Land Rover Defender (Brake-Package Split: LR134644 Standard / LR160069 Brembo)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR134644 (standard) / LR160069 (Brembo 380 mm)',
rows: [
{ brand: 'Brembo', part: 'P 44 028 (standard brakes)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR134644 (standard) / LR160069 (Brembo)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Brake-package split, exactly as verified in this catalog through 2024: standard brakes take <b>LR134644</b> (Delphi maker cross data naming the Defender L663, Brembo P 44 028 cross); the Brembo package with 380 mm front discs takes <b>LR160069</b> (Brembo P 44 023 cross). Measure the front disc and read the caliper before ordering — the split is by brake package, not by trim or engine. <b>OCTA excluded:</b> the OCTA runs larger 400 mm front discs with Brembo calipers per Land Rover launch material — neither pad here is asserted for it. Grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Front Brake Rotors — 2025 Land Rover Defender (Rotor Number HELD — 380 mm Brembo / 400 mm OCTA Discs Noted)',
oemBrand: 'Land Rover spec', oemPart: 'Front rotor — number HELD, order by brake package and VIN',
rows: [
{ brand: 'Land Rover spec', part: 'Front brake rotor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — disc sizes verified this run: <b>380 mm</b> front discs on the Brembo-package cars (per the pad verification in this catalog) and <b>400 mm</b> front discs on the OCTA (Land Rover launch material). <b>Rotor part numbers HELD:</b> no primary source read this run names a 2025 rotor number for any brake package, so none is published — measure the disc diameter, then order by brake package and VIN. Grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 Land Rover Defender (Number HELD, Order by VIN)',
oemBrand: 'Land Rover spec', oemPart: 'Rear brake pads — number HELD, order by VIN',
rows: [
{ brand: 'Land Rover spec', part: 'Rear brake pad set (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — <b>held honestly:</b> no primary source read this run names a rear pad number for the 2025 Defender, and the verified front-pad split (standard vs Brembo package) warns against guessing the rear axle from the front. The OCTA rear axle differs again (365 mm rear discs per Land Rover launch material). Order by VIN and match the pad shape removed. Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 Land Rover Defender (Rotor Number HELD — OCTA 365 mm Rear Discs Noted)',
oemBrand: 'Land Rover spec', oemPart: 'Rear rotor — number HELD, order by VIN',
rows: [
{ brand: 'Land Rover spec', part: 'Rear brake rotor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — the OCTA runs <b>365 mm rear discs</b> per Land Rover launch material read this run; standard-car rear disc sizes and every rear rotor part number stay <b>HELD</b>, because no primary source read this run names them. Measure the disc on the car and order by VIN. Grey rows.'
},
{
partId: 'drive-belt', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Drive Belt — 2025 Land Rover Defender (Belt Number HELD, Order by Engine and VIN)',
oemBrand: 'Land Rover spec', oemPart: 'Drive belt — number HELD, order by engine and VIN',
rows: [
{ brand: 'Land Rover spec', part: 'Drive belt (by engine and VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — <b>held honestly:</b> the 2025 range spans four unrelated belt drives (2.0L turbo I4, 3.0L I6 with electric supercharger and 48V system, 5.0L supercharged V8, 4.4L twin-turbo OCTA) and no primary source read this run names a belt number for any of them, so none is published and no belt is carried across engines. Order by engine and VIN, and inspect the tensioner and idlers at the same time. Grey rows.'
},
{
partId: 'differential-fluid', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Differential Fluid — 2025 Land Rover Defender (Specification HELD, Order by VIN)',
oemBrand: 'Land Rover spec', oemPart: 'Differential fluid — specification HELD',
rows: [
{ brand: 'Land Rover spec', part: 'Differential fluid (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — <b>held honestly:</b> no primary source read this run names a differential fluid specification or capacity for the 2025 Defender, so none is published rather than copied from an older Land Rover. The specification data read this run shows axle ratios and, on higher trims, an automatic rear locking differential — a locking-diff car and an open-diff car must not be assumed to share a fluid. Confirm the specification by VIN before draining. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Transfer Case Fluid — 2025 Land Rover Defender (Twin-Speed Transfer Box — Specification HELD)',
oemBrand: 'Land Rover spec', oemPart: 'Transfer case fluid — specification HELD',
rows: [
{ brand: 'Land Rover spec', part: 'Transfer case fluid (by VIN)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — every 2025 Defender uses a <b>twin-speed transfer box (high and low range)</b> per the 2025 specification data read this run, and the handbook read this run covers selecting high and low range — but no fluid specification or capacity for the box could be verified first-hand this run, so both stay <b>HELD</b>. Do not substitute transmission fluid (LifeguardFluid 8 is the gearbox answer, not a transfer-box answer) without a by-VIN confirmation. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 Land Rover Defender (Refrigerant Type and Charge HELD)',
oemBrand: 'Land Rover spec', oemPart: 'A/C refrigerant — type and charge HELD, see underhood label',
rows: [
{ brand: 'Land Rover spec', part: 'A/C refrigerant (per underhood label)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — the Owner Handbook owner-maintenance schedule, read this run, lists operating the A/C system among the frequent owner checks, but the refrigerant type and charge weight could not be verified first-hand this run, so both stay <b>HELD</b> — the underhood A/C label on the actual car governs, and R-134a and R-1234yf must never be mixed or substituted on a guess. Grey rows.'
},
{
partId: 'fuses-relays', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Fuses and Relays — 2025 Land Rover Defender (Ratings by Fuse-Box Diagram — No Universal Rating Published)',
oemBrand: 'Land Rover spec', oemPart: 'Fuses — rating per the fuse-box diagram for the car',
rows: [
{ brand: 'Land Rover spec', part: 'Fuse assortment (rating per fuse-box diagram)', price: '—', where: 'Amazon', nolisting: true },
],
companion: 'Spec entry — the Owner Handbook has a dedicated Fuses section, read this run in the handbook contents, but the fuse-box diagrams and ratings are printed as graphics that could not be read first-hand this run, so <b>no fuse rating or location is published here</b>. Replace a fuse only with the rating printed on the fuse-box diagram of the actual car, and treat a repeatedly blowing fuse as a fault to diagnose, not a rating to increase. Grey rows.'
},
// Batch 1037: Land Rover Defender 2026 first layer — built 2026-12-14.
{
partId: 'engine-specs', make: 'Land Rover', model: 'Defender', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Land Rover Defender (2.0L Turbo I4 / 3.0L MHEV I6 / 5.0L Supercharged V8 / 4.4L MHEV Twin-Turbo V8 OCTA, Automatic (S8), Premium — EPA-Verified Configurations For 2026; Outputs Carried, See Companion)',
oemBrand: 'Land Rover spec', oemPart: '2.0 L, 4 cyl, Automatic (S8), Turbo, Premium Gasoline; 3.0 L, 6 cyl MHEV, Automatic (S8), Turbo, Supercharger, Premium Gasoline; 5.0 L, 8 cyl, Automatic (S8), Supercharger, Premium Gasoline; 4.4 L, 8 cyl MHEV, Automatic (S8), Turbo, Premium Gasoline (EPA 2026 listings) — output figures carried in companion',
rows: [
{ brand: 'Land Rover spec', part: '2.0 L, 4 cyl, Automatic (S8), Turbo, Premium Gasoline; 3.0 L, 6 cyl MHEV, Automatic (S8), Turbo, Supercharger, Premium Gasoline; 5.0 L, 8 cyl, Automatic (S8), Supercharger, Premium Gasoline; 4.4 L, 8 cyl MHEV, Automatic (S8), Turbo, Premium Gasoline (EPA 2026 listings) — output figures carried in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: '2.0 L, 4 cyl, Automatic (S8), Turbo, Premium Gasoline; 3.0 L, 6 cyl MHEV, Automatic (S8), Turbo, Supercharger, Premium Gasoline; 5.0 L, 8 cyl, Automatic (S8), Supercharger, Premium Gasoline; 4.4 L, 8 cyl MHEV, Automatic (S8), Turbo, Premium Gasoline (EPA 2026 listings) — output figures carried in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 Land Rover Defender listings (PowerSearch and by-model pages, read first-hand this run) verify TWELVE US configurations for 2026, every one <b>Automatic (S8)</b> and <b>Premium Gasoline</b>: <b>90 2.0 L 4 cyl Turbo; 110 2.0 L 4 cyl Turbo; 90 / 110 / 110 Trophy / 130 P300 / 130 Outbound / 130 P400 MHEV 3.0 L 6 cyl Turbo + Supercharger; 110 MHEV 4.4 L 8 cyl Turbo (the OCTA car); 90 / 110 / 130 5.0 L 8 cyl Supercharger</b>. CARRIED CONTEXT (labelled, not 2026 verification): outputs from this catalog\'s live 2025 Defender layer — <b>P300 2.0L I4 (90/110) 296 hp / 295 lb-ft; P300 3.0L I6 (130 ONLY) 296 hp / 374 lb-ft; P400 3.0L I6 MHEV 395 hp / 406 lb-ft; P500 5.0L V8 493 hp / 450 lb-ft; P525 5.0L V8 518 hp / 461 lb-ft; OCTA P635 4.4L twin-turbo V8 MHEV 626 hp / 553 lb-ft, 110 only</b> — no Land Rover primary page for the 2026 US car was read first-hand this run (Land Rover USA now serves later model-year content), so no output is headlined as 2026-verified. <b>Fences:</b> the 130 P300 is a SIX-cylinder car despite its badge; the US Trophy Edition is the petrol 3.0L MHEV car EPA lists — the diesel Trophy sold in other markets is not a US car; the July 2026 Vertex / P380 / revised-OCTA announcements are model-year-2027 updates and no figure from them is used here. No diesel, PHEV or EV Defender appears in the EPA 2026 US listings. Grey rows.'
},
{
partId: 'engine-oil', make: 'Land Rover', model: 'Defender', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Land Rover Defender (Ingenium Petrol: 0W-20 STJLR.03.5006; V8 / OCTA: 0W-30 STJLR.03.5007 — CARRIED From The Live 2025 Layer, Capacity HELD)',
oemBrand: 'Land Rover spec', oemPart: 'Ingenium petrol (2.0L I4 / 3.0L I6): SAE 0W-20 — STJLR.51.5122, superseded by STJLR.03.5006; 5.0L V8 and 4.4L OCTA: SAE 0W-30 — STJLR.03.5007 — both CARRIED from the live 2025 layer, see companion; capacity HELD',
rows: [
{ brand: 'Land Rover spec', part: 'Ingenium petrol (2.0L I4 / 3.0L I6): SAE 0W-20 — STJLR.51.5122, superseded by STJLR.03.5006; 5.0L V8 and 4.4L OCTA: SAE 0W-30 — STJLR.03.5007 — both CARRIED from the live 2025 layer, see companion; capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: 'Ingenium petrol (2.0L I4 / 3.0L I6): SAE 0W-20 — STJLR.51.5122, superseded by STJLR.03.5006; 5.0L V8 and 4.4L OCTA: SAE 0W-30 — STJLR.03.5007 — both CARRIED from the live 2025 layer, see companion; capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 Land Rover primary source read this run prints an oil approval, grade or capacity, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled): this catalog\'s live 2025 Defender layer records the <b>Ingenium petrol cars on SAE 0W-20 meeting STJLR.51.5122, superseded by STJLR.03.5006</b> (Castrol EDGE Professional the recommended product in the handbook text read there), and the <b>5.0L supercharged V8 and 4.4L OCTA on SAE 0W-30 meeting STJLR.03.5007</b> — that V8 figure stood in the live layer on the Land Rover dealer channel, NOT on a first-hand handbook read, and it carries here with that same disclosure. <b>Capacity HELD</b> in both layers — fill to the electronic level check, never to a remembered litre figure. <b>Traps:</b> do NOT put the Ingenium 0W-20 answer into a V8 car on the strength of the shared Defender name, and the Defender 130 P300 is a six-cylinder car taking the I6 oil answer, not a 2.0L one. Confirm by VIN before buying. Grey rows.'
},
{
partId: 'oil-filter', make: 'Land Rover', model: 'Defender', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Land Rover Defender (Cartridge, By Engine/VIN — Numbers HELD For 2026, Order By VIN)',
oemBrand: 'Land Rover spec', oemPart: 'Oil filter cartridge (each, by engine/VIN) — numbers HELD for 2026, see companion',
rows: [
{ brand: 'Land Rover spec', part: 'Oil filter cartridge (each, by engine/VIN) — numbers HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: 'Oil filter cartridge (each, by engine/VIN) — numbers HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 cartridge number for any engine in this merged scope, and the V8 / OCTA numbers were HELD in this catalog\'s live 2025 layer too, so no number is headlined here. CARRIED CONTEXT (labelled, not 2026 headlines): the live layer carries the Ingenium cartridges <b>LR073669</b> for the 2.0L P300 (90/110) and <b>LR133455</b> for the 3.0L I6 (P400 AND the six-cylinder 130 P300) — named here only so the carried context is auditable; neither is asserted for 2026, and neither fits a V8 car. The filter CAP LR133514 is a separate service part, not the filter. <b>Trap:</b> the two Ingenium elements do not interchange — a 130 P300 ordered as a 2.0L car gets the wrong cartridge. Order by VIN and match the number on the element removed. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Land Rover', model: 'Defender', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Land Rover Defender (STJLR.651.5003, 50/50 OAT — CARRIED From The Live 2025 Layer, Capacity HELD)',
oemBrand: 'Land Rover spec', oemPart: 'STJLR.651.5003 (50/50 OAT) — CARRIED from the live 2025 layer, see companion',
rows: [
{ brand: 'Land Rover spec', part: 'STJLR.651.5003 (50/50 OAT) — CARRIED from the live 2025 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: 'STJLR.651.5003 (50/50 OAT) — CARRIED from the live 2025 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 Land Rover primary source read this run prints a coolant specification or capacity. CARRIED CONTEXT (labelled): this catalog\'s live 2025 Defender layer records JLR specification <b>STJLR.651.5003 — a 50/50 mix of water and long-life OAT antifreeze year-round</b>, from JLR\'s own TOPIx handbook fluids page as verified there through 2024, with coolant level a weekly owner check. Colour is typically orange/pink — do NOT buy by colour, and never top up with conventional antifreeze. <b>Capacity HELD</b> in both layers. Confirm by VIN before buying. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Land Rover', model: 'Defender', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Land Rover Defender (DOT 4, ISO 4925 Class 6 — CARRIED From The Live 2025 Layer)',
oemBrand: 'Land Rover spec', oemPart: 'DOT 4 ISO 4925 Class 6 — CARRIED from the live 2025 layer, see companion',
rows: [
{ brand: 'Land Rover spec', part: 'DOT 4 ISO 4925 Class 6 — CARRIED from the live 2025 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: 'DOT 4 ISO 4925 Class 6 — CARRIED from the live 2025 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 Land Rover primary source read this run prints a brake-fluid grade. CARRIED CONTEXT (labelled): this catalog\'s live 2025 Defender layer records <b>DOT 4 meeting ISO 4925 Class 6</b> (low-viscosity), Land Rover brake fluid recommended, per the JLR handbook fluid table verified there through 2024 — with the honest scope noted there that the table is a JLR-wide handbook spec, not an L663-specific page. Replace on a time schedule regardless of mileage, OCTA included. <b>Traps:</b> plain non-Class-6 DOT 4 is not the carried spec for this car\'s ABS/DSC hydraulics, and silicone DOT 5 is never acceptable. Only new fluid from a sealed container. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Land Rover', model: 'Defender', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Land Rover Defender (8-Speed Automatic (S8) Verified For 2026 — ZF LifeguardFluid 8 / LR023288 CARRIED, Fill Quantity HELD)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR023288 (ZF LifeguardFluid 8) — fluid CARRIED from the live 2025 layer, see companion; fill quantity HELD, service by VIN',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR023288 (ZF LifeguardFluid 8) — fluid CARRIED from the live 2025 layer, see companion; fill quantity HELD, service by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR023288 (ZF LifeguardFluid 8) — fluid CARRIED from the live 2025 layer, see companion; fill quantity HELD, service by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026: every 2026 Defender in the EPA listings runs an <b>Automatic (S8)</b> — an 8-speed automatic (EPA FuelEconomy.gov 2026 listings, read first-hand this run, all twelve configurations). CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2025 Defender layer records the Defender ZF 8HP takes <b>ZF LifeguardFluid 8 ONLY — Land Rover Oil No. LR023288</b>, from ZF\'s own approved-oils list for the 8HP as verified there through 2024, with the twin-speed transfer box across the range. <b>Held honestly:</b> no source read this run prints a 2026 fill quantity, so none is printed — level is set at a specified fluid temperature with the engine running, a workshop procedure, not a dipstick fill. Never substitute a generic multi-vehicle ATF on the strength of a retailer fitment line. Grey rows.'
},
{
partId: 'fuel', make: 'Land Rover', model: 'Defender', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Land Rover Defender (Premium Gasoline — EPA: 2.0L 110 20 Combined / 3.0L 90+110 20 Combined / OCTA 17 Combined / 5.0L 16 Combined — Verified For 2026)',
oemBrand: 'Land Rover spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings) — 2.0L: 90 19 MPG combined (18/21), 452 miles; 110 20 (18/22), 476 miles; 3.0L MHEV: 90 20 (18/23), 476 miles; 110 20 (18/22), 476 miles; 110 Trophy 17 (17/18), 405 miles; 130 P300 19 (17/21), 452 miles; 130 Outbound 18 (17/19), 428 miles; 130 P400 18 (16/20), 428 miles; 4.4L MHEV (OCTA) 110 17 (15/19), 405 miles; 5.0L: 90 16 (15/19), 381 miles; 110 16 (14/18); 130 16 (14/19); octane rule carried in companion',
rows: [
{ brand: 'Land Rover spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings) — 2.0L: 90 19 MPG combined (18/21), 452 miles; 110 20 (18/22), 476 miles; 3.0L MHEV: 90 20 (18/23), 476 miles; 110 20 (18/22), 476 miles; 110 Trophy 17 (17/18), 405 miles; 130 P300 19 (17/21), 452 miles; 130 Outbound 18 (17/19), 428 miles; 130 P400 18 (16/20), 428 miles; 4.4L MHEV (OCTA) 110 17 (15/19), 405 miles; 5.0L: 90 16 (15/19), 381 miles; 110 16 (14/18); 130 16 (14/19); octane rule carried in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings) — 2.0L: 90 19 MPG combined (18/21), 452 miles; 110 20 (18/22), 476 miles; 3.0L MHEV: 90 20 (18/23), 476 miles; 110 20 (18/22), 476 miles; 110 Trophy 17 (17/18), 405 miles; 130 P300 19 (17/21), 452 miles; 130 Outbound 18 (17/19), 428 miles; 130 P400 18 (16/20), 428 miles; 4.4L MHEV (OCTA) 110 17 (15/19), 405 miles; 5.0L: 90 16 (15/19), 381 miles; 110 16 (14/18); 130 16 (14/19); octane rule carried in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 Land Rover Defender listings (read first-hand this run) govern this headline: <b>every 2026 US Defender runs Premium Gasoline</b>, with the combined / city / highway MPG and total ranges printed in the oemPart line for each of the twelve configurations. <b>Movement disclosed:</b> several ratings MOVED for 2026 against this catalog\'s live 2025 layer — the 110 2.0L rises to 20 combined (18/22) from 19, the 90 MHEV 3.0L rises to 20 (18/23), and the 130 P300 MHEV rises to 19 (17/21) from 18 — copying the 2025 figures forward would be wrong for those cars. CARRIED CONTEXT (labelled, not 2026 verification): the live 2025 layer records from the L663 Owner Handbook — <b>premium unleaded 91 AKI recommended, 87 AKI minimum with reduced performance, fuels up to E15 maximum, never E85, never leaded fuel; tank 23.8 US gal</b> — EPA prints no octane number for 2026 in the pages read, so none is headlined here. <b>Fence:</b> no diesel Defender is EPA-listed for the US in 2026 — overseas diesel MPG figures are not this car. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Land Rover', model: 'Defender', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Land Rover Defender (LR133345 CARRIED From The Live 2025 Layer — See Companion)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR133345 — CARRIED from the live 2025 layer, see companion',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR133345 — CARRIED from the live 2025 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR133345 — CARRIED from the live 2025 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 Land Rover primary source read this run prints a cabin filter number. CARRIED CONTEXT (labelled): this catalog\'s live 2025 Defender layer carries cabin filter <b>LR133345</b> (206 x 202 x 35 mm; maker cross MANN CUK 21016 carbon) for the 90, 110 and 130 including the OCTA, standing there on the Purflux maker sheet for its CF12888 naming LAND ROVER DEFENDER (L663) and printing ROVER LR133345, as verified through 2024 with the cabin/HVAC housing unchanged for 2025 — that number is named here only so the carried context is auditable; it is not asserted as 2026-verified. Confirm by VIN before buying. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Land Rover', model: 'Defender', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Land Rover Defender (By Engine/VIN — Number HELD For 2026, Order By VIN)',
oemBrand: 'Land Rover spec', oemPart: 'Engine air filter (each, by engine/VIN) — number HELD for 2026, see companion',
rows: [
{ brand: 'Land Rover spec', part: 'Engine air filter (each, by engine/VIN) — number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: 'Engine air filter (each, by engine/VIN) — number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 element number, and this merged scope includes the OCTA, whose element was expressly NOT asserted in this catalog\'s live 2025 layer, so no number is headlined here. CARRIED CONTEXT (labelled, not a 2026 headline): the live 2025 layer carries <b>LR129322</b> for the Ingenium cars and the 5.0L V8 (OCTA excluded) — named here only so the carried context is auditable; it is not asserted for 2026 and never for the OCTA. <b>Trap:</b> the OCTA\'s uprated intake/cooling hardware means a standard Defender element must never be assumed for it. Order by VIN and match the element removed. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Land Rover', model: 'Defender', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Land Rover Defender (Numbers HELD For 2026 — Set Of 4 / 6 / 8 By Engine, Order By VIN)',
oemBrand: 'Land Rover spec', oemPart: 'Spark plugs (set of 4, 2.0L I4 / set of 6, 3.0L I6 / set of 8, V8 cars) — numbers HELD for 2026, see companion',
rows: [
{ brand: 'Land Rover spec', part: 'Spark plugs (set of 4, 2.0L I4 / set of 6, 3.0L I6 / set of 8, V8 cars) — numbers HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: 'Spark plugs (set of 4, 2.0L I4 / set of 6, 3.0L I6 / set of 8, V8 cars) — numbers HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 plug number for any engine, and the V8 / OCTA plug numbers were HELD in this catalog\'s live 2025 layer too, so none is headlined — the job quantities (set of 4 / 6 / 8 by engine) are the only headline, because a single plug or a four-pack on an eight-cylinder car is never the job. CARRIED CONTEXT (labelled, not 2026 headlines): the live layer carries the Ingenium plug as NGK <b>SILZKAR8G7Y (93710)</b> / Land Rover <b>LR091617</b>, factory gap 0.7 mm, for both Ingenium petrol engines — set of 4 for the 2.0L P300 (90/110), set of 6 for the P400 AND for the six-cylinder Defender 130 P300 despite its badge. That plug is NOT asserted for either V8, and the 5.0L and 4.4L engines are unrelated designs — do not assume they share a plug either. Counterfeit floor is checked on seller/listing evidence at hunt time, never on price alone. Order by VIN and match the number on a plug removed from the car. Grey rows are placeholders only.'
},
// Batch 2889: Land Rover Defender 2025 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-31
{
partId: 'engine-assembly', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 Land Rover Defender',
oemBrand: 'Land Rover (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Land Rover (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Land Rover source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2887-2891). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This single-year pick spans the 90, 110 and 130 bodies and FIVE gasoline powertrains, per this catalog\'s verified engine-specifications entries: P300 2.0L turbo I4 (296 hp / 295 lb-ft, 90/110), the Defender 130\'s P300 which is a 3.0L Ingenium I6 in a 296 hp / 374 lb-ft tune (NOT the 2.0L four), P400 3.0L Ingenium I6 MHEV (395 hp / 406 lb-ft), the 5.0L supercharged V8 in P500 (493 hp / 450 lb-ft) and P525 (518 hp / 461 lb-ft) tunes, and the OCTA\'s P635 4.4L twin-turbo V8 MHEV (626 hp / 553 lb-ft, 110 only). None of these engines interchange across families, and the two P300s do not interchange with each other. Order by the VIN and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2889: Land Rover Defender 2025 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-31
{
partId: 'transmission-assembly', make: 'Land Rover', model: 'Defender', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 Land Rover Defender',
oemBrand: 'Land Rover (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Land Rover (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Land Rover source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2887-2891). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type every version of this pick actually takes, per this catalog\'s verified fluid entry: the ZF 8HP 8-speed automatic (ZF LifeguardFluid 8, Land Rover LR023288). No manual is offered. The twin-speed transfer box is separate from this entry and takes its own fluid. Order by the body, engine and drivetrain actually fitted, and TCM programming and shift adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,15659,15660,15661,15662,15663,15664,15665,15666,15667,15668,15669,15670,15671,15672,15673,15674,15675,15676,15677,15678,15679,15680,15681,15682,15683,15684,15685,15686,15687,15688,15689,15690,15691,15692,15693,15694,15695,23375,23376,23377,23378,23379,23380,23381,23382,23383,23384,54655,54656]);
