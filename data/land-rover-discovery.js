RPF_REGISTER("land rover|discovery", [
{
partId: 'oil-filter', make: 'Land Rover', model: 'Discovery', engine: '2.0L Ingenium', y0: 2017, y1: 2021,
title: 'Oil Filter — 2017–2021 Land Rover Discovery (2.0L Ingenium, cartridge)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR073669',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 6024 z', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 6024 z', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 1138D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR073669', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE <b>LR073669</b> — Land Rover\'s Trade Parts Catalogue lists it against the Discovery 5\'s \'2.0TP, 2.0TD\' engines by name (petrol AND diesel Ingenium), with MANN HU 6024 z / MAHLE OX 1138D maker crosses. Same cartridge as the Discovery Sport Ingenium — here verified for THIS car in Land Rover\'s own catalogue, not carried across on assumption. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Land Rover', model: 'Discovery', engine: '3.0L V6 Supercharged', y0: 2017, y1: 2020,
title: 'Oil Filter — 2017–2020 Land Rover Discovery (3.0L V6 Supercharged, cartridge)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR011279',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 8008 z', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 8008 z', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR011279', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE <b>LR011279</b> for the supercharged 3.0 V6 petrol (AJ126) — Land Rover\'s Trade Parts Catalogue lists \'3.0SC LR011279\' for the Discovery 5; MANN cross data ties its HU 8008 z to the LR011279 family. <b>Trap:</b> the diesel V6 takes LR013148 and the 2.0 Ingenium takes LR073669 — three engines, three different filters. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Land Rover', model: 'Discovery', engine: '3.0L TDV6 Diesel', y0: 2017, y1: 2020,
title: 'Oil Filter — 2017–2020 Land Rover Discovery (3.0L TDV6 Diesel, cartridge)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR013148',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 826 x', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 826 x', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 776D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR013148', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE <b>LR013148</b> for the 3.0 TDV6 diesel — Land Rover\'s Trade Parts Catalogue lists \'3.0TD LR013148\' for the Discovery 5, maker cross data names the Discovery V (L462) 3.0 Td6 for this filter, with MANN HU 826 x / MAHLE OX 776D crosses. Diesel only — the petrol V6 takes LR011279. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Land Rover', model: 'Discovery', y0: 2017, y1: 2021,
title: 'Engine Air Filter — 2017–2021 Land Rover Discovery (all engines)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR011593',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR011593', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR011593', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Element <b>LR011593</b> for ALL Discovery 5 engines — Land Rover\'s Trade Parts Catalogue lists \'2017- All LR011593\' for this car, noting the <b>3.0 Twin Turbo diesel has 2 fitted</b> (order two for that engine; one for the others). No maker cross was verified to standard this pass — OEM rows only. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Land Rover', model: 'Discovery', y0: 2017, y1: 2021,
title: 'Cabin Air Filter — 2017–2021 Land Rover Discovery (VIN split — both designs)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR036369 (up to VIN L2424319) — pick by VIN below',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR036369', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR036369', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'What does your Discovery VIN end with? (cabin filter split)',
helpText: 'The cabin filter splits by VIN, NOT by model year: cars up to VIN L2424319 take LR036369, cars from L2424320 take LR133345. The VIN is on the driver door jamb sticker and the windshield plate.',
options: [
{ label: 'Up to L2424319', useEntry: true },
{ label: 'L2424320 on', oemBrand: 'Land Rover (OEM)', oemPart: 'LR133345',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR133345', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR133345', price: '—', where: 'eBay', nolisting: true }
],
note: 'The later car: <b>LR133345</b>, per Land Rover\'s Trade Parts Catalogue (\'L2424320 on\').' }
]
},
companion: 'Both numbers are from Land Rover\'s Trade Parts Catalogue for the Discovery 5. <b>Correction worth knowing:</b> LR036369 IS this car\'s early cabin filter — it is the Discovery SPORT it does not fit (the Batch 253 warning was about the Sport). No maker cross verified to standard this pass — OEM rows only. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Land Rover', model: 'Discovery', engine: '2.0L Ingenium', y0: 2017, y1: 2021,
title: 'Spark Plugs — 2017–2021 Land Rover Discovery (2.0L Ingenium, 12 mm)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR091617',
rows: [
{ brand: 'NGK', part: 'SILZKAR8G7Y (93710)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKAR8G7Y (93710)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR091617', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 4. <b>LR091617</b> — Land Rover\'s Trade Parts Catalogue lists \'2.0TP LR091617\' for the Discovery 5; the plug is the 12 mm NGK <b>SILZKAR8G7Y</b> (factory gap 0.7 mm per NGK spec data). The V6 below takes a completely different plug. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Land Rover', model: 'Discovery', engine: '3.0L V6 Supercharged', y0: 2017, y1: 2020,
title: 'Spark Plugs — 2017–2020 Land Rover Discovery (3.0L V6 Supercharged)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR050998',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR050998', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR050998', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 6. <b>LR050998</b> — Land Rover\'s Trade Parts Catalogue lists \'3.0SC LR050998\' for the Discovery 5. <b>Honest note:</b> cross lists tie the related number LR032080 to NGK ILKAR7C10, but whether LR050998 is that same plug or a supersession was not maker-verified this pass, so no NGK row is published — OEM rows only. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Land Rover', model: 'Discovery', y0: 2017, y1: 2024,
title: 'Coolant / Antifreeze — 2017–2024 Land Rover Discovery (STJLR.651.5003)',
oemBrand: 'Land Rover spec', oemPart: 'STJLR.651.5003 (50/50 OAT)',
rows: [
{ brand: 'Land Rover spec', part: 'STJLR.651.5003 coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: 'STJLR.651.5003 coolant', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — JLR specification <b>STJLR.651.5003</b>, a 50/50 mix of water and long-life OAT antifreeze year-round, from JLR\'s own handbook fluids spec. Colour is typically orange/pink — do NOT buy by colour. <b>Never</b> top up with conventional antifreeze. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Land Rover', model: 'Discovery', y0: 2017, y1: 2024,
title: 'Transmission Fluid — 2017–2024 Land Rover Discovery (ZF 8HP, LifeguardFluid 8)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR023288 (ZF LifeguardFluid 8)',
rows: [
{ brand: 'ZF', part: 'LifeguardFluid 8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ZF', part: 'LifeguardFluid 8', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR023288', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Discovery\'s ZF 8-speed (8HP70 in L462 fitment data) takes <b>ZF LifeguardFluid 8</b> ONLY, per ZF\'s own approval list, which names Land Rover oil no. <b>LR023288</b> for the 8HP family. ZF recommends a fluid change on a mileage schedule despite \'lifetime fill\' language. Never substitute a generic ATF. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Land Rover', model: 'Discovery', y0: 2017, y1: 2021,
title: '12V Battery — 2017–2021 Land Rover Discovery (OEM LR094642 — match the old label)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR094642',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR094642', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR094642', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Battery <b>LR094642</b> for all Discovery 5 engines — Land Rover\'s Trade Parts Catalogue lists \'2017- All LR094642\'. <b>Honest scope:</b> the catalogue prints no Ah/CCA rating, so none is published here — match the rating and case size on your old battery\'s label, and keep the same technology (these cars are AGM/start-stop equipped in most trims). Register the new battery to the car after fitting. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Land Rover', model: 'Discovery', y0: 2017, y1: 2021,
title: 'Front Brake Pads — 2017–2021 Land Rover Discovery (brake-size / VIN split)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR134700 (VIN HA999999 on) — pick your brake size below',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR134700', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR134700', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P 44 022', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P44022 (front axle set, 2-wheel — brake-size / VIN split: confirm your brake size / VIN before ordering)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fbrembo%2Fbrp44022' }
],
qualifier: {
question: 'Which front brakes does your Discovery have? (brake size / VIN)',
helpText: 'Front pads split by BRAKE PACKAGE and VIN, not trim. Later cars (VIN HA999999 on) take LR134700 as the standard pad. Earlier cars split by brake size: 18 in, 19 in or 20 in. The brake size is on the build data a Land Rover parts counter can read from your VIN — measure or ask before ordering.',
options: [
{ label: 'VIN HA999999 on (standard)', useEntry: true },
{ label: '19 in brakes', oemBrand: 'Land Rover (OEM)', oemPart: 'LR110084',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR110084', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR110084', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 19-inch brake car: <b>LR110084</b> per Land Rover\'s Trade Parts Catalogue.' },
{ label: '20 in brakes, standard pads (up to JA000001)', oemBrand: 'Land Rover (OEM)', oemPart: 'LR110087',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR110087', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR110087', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P 44 023', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P44023 (front axle set, 2-wheel — brake-size / VIN split: this design only; confirm your brake size / VIN before ordering)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fbrembo%2Fbrp44023' }
],
note: 'The 20-inch brake car with standard pads, up to VIN JA000001: <b>LR110087</b>. The 20-inch PERFORMANCE pad is LR101981 and the 18-inch performance pad is LR134644 — both in the same catalogue.' },
{ label: '18 in brakes, performance pads', oemBrand: 'Land Rover (OEM)', oemPart: 'LR134644',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR134644', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR134644', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 18-inch brake car with performance pads (VIN L2414869 on): <b>LR134644</b>. The 18-inch STANDARD pad up to JA000001 is LR110409.' }
]
},
companion: 'All numbers from Land Rover\'s Trade Parts Catalogue brakes page for the Discovery 5 — this car has SIX genuine front-pad variants, which is exactly why the qualifier exists. No maker cross was printed against a single variant this pass — OEM rows only. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Land Rover', model: 'Discovery', y0: 2017, y1: 2021,
title: 'Rear Brake Pads — 2017–2021 Land Rover Discovery (brake-size / VIN split)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR108260 (up to VIN HA999999) — pick below',
rows: [
{ brand: 'Brembo', part: 'P 44 021', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 44 021', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR108260', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P44021 (rear axle set, 2-wheel — brake-size / VIN split: confirm your brake size / VIN before ordering)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fbrembo%2Fbrp44021' }
],
qualifier: {
question: 'Which rear pads does your Discovery take? (VIN + brake size)',
helpText: 'Rear pads split by VIN first (up to HA999999 vs JA000001 on), then by brake size on the later cars. Check the VIN on the door jamb sticker; brake size is on the build data for your VIN.',
options: [
{ label: 'Up to HA999999', useEntry: true },
{ label: 'JA000001 on, 18 in brakes', oemBrand: 'Land Rover (OEM)', oemPart: 'LR084118',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR084118', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR084118', price: '—', where: 'eBay', nolisting: true }
],
note: 'Later car, 18-inch brakes: <b>LR084118</b> per Land Rover\'s Trade Parts Catalogue.' },
{ label: 'JA000001 on, 19 in brakes', oemBrand: 'Land Rover (OEM)', oemPart: 'LR106326',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR106326', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR106326', price: '—', where: 'eBay', nolisting: true }
],
note: 'Later car, 19-inch brakes: <b>LR106326</b> per Land Rover\'s Trade Parts Catalogue.' },
{ label: 'JA000001 on, 20 in brakes', oemBrand: 'Land Rover (OEM)', oemPart: 'LR123717',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR123717', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR123717', price: '—', where: 'eBay', nolisting: true }
],
note: 'Later car, 20-inch brakes: <b>LR123717</b> per Land Rover\'s Trade Parts Catalogue.' }
]
},
companion: 'Early cars (VIN up to HA999999): <b>LR108260</b> from Land Rover\'s Trade Parts Catalogue. Brembo\'s application data fits its <b>P 44 021</b> rear set to the Discovery V (L462) — shown on the base variant; confirm your variant above before ordering. No verified specific listing yet — grey rows.'
},
// Batch 262: Land Rover Discovery L462 deferred — wipers, rotors, fluids (10) — built 2026-12-07.
{
partId: 'wiper-blades', make: 'Land Rover', model: 'Discovery', y0: 2017, y1: 2021,
title: 'Wiper Blades (Front Pair) — 2017–2021 Land Rover Discovery (LH LR083267 / RH LR106594)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR083267 (LH) / LR106594 (RH)',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR083267 (LH / driver)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR083267 (LH / driver)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR106594 (RH / passenger)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR106594 (RH / passenger)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The front blades are SIDE-SPECIFIC on the Discovery 5 — they are NOT a matched generic pair: driver side <b>LR083267</b>, passenger side <b>LR106594</b>, both from Land Rover\'s Trade Parts Catalogue. Sizes: <b>driver 24 in (600 mm), passenger 20 in (500 mm)</b>, push-button (top-lock) fit — the sizes agree across independent fitment guides for the L462. Buy by the OE number for your side, not by length alone: several 24/20 sets use the wrong connector. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Land Rover', model: 'Discovery', y0: 2017, y1: 2021,
title: 'Rear Wiper Blade — 2017–2021 Land Rover Discovery (LR083130)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR083130',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR083130', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR083130', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Rear blade <b>LR083130</b> — Land Rover\'s Trade Parts Catalogue number for the Discovery 5, independently confirmed this pass by Trico\'s and Anco\'s own OE cross data (both list \'oe: LR083130\' for this car\'s rear blade, a pinch-tab design). <b>Honest note:</b> published LENGTH roundups for this blade disagree (12–15 in depending on the guide), so no length is printed — order by the OE number, not by inches. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Land Rover', model: 'Discovery', y0: 2017, y1: 2021,
title: 'Front Brake Rotors — 2017–2021 Land Rover Discovery (VIN / brake-size split)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR038934 (up to VIN HA999999) — pick below',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR038934', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR038934', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Zimmermann', part: '450.5213.20', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which front rotors does your Discovery take? (VIN + brake size)',
helpText: 'Front rotors split FIRST by VIN, then by FRONT BRAKE SIZE. Cars up to VIN HA999999 take LR038934. Cars from JA000001 split by brake package: 18 in, 19 in or 20 in. The brake size is on the build data a Land Rover parts counter can read from your VIN — measure the old disc or ask before ordering.',
options: [
{ label: 'Up to HA999999', useEntry: true },
{ label: 'JA000001 on, 18 in brakes', oemBrand: 'Land Rover (OEM)', oemPart: 'LR081594',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR081594', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR081594', price: '—', where: 'eBay', nolisting: true }
],
note: 'Later car, 18-inch front brakes: <b>LR081594</b> per Land Rover\'s Trade Parts Catalogue.' },
{ label: 'JA000001 on, 19 in brakes', oemBrand: 'Land Rover (OEM)', oemPart: 'LR098967',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR098967', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR098967', price: '—', where: 'eBay', nolisting: true }
],
note: 'Later car, 19-inch front brakes: <b>LR098967</b> per Land Rover\'s Trade Parts Catalogue.' },
{ label: 'JA000001 on, 20 in brakes', oemBrand: 'Land Rover (OEM)', oemPart: 'LR098968',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR098968', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR098968', price: '—', where: 'eBay', nolisting: true }
],
note: 'Later car, 20-inch front brakes: <b>LR098968</b> per Land Rover\'s Trade Parts Catalogue.' }
]
},
companion: 'WHY THE SPLIT: the Discovery 5 changed front brake packages mid-run. Early cars (to VIN HA999999) use <b>LR038934</b> — the 360 mm disc shared with the L405 Range Rover / L494 Sport family (Zimmermann\'s own catalogue crosses its 450.5213.20 to LR038934 and fits it to the Discovery from 2016). From JA000001 the disc follows the FRONT BRAKE SIZE fitted: 18 in <b>LR081594</b>, 19 in <b>LR098967</b>, 20 in <b>LR098968</b> — all from Land Rover\'s Trade Parts Catalogue. Sold EACH — order two per axle, and match them to the pad variant in the front-pads entry (same VIN/brake-size split). No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Land Rover', model: 'Discovery', y0: 2017, y1: 2021,
title: 'Rear Brake Rotors — 2017–2021 Land Rover Discovery (VIN / front-brake-size split)',
oemBrand: 'Land Rover (OEM)', oemPart: 'LR033302 (up to VIN HA999999) — pick below',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR033302', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR033302', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which rear rotors does your Discovery take? (VIN + FRONT brake size)',
helpText: 'Rear rotors split FIRST by VIN, then — on later cars — by the FRONT brake size, because the rear disc is matched to the whole brake package. Cars up to VIN HA999999 take LR033302. From JA000001, pick by your FRONT brake size (18 in, 19 in or 20 in) from the build data for your VIN.',
options: [
{ label: 'Up to HA999999', useEntry: true },
{ label: 'JA000001 on, 18 in front brakes', oemBrand: 'Land Rover (OEM)', oemPart: 'LR084067',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR084067', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR084067', price: '—', where: 'eBay', nolisting: true }
],
note: 'Later car, 18-inch front brake package: rear rotor <b>LR084067</b> per Land Rover\'s Trade Parts Catalogue.' },
{ label: 'JA000001 on, 19 in front brakes', oemBrand: 'Land Rover (OEM)', oemPart: 'LR099036',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR099036', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR099036', price: '—', where: 'eBay', nolisting: true }
],
note: 'Later car, 19-inch front brake package: rear rotor <b>LR099036</b> per Land Rover\'s Trade Parts Catalogue.' },
{ label: 'JA000001 on, 20 in front brakes', oemBrand: 'Land Rover (OEM)', oemPart: 'LR099038',
rows: [
{ brand: 'Land Rover (OEM)', part: 'LR099038', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover (OEM)', part: 'LR099038', price: '—', where: 'eBay', nolisting: true }
],
note: 'Later car, 20-inch front brake package: rear rotor <b>LR099038</b> per Land Rover\'s Trade Parts Catalogue.' }
]
},
companion: 'WHY THE SPLIT MIRRORS THE FRONT: Land Rover\'s Trade Parts Catalogue keys the later rear rotors to the FRONT brake size — the rear disc is part of the same brake package, so a 20-inch-brake car does NOT take the 18-inch car\'s rear rotor even though both are \'2018 Discovery\' on paper. Early cars (to VIN HA999999): <b>LR033302</b>. From JA000001: 18 in package <b>LR084067</b>, 19 in <b>LR099036</b>, 20 in <b>LR099038</b>. Sold EACH — order two per axle. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Land Rover', model: 'Discovery', y0: 2017, y1: 2021,
title: 'Brake Fluid — 2017–2021 Land Rover Discovery (DOT 4, ISO 4925 Class 6)',
oemBrand: 'Land Rover spec', oemPart: 'DOT 4 ISO 4925 Class 6',
rows: [
{ brand: 'Land Rover spec', part: 'DOT 4 Class 6 brake fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: 'DOT 4 Class 6 brake fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>DOT 4 meeting ISO 4925 Class 6</b> (low-viscosity), Land Rover brake fluid recommended, per the JLR handbook fluid table (same basis as the Range Rover L460 entry in Batch 261). <b>Honest scope:</b> that table is a JLR-wide handbook spec, not an L462-specific page — flagged here as such. The Class 6 low-viscosity grade matters for the ABS/DSC pump in cold weather — a plain DOT 4 is not the same fill. Replace on a time schedule regardless of mileage. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Land Rover', model: 'Discovery', engine: '2.0L Ingenium', y0: 2017, y1: 2021,
title: 'Engine Oil — 2017–2021 Land Rover Discovery (2.0L Ingenium Petrol, 0W-20)',
oemBrand: 'Land Rover spec', oemPart: 'SAE 0W-20 — STJLR.03.5006',
rows: [
{ brand: 'Land Rover spec', part: '0W-20 STJLR.03.5006', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: '0W-20 STJLR.03.5006', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2.0L Ingenium PETROL (Si4/P300) takes <b>SAE 0W-20 meeting STJLR.03.5006</b> (the earlier STJLR.51.5122 approval is the same fill family — JLR\'s current spec is .03.5006). Any oil carrying the STJLR.03.5006 approval is the correct fill — do not buy a generic 0W-20 without it. <b>Trap:</b> the 2.0 DIESEL below takes a different oil (0W-30 STJLR.03.5007) — same engine family name, different fill. <b>Capacity:</b> published figures conflict, so none is printed — fill to the level check. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Land Rover', model: 'Discovery', engine: '2.0L Ingenium Diesel', y0: 2017, y1: 2021,
title: 'Engine Oil — 2017–2021 Land Rover Discovery (2.0L Ingenium Diesel, 0W-30)',
oemBrand: 'Land Rover spec', oemPart: 'SAE 0W-30 — STJLR.03.5007',
rows: [
{ brand: 'Land Rover spec', part: '0W-30 STJLR.03.5007', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: '0W-30 STJLR.03.5007', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2.0L Ingenium DIESEL (Td4/Sd4) takes <b>SAE 0W-30 meeting STJLR.03.5007</b>, a low-ash oil the DPF requires — Discovery 5 lubricant tables name this exact spec for this engine. Where .03.5007 is genuinely unavailable, JLR\'s approved fallback is a 5W-30 meeting STJLR.03.5005 — not a generic diesel oil. This engine is known for oil dilution on short-trip DPF cycles: shorter change intervals than the book maximum are cheap insurance (mechanic\'s note, not a spec). <b>Capacity:</b> not printed (conflicting figures) — fill to the level check. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Land Rover', model: 'Discovery', engine: '3.0L V6 Supercharged', y0: 2017, y1: 2020,
title: 'Engine Oil — 2017–2020 Land Rover Discovery (3.0L V6 Supercharged, 0W-20)',
oemBrand: 'Land Rover spec', oemPart: 'SAE 0W-20 — STJLR.03.5006',
rows: [
{ brand: 'Land Rover spec', part: '0W-20 STJLR.03.5006', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: '0W-20 STJLR.03.5006', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the supercharged 3.0 V6 petrol (AJ126) takes <b>SAE 0W-20</b>: originally approved to <b>STJLR.51.5122</b>, which JLR has superseded by <b>STJLR.03.5006</b> — an oil carrying either approval is the correct fill, .03.5006 is the current one to buy. <b>Trap:</b> do not fill this engine on older AJ-V8 habits (5W-20/5W-30) — the handbook approval is 0W-20. <b>Capacity:</b> not printed (conflicting figures) — fill to the level check. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Land Rover', model: 'Discovery', engine: '3.0L TDV6 Diesel', y0: 2017, y1: 2020,
title: 'Engine Oil — 2017–2020 Land Rover Discovery (3.0L TDV6 Diesel, 5W-30)',
oemBrand: 'Land Rover spec', oemPart: 'SAE 5W-30 — STJLR.03.5005',
rows: [
{ brand: 'Land Rover spec', part: '5W-30 STJLR.03.5005', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: '5W-30 STJLR.03.5005', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 3.0 TDV6/SDV6 diesel takes <b>SAE 5W-30 meeting STJLR.03.5005</b>, a LOW-SAPS (ACEA C1) oil — the factory fill is Castrol EDGE Professional 5W-30 to this spec, and the OEM oil listing names the Discovery 5 3.0 diesel 2017–2020 by year. A full-SAPS 5W-30 will ash-load the DPF early — the spec, not the viscosity, is the point. <b>Trap:</b> this is NOT the Ingenium diesels\' 0W-30 .03.5007 fill. <b>Capacity:</b> not printed (conflicting figures) — fill to the level check. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Land Rover', model: 'Discovery', engine: '3.0L Ingenium I6', y0: 2021, y1: 2021,
title: 'Engine Oil — 2021 Land Rover Discovery (3.0L Ingenium I6 Petrol, 0W-20)',
oemBrand: 'Land Rover spec', oemPart: 'SAE 0W-20 — STJLR.03.5006',
rows: [
{ brand: 'Land Rover spec', part: '0W-20 STJLR.03.5006', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: '0W-20 STJLR.03.5006', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the facelift car\'s 3.0L Ingenium straight-six PETROL (P360 MHEV) takes <b>SAE 0W-20 meeting STJLR.03.5006</b> — the same approval as the Range Rover L460 P400 with this engine family (Batch 261, from the L460 Owner\'s Handbook), and Discovery 5 lubricant tables name .03.5006 for the 3.0 six-cylinder petrol MHEV. Scoped to the 2021 petrol six ONLY: the 3.0 I6 DIESEL (D300, not sold in the US) is held — sources conflict on its spec. <b>Capacity:</b> not printed — fill to the level check. No verified specific listing yet — grey rows.'
}
], [2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754]);
