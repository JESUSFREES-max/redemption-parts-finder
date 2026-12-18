RPF_REGISTER("alfa romeo|tonale", [
{
partId: 'oil-filter', make: 'Alfa Romeo', model: 'Tonale', y0: 2024, y1: 2025,
title: 'Oil Filter — 2024–2025 Alfa Romeo Tonale (1.3L PHEV — pick your engine below)',
oemBrand: 'Mopar (OEM)', oemPart: '68439517AA (1.3L PHEV)',
rows: [
{ brand: 'MANN-FILTER', part: 'W 79', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'W 79', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OC 727', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Mopar (OEM)', part: '68439517AA', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which engine does your Tonale have?',
helpText: 'The two Tonale engines take DIFFERENT oil filters (FCA TSB 01-001-24 parts table, which names the Tonale by name): the 1.3L plug-in hybrid takes 68439517AA; the 2.0L gasoline car takes 04892339BE. Tell them apart by the badge / charge door — the PHEV has a charging port and a 1.3L engine.',
options: [
{ label: '1.3L Plug-in Hybrid', useEntry: true },
{ label: '2.0L Turbo (gasoline)', oemBrand: 'Mopar (OEM)', oemPart: '04892339BE',
rows: [
{ brand: 'Mopar (OEM)', part: '04892339BE', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: '04892339BE', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 2.0L car: Mopar <b>04892339BE</b> — the leading zero is part of the number (some dealer pages drop it). <b>Held:</b> maker crosses for this filter — none confirmed in a maker catalog this pass, and Giulia/Stelvio crosses are NOT carried over.' }
]
},
companion: 'The 1.3L PHEV filter: Mopar <b>68439517AA</b> — FEBI\'s catalog for its 108865 names the Tonale and cross-references this number; MANN W 79 and MAHLE OC 727 cross it in maker data. Both numbers come from FCA TSB 01-001-24\'s spare-parts table naming the Tonale (and its Hornet platform twin). Do NOT use a Giulia/Stelvio filter on the strength of the Alfa badge. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Alfa Romeo', model: 'Tonale', y0: 2024, y1: 2025,
title: 'Engine Air Filter — 2024–2025 Alfa Romeo Tonale (1.3L PHEV — pick your engine below)',
oemBrand: 'Mopar (OEM)', oemPart: '68377763AA (1.3L PHEV)',
rows: [
{ brand: 'MAHLE', part: 'LX 5547', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MAHLE', part: 'LX 5547', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Mopar (OEM)', part: '68377763AA', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which engine does your Tonale have?',
helpText: 'The 1.3L plug-in hybrid and the 2.0L gasoline car take different air elements. The PHEV has a charging port; the 2.0L does not.',
options: [
{ label: '1.3L Plug-in Hybrid', useEntry: true },
{ label: '2.0L Turbo (gasoline)', oemBrand: 'Mopar (OEM)', oemPart: '68469692AA',
rows: [
{ brand: 'WIX', part: 'WA11508', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'WIX', part: 'WA11508', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Mopar (OEM)', part: '68469692AA', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 2.0L car: Mopar <b>68469692AA</b>, crossed by WIX <b>WA11508</b> in WIX\'s own catalog against that OE number.' }
]
},
companion: 'The 1.3L PHEV element: Mopar <b>68377763AA</b> — MAHLE\'s LX 5547 fitment names the 2024 Tonale 1.3L for it; the Mopar numbers rest on the Hornet/Tonale shared-powertrain dealer schedule plus the maker fitments. Replace every 30,000 miles / 3 years per the maintenance plan. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Alfa Romeo', model: 'Tonale', y0: 2024, y1: 2025,
title: 'Cabin Air Filter — 2024–2025 Alfa Romeo Tonale (both engines)',
oemBrand: 'Mopar (OEM)', oemPart: '68338536AA',
rows: [
{ brand: 'FEBI BILSTEIN', part: '100363', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FEBI BILSTEIN', part: '100363', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Mopar (OEM)', part: '68338536AA', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cabin filter <b>68338536AA</b> — FEBI BILSTEIN\'s own catalog for its 100363 lists the Alfa Romeo Tonale in the fit list and this number in its OE cross list; the Hornet (the Tonale\'s platform twin) dealer schedule names the same number for both engines. Replace every 12,000 miles. <b>Conflict disclosed:</b> a second Mopar number, 68267921AA (the Renegade/Compass filter family), is claimed for this car by secondary sources and sits in the same maker cross family — it is NOT proven to be the factory Tonale number, so match the old element\'s number and size before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Alfa Romeo', model: 'Tonale', y0: 2024, y1: 2025,
title: 'Spark Plugs — 2024–2025 Alfa Romeo Tonale (1.3L PHEV — pick your engine below)',
oemBrand: 'Mopar (OEM)', oemPart: '68644215AA (1.3L PHEV)',
rows: [
{ brand: 'NGK', part: 'ILKFR7A8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'ILKFR7A8', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Mopar (OEM)', part: '68644215AA', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which engine does your Tonale have?',
helpText: 'The 1.3L plug-in hybrid and the 2.0L gasoline car take different plugs on different change intervals (40,000 mi vs 60,000 mi). The PHEV has a charging port; the 2.0L does not.',
options: [
{ label: '1.3L Plug-in Hybrid', useEntry: true },
{ label: '2.0L Turbo (gasoline)', oemBrand: 'Mopar (OEM)', oemPart: '68292346AA',
rows: [
{ brand: 'Mopar (OEM)', part: '68292346AA', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: '68292346AA', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 2.0L car: Mopar <b>68292346AA</b>, set of 4, every 60,000 miles (Hornet/Tonale shared-powertrain dealer schedule). <b>Held:</b> this engine\'s NGK plug type — it was NOT confirmed in a primary source, so no NGK number is printed for the 2.0L; do not assume the 1.3L\'s plug fits it.' }
]
},
companion: 'Set of 4. The 1.3L PHEV plug: Alfa\'s Tonale Owner\'s Handbook engine tables print \'Spark plugs NGK ILKFR7A8\' for the 1.3L Plug-in Hybrid; the Mopar number <b>68644215AA</b> (replaces 68440226AA, every 40,000 miles) rests on the shared-powertrain Hornet dealer schedule — dealer-grade, flagged as such. Gap/torque figures from blogs are not printed. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Alfa Romeo', model: 'Tonale', y0: 2024, y1: 2025,
title: 'Coolant / Antifreeze — 2024–2025 Alfa Romeo Tonale (Mopar OAT, MS.90032)',
oemBrand: 'Mopar spec', oemPart: 'MS.90032 OAT (10 Year / 150,000 Mile formula)',
rows: [
{ brand: 'Mopar spec', part: 'OAT coolant meeting MS.90032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar spec', part: 'OAT coolant meeting MS.90032', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Tonale owner\'s manual specifies <b>Mopar Antifreeze/Coolant, 10 Year/150,000 Mile Formula OAT, meeting MS.90032</b> for the engine circuit AND the battery/power-electronics circuits. Capacities (manual): 1.3L engine 5.9 qt, battery/power electronics 7.4 qt (dealer service); 2.0L engine 7 qt, low-temperature circuit 2.3 qt. Never mix OAT with HOAT or conventional green coolant. <b>Held:</b> the bottled Mopar concentrate/premix SKU — not confirmed on a Mopar catalog page this pass. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Alfa Romeo', model: 'Tonale', y0: 2024, y1: 2025,
title: 'Brake Fluid — 2024–2025 Alfa Romeo Tonale (DOT 4)',
oemBrand: 'Mopar spec', oemPart: 'DOT 4 (Tutela Top Evo)',
rows: [
{ brand: 'Mopar spec', part: 'DOT 4 brake fluid (Tutela Top Evo)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar spec', part: 'DOT 4 brake fluid (Tutela Top Evo)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Tonale owner\'s manual\'s chassis-fluids table specifies <b>Mopar DOT 4 (Tutela Top Evo)</b> for the brake master cylinder, both engines. Change every <b>2 years</b> per the maintenance plan. DOT 5 silicone is never a substitute. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Alfa Romeo', model: 'Tonale', y0: 2024, y1: 2025,
title: 'Automatic Transmission Fluid — 2024–2025 Alfa Romeo Tonale (1.3L PHEV 6-speed — pick your transmission below)',
oemBrand: 'Mopar spec', oemPart: 'AW-1 ATF (1.3L PHEV 6-speed)',
rows: [
{ brand: 'Mopar spec', part: 'AW-1 Automatic Transmission Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar spec', part: 'AW-1 Automatic Transmission Fluid', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which transmission does your Tonale have?',
helpText: 'The two Tonales use different automatics with different fluids (owner manual chassis-fluids table): the 1.3L plug-in hybrid has a 6-speed hybrid automatic taking AW-1; the 2.0L gasoline car has a 9-speed automatic taking Mopar ZF 8 & 9 Speed ATF. The fluids are NOT interchangeable.',
options: [
{ label: '1.3L PHEV — 6-speed hybrid automatic', useEntry: true },
{ label: '2.0L — 9-speed automatic', oemBrand: 'Mopar spec', oemPart: 'ZF 8 & 9 Speed ATF',
rows: [
{ brand: 'Mopar spec', part: 'ZF 8 & 9 Speed ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar spec', part: 'ZF 8 & 9 Speed ATF', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 2.0L car: \'Use only Mopar ZF 8 & 9 Speed ATF Automatic Transmission Fluid, or equivalent\' (owner manual). Its PTU and rear differential take Mopar Synthetic Axle Lubricant SAE 75W-90 (API GL-5) — a separate fluid, not ATF.' }
]
},
companion: 'The 1.3L PHEV: \'Use only Mopar <b>AW-1</b> Automatic Transmission Fluid, or equivalent\' (owner manual) — the hybrid 6-speed is an AW-1 box; a generic multi-vehicle ATF that does not name AW-1 is not verified for it. The PHEV has no mechanical rear differential (the rear axle is the e-motor), so there is no rear-diff fluid service on that car. <b>Held:</b> the bottled Mopar SKUs for both fluids. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Alfa Romeo', model: 'Tonale', y0: 2024, y1: 2025,
title: 'Engine Oil — 2024–2025 Alfa Romeo Tonale (MS-13340 — 0W-30 for 1.3L, 5W-30 for 2.0L)',
oemBrand: 'Mopar spec', oemPart: 'MS-13340 — 0W-30 (1.3L PHEV) / 5W-30 (2.0L)',
rows: [
{ brand: 'Mopar spec', part: 'Engine oil meeting MS-13340 (match your grade below)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar spec', part: 'Engine oil meeting MS-13340 (match your grade below)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BOTH grades, from the Tonale owner\'s manual fluids table — both engines spec <b>MS-13340</b> full synthetic, but the GRADE splits: <b>1.3L PHEV = SAE 0W-30</b> (Mopar quart 68523988AA per FCA TSB 01-001-24); <b>2.0L = SAE 5W-30</b>, API SP / GF-6A (Mopar quart 68523981AA). Capacity 5 qt with filter, both engines. <b>Correction worth knowing:</b> the 2.0L does NOT take 0W-30 in US spec, whatever a generic oil finder says — the manual\'s table governs. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Alfa Romeo', model: 'Tonale', y0: 2024, y1: 2025,
title: '12V Battery — 2024–2025 Alfa Romeo Tonale (Group 47 / H5 AGM — read the label)',
oemBrand: 'Alfa Romeo spec', oemPart: 'Group 47 (H5) AGM, 650 CCA (Mopar number held)',
rows: [
{ brand: 'Alfa Romeo spec', part: 'Group 47 (H5) AGM battery', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Alfa Romeo spec', part: 'Group 47 (H5) AGM battery', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Interstate Batteries\' fitment for the Tonale is a single one: <b>Group 47 (H5), AGM, 650 CCA</b>. <b>Conflict disclosed:</b> one Hornet dealer page claims a Group 51R AGM for the platform twin, but that page contradicts the owner manual and FCA\'s TSB on several other specs and is not trusted over the battery maker\'s fitment — read the group size and CCA off the old battery\'s label before ordering either way. An AGM is required (start-stop / hybrid support); do not downgrade to a conventional battery. <b>Held:</b> the genuine Mopar battery number. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Alfa Romeo', model: 'Tonale', y0: 2024, y1: 2025,
title: 'Wiper Blades — 2024–2025 Alfa Romeo Tonale (26 in + 20 in front pair, 14 in rear)',
oemBrand: 'Bosch', oemPart: 'Aerotwin A 621 S (650 mm + 500 mm set)',
rows: [
{ brand: 'Bosch', part: 'Aerotwin A 621 S (650 + 500 mm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Bosch', part: 'Aerotwin A 621 S (650 + 500 mm)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Size entry — Bosch\'s fitment for the Tonale is the Aerotwin set <b>A 621 S</b>: <b>650 mm (26 in) driver + 500 mm (20 in) passenger</b>, Top Lock fitting; the rear blade is Bosch <b>H352, 14 in (350 mm)</b>. <b>Held:</b> the Mopar front wiper number (a circulating 68606998AA rests on a non-primary compilation only). No verified specific listing yet — grey rows.'
},
// Batch 1146: Alfa Romeo Tonale 2026 first layer (gas-only) — built 2026-12-15.
{
partId: 'engine-specs', make: 'Alfa Romeo', model: 'Tonale', y0: 2026, y1: 2026,
title: 'Engine — 2026 Alfa Romeo Tonale (2.0L Turbo ONLY, 268 hp / 295 lb-ft, 9-Speed, Q4 AWD — Verified For 2026; The 1.3L PHEV Is Gone From The US Lineup)',
oemBrand: 'Alfa Romeo spec', oemPart: 'EPA 2026: 1 configuration, 2.0 L 4-cyl Auto 9-spd AWD, Regular Gasoline, 24 mpg combined (21 city / 29 hwy), 324 mi, 13.5 gal; Alfa USA / Stellantis 2026: 2.0L turbo I4, 268 hp / 295 lb-ft, 9-speed automatic, Q4 AWD (pricing in conflict — see companion)',
rows: [
{ brand: 'Alfa Romeo spec', part: 'EPA 2026: 1 configuration, 2.0 L 4-cyl Auto 9-spd AWD, Regular Gasoline, 24 mpg combined (21 city / 29 hwy), 324 mi, 13.5 gal; Alfa USA / Stellantis 2026: 2.0L turbo I4, 268 hp / 295 lb-ft, 9-speed automatic, Q4 AWD (pricing in conflict — see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Alfa Romeo spec', part: 'EPA 2026: 1 configuration, 2.0 L 4-cyl Auto 9-spd AWD, Regular Gasoline, 24 mpg combined (21 city / 29 hwy), 324 mi, 13.5 gal; Alfa USA / Stellantis 2026: 2.0L turbo I4, 268 hp / 295 lb-ft, 9-speed automatic, Q4 AWD (pricing in conflict — see companion)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 from primary sources read first-hand this run. EPA FuelEconomy.gov certifies <b>exactly ONE 2026 Tonale configuration — Tonale AWD, 2.0 L 4-cylinder, Automatic 9-speed, Regular Gasoline: 24 mpg combined (21 city / 29 highway), 324-mile range, 13.5-gallon tank</b> (EPA vehicle id 50115). There is no second configuration and no plug-in hybrid. Alfa Romeo USA\'s own 2026 Tonale page verifies the car itself: <b>2.0L Direct Injection DOHC Turbocharged I4, maximum 268 horsepower and 295 pound-feet of torque, nine-speed automatic, standard Q4 All-Wheel Drive</b>, in three trims — <b>Sprint (18-inch wheels), Veloce (19-inch wheels, red Brembo calipers) and Sport Speciale (exclusive 20-inch wheels)</b> — and Alfa\'s FAQ states it in plain words: <b>\'The 2026 Alfa Romeo Tonale exclusively features a turbocharged 2.0L I4 engine\'</b> and, asked whether the hybrid or plug-in hybrid is still available in the US for 2026, <b>\'No, the 2026 Alfa Romeo Tonale is only available in its gas-powered model for 2026.\'</b> Stellantis North America\'s \'What\'s New for 2026\' agrees — a single powertrain line (2.0-litre turbo I-4, 268 hp / 295 lb-ft, nine-speed automatic, Q4 AWD), 0–60 mph in an estimated 6.5 seconds, top speed 140 mph, availability Q1 2026, and no hybrid listed anywhere. Alfa-hosted 2026 window stickers confirm the hardware on real US cars: \'2.0L I4 DOHC DI Turbo Engine with Stop/Start\', \'9-Speed 948TE/9HP Automatic Transmission\', 13.5-gallon tank, final assembly Pomigliano, Italy, and <b>225/55R18 all-season tires on the Sprint sticker</b>. <b>Held:</b> the Veloce 235/45R19 and Sport Speciale 235/40R20 tire sizes circulating on dealer and tire-shop pages were NOT read in a primary source this run, so they are not headlined here — read the tire label on the car. <b>Price conflict disclosed, governing source named:</b> Stellantis\'s US launch release (Nov 19, 2025) priced the car at <b>Sprint $36,995 / Veloce $41,495 / Sport Speciale $41,495</b> excluding a $3,250 destination charge, while EPA prints an MSRP range of <b>$37,495–$41,995</b> and Alfa-hosted stickers show a <b>$37,495 Sprint base price</b> — the figures do not agree, so no single price list is settled here; the window sticker on the specific car governs. <b>Fenced:</b> the European 2026 Tonale (1.5L MHEV, 1.3L PHEV) is a different market\'s car and no European figure is used in this batch. Grey rows.'
},
{
partId: 'engine-oil', make: 'Alfa Romeo', model: 'Tonale', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Alfa Romeo Tonale (2.0L ONLY: MS-13340 5W-30, 5 qt — CARRIED From The Live 2024–2025 Layer, 2.0L Line Only)',
oemBrand: 'Mopar spec', oemPart: 'MS-13340 — 5W-30 (2.0L, the only 2026 engine), 5 qt with filter — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (Tonale owner manual records as cited there)',
rows: [
{ brand: 'Mopar spec', part: 'MS-13340 — 5W-30 (2.0L, the only 2026 engine), 5 qt with filter — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (Tonale owner manual records as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar spec', part: 'MS-13340 — 5W-30 (2.0L, the only 2026 engine), 5 qt with filter — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (Tonale owner manual records as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Tonale manual was read this run, so this spec is carried from the live 2024–2025 Tonale layer, 2.0L line only, because the 2026 car verified in engine-specs is that same 2.0L powertrain as the sole engine: the Tonale owner\'s manual fluids table specs <b>MS-13340 full synthetic, SAE 5W-30, API SP / GF-6A</b> for the 2.0L (Mopar quart 68523981AA), <b>capacity 5 qt with filter</b>. <b>Fenced:</b> the 1.3L PHEV\'s SAE 0W-30 grade does NOT describe any US 2026 car — the PHEV is gone (see engine-specs) — and the live layer\'s correction stands: the 2.0L does NOT take 0W-30 in US spec, whatever a generic oil finder says. Confirm against the 2026 car\'s own manual before any fill. Grey rows.'
},
{
partId: 'oil-filter', make: 'Alfa Romeo', model: 'Tonale', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Alfa Romeo Tonale (2.0L ONLY: Mopar 04892339BE — CARRIED From The Live 2024–2025 Layer, 2.0L Line Only)',
oemBrand: 'Mopar (OEM)', oemPart: '04892339BE (2.0L, the only 2026 engine) — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (FCA TSB 01-001-24 record as cited there)',
rows: [
{ brand: 'Mopar (OEM)', part: '04892339BE (2.0L, the only 2026 engine) — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (FCA TSB 01-001-24 record as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: '04892339BE (2.0L, the only 2026 engine) — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (FCA TSB 01-001-24 record as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. Carried from the live 2024–2025 Tonale layer, 2.0L line only: Mopar <b>04892339BE</b> — the leading zero is part of the number (some dealer pages drop it) — from FCA TSB 01-001-24\'s spare-parts table, which names the Tonale by name. <b>Held, as in the live layer:</b> maker crosses for this filter — none was confirmed in a maker catalog in the live layer\'s pass, so none is printed here. <b>Fenced:</b> the 1.3L PHEV filter 68439517AA does NOT fit the story of a US 2026 car (no PHEV exists), and Giulia/Stelvio filters are not carried over on the strength of the Alfa badge. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Alfa Romeo', model: 'Tonale', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Alfa Romeo Tonale (2.0L ONLY: Mopar 68292346AA, Set Of 4, 60,000 mi — CARRIED From The Live 2024–2025 Layer, 2.0L Line Only; NGK Type HELD)',
oemBrand: 'Mopar (OEM)', oemPart: '68292346AA (2.0L, the only 2026 engine), set of 4 — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (shared-powertrain dealer schedule as cited there)',
rows: [
{ brand: 'Mopar (OEM)', part: '68292346AA (2.0L, the only 2026 engine), set of 4 — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (shared-powertrain dealer schedule as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: '68292346AA (2.0L, the only 2026 engine), set of 4 — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (shared-powertrain dealer schedule as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. Set of 4. Carried from the live 2024–2025 Tonale layer, 2.0L line only: Mopar <b>68292346AA</b>, replaced every <b>60,000 miles</b> — provenance exactly as the live layer states it: the Hornet/Tonale shared-powertrain dealer schedule (the 2.0L powertrain is genuinely shared with the Dodge Hornet, and the figure is labelled shared, not Tonale-manual-verified). <b>Held, as in the live layer:</b> this engine\'s NGK plug type — it was NOT confirmed in a primary source, so no NGK number is printed for the 2.0L. <b>Fenced:</b> the 1.3L PHEV plug (NGK ILKFR7A8 / Mopar 68644215AA, 40,000-mile interval) belongs to a powertrain no US 2026 car has — do not assume it fits the 2.0L. Gap/torque figures from blogs are not printed. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Alfa Romeo', model: 'Tonale', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Alfa Romeo Tonale (2.0L ONLY: Mopar 68469692AA — CARRIED From The Live 2024–2025 Layer, 2.0L Line Only)',
oemBrand: 'Mopar (OEM)', oemPart: '68469692AA (2.0L, the only 2026 engine) — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (WIX WA11508 maker record as cited there)',
rows: [
{ brand: 'Mopar (OEM)', part: '68469692AA (2.0L, the only 2026 engine) — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (WIX WA11508 maker record as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: '68469692AA (2.0L, the only 2026 engine) — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (WIX WA11508 maker record as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. Carried from the live 2024–2025 Tonale layer, 2.0L line only: Mopar <b>68469692AA</b>, crossed by WIX <b>WA11508</b> in WIX\'s own catalog against that OE number. This is one of the genuinely shared platform figures, labelled as the live layer labels it: the same element also serves the Dodge Hornet and the Jeep Compass 2.0L platform-mates — shared because the maker catalog says so, not assumed from the platform. Replace every 30,000 miles / 3 years per the maintenance plan carried in the live layer. <b>Fenced:</b> the 1.3L PHEV element 68377763AA (MAHLE LX 5547) is a different part for a powertrain no US 2026 car has. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Alfa Romeo', model: 'Tonale', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Alfa Romeo Tonale (Mopar 68338536AA — CARRIED From The Live 2024–2025 Layer)',
oemBrand: 'Mopar (OEM)', oemPart: '68338536AA — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (FEBI Bilstein 100363 maker record as cited there)',
rows: [
{ brand: 'Mopar (OEM)', part: '68338536AA — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (FEBI Bilstein 100363 maker record as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: '68338536AA — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (FEBI Bilstein 100363 maker record as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. The cabin filter does not split by engine in the live layer (both 2024–2025 powertrains take it), and the 2026 car is the same cabin, so the live figure carries whole: cabin filter <b>68338536AA</b> — FEBI BILSTEIN\'s own catalog for its 100363 lists the Alfa Romeo Tonale in the fit list and this number in its OE cross list; replace every <b>12,000 miles</b> (the interval rests on the Hornet owner manual in the live layer\'s record — the Hornet is the platform twin, and the provenance is labelled, not hidden). <b>Conflict disclosed, as in the live layer:</b> a second Mopar number, 68267921AA (the Renegade/Compass filter family), is claimed for this car by secondary sources and sits in the same maker cross family — it is NOT proven to be the factory Tonale number, so match the old element\'s number and size before ordering. Behind the glove box. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Alfa Romeo', model: 'Tonale', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Alfa Romeo Tonale (2.0L ONLY: Mopar OAT MS.90032, 7 qt + 2.3 qt Low-Temp — CARRIED From The Live 2024–2025 Layer, 2.0L Line Only)',
oemBrand: 'Mopar spec', oemPart: 'MS.90032 OAT (10 Year / 150,000 Mile formula) — 2.0L capacities CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (Tonale owner manual records as cited there)',
rows: [
{ brand: 'Mopar spec', part: 'MS.90032 OAT (10 Year / 150,000 Mile formula) — 2.0L capacities CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (Tonale owner manual records as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar spec', part: 'MS.90032 OAT (10 Year / 150,000 Mile formula) — 2.0L capacities CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (Tonale owner manual records as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. Carried from the live 2024–2025 Tonale layer, 2.0L line only: the Tonale owner\'s manual specifies <b>Mopar Antifreeze/Coolant, 10 Year/150,000 Mile Formula OAT, meeting MS.90032</b>, with 2.0L capacities of <b>7 qt engine circuit and 2.3 qt low-temperature circuit</b>. Never mix OAT with HOAT or conventional green coolant. <b>Fenced:</b> the 1.3L PHEV\'s capacities (5.9 qt engine, 7.4 qt battery/power-electronics, dealer service) belong to a powertrain no US 2026 car has — there is no battery coolant circuit to service on a 2026 Tonale. <b>Held, as in the live layer:</b> the bottled Mopar concentrate/premix SKU — not confirmed on a Mopar catalog page. <b>Hornet fence:</b> the coolant capacities in this catalog\'s Dodge Hornet entries were read from the Hornet manual for the Hornet — they are not borrowed here; this entry\'s figures are the Tonale manual\'s own, as carried in the live Tonale layer. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Alfa Romeo', model: 'Tonale', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Alfa Romeo Tonale (DOT 4, Tutela Top Evo — CARRIED From The Live 2024–2025 Layer)',
oemBrand: 'Mopar spec', oemPart: 'DOT 4 (Tutela Top Evo) — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (Tonale owner manual records as cited there)',
rows: [
{ brand: 'Mopar spec', part: 'DOT 4 (Tutela Top Evo) — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (Tonale owner manual records as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar spec', part: 'DOT 4 (Tutela Top Evo) — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (Tonale owner manual records as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. The brake-fluid spec does not split by engine in the live layer, so it carries whole: the Tonale owner\'s manual\'s chassis-fluids table specifies <b>Mopar DOT 4 (Tutela Top Evo)</b> for the brake master cylinder. Change every <b>2 years</b> per the maintenance plan. DOT 5 silicone is never a substitute. The 2026 car\'s Brembo calipers (standard on Veloce and Sport Speciale per Alfa USA\'s 2026 page and Stellantis\'s What\'s New) do not change the fluid spec carried here — but no 2026 manual was read this run, so confirm against the 2026 car\'s reservoir cap or manual before buying. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Alfa Romeo', model: 'Tonale', y0: 2026, y1: 2026,
title: 'Automatic Transmission Fluid — 2026 Alfa Romeo Tonale (2.0L ONLY: 9-Speed, Mopar ZF 8 & 9 Speed ATF — CARRIED From The Live 2024–2025 Layer, 2.0L Line Only)',
oemBrand: 'Mopar spec', oemPart: 'ZF 8 & 9 Speed ATF (2.0L 9-speed, the only 2026 transmission) — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (Tonale owner manual records as cited there)',
rows: [
{ brand: 'Mopar spec', part: 'ZF 8 & 9 Speed ATF (2.0L 9-speed, the only 2026 transmission) — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (Tonale owner manual records as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar spec', part: 'ZF 8 & 9 Speed ATF (2.0L 9-speed, the only 2026 transmission) — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (Tonale owner manual records as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. The transmission itself IS verified for 2026 (EPA: Auto 9-spd; Alfa-hosted stickers: \'9-Speed 948TE/9HP Automatic Transmission\'); the fluid spec is carried from the live 2024–2025 Tonale layer, 2.0L line only: \'Use only <b>Mopar ZF 8 & 9 Speed ATF</b> Automatic Transmission Fluid, or equivalent\' (owner manual). The 2.0L car\'s PTU and rear differential take Mopar Synthetic Axle Lubricant SAE 75W-90 (API GL-5) — a separate fluid, not ATF. <b>Fenced:</b> the 1.3L PHEV\'s AW-1 fluid and its 6-speed hybrid automatic are gone with the PHEV — AW-1 never goes in a US 2026 Tonale. <b>Held, as in the live layer:</b> the bottled Mopar SKU for this fluid. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Alfa Romeo', model: 'Tonale', y0: 2026, y1: 2026,
title: '12V Battery — 2026 Alfa Romeo Tonale (Group 47 / H5 AGM, 650 CCA — CARRIED From The Live 2024–2025 Layer; Mopar Number HELD)',
oemBrand: 'Alfa Romeo spec', oemPart: 'Group 47 (H5) AGM, 650 CCA (Mopar number held) — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (Interstate Batteries fitment as cited there)',
rows: [
{ brand: 'Alfa Romeo spec', part: 'Group 47 (H5) AGM, 650 CCA (Mopar number held) — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (Interstate Batteries fitment as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Alfa Romeo spec', part: 'Group 47 (H5) AGM, 650 CCA (Mopar number held) — CARRIED from the live 2024–2025 Alfa Romeo Tonale layer (Interstate Batteries fitment as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification, with the live layer\'s provenance and conflict carried whole: Interstate Batteries\' fitment for the Tonale is a single one — <b>Group 47 (H5), AGM, 650 CCA</b>. An AGM is required (stop-start support — the 2026 stickers confirm the 2.0L carries Stop/Start); do not downgrade to a conventional battery. <b>Conflict disclosed, as in the live layer:</b> one Hornet dealer page claims a Group 51R AGM for the platform twin, but that page contradicts the owner manual and FCA\'s TSB on several other specs and is not trusted over the battery maker\'s fitment — read the group size and CCA off the old battery\'s label before ordering either way. That Hornet page is the ONLY Hornet-sourced battery claim in this entry, and it is carried as a rejected claim, not a spec. <b>Held:</b> the genuine Mopar battery number. Grey rows.'
}
], [2632,2633,2634,2635,2636,2637,2638,2639,2640,2641,24172,24173,24174,24175,24176,24177,24178,24179,24180,24181]);
