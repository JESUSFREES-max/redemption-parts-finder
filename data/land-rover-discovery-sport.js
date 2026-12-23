RPF_REGISTER("land rover|discovery sport", [
{
partId: 'oil-filter', make: 'Land Rover', model: 'Discovery Sport', engine: '2.0L GTDi', y0: 2015, y1: 2017,
title: 'Oil Filter — 2015–2017 Land Rover Discovery Sport (2.0L GTDi, spin-on)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR096524',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR096524', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR096524', price: '—', where: 'eBay', nolisting: true }
],
companion: 'SPIN-ON canister for the Ford-derived 2.0 GTDi (2015–2017) — <b>LR096524</b> (supersedes LR025306), from Land Rover\'s own Trade Parts Catalogue. <b>Trap:</b> the Ingenium cars take a completely different CARTRIDGE (next entry) — Land Rover\'s trade catalogue prints only this number against \'2.0TP\' and does not separate the Ingenium, which is exactly how the wrong filter gets ordered. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Land Rover', model: 'Discovery Sport', engine: '2.0L Ingenium', y0: 2018, y1: 2023,
title: 'Oil Filter — 2018–2023 Land Rover Discovery Sport (2.0L Ingenium, cartridge)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR073669',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 6024 z', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 6024 z', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 1138D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR073669', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE element for the 2.0 Ingenium petrol (2018–2023) — <b>LR073669</b> (Jaguar form JDE37128), verified for the Ingenium Discovery Sport by name in specialist fitment data with MANN HU 6024 z / MAHLE OX 1138D maker crosses. The same cartridge also serves the Ingenium diesel — it is NOT a diesel-only part. <b>Trap:</b> 2015–2017 GTDi cars take the spin-on LR096524, not this cartridge. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Land Rover', model: 'Discovery Sport', engine: '2.0L GTDi', y0: 2015, y1: 2017,
title: 'Engine Air Filter — 2015–2017 Land Rover Discovery Sport (2.0L GTDi)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR029078',
rows: [
{ brand: 'MANN-FILTER', part: 'C 29 006', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 29 006', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LX 3246', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR029078', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Element for the GTDi car — <b>LR029078</b> from Land Rover\'s Trade Parts Catalogue (which flags it \'check fitment with retailer\'). <b>Trap:</b> the split is by ENGINE, not just year — Ingenium cars (incl. early Ingenium diesels) take LR071942. Check which engine is in the car. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Land Rover', model: 'Discovery Sport', engine: '2.0L Ingenium', y0: 2018, y1: 2023,
title: 'Engine Air Filter — 2018–2023 Land Rover Discovery Sport (2.0L Ingenium)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR071942',
rows: [
{ brand: 'MANN-FILTER', part: 'C 28 022', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 28 022', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LX 4392', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR071942', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Element for the Ingenium car — <b>LR071942</b> (Jaguar form T2H8107), with MANN C 28 022 / MAHLE LX 4392 maker crosses naming this element. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Land Rover', model: 'Discovery Sport', y0: 2015, y1: 2023,
title: 'Cabin Air Filter — 2015–2023 Land Rover Discovery Sport (VIN split — both designs)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR056138 (up to VIN KH999999) — pick by VIN below',
rows: [
{ brand: 'MANN-FILTER', part: 'CUK 2733 (carbon)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 2733 (carbon)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR056138', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'What does your Discovery Sport VIN end with? (cabin filter split)',
helpText: 'The cabin filter splits by VIN, NOT by model year: cars up to VIN KH999999 take one filter, facelift cars from LH000001 take a different one. The VIN is on the driver door jamb sticker and the windshield plate. Do not convert the split to a calendar year — check the VIN.',
options: [
{ label: 'Up to KH999999 (pre-facelift)', useEntry: true },
{ label: 'LH000001 on (facelift)', oemBrand: 'Land Rover (OEM)', oemPart: 'LR115835 (carbon) / LR115784 (plain)',
rows: [
{ brand: 'MANN-FILTER', part: 'CUK 28016 (carbon)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 28016 (carbon)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LAK 1137', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR115835', price: '—', where: 'eBay', nolisting: true }
],
note: 'The facelift car: carbon <b>LR115835</b> / plain LR115784 (272 x 194 x 44 mm) — Purflux maker sheets name the Discovery Sport and the Evoque II (L551) together for these numbers, with MANN CU/CUK 28016 and MAHLE LA/LAK 1137 crosses.' }
]
},
companion: 'Pre-facelift cars (VIN up to KH999999): <b>LR056138</b>, MANN CU/CUK/FP 2733 family. <b>Trap:</b> LR036369 sold everywhere as a Discovery Sport cabin filter is actually a Discovery 5 / Range Rover Sport filter — do NOT order it for this car. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Land Rover', model: 'Discovery Sport', engine: '2.0L GTDi', y0: 2015, y1: 2017,
title: 'Spark Plugs — 2015–2017 Land Rover Discovery Sport (2.0L GTDi, 14 mm)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR123892',
rows: [
{ brand: 'NGK', part: 'ILTR6G8G (96621)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'ILTR6G8G (96621)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR123892', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 4. GTDi plug <b>LR123892</b> — NGK\'s application list ties the 14 mm <b>ILTR6G8G</b> to the Discovery Sport 2.0 EcoBoost 2014–2017 by name. <b>Trap:</b> LR032080, attached to \'Discovery\' all over gap websites, is the 5.0 V8 plug for the big Discovery — NOT this car. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Land Rover', model: 'Discovery Sport', engine: '2.0L Ingenium', y0: 2018, y1: 2023,
title: 'Spark Plugs — 2018–2023 Land Rover Discovery Sport (2.0L Ingenium, 12 mm)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR091617',
rows: [
{ brand: 'NGK', part: 'SILZKAR8G7Y (93710)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKAR8G7Y (93710)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR091617', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 4. Ingenium plug <b>LR091617</b> — a 12 mm plug (NGK <b>SILZKAR8G7Y</b>, factory gap 0.7 mm per NGK spec data); NGK\'s list names the Discovery Sport 1,997 cc car for it. <b>The plug DIAMETER is the tell:</b> GTDi = 14 mm, Ingenium = 12 mm — the two do not interchange. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Land Rover', model: 'Discovery Sport', y0: 2015, y1: 2023,
title: 'Coolant / Antifreeze — 2015–2023 Land Rover Discovery Sport (STJLR.651.5003)',
oemBrand: 'Land Rover spec', oemPart: 'STJLR.651.5003 (50/50 OAT)',
rows: [
{ brand: 'Land Rover spec', part: 'STJLR.651.5003 coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: 'STJLR.651.5003 coolant', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — JLR specification <b>STJLR.651.5003</b>, a 50/50 mix of water and long-life OAT antifreeze year-round, from JLR\'s own TOPIx handbook fluids page. Colour is typically orange/pink — do NOT buy by colour. <b>Never</b> top up with conventional antifreeze. The concentrate bottle STC50529 appears in trade consumables listings (not handbook-verified). No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Land Rover', model: 'Discovery Sport', y0: 2015, y1: 2023,
title: 'Brake Fluid — 2015–2023 Land Rover Discovery Sport (DOT 4, ISO 4925 Class 6)',
oemBrand: 'Land Rover spec', oemPart: 'DOT 4 ISO 4925 Class 6',
rows: [
{ brand: 'Land Rover spec', part: 'DOT 4 Class 6 brake fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: 'DOT 4 Class 6 brake fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>DOT 4 meeting ISO 4925 Class 6</b> (low-viscosity), Land Rover brake fluid recommended, per the current JLR handbook fluid table. <b>Honest scope:</b> that table is a JLR-wide handbook spec, not an L550/L551-specific page — flagged here as such. Trade listings carry the bottle as LR052652 (500 ml). Replace on a time schedule regardless of mileage. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Land Rover', model: 'Discovery Sport', y0: 2015, y1: 2023,
title: 'Transmission Fluid — 2015–2023 Land Rover Discovery Sport (ZF 9HP, LifeguardFluid 9)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR023288 (ZF LifeguardFluid 9)',
rows: [
{ brand: 'ZF', part: 'LifeguardFluid 9', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ZF', part: 'LifeguardFluid 9', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR023288', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the ZF 9-speed (9HP48 pre-facelift; facelift US listings name the 9HP50 — same 9HP family) takes <b>ZF LifeguardFluid 9</b> ONLY, per ZF\'s own product position; the Land Rover bottle is <b>LR023288</b> (check-rotation correction 2026-12-07: the ZF TE-ML 11 list places LR023288 under LifeguardFluid 8, while the ZF LifeguardFluid 9 cross-reference names the same bottle “valid for service and ZF re-manufactured transmissions only” — the 9HP required fill spec is LifeguardFluid 9, so confirm the bottle by VIN at a Land Rover parts counter before filling). ZF recommends a change at 150,000 km despite \'lifetime fill\' language. <b>Trap:</b> TYK500050 quoted on some 9HP pages is Land Rover\'s OLDER ATF 402 bottle — the claims conflict and TYK500050 is held, not published as the 9HP fluid. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Land Rover', model: 'Discovery Sport', y0: 2015, y1: 2023,
title: '12V Battery — 2015–2023 Land Rover Discovery Sport (H7/94R AGM spec — OEM number held)',
oemBrand: 'Land Rover spec', oemPart: 'H7 / 94R AGM, 80 Ah, 800 A (EN) — LR number held',
rows: [
{ brand: 'Land Rover spec', part: 'H7/94R AGM 80 Ah', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: 'H7/94R AGM 80 Ah', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Varta\'s OE catalogue data for this car: <b>AGM, 80 Ah, 800 A (EN), 315 x 175 x 190 mm, positive right</b> — US group H7/94R AGM. The handbook confirms the car is fitted with \'either an AGM battery or a low maintenance battery\' — never present a flooded battery as the default. <b>Held:</b> Land Rover\'s trade catalogue lists TWO battery numbers (LR038128 and LR091092) side by side with no capacity split, so which LR number is this AGM is unresolved — none is published; match the spec and the old label. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Land Rover', model: 'Discovery Sport', y0: 2015, y1: 2023,
title: 'Front Brake Pads — 2015–2023 Land Rover Discovery Sport (brake-size split)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR128263 (17 in brakes, 325 mm) — pick your brake size below',
rows: [
{ brand: 'Brembo', part: 'P 44 026', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 44 026', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR128263', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which front brakes does your Discovery Sport have? (brake size)',
helpText: 'Front pads split by BRAKE PACKAGE, not trim: the 17-inch brake (325 mm front discs) and the 18-inch brake take different pads. Measure the front disc diameter across the face — about 325 mm settles the common car. When in doubt, the brake size is on the build data a Land Rover parts counter can read from your VIN.',
options: [
{ label: '17 in brakes (325 mm discs)', useEntry: true },
{ label: '18 in brakes', oemBrand: 'Land Rover (OEM)', oemPart: 'LR091308',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR091308', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR091308', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 18-inch brake car: <b>LR091308</b>, from Land Rover\'s Trade Parts Catalogue (the size mapping comes from the same catalogue\'s Evoque section, which maps these identical numbers by size: 17 in = LR128263, 18 in = LR091308). No maker cross was verified for this pad this pass — OEM rows only.' }
]
},
companion: 'The 17-inch brake car (325 mm discs): <b>LR128263</b> — Brembo\'s application data fits its <b>P 44 026</b> to the Discovery Sport \'for brake disc diameter 325 mm; Brake Size 17in\' with LR128263 among its primary OE references. <b>Trap:</b> Brembo P 44 023 / P 44 022 belong to the big Range Rover / Discovery 5 systems — not this car. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Land Rover', model: 'Discovery Sport', y0: 2015, y1: 2023,
title: 'Rear Brake Pads — 2015–2023 Land Rover Discovery Sport (VIN x brake size — US cars are AWD)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR123010 (pre-facelift AWD) — pick by VIN / brake size below',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR123010', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR123010', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which rear pads does your Discovery Sport take? (VIN + brake size)',
helpText: 'Rear pads split by VIN first (up to KH999999 vs LH000001 on), then by brake size on facelift cars. US cars are AWD. The VIN is on the driver door jamb sticker; brake size is measurable at the rear disc.',
options: [
{ label: 'Up to KH999999, AWD', useEntry: true },
{ label: 'LH000001 on, 16 in brakes', oemBrand: 'Land Rover (OEM)', oemPart: 'LR123519',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR123519', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR123519', price: '—', where: 'eBay', nolisting: true }
],
note: 'Facelift car with 16-inch rear brakes: <b>LR123519</b> per Land Rover\'s Trade Parts Catalogue.' },
{ label: 'LH000001 on, 17 in brakes', oemBrand: 'Land Rover (OEM)', oemPart: 'LR123595',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR123595', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR123595', price: '—', where: 'eBay', nolisting: true }
],
note: 'Facelift car with 17-inch rear brakes: <b>LR123595</b> per Land Rover\'s Trade Parts Catalogue.' }
]
},
companion: 'US cars are AWD: pre-facelift (VIN up to KH999999) AWD cars take <b>LR123010</b>, from Land Rover\'s Trade Parts Catalogue. (The FWD row LR110327 is EU-market context, not a US fitment.) No maker cross was confirmed to maker standard this pass — OEM rows only. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Land Rover', model: 'Discovery Sport', y0: 2015, y1: 2023,
title: 'Front Brake Rotors — 2015–2023 Land Rover Discovery Sport (brake-size split)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR059122 (17 in brakes, 325 mm) — pick your brake size below',
rows: [
{ brand: 'Brembo', part: '09.C207.11 (325 mm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: '09.C207.11 (325 mm)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR059122', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: '09.C207.11 (front rotor, sold each — order 2 for both sides; 325 mm, 2.0L entries only)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-disc%2Fbrembo%2Fbr09c20711' }
],
qualifier: {
question: 'Which front brakes does your Discovery Sport have? (disc size)',
helpText: 'Measure the front disc diameter: about 325 mm = the 17-inch brake; the 18-inch brake takes a different disc. Same split as the front pads entry — discs and pads must match.',
options: [
{ label: '17 in brakes (325 mm)', useEntry: true },
{ label: '18 in brakes', oemBrand: 'Land Rover (OEM)', oemPart: 'LR083647',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR083647', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR083647', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 18-inch brake car: <b>LR083647</b> per Land Rover\'s Trade Parts Catalogue. No cross verified this pass — OEM rows only.' }
]
},
companion: 'The 17-inch brake car: <b>LR059122</b>, 325 x 30 mm (minimum thickness 28 mm) — Brembo\'s application data names the Discovery Sport at 325 mm for its 09.C207.11 (listed as a dimension-verified alternative; the Brembo-to-LR059122 cross itself was not printed on the Brembo source). Priced each — replaced in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Land Rover', model: 'Discovery Sport', y0: 2015, y1: 2023,
title: 'Rear Brake Rotors — 2015–2023 Land Rover Discovery Sport (brake size x VIN)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR061388 (16 in, up to KH999999) — pick below',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR061388', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR061388', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which rear discs does your Discovery Sport have? (brake size + VIN)',
helpText: 'Rear discs split by brake size (16 in vs 17 in) AND by VIN (up to KH999999 vs LH000001 on). Check both: the VIN is on the door jamb sticker, the brake size is measurable at the disc.',
options: [
{ label: '16 in, up to KH999999', useEntry: true },
{ label: '16 in, LH000001 on', oemBrand: 'Land Rover (OEM)', oemPart: 'LR114560',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR114560', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR114560', price: '—', where: 'eBay', nolisting: true }
],
note: '16-inch rear brakes, facelift VIN: <b>LR114560</b>.' },
{ label: '17 in, up to KH999999', oemBrand: 'Land Rover (OEM)', oemPart: 'LR090699',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR090699', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR090699', price: '—', where: 'eBay', nolisting: true }
],
note: '17-inch rear brakes, pre-facelift VIN: <b>LR090699</b>.' },
{ label: '17 in, LH000001 on', oemBrand: 'Land Rover (OEM)', oemPart: 'LR114564',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR114564', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR114564', price: '—', where: 'eBay', nolisting: true }
],
note: '17-inch rear brakes, facelift VIN: <b>LR114564</b>.' }
]
},
companion: 'Four genuine variants exist (brake size x VIN) — all from Land Rover\'s Trade Parts Catalogue; no maker cross was verified this pass, so OEM rows only. Measure the fitted disc before ordering. Priced each — replaced in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Land Rover', model: 'Discovery Sport', y0: 2015, y1: 2019,
title: 'Wiper Blades — 2015–2019 Land Rover Discovery Sport',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR082685 (front LH) / LR064423 (front RH) / LR064430 (rear)',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR082685 / LR064423 / LR064430', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR082685 / LR064423 / LR064430', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front left <b>LR082685</b>, front right <b>LR064423</b>, rear <b>LR064430</b> — all from Land Rover\'s Trade Parts Catalogue wiper page for this car. <b>Held:</b> facelift (2020–2023) blade numbers — the catalogue ends at 2019 and carry-over was not verified, so this entry stops at 2019. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Land Rover', model: 'Discovery Sport', engine: '2.0L Ingenium', y0: 2018, y1: 2023,
title: 'Engine Oil — 2018–2023 Land Rover Discovery Sport (2.0L Ingenium, 0W-20)',
oemBrand: 'Land Rover spec', oemPart: 'SAE 0W-20 — STJLR.51.5122 (superseded by STJLR.03.5006)',
rows: [
{ brand: 'Land Rover spec', part: '0W-20 STJLR.03.5006', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: '0W-20 STJLR.03.5006', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Ingenium petrol takes <b>SAE 0W-20 meeting STJLR.51.5122</b>; JLR\'s service note supersedes that approval with <b>STJLR.03.5006</b> — any oil carrying the current STJLR.03.5006 approval is the correct fill. <b>Capacity held:</b> platform sources conflict (7.4 qt vs 5.1 qt), so no capacity is printed — fill to the level check. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Land Rover', model: 'Discovery Sport', engine: '2.0L GTDi', y0: 2015, y1: 2017,
title: 'Engine Oil — 2015–2017 Land Rover Discovery Sport (2.0L GTDi, 5W-20 — verify in your manual)',
oemBrand: 'Land Rover spec', oemPart: 'SAE 5W-20 — STJLR.03.5003 family (see note)',
rows: [
{ brand: 'Land Rover spec', part: '5W-20 (see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: '5W-20 (see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry with an honest flag: oil-spec references assign the GTDi car <b>SAE 5W-20, STJLR.03.5003 family</b>, but that rests on a secondary compilation — the L550 handbook lubricants page was not captured this pass. <b>Check your owner\'s manual before buying</b>; the Ingenium cars take a different oil entirely (0W-20, previous entry). No verified specific listing yet — grey rows.'
}
], [2553,2554,2555,2556,2557,2558,2559,2560,2562,2564,2566,2567,2568,2569,2570,2571,2572,2573]);
