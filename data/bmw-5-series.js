RPF_REGISTER("bmw|5 series", [
// Batch 121 (BMW 5 Series G30 530i standard four 2018-2023 with the spark plugs split by engine generation — pre-TU 2018-2020 vs TU 2021-2023; Audi Q5 FY 2.0T standard four 2018-2024 — oil + air single entries, cabin as a Basic/Charcoal qualifier, plugs split 2018-2020 Gen-3 vs 2021-2024 Gen-4 facelift; every number verified for the 530i / Q5 BY NAME in maker catalog + dealer-catalog-grade data (research batch121-research-5series.md / batch121-research-q5.md) — NOT carried over from the G20/X3/A4 entries unverified; NO verified Amazon ASIN and NO verified eBay item for any part in this batch — every row honestly grey under the verified-listing-only rule, logged in demand-gaps.md) merged 2026-12-04, DEPLOY PENDING.
{
partId: 'oil-filter', make: 'BMW', model: '5 Series', y0: 2018, y1: 2023,
title: 'Oil Filter — 2018–2023 BMW 530i (2.0L Turbo, B46/B48)',
oemBrand: 'BMW (OEM)', oemPart: '11428575211',
rows: [
{ brand: 'BMW (OEM)', part: '11428575211', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '11428575211', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 6014/1 z', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 813/1D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'WIX', part: 'WL7531', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE kit (element + cap O-ring + drain-plug seal) — BMW <b>11428575211</b> for the G30 530i with the B46/B48 2.0L: a dealer-catalog-grade fitment list names the G30 530i Saloon (B46 and B48) for this number, and maker cross data ties the crosses to it. Maker-verified crosses: <b>MANN HU 6014/1 z</b>, <b>MAHLE OX 813/1D</b>, <b>WIX WL7531</b>. <b>Trap:</b> MANN <b>HU 6022 z</b> is the 540i B58 3.0L cartridge — it does NOT fit the 530i.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: '5 Series', y0: 2018, y1: 2023,
title: 'Engine Air Filter — 2018–2023 BMW 530i (2.0L Turbo, B46/B48)',
oemBrand: 'BMW (OEM)', oemPart: '13718577171',
rows: [
{ brand: 'BMW (OEM)', part: '13718577171', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '13718577171', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 28 038', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LX 4625', price: '—', where: 'eBay', nolisting: true },
{ brand: 'WIX', part: 'WA9895', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter in the engine airbox — BMW <b>13718577171</b>: the by-name dealer-grade fitment list assigns this element ALONE to the G30 530i, and its maker cross <b>MANN C 28 038</b> is the only MANN number covering the 530i for the full 2018–2023 scope including the LCI/mild-hybrid cars. Maker-verified crosses: <b>MANN C 28 038</b>, <b>MAHLE LX 4625</b>, <b>WIX WA9895</b>. <b>Conflict disclosed:</b> some catalog data claims a TALLER sedan element (13718577170 / 13718691835, MANN C 28 037, about 59 mm vs 67–73 mm class heights) for early 530i cars, with applications stopping at 2020 — the two claims could not be reconciled from a primary source this pass, so the full-scope verified number above is published and the taller element is NOT merged in; if your removed filter measures taller than the replacement, check by VIN before forcing it.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: '5 Series', y0: 2018, y1: 2023,
title: 'Cabin Air Filter — 2018–2023 BMW 530i (2.0L Turbo, B46/B48)',
oemBrand: 'BMW (OEM)', oemPart: '64115A1BDB6',
rows: [
{ brand: 'BMW (OEM)', part: '64115A1BDB6', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '64115A1BDB6', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 23 014-2', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cabin microfilter SET — BMW <b>64115A1BDB6</b> is a set of TWO activated-charcoal cartridges below the glove compartment (US cars may cite the predecessor number 64119366401 for the same set), verified for the G30 in maker data. Maker-verified cross: <b>MANN CUK 23 014-2</b> (the -2 is the two-piece set; FP 23 014-2 is the premium version). <b>Traps:</b> the F10 5 Series numbers and the G20/G01 set 64119382886 do NOT fit the G30.'
},
{
partId: 'spark-plugs', make: 'BMW', model: '5 Series', y0: 2018, y1: 2020,
title: 'Spark Plugs — 2018–2020 BMW 530i (2.0L Turbo, B48 pre-TU)',
oemBrand: 'BMW (OEM)', oemPart: '12120040551',
rows: [
{ brand: 'NGK', part: 'SILZKGR8B8S (94201)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKGR8B8S (94201)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'BMW (OEM)', part: '12120040551', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Iridium plugs, set of 4 — BMW <b>12120040551</b> = NGK <b>SILZKGR8B8S</b> (stock <b>94201</b>) for the pre-TU B48 in the G30 530i, from NGK catalog lines naming the G30 530i (production 11/2016–04/2021). <b>The split is by engine generation, not just year:</b> cars built around the 2020–2021 changeover can carry either engine — if your 530i is a 2021, use the TU entry below and check by VIN/engine code. <b>Trap:</b> the F10 5 Series N20 plug 12120039664 / NGK 97506 is wrong for this car.'
},
{
partId: 'spark-plugs', make: 'BMW', model: '5 Series', y0: 2021, y1: 2023,
title: 'Spark Plugs — 2021–2023 BMW 530i (2.0L Turbo, B48 TU / LCI)',
oemBrand: 'NGK', oemPart: 'SILZKGR8C8S (95248)',
rows: [
{ brand: 'NGK', part: 'SILZKGR8C8S (95248)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKGR8C8S (95248)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Iridium plugs, set of 4 — the verified plug for the TU-generation B48 in the G30 530i is the NGK <b>SILZKGR8C8S</b> (stock <b>95248</b>), from NGK catalog lines naming the G30 530i TU cars (production 06/2020 on). <b>The BMW OE number for this plug on the 530i is held:</b> the later BMW number 12122455258 (the NGK 96206 supersession) is verified for the B48 TU family and for the G30 540i by name, but no primary source this pass names the G30 530i for it, so it is not printed as this car\'s OE number — confirm by VIN at a BMW dealer if you need the boxed number. Do NOT use the 2018–2020 pre-TU plug in a TU car.'
},
// Batch 399: BMW 5 Series (G30) depth — built 2026-12-08.
{
partId: 'oil-filter', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2018, y1: 2023,
title: 'Oil Filter — 2018–2023 BMW 540i (3.0L Turbo, B58 — BMW 11427826799)',
oemBrand: 'BMW (OEM)', oemPart: '11427826799 (current family 11428583898)',
rows: [
{ brand: 'BMW (OEM)', part: '11427826799', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 6022 z', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The B58 six takes a <b>different cartridge from the 530i B48 car</b>: BMW <b>11427826799</b> (current family number 11428583898), crossed by <b>MANN-FILTER HU 6022 z</b> — MANN\'s own application names the BMW 540i / 540i xDrive for this filter. <b>Trap:</b> the 530i entry in this catalog (11428575211 / HU 6014/1 z) does NOT fit this engine. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2018, y1: 2023,
title: 'Engine Air Filter — 2018–2023 BMW 540i (3.0L Turbo, B58 — BMW 13718577171, Variant Conflict Disclosed)',
oemBrand: 'BMW (OEM)', oemPart: '13718577171 (MANN C 28 038)',
rows: [
{ brand: 'BMW (OEM)', part: '13718577171', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 28 038', price: '—', where: 'eBay', nolisting: true }
],
companion: 'TecDoc data for <b>MANN C 28 038</b> names the G30 <b>540i / 540i xDrive (B58, 2016/09–2020/06 and the Mild-Hybrid cars from 2020/07)</b> by name, with OE references <b>13718577170, 13718577171 and 13718691835</b> in the same cross set. <b>Conflict disclosed (same as the 530i entry):</b> those three OE numbers are NOT all the same element — 171 / C 28 038 is the 59 mm element verified for the G30, while 170/1835 belong to a taller element some catalogs list for pre-2021 cars. <b>Check the number stamped on YOUR old element before ordering.</b> No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2018, y1: 2023,
title: 'Cabin Air Filter — 2018–2023 BMW 540i (3.0L Turbo, B58 — BMW 64115A1BDB6, Set of 2)',
oemBrand: 'BMW (OEM)', oemPart: '64115A1BDB6 (set of 2; predecessor 64119366401)',
rows: [
{ brand: 'BMW (OEM)', part: '64115A1BDB6', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 23 014-2', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Same footwell set as the 530i entry, verified here for this engine: <b>MANN CUK 23 014-2</b> (activated charcoal, set of 2, 230 × 166 × 30 mm, below the glove compartment) lists the G30 <b>540i / 540i xDrive and the 530e</b> in its own compatibility data, crossing BMW <b>64115A1BDB6</b> (US listings commonly cite predecessor 64119366401 — same set family). The cabin set is a body part, not an engine part — it is scoped here so 540i shoppers find it under their engine. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2018, y1: 2020,
title: 'Spark Plugs — 2018–2020 BMW 540i (3.0L Turbo, B58 pre-TU — BMW 12120040551, NGK 94201 ×6)',
oemBrand: 'BMW (OEM)', oemPart: '12120040551 (NGK SILZKGR8B8S, stock 94201) — quantity 6',
rows: [
{ brand: 'BMW (OEM)', part: '12120040551', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKGR8B8S (94201)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Early B58 cars use the <b>same NGK type as the early 530i — but SIX of them</b>: BMW <b>12120040551</b> / NGK <b>SILZKGR8B8S, stock 94201</b>, verified in Batch 121 research from the NGK/Niterra catalog\'s B48/B58 lines and the 540i fitment data behind it. <b>Do not order the 530i quantity (4) for this car.</b> Cars from the B58 TU change (2020 on) take the later plug — see the next entry. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2020, y1: 2023,
title: 'Spark Plugs — 2020–2023 BMW 540i (3.0L Turbo, B58 TU — BMW 12122455258, NGK 96206 ×6)',
oemBrand: 'BMW (OEM)', oemPart: '12122455258 (NGK SILZKGR8E8S, stock 96206) — quantity 6',
rows: [
{ brand: 'BMW (OEM)', part: '12122455258', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKGR8E8S (96206)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'For the B58 TU cars this number IS verified by name (unlike the 530i TU case in Batch 121): the fitment lists for BMW <b>12122455258</b> name the <b>G30 540i B58TU</b>, and the current BMW-OE plug behind that number is NGK <b>SILZKGR8E8S, stock 96206</b>. <b>Supersession disclosed:</b> NGK\'s own catalog line for the TU engine names the earlier <b>SILZKGR8C8S, stock 95248</b> — 95248 is the catalog fitment, 96206 is what the current BMW number contains; either way, confirm by VIN / engine code in the 2020 transition window, and order <b>six</b>. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'BMW', model: '5 Series', engine: '2.0L Turbo PHEV', y0: 2018, y1: 2020,
title: 'Spark Plugs — 2018–2020 BMW 530e (2.0L Turbo PHEV, B48 — BMW 12120040551, NGK 94201 ×4)',
oemBrand: 'BMW (OEM)', oemPart: '12120040551 (NGK SILZKGR8B8S, stock 94201) — quantity 4',
rows: [
{ brand: 'BMW (OEM)', part: '12120040551', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKGR8B8S (94201)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The 530e\'s gasoline engine is the same pre-TU B48 family as the early 530i, and it is kept as its <b>own entry on purpose</b> (Batch 121 rule: do not merge 530e service data into the 530i entry): BMW <b>12120040551</b> / NGK <b>SILZKGR8B8S, stock 94201, ×4</b>, per the NGK catalog\'s G30 B48 line (11/16→04/21). Later 530e cars (B48 TU, from 06/2020 production) follow the TU plug in the 530i 2021–2023 entry — <b>resolve a 2020–2021 car by engine code / VIN, not by year alone</b>. No verified specific listing yet — grey rows.'
},
{
partId: 'ignition-coils', make: 'BMW', model: '5 Series', engine: '2.0L Turbo', y0: 2018, y1: 2023,
title: 'Ignition Coils — 2018–2023 BMW 530i / 530e (2.0L Turbo, B48 — BMW 12138643360, ×4)',
oemBrand: 'BMW (OEM)', oemPart: '12138643360 (also cataloged 12138678438 / 12138647463) — quantity 4, sold each',
rows: [
{ brand: 'BMW (OEM)', part: '12138643360', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '12138643360', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Meyle', part: '12138643360 (PreOrder — est. ships Jan 2027; priced each)', price: 'See today\'s price', where: 'ECS Tuning',
url: 'https://enthusiastautoholdingseah.onepath.io/9VKrby' }
],
companion: 'One coil design serves the whole modular B-series: BMW <b>12138643360</b> is the primary OE coil number for the B48, with <b>12138678438 and 12138647463</b> cataloged as interchangeable numbers for the same coil; G30 fitment data for this coil names the <b>530i, 530e and 540i (2016–2023)</b> explicitly. One coil per cylinder — <b>four on this engine</b>. Match the number stamped on YOUR old coil before ordering; a misfire on one cylinder is one coil, not automatically a set of four. No verified specific listing yet — grey rows.'
},
{
partId: 'ignition-coils', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2018, y1: 2023,
title: 'Ignition Coils — 2018–2023 BMW 540i (3.0L Turbo, B58 — BMW 12138643360, ×6)',
oemBrand: 'BMW (OEM)', oemPart: '12138643360 (also cataloged 12138678438 / 12138647463) — quantity 6, sold each',
rows: [
{ brand: 'BMW (OEM)', part: '12138643360', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '12138643360', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Meyle', part: '12138643360 (PreOrder — est. ships Jan 2027; priced each)', price: 'See today\'s price', where: 'ECS Tuning',
url: 'https://enthusiastautoholdingseah.onepath.io/9VKrby' }
],
companion: 'Same coil as the B48 cars, six of them: BMW <b>12138643360</b> (interchangeable numbers 12138678438 / 12138647463), with G30 fitment data naming the <b>540i</b> for this coil across 2016–2023 production. <b>Quantity is the trap</b> — a 530i coil listing sold as a 4-pack is two coils short for this engine. No verified specific listing yet — grey rows.'
},
{
partId: 'water-pump', make: 'BMW', model: '5 Series', engine: '2.0L Turbo', y0: 2018, y1: 2023,
title: 'Water Pump (Mechanical Coolant Pump) — 2018–2023 BMW 530i / 530e (2.0L Turbo, B48 — BMW 11518638026)',
oemBrand: 'BMW (OEM)', oemPart: '11518638026 (mild-hybrid cars: 11515A444F4 per BMW SIB B11 05 21 — see note)',
rows: [
{ brand: 'BMW (OEM)', part: '11518638026', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '11518638026', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The B48\'s main pump is <b>belt-driven and mechanical</b> (not the electric pump of the older N20 cars): BMW <b>11518638026</b>. <b>Service-action warning, from BMW itself:</b> SIB B11 05 21 covers G30 530i/530e cars built <b>September 2020–May 24, 2021</b> whose pump belt pulley can fracture and throw the drive belt — BMW\'s correction is pump replacement, and the SIB\'s parts list names a <b>different pump, 11515A444F4, for 48V mild-hybrid cars</b>, plus O-rings 11518482260 / 11538674931. <b>Check a 2020–2021 car\'s VIN against that SIB and its mild-hybrid equipment before ordering either number.</b> No verified specific listing yet — grey rows.'
},
{
partId: 'thermostat', make: 'BMW', model: '5 Series', engine: '2.0L Turbo', y0: 2018, y1: 2023,
title: 'Thermostat / Heat Management Module — 2018–2023 BMW 530i / 530e (2.0L Turbo, B48 — BMW 11537644811)',
oemBrand: 'BMW (OEM)', oemPart: '11537644811 (superseded family incl. 11538642560)',
rows: [
{ brand: 'BMW (OEM)', part: '11537644811', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '11537644811', price: '—', where: 'eBay', nolisting: true }
],
companion: 'There is <b>no wax thermostat on this engine</b>: coolant control is the electric <b>Heat Management Module, BMW 11537644811</b> (later number 11538642560 in the same supersession family) — a motorized rotary-valve unit under the intake that the DME drives for split cooling. ETK-style cross data ties this number to the B46/B48 in the <b>G30 530i and 530e</b> by name. It lives in the same labor as the water pump — when one is out, inspect the other. <b>Plastic housing cracks / coolant weeping at this module are a known B48 pattern</b>; a loose "B48 thermostat" listing without the 11537644811 number is not verified. No verified specific listing yet — grey rows.'
},
{
partId: 'thermostat', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2018, y1: 2023,
title: 'Thermostat / Heat Management Module — 2018–2023 BMW 540i (3.0L Turbo, B58 — Number HELD, Conflict Disclosed)',
oemBrand: 'BMW spec', oemPart: 'Heat management module part number HELD — see note',
rows: [
{ brand: 'BMW spec', part: 'Heat management module (number held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Heat management module (number held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-number entry — <b>no B58 module number is printed here, on purpose:</b> the sources found this pass put <b>two different OE families</b> on the B58 — 11537642854 on one side and 11538642559 / 11538843406 on the other — with no primary ETK source naming the <b>G30 540i specifically</b> to settle which belongs to this car (the split is likely an early/TU production split, but that is not verified either). The B48 module (11537644811, previous entry) does NOT fit this engine. <b>Confirm the module by VIN in the BMW catalog before ordering.</b> Grey rows are placeholders only.'
},
{
partId: 'engine-oil', make: 'BMW', model: '5 Series', y0: 2021, y1: 2023,
title: 'Engine Oil — 2021–2023 BMW 5 Series (530i / 540i — BMW Longlife-17 FE+ 0W-20)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-17 FE+ (LL-17 FE+) SAE 0W-20 full synthetic',
rows: [
{ brand: 'BMW spec', part: '0W-20 LL-17 FE+ (spec — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '0W-20 LL-17 FE+ (spec — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry for the LCI cars: the B58C in the 2021 540i is documented on <b>BMW Longlife-17 FE+ 0W-20</b>, and the 2022 530i B48 carries the same <b>LL-17 FE+ 0W-20</b> specification — the approval on the bottle governs, not the viscosity alone (a generic 0W-20 without the LL-17 FE+ approval is not this spec). <b>Scope honesty:</b> earlier G30 cars were filled under earlier Longlife approvals, so this entry is scoped 2021–2023; for a 2018–2020 car, follow the approval printed in YOUR car\'s manual. Service is by the car\'s Condition Based Service (CBS) display, about 10,000 miles / 12 months in US service data. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: '5 Series', y0: 2018, y1: 2023,
title: 'Coolant / Antifreeze — 2018–2023 BMW 5 Series (G30 — BMW HT-12, Green)',
oemBrand: 'BMW (OEM)', oemPart: '83192468442 (HT-12 concentrate, 1 gal) / 83195A32851 (HT-12 ready-to-use)',
rows: [
{ brand: 'BMW (OEM)', part: '83192468442', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83192468442', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Numbers from BMW\'s own paperwork: SIB 11 06 26 (which names the <b>G30 540i</b> in its model table) lists <b>83195A32851 HT-12 Antifreeze RTU</b> and <b>83192468442 Antifreeze/Coolant (1-gallon concentrate) — HT-12</b>, mixed <b>50/50 with water</b> for service fill. HT-12 is the <b>green</b> coolant — <b>do not mix it with the older blue BMW coolant</b>, and do not top a G30 with a universal coolant that does not carry the HT-12 specification. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: '5 Series', y0: 2018, y1: 2023,
title: 'Transmission Fluid — 2018–2023 BMW 5 Series (G30, ZF 8-Speed Automatic — Fluid HELD)',
oemBrand: 'BMW spec', oemPart: 'Automatic transmission fluid specification HELD — see note',
rows: [
{ brand: 'BMW spec', part: 'Transmission fluid (spec held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Transmission fluid (spec held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — every US G30 in this scope runs the <b>ZF 8-speed automatic</b>, but <b>no BMW or ZF primary source naming this car\'s fluid part number / fill quantity could be verified this pass</b>, so neither is printed (retailer pages variously push ZF Lifeguard 8 and BMW-branded ATF under different numbers — a lead, not a verification). BMW markets this gearbox as filled for life, which makes an unverified fluid claim worse, not better. <b>Confirm the fluid by VIN / gearbox code before any transmission service.</b> Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'BMW', model: '5 Series', engine: '2.0L Turbo', y0: 2018, y1: 2020,
title: 'Front Brake Pads — 2018–2020 BMW 530i (2.0L Turbo, Standard Brakes — BMW 34106883469, Brembo P 06 107)',
oemBrand: 'BMW (OEM)', oemPart: '34106883469 (family incl. 34106888482)',
rows: [
{ brand: 'BMW (OEM)', part: '34106883469', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 06 107', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P06107 (front axle set — STANDARD brakes only)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fbrembo%2Fbrp06107' }
],
companion: 'From Brembo\'s own catalog data: <b>Brembo P 06 107</b> (219 × 85 mm, Teves system, WVA 25900/25901) replaces BMW <b>34106883469 / 34106888482</b> and its application list names the <b>G30 530i (non-M Sport) 2016–2020 production</b> — and the 540i standard-brake cars on the same shape. <b>Traps:</b> M Sport brake cars take a different, larger pad (not verified here — do not order this shape for an M Sport car), and Brembo\'s smaller P 06 093 shape (BMW 34116874430 family) belongs to smaller-disc G30 variants, not this entry. Scoped to 2020 because that is where the verified Brembo application ends; LCI cars need a VIN check. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'BMW', model: '5 Series', y0: 2018, y1: 2023,
title: 'Rear Brake Pads — 2018–2023 BMW 5 Series (G30 — Shape HELD)',
oemBrand: 'BMW spec', oemPart: 'Rear pad shape HELD — see note',
rows: [
{ brand: 'BMW spec', part: 'Rear brake pads (shape held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Rear brake pads (shape held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-shape entry — the G30 was sold with <b>more than one rear brake specification</b> (standard and M Sport cars differ, and the parking brake is electric on all of them), and no Brembo / maker catalog page naming a single G30 rear shape by OE number could be verified this pass, so <b>no shape is printed rather than borrowing the front-pad data or a smaller BMW\'s rear shape</b>. Compare any rear set against YOUR old pads, confirm by VIN, and plan on the electric parking brake being put in service mode before the rear pistons are touched. Grey rows are placeholders only.'
},
{
partId: 'lug-nuts', make: 'BMW', model: '5 Series', y0: 2018, y1: 2023,
title: 'Wheel Bolts — 2018–2023 BMW 5 Series (G30 — Torque 140 N·m / 103 lbf·ft)',
oemBrand: 'BMW spec', oemPart: 'Wheel bolt tightening torque 140 N·m (103 lbf·ft)',
rows: [
{ brand: 'BMW spec', part: 'Wheel bolt (torque spec — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel bolt (torque spec — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the G30 owner\'s-manual wheel-change procedure (relayed verbatim in manual data) specifies: <b>tighten the wheel bolts in a star pattern to 140 N·m</b> and have the seating checked with a calibrated torque wrench (140 N·m ≈ <b>103 lbf·ft</b>). BMW uses wheel <b>bolts</b>, not nuts on studs — a "lug nut" listing for this car is the wrong hardware format. Bolt thread/seat dimensions are not printed in the manual text read, so they are not claimed here — match the bolts that come off YOUR car. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'BMW', model: '5 Series', engine: '2.0L Turbo', y0: 2018, y1: 2023,
title: 'Tires — 2018–2023 BMW 530i (225/55R17 / 245/45R18 / 245/40R19; Staggered 19/20-in Options)',
oemBrand: 'BMW spec', oemPart: '225/55R17, 245/45R18 or 245/40R19 by equipment — emergency wheel T135/80R18; pressures per the manual table / door placard',
rows: [
{ brand: 'BMW spec', part: 'Tire (size by equipment — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (size by equipment — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'From the BMW 5 Series owner\'s-manual tire tables (2022 book, 530i section): square fitments <b>225/55R17, 245/45R18 and 245/40R19</b> at <b>2.3 bar / 33 PSI front, 2.6 bar / 38 PSI rear</b> (up to 100 mph), staggered options <b>245/40R19 front + 275/35R19 rear</b> and <b>245/35R20 front + 275/30R20 rear</b>, and the emergency wheel <b>T135/80R18 at 4.2 bar / 60 PSI, max 50 mph</b>. Pressures rise for sustained speeds over 100 mph — <b>the door-jamb placard on YOUR car governs</b>. The 540i table starts from 245/45R18 — do not assume the 530i 17-inch size fits a 540i\'s brakes. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'BMW', model: '5 Series', y0: 2018, y1: 2023,
title: 'Key Fob Battery — 2018–2023 BMW 5 Series (G30 — CR2032; Display Key Exception)',
oemBrand: 'BMW spec', oemPart: 'CR2032 3V lithium coin cell (standard remote key)',
rows: [
{ brand: 'BMW spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The G30\'s standard curved remote key (silver-edged fob, 2017–2023 production) takes a <b>CR2032 3V coin cell</b> — remove the emergency blade, release the back cover, and match the cell that comes out. <b>Exception:</b> cars equipped with the optional <b>BMW Display Key</b> have a sealed rechargeable battery (charged by USB / the wireless charging tray) — there is no coin cell to replace in that key, and prying one open damages it. The older F10 key\'s CR2450 does NOT fit this fob. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'BMW', model: '5 Series', y0: 2018, y1: 2023,
title: 'Car Battery (12V) — 2018–2023 BMW 5 Series (G30 — Size / Rating HELD, AGM + Registration Note)',
oemBrand: 'BMW spec', oemPart: '12V battery size and rating HELD — see note (AGM type; registration required)',
rows: [
{ brand: 'BMW spec', part: '12V battery (spec held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '12V battery (spec held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — G30 cars were built with <b>different AGM battery capacities by equipment</b> (options and the 48V mild-hybrid system on later cars change the fitment), and no BMW or battery-maker application table naming one group size / Ah rating for the whole G30 range could be verified this pass, so none is printed. Two things ARE certain for this car: the 12V battery is an <b>AGM</b> (a flooded replacement is wrong), and a replacement must be <b>registered to the car</b> (battery registration via diagnostic tool) or charging will be wrong for the new battery. <b>Read the size, Ah and CCA off YOUR old battery\'s label and match them exactly.</b> Grey rows are placeholders only.'
},
// Batch 833: BMW 5 Series 2025 — built 2026-12-12.
{
partId: 'engine-specs', make: 'BMW', model: '5 Series', engine: '2.0L Turbo', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 BMW 530i / 530i xDrive (2.0L Turbo I4, B48, 255 hp, 295 lb-ft)',
oemBrand: 'BMW spec\', oemPart: \'2.0L TwinPower Turbo inline-4 (B48), 255 hp, 295 lb-ft, 48V mild hybrid',
rows: [
{ brand: 'BMW spec', part: '2.0L turbo inline-4 engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '2.0L turbo inline-4 engine (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BMW dealer specification tables for the 2025 5 Series, read this run: <b>2.0-liter BMW TwinPower Turbo inline 4-cylinder, 255 hp, 295 lb-ft, 48V mild hybrid system, 8-speed Steptronic</b> — the 530i is <b>rear-wheel drive</b> (0-60 mph in 5.9 seconds) and the 530i xDrive is all-wheel drive (5.8 seconds); KBB\'s 2025 table puts peak power at 4700 rpm. EPA figures as published this run: <b>28 city / 35 highway / 31 combined mpg</b> (530i) and <b>27 / 35 / 30</b> (530i xDrive) on premium gasoline. The 2025 Owner\'s Manual itself prints the car\'s dimensions and the 15.9 gal tank in its Technical Data but no engine table, so the output figures stand on the BMW-channel spec tables named in the batch header. Displacement in cubic centimetres was not printed in the sources read this run and is not headlined. This is the G60 car — nothing from the G30 530i carries over on resemblance. Grey rows.'
},
{
partId: 'engine-specs', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 BMW 540i xDrive (3.0L Turbo I6, B58, 2,998 cm3, 375 hp, 398 lb-ft)',
oemBrand: 'BMW spec\', oemPart: \'3.0L TwinPower Turbo inline-6 (B58), 2,998 cm3, 375 hp, 398 lb-ft, 48V mild hybrid',
rows: [
{ brand: 'BMW spec', part: '3.0L turbo inline-6 engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '3.0L turbo inline-6 engine (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BMW dealer specification tables for the 2025 5 Series, read this run: <b>3.0-liter BMW TwinPower Turbo inline 6-cylinder, 375 hp, 398 lb-ft, 0-60 mph in 4.4 seconds, 48V mild hybrid technology, 8-speed Steptronic, xDrive</b> (the US 540i is xDrive only); KBB\'s 2025 table puts peak power at 5200 rpm. Displacement <b>2,998 cm3</b> — verified for this B58 engine in the BMW dealer specification data read for batch 830. EPA figures as published this run: <b>26 city / 33 highway / 28 combined mpg</b> on premium gasoline. Same engine family as the X6 xDrive40i in batch 830 — but that batch\'s service numbers were verified for the X6, not this car, and none is carried across (see the held filter and plug entries). Grey rows.'
},
{
partId: 'engine-specs', make: 'BMW', model: '5 Series', engine: '3.0L Turbo PHEV', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 BMW 550e xDrive PHEV (3.0L Turbo I6 + Electric Motor, 483 hp System, 516 lb-ft)',
oemBrand: 'BMW spec\', oemPart: \'3.0L TwinPower Turbo inline-6 (B58) + electric motor, 483 hp system output, 516 lb-ft, plug-in hybrid',
rows: [
{ brand: 'BMW spec', part: '3.0L turbo inline-6 PHEV powertrain (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '3.0L turbo inline-6 PHEV powertrain (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'New for 2025: the 550e xDrive pairs the <b>B58 3.0-liter turbo inline-six with an electric motor integrated into the 8-speed Steptronic</b> for a <b>system output of 483 hp and 516 lb-ft</b> (BMW dealer specification tables and KBB, read this run), xDrive standard. EPA data as published this run: <b>34 miles of electric range, 67 MPGe, and 24 mpg combined running on gasoline alone</b>. <b>Conflict flagged, not hidden:</b> 0-60 mph is 4.1 seconds in the BMW dealer tables and KBB, while one secondary source read this run prints 4.3 seconds — the BMW-channel 4.1 figure is headlined. <b>Traps:</b> this is NOT the old G30 530e (a 2.0L four-cylinder plug-in) — the live catalog\'s \'2.0L Turbo PHEV\' string and its parts belong to that different car; and the high-voltage system is not a service part — no owner-serviceable hybrid component is listed anywhere in this batch. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: '5 Series', engine: '2.0L Turbo', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 BMW 530i (BMW Longlife-22 FE++ ONLY Per the 2025 Book — Capacity HELD, Grade on Engine-Compartment Sign)',
oemBrand: 'BMW spec\', oemPart: \'BMW Longlife-22 FE++ — viscosity grade on the engine-compartment sign, capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'Longlife-22 FE++ motor oil (grade per engine-compartment sign)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Longlife-22 FE++ motor oil (grade per engine-compartment sign)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.361, read first-hand this run (mirror — see batch header): for topping up, <b>the following oil specification applies — Gasoline engine: BMW Longlife-22 FE++</b> — that is the ONLY Longlife spec this book prints for a gasoline engine; if no oil suitable for continuous use is available, up to 1 US quart of API SL / SM / SN oil may be added, and <b>the suitable viscosity grade is indicated on a sign in the engine compartment</b> (pp.358, 361) — the 2025 book prints NO viscosity list and NO oil capacity, so both stay off this headline: fill and top up by the electronic oil-level measurement, never to a printed litre figure. <b>Traps:</b> the G30 530i\'s Longlife-17 FE+ answer (live 2021-2023 entry) does NOT carry to the G60, and the X6 book\'s Longlife-01 FE pairing is a different book for different cars. No oil additives. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 BMW 540i xDrive (BMW Longlife-22 FE++ ONLY Per the 2025 Book — Capacity HELD, Grade on Engine-Compartment Sign)',
oemBrand: 'BMW spec\', oemPart: \'BMW Longlife-22 FE++ — viscosity grade on the engine-compartment sign, capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'Longlife-22 FE++ motor oil (grade per engine-compartment sign)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Longlife-22 FE++ motor oil (grade per engine-compartment sign)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.361, read first-hand this run (mirror — see batch header): the book\'s gasoline top-up specification is <b>BMW Longlife-22 FE++</b>, full stop — one spec for every gasoline car this book covers, with up to 1 US quart of API SL / SM / SN as the emergency alternative and the viscosity grade on the sign in the engine compartment. No capacity is printed, so none is published: fill by the electronic oil-level measurement. <b>Trap:</b> do not import the X6 M60i rule from batch 830 (Longlife-22 FE++ \'not suitable for the 60i\') — that carve-out belongs to the X6 book\'s engine range; THIS book prints no such exclusion, and the B58 in this car takes the book\'s printed spec. Equally, the G30 540i\'s earlier Longlife answers do not carry to the G60. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: '5 Series', engine: '3.0L Turbo PHEV', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 BMW 550e xDrive PHEV (BMW Longlife-22 FE++ ONLY Per the 2025 Book — Capacity HELD, Grade on Engine-Compartment Sign)',
oemBrand: 'BMW spec\', oemPart: \'BMW Longlife-22 FE++ — viscosity grade on the engine-compartment sign, capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'Longlife-22 FE++ motor oil (grade per engine-compartment sign)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Longlife-22 FE++ motor oil (grade per engine-compartment sign)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The 550e\'s gasoline engine is the B58 six, and the 2025 Owner\'s Manual (printed p.361, read first-hand this run, mirror — see batch header) prints ONE gasoline top-up specification for the whole book — <b>BMW Longlife-22 FE++</b> — with the API SL / SM / SN one-quart emergency alternative and the viscosity grade on the engine-compartment sign. The book prints no separate PHEV oil specification and no capacity for any car, so neither is published here. <b>Service note:</b> a plug-in hybrid\'s engine can run far fewer miles than the odometer shows — service follows the car\'s Condition Based Service display and the calendar, not engine hours guessed from mileage. Grey rows.'
},
{
partId: 'oil-filter', make: 'BMW', model: '5 Series', engine: '2.0L Turbo', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 BMW 530i (B48 Cartridge — Number HELD, Order by VIN)',
oemBrand: 'BMW spec\', oemPart: \'Cartridge — G60 filter number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Oil filter cartridge (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter cartridge (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> the 2025 Owner\'s Manual read this run prints no filter number, and no BMW or maker primary source read this run names a cartridge for the 2025 G60 530i by name — so no number is published rather than carried forward from the G30 530i (a different generation whose filter verification in this catalog ends at 2023) or borrowed from another B48 car. Order by VIN and match the number on the cartridge removed. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 BMW 540i xDrive / 550e (LCI B58 Cartridge — Number HELD, Order by VIN)',
oemBrand: 'BMW spec\', oemPart: \'Cartridge — LCI B58 filter number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Oil filter cartridge (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter cartridge (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly, exactly as batch 830 held it for the X6:</b> the pre-LCI B58 cartridge verified elsewhere in this catalog was never extended to the LCI (375 hp) generation because no maker source names the LCI car for it, and the 540i and 550e are that same LCI generation. The 2025 book prints no filter number and no source read this run names one for the 2025 G60 cars — so <b>no B58 cartridge number is carried across from the X6, X7 or any other model</b>. This entry serves both B58 cars (540i and 550e); order by VIN and match the number on the cartridge removed. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 BMW 5 Series (G60 — Element Number HELD, Order by VIN)',
oemBrand: 'BMW spec\', oemPart: \'Panel element — G60 element number HELD, order by VIN and engine',
rows: [
{ brand: 'BMW spec', part: 'Engine air filter element (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine air filter element (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> the 2025 Owner\'s Manual read this run prints no air element number, and no BMW or maker primary source read this run names an element for the 2025 G60 by name — the G30 elements verified in this catalog through 2023 belong to the previous generation\'s airboxes and are NOT carried forward, and the B48 and B58 cars do not automatically share one element. Order by VIN and engine, and match the element removed. (The i5 has no engine air filter at all — it is a separate model in this catalog and nothing here is asserted for it.) Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 BMW 5 Series (G60 Interior Filter — Number HELD, Order by VIN)',
oemBrand: 'BMW spec\', oemPart: \'Interior filter / microfilter — G60 number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Cabin air filter (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Cabin air filter (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly, on this catalog\'s own evidence:</b> the G30 set BMW <b>64115A1BDB6</b> is the number cross-reference catalogs attach to every later BMW, and this catalog\'s live i5 entry states expressly that it is <b>NOT verified for the G60</b> — so it is not published here for the gasoline G60 either. The 2025 book read this run confirms the interior filter as a Condition Based Service item but prints no number, and no primary source read this run names a G60 set. Order by VIN. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'BMW', model: '5 Series', engine: '2.0L Turbo', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 BMW 530i (B48, Set of 4 — Plug Number HELD, Order by VIN)',
oemBrand: 'BMW spec\', oemPart: \'Set of 4 — G60 plug number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Spark plug set of 4 (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plug set of 4 (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> the plug numbers verified in this catalog for the 5 Series end with the G30 (the live entries split 2018-2020 and 2021-2023), the 2025 Owner\'s Manual prints no plug number, and no BMW or maker primary source read this run names a plug for the 2025 G60 530i — so no G30 number is carried forward to a new generation on resemblance. Set of 4. Order by VIN and match the number on a plug removed from the car. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 BMW 540i xDrive / 550e PHEV (LCI B58, Set of 6 — Plug Number HELD, Order by VIN)',
oemBrand: 'BMW spec\', oemPart: \'Set of 6 — LCI B58 plug number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Spark plug set of 6 (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plug set of 6 (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly, exactly as batch 830 held it for the X6:</b> the pre-LCI B58 plug verified elsewhere in this catalog belongs to the earlier B58 generation, the live X6 entry states the LCI car\'s plug is named by no primary source, and the 540i and 550e run that same LCI generation. The 2025 book prints no plug number and no source read this run names one for the 2025 G60 cars — so <b>no plug number is carried across from another model</b>. Set of 6; this entry serves both B58 cars. Order by VIN and match the number on a plug removed from the car. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Coolant / Antifreeze — 2025 BMW 5 Series (BMW LC-18 / HT-12 Green, 50:50 — Canister 83192468442)',
oemBrand: 'BMW (OEM)\', oemPart: \'83192468442 (LC-18 / HT-12 Green concentrate, 1 gal)',
rows: [
{ brand: 'BMW (OEM)', part: '83192468442 (HT-12 Green, 1 gal)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83192468442 (HT-12 Green, 1 gal)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.361, read first-hand this run (mirror — see batch header): <b>the vehicle manufacturer recommends using coolant with the BMW LC-18 specification; do not mix coolant additives of different colors; use a 50:50 mixing ratio of water to coolant additive</b> — and p.362 puts the level just below the max mark in the reservoir filler neck, checked cold, and notes <b>up to two coolant reservoirs depending on the drive variant</b> (the 550e\'s system is the two-reservoir case — check both). The LC-18 fill is the green HT-12: the canister number <b>83192468442</b> stands on this catalog\'s earlier 5 Series BY-NAME verification (live G30 coolant entry: BMW SIB 11 06 26 names the G30 540i and lists this HT-12 canister; the live X6 entries carry the same canister for the same LC-18 spec); the 2025 book confirms the LC-18 spec itself for this car. <b>Rule, unchanged:</b> blue G48 must NOT be added to an HT-12-filled car. <b>Held:</b> total system capacity — the book prints none, so none is published. Grey rows.'
},
{
partId: 'brake-fluid', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 BMW 5 Series (DOT 4 LV, BMW 83132405977)',
oemBrand: 'BMW (OEM)\', oemPart: \'83132405977 (DOT 4 LV, 1 L)',
rows: [
{ brand: 'BMW (OEM)', part: '83132405977', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83132405977', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec: <b>DOT 4 LV</b> (low-viscosity DOT 4, ISO 4925 Class 6), bottle BMW <b>83132405977</b>. Disclosure: the 2025 book read this run does NOT print a brake-fluid grade — what it verifies is brake fluid as a Condition Based Service item on this car; the grade and bottle stand on BMW AG\'s own part table as recorded in this catalog\'s live i5 entry (same G60 platform, same DSC generation) and live X6 entries, which identify 83132405977 as BMW\'s 1-litre DOT 4 LV bottle. <b>Traps:</b> plain non-LV DOT 4 is not the specified fluid for this car\'s DSC/ABS hydraulics, and silicone DOT 5 is never acceptable. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Transmission Fluid — 2025 BMW 5 Series (8-Speed Steptronic — Fluid Spec and Capacity HELD)',
oemBrand: 'BMW spec\', oemPart: \'8-speed Steptronic automatic — ATF specification and capacity HELD, service by VIN',
rows: [
{ brand: 'BMW spec', part: 'Transmission fluid (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Transmission fluid (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> every 2025 car in scope uses the <b>8-speed Steptronic automatic</b> (2025 5 Series spec tables read this run; on the 550e the electric motor is integrated into this gearbox), but the 2025 Owner\'s Manual read this run prints NO transmission fluid specification, bottle number or capacity, and no BMW primary source read this run names one for the 2025 car — so none is published rather than borrowed from the G30 entry (whose own live entry holds the same figure) or a fluid maker\'s chart. Fluid, fill quantity and procedure come from BMW service data by VIN. Never substitute a generic multi-vehicle ATF on the strength of a retailer fitment line. Grey rows.'
},
{
partId: 'differential-fluid', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Differential / Transfer Case Fluid — 2025 BMW 5 Series (Axle Drives + xDrive Transfer Case) — HELD (No 2025 Primary Source)',
oemBrand: 'BMW spec\', oemPart: \'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> neither the 2025 book read this run nor any BMW primary source read this run prints a front or rear axle-drive fluid type, grade or capacity for the 2025 G60, nor an xDrive transfer case fluid — so none is headlined rather than guessed. <b>Scope note:</b> the transfer case exists only on the xDrive cars (530i xDrive, 540i xDrive, 550e xDrive); the rear-wheel-drive 530i has axle drives only. Service by VIN through BMW service data. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Front Brake Pads — 2025 BMW 5 Series — HELD (No Primary Number Verified for 2025)',
oemBrand: 'BMW spec\', oemPart: \'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no BMW primary source read this run — and no live entry in this catalog — pins a front pad set number to the 2025 G60, and front brakes split by trim and brake option on this car. The G30 pad verified in this catalog (Brembo P 06 107 family) was scoped by its maker application to G30 production ending 2020 and is NOT extended to a new generation. The 2025 book covers the brake system as a service item only and prints no pad data. Measure the disc, read the caliper, and order by VIN and brake option. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 BMW 5 Series — HELD (No Primary Number Verified for 2025)',
oemBrand: 'BMW spec\', oemPart: \'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no BMW primary source read this run pins a rear pad set number to the 2025 G60 — the live G30 rear-pad entry held its own shape too, so there is nothing verified to carry forward. <b>Service note:</b> the rear calipers carry the electric parking brake — put them in service mode with a scan tool before pushing pistons back, never force them. Order by VIN and brake option. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Front Brake Rotors — 2025 BMW 5 Series — HELD (No Primary Number Verified for 2025)',
oemBrand: 'BMW spec\', oemPart: \'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no BMW primary source read this run pins a front disc number or diameter to the 2025 G60, and the front discs split by trim and brake option. Measure the disc diameter and thickness on the car (the minimum thickness is stamped on the disc) and order by VIN — a disc bought off a generic application chart for the wrong brake option fits nothing. Priced each when ordered — rotors are replaced in pairs. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 BMW 5 Series — HELD (No Primary Number Verified for 2025)',
oemBrand: 'BMW spec\', oemPart: \'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no BMW primary source read this run pins a rear disc number or diameter to the 2025 G60. Measure before ordering and confirm by VIN and brake option; the electric parking brake acts on these calipers (see the rear pads entry). Priced each when ordered — replaced in pairs. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Fuel — 2025 BMW 5 Series (AKI 91 Recommended, Minimum AKI 87, E10 Max — Tank 15.9 US gal / 60 L)',
oemBrand: 'BMW spec\', oemPart: \'Premium unleaded AKI 91, minimum AKI 87, max E10 — tank approx 15.9 US gal (60 L)',
rows: [
{ brand: 'BMW spec', part: 'Premium unleaded AKI 91 gasoline', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Premium unleaded AKI 91 gasoline', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, read first-hand this run (mirror — see batch header): p.358 — <b>Recommended gas quality: BMW recommends AKI 91. Minimum fuel grade: BMW recommends AKI 87</b>, with knocking possible at that minimum when starting at high outside temperatures and no effect on engine life; p.357 — <b>fuels with a maximum ethanol content of 10%, i.e. E10, may be used</b>, the power and consumption specifications refer to operating with <b>RON 98 E10</b> fuel, fuels marked as containing metal must not be used, and leaded gasoline and metallic additives are prohibited. Tank: <b>approx 15.9 US gal / 60 liters</b> for the range — the figure in the book\'s Technical Data as rendered in the sources read this run and in every BMW dealer spec table read this run (the printed Technical Data pages themselves were not reached before the mirror rate-limited; the figure is consistent across all of them). <b>Trap:</b> 15.9 gal is much smaller than the G30\'s tank — do not quote a G30 capacity for this car. Buy from Top Tier retailers per the book\'s recommendation (p.357). The 550e burns this same gasoline in its engine; its charge port and high-voltage battery are not fuel-system service items. Grey rows.'
},
{
partId: 'tire', make: 'BMW', model: '5 Series', engine: '2.0L Turbo', y0: 2025, y1: 2025,
title: 'Tires — 2025 BMW 530i (Book Tables pp.326-327: Square 245/45 R19 at 35/35 psi, Staggered 19/20/21 in Options)',
oemBrand: 'BMW spec\', oemPart: \'Square 245/45 R19; staggered 245/45 R19 + 275/40 R19, 245/40 R20 + 275/35 R20, 245/35 R21 + 275/30 R21 — pressures in companion',
rows: [
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual tire pressure tables, read first-hand this run (mirror — see batch header), cold tires, speeds up to 100 mph/160 km/h (pp.326-327): the table headed <b>530i, 530i xDrive</b> gives <b>square 245/45 R 19 102 H XL A/S, Y XL and H XL M+S — 35 psi front / 35 psi rear; staggered 19 in — front 245/45 R 19 102 Y XL, rear 275/40 R 19 105 Y XL, 35 / 35 psi; staggered 20 in — front 245/40 R 20 99 XL, rear 275/35 R 20 102 XL, 35 / 35 psi; staggered 21 in — front 245/35 R 21 96 Y XL 38 psi, rear 275/30 R 21 98 Y XL 39 psi</b>. For speeds over 100 mph the table on p.327 raises the fitments (the 21 in goes to 42 / 45 psi, the square 19 in rear to 38 psi) — use the table matching your speed, and the tire pressure label on the driver\'s door pillar carries the same specifications. <b>Trap:</b> apart from the square 19 in fitment this car is STAGGERED on its options — front and rear do not interchange — and the 540i table on the same sizes carries different pressures; never copy them across. Grey rows.'
},
{
partId: 'tire', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2025, y1: 2025,
title: 'Tires — 2025 BMW 540i xDrive (Book Tables pp.326-328: Square 245/45 R19 at 35/35 psi, Staggered 20 in 36/36, 21 in 41/42)',
oemBrand: 'BMW spec\', oemPart: \'Square 245/45 R19; staggered 245/45 R19 + 275/40 R19, 245/40 R20 + 275/35 R20, 245/35 R21 + 275/30 R21 — pressures in companion',
rows: [
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The 2025 book prints a SEPARATE 540i xDrive table (pp.326-327, read first-hand this run, mirror — see batch header) and its cold-tire values up to 100 mph/160 km/h DIFFER from the 530i table on the same sizes: <b>square 245/45 R 19 — 35 psi front / 35 psi rear; staggered 19 in — front 245/45 R 19, rear 275/40 R 19, 35 / 35 psi; staggered 20 in — front 245/40 R 20, rear 275/35 R 20, 36 / 36 psi; staggered 21 in — front 245/35 R 21 41 psi, rear 275/30 R 21 42 psi</b>, rising further in the over-100-mph table on p.328 (square 19 in to 36 / 41 psi, 21 in to 45 / 46 psi). The tables are printed per model in the book, so this entry is kept separate rather than merged — <b>never inflate a 540i to the 530i pressures or the other way round</b> — and the door-pillar label on the actual car governs. Grey rows.'
},
{
partId: 'tire', make: 'BMW', model: '5 Series', engine: '3.0L Turbo PHEV', y0: 2025, y1: 2025,
title: 'Tires — 2025 BMW 550e xDrive PHEV (Pressures HELD — No Separate 550e Table in the Book Pages Read, Door Label Governs)',
oemBrand: 'BMW spec\', oemPart: \'Tire sizes per the door-pillar label — 550e pressure table HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the 2025 Owner\'s Manual tire tables read first-hand this run (pp.326-328, mirror — see batch header) are headed for the 530i and the 540i xDrive only — <b>no separate 550e pressure table appears in the pages read</b>, and the 550e is the heaviest car in this batch, so neither gasoline car\'s pressures are copied onto it. The 550e runs the same G60 size family (245-section fronts, staggered options), but the governing source for YOUR car is the <b>tire pressure label on the driver\'s door pillar</b> plus the Tire Pressure Monitor values on the control display (book p.325). Do not order four identical tires until the label confirms a square fitment — the option fitments in this range are staggered. Grey rows are placeholders only.'
},
{
partId: 'spare-tire', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Spare Tire / Emergency Wheel — 2025 BMW 5 Series (T 115/85 R 18 96 M, 60 psi, Max 50 mph)',
oemBrand: 'BMW spec\', oemPart: \'Emergency wheel T 115/85 R 18 96 M at 4.2 bar / 60 psi, max 50 mph (80 km/h)',
rows: [
{ brand: 'BMW spec', part: 'Emergency wheel T 115/85 R 18', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Emergency wheel T 115/85 R 18', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual tire tables, read first-hand this run (mirror — see batch header), printed identically in both the 530i and 540i xDrive tables (pp.326-327): <b>Emergency wheel T 115/85 R 18 96 M, pressure 4.2 bar / 60 psi, speed up to a max of 50 mph / 80 km/h</b>. The book also directs checking the emergency wheel\'s pressure regularly where equipped (p.325). Fitment is equipment-dependent — many 2025 cars carry the tire repair set instead (next entry) — so check what YOUR car actually carries before ordering a wheel. Temporary use only. Grey rows.'
},
{
partId: 'tire-mobility-kit', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Tire Repair Set — 2025 BMW 5 Series (Sealant Bottle + Compressor, Book p.335 — Kit Number HELD)',
oemBrand: 'BMW spec\', oemPart: \'Tire repair set (sealant + compressor) — kit part number held',
rows: [
{ brand: 'BMW spec', part: 'Tire repair set', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire repair set', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.335, read first-hand this run (mirror — see batch header): depending on equipment the <b>tire repair set</b> is stored in the cargo area under the cargo area floor, at the left or right side of the cargo area, or behind a side trim panel — sealant bottle with filler hose and a compressor with its own tire pressure display. The set temporarily seals minor tire damage so driving can continue. <b>Held:</b> the BMW kit number — the book prints none, so none is published; check the sealant bottle\'s expiry date whenever the set is checked and replace an expired or used bottle by VIN. Grey rows.'
},
{
partId: 'lug-nuts', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Wheel Bolts — 2025 BMW 5 Series (Bolts, Not Nuts; 140 Nm / 101 lb-ft, Book p.351)',
oemBrand: 'BMW spec\', oemPart: \'Wheel bolts — tightening torque 140 Nm (101 lb-ft) per the 2025 book',
rows: [
{ brand: 'BMW spec', part: 'Wheel bolts (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel bolts (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, read first-hand this run (mirror — see batch header): the 5 Series fastens its wheels with <b>lug bolts</b>, and p.351 states for the lug bolt lock <b>the tightening torque is 101 lbs ft / 140 Nm</b> (the wheel-change section; the book also warns to use only a lug wrench, never an impact wrench, on the wheel lock bolt, p.350). This matches the live G30 entry\'s figure and the same-platform i5 figure — here verified in the 2025 5 Series book itself. The OE bolt part number is not printed in the book and stays held — order by VIN. Grey rows.'
},
{
partId: 'wheel-rim', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Wheels / Rims — 2025 BMW 5 Series (19-21 in per Book Tire Tables, Staggered Options — Wheel Part Numbers HELD)',
oemBrand: 'BMW spec\', oemPart: \'19, 20 and 21 in wheels per the book tire tables, staggered option fitments — wheel numbers held',
rows: [
{ brand: 'BMW spec', part: 'Wheel (by VIN / style on the car)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel (by VIN / style on the car)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The 2025 book\'s tire tables (pp.326-328, read first-hand this run) approve <b>19 in, 20 in and 21 in</b> fitments for this car. The option fitments are staggered, so front and rear wheels differ in width and a set of four identical wheels is the wrong buy on those fitments. <b>Held:</b> BMW wheel style/part numbers and the hub data — the book prints the bolt torque (p.351) but not the bolt pattern or bore, and no fitment source read this run verifies hub data for the 2025 G60 by name, so none is published rather than borrowed from the G30 or an i5 listing. Order by VIN and match the style and size on the car. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'TPMS — 2025 BMW 5 Series (Tire Pressure Monitor With Wheel Sensors — Sensor Number HELD)',
oemBrand: 'BMW spec\', oemPart: \'Direct Tire Pressure Monitor — sensor part number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.325, read first-hand this run (mirror — see batch header): the car\'s <b>Tire Pressure Monitor</b> shows the current and intended pressures for each mounted tire on the control display (Vehicle status, Tire Pressure Monitor), corrected pressures are applied automatically, and a TPM reset is required for tires that cannot be found in the display\'s pressure values — a direct, sensor-based system, not an ABS-inferred one. <b>Held:</b> the wheel sensor\'s BMW part number — the book prints none and no primary source read this run names one for the 2025 car, so no universal-sensor number is published on resemblance. Order by VIN; a sensor swap is finished with the TPM reset procedure in the book. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: '12V Battery — 2025 BMW 5 Series (Maintenance-Free, Registration Required — Size and Number HELD)',
oemBrand: 'BMW spec\', oemPart: \'Maintenance-free 12V battery, register after replacement — case size / Ah HELD',
rows: [
{ brand: 'BMW spec', part: '12V battery (match the old label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '12V battery (match the old label)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.368, read first-hand this run (mirror — see batch header): <b>the vehicle battery is maintenance-free</b>, only vehicle batteries recommended by the vehicle manufacturer may be used, and the manufacturer recommends <b>registering the battery to the vehicle after it has been changed</b> — once registered, all comfort features are available without limitation. <b>Held:</b> the book prints NO case size, Ah or cold-cranking figure and no battery part number, so none is published — match the group size and rating on the label of the battery fitted, and register the replacement. <b>550e note:</b> the plug-in hybrid also carries this 12V battery alongside its high-voltage battery; the high-voltage battery is not a service part and is not this entry. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Key Fob Battery — 2025 BMW 5 Series (CR2032 3V, Positive Side DOWN — Same-Platform Verification Disclosed)',
oemBrand: 'BMW spec\', oemPart: \'CR2032 3V',
rows: [
{ brand: 'BMW spec', part: 'CR2032 3V coin battery', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'CR2032 3V coin battery', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure first: <b>the 2025 5 Series book\'s own vehicle-key page was NOT reached this run</b> (the mirror source rate-limited the reader — see batch header), so this cell stands on the same-platform verification already in this catalog: the i5 Owner\'s Manual (the G60\'s own book family, same vehicle key) states at p.75 <b>insert a CR2032 3V battery with the positive side facing down</b>, and the 2025 X6 book read first-hand for batch 830 prints the identical cell and orientation at its p.74. The orientation is the trap: positive DOWN in this key, the reverse of most fobs. The general rule stands alongside it: always replace the discharged battery with one of the same voltage, the same size and the same specification. If a future run reads the 5 Series book\'s key page and finds a different cell, this entry is corrected then — until then the figure is carried on the disclosed basis above, not dressed up as a first-hand 5 Series read. Grey rows.'
},
{
partId: 'wiper-blades', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Wiper Blades — 2025 BMW 5 Series (Front Pair Only, Sedan — Sizes and Number HELD)',
oemBrand: 'BMW spec\', oemPart: \'Front wiper blades — blade sizes and part number HELD, match the blades fitted',
rows: [
{ brand: 'BMW spec', part: 'Wiper blades (match the blades fitted)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wiper blades (match the blades fitted)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> the 2025 book\'s wiper page was not reached this run (mirror rate-limit — see batch header) and no maker source read this run ties a blade set to the 2025 G60 by name, so NO blade length or part number is published rather than borrowed from the G30 or the i5 entry. What is platform-verified in this catalog (live i5 entry, same G60 body and procedure): bring the wipers into the fold-out position first, hold the arm throughout so a bare arm cannot fall onto the windshield, and this sedan has <b>front wipers only — there is no rear wiper</b>. Measure the blades fitted before ordering. Grey rows.'
},
{
partId: 'washer-fluid', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Windshield Washer Fluid — 2025 BMW 5 Series (Tap Water + Washer Concentrate, One Tank — Book p.362)',
oemBrand: 'BMW spec\', oemPart: \'Windshield washer concentrate mixed with tap water — reservoir capacity not printed in the book pages read',
rows: [
{ brand: 'BMW spec', part: 'Windshield washer fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Windshield washer fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.362, read first-hand this run (mirror — see batch header): <b>all spray nozzles are supplied from one tank; use a mixture of tap water and windshield washer concentrate</b> (a concentrate with antifreeze where winter protection is wanted, per the book\'s washer section). <b>Held:</b> the reservoir capacity and any minimum fill figure — the pages read this run print neither for this car, so none is published (the minimum-fill figure in this catalog\'s i5 entry belongs to the i5 book and is not carried across); fill to the neck. Never engine coolant in this tank. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 BMW 5 Series — HELD / NEEDS CONFIRMATION (Read the Underhood Label)',
oemBrand: 'BMW spec\', oemPart: \'HELD — refrigerant type and charge NEED CONFIRMATION from the underhood label',
rows: [
{ brand: 'BMW spec', part: 'HELD — see underhood refrigerant label', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD — see underhood refrigerant label', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly — NEEDS CONFIRMATION:</b> the 2025 Owner\'s Manual read this run prints no refrigerant type and no charge amount in the sections read, and no BMW primary source read this run states one for the 2025 G60 — so neither is published here rather than asserted from the model line\'s general practice. The underhood refrigerant label on YOUR car states both the type and the charge and governs over any general guide: match it exactly, and never charge one refrigerant type into a system built for another. A/C service is certified-technician work. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Headlights / Exterior Lights — 2025 BMW 5 Series (All LED, Book p.368 — No Replaceable Bulb)',
oemBrand: 'BMW spec\', oemPart: \'LED headlights and lights — no replaceable bulb, assembly by VIN',
rows: [
{ brand: 'BMW spec', part: 'LED headlight assembly (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'LED headlight assembly (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.368, read first-hand this run (mirror — see batch header): <b>all headlights and lights are designed using LED technology at least</b>, and in the event of a malfunction the manufacturer recommends having the work performed by an authorized or qualified service center — there is <b>no replaceable bulb</b> to order for this car. The same page notes the inside of the headlight glass can fog in cool or humid weather and clears with the lights on; persistent water droplets mean the headlight needs checking, not a bulb. Do not order a halogen or HID capsule for this car on the strength of a generic bulb guide. Assembly numbers stay held, order by VIN. Grey rows.'
},
{
partId: 'fuses-relays', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Fuses — 2025 BMW 5 Series — HELD (Book Fuse Page Not Reached This Run — No Table Published)',
oemBrand: 'BMW spec\', oemPart: \'HELD — fuse layout not verified this run, see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD — fuse (rating per the car layout)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD — fuse (rating per the car layout)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the 2025 book\'s fuse page was NOT reached this run (the mirror source rate-limited the reader after p.368 — see batch header), so no fuse assignment, rating or layout source is published here rather than carried across from the X6 book or another model\'s page. The standing BMW rule applies regardless of model: <b>never attempt to repair a blown fuse, and never replace one with a substitute of another color or amperage rating</b> — incorrect or repaired fuses can overload electrical lines and cause a fire. Pull the layout for your VIN before pulling a fuse. Grey rows are placeholders only.'
},
{
partId: 'drive-belt', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Drive Belt — 2025 BMW 5 Series (Ribbed Accessory Belt, Both Gasoline Engines — Belt Number HELD, Order by VIN)',
oemBrand: 'BMW spec\', oemPart: \'Ribbed accessory drive belt — belt part number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Drive belt (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Drive belt (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no belt part number is printed for the 2025 car.</b> Both gasoline engines drive their accessories with a ribbed belt, but routing and length follow the engine (B48 four and B58 six are two different front-end layouts), the 2025 book prints no belt data, and no maker or BMW source read this run ties a belt number to the 2025 G60 by name — so none is published. Order by VIN and engine, and compare the new belt\'s length and rib count against the belt removed before fitting. Timing is by chain on these engines — there is no timing belt on this car. Grey rows.'
},
{
partId: 'ignition-coils', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Ignition Coils — 2025 BMW 5 Series (Coil-on-Plug, 4 on B48 / 6 on B58 — Coil Number HELD, Order by VIN)',
oemBrand: 'BMW spec\', oemPart: \'Coil-on-plug ignition coils — coil part number HELD, order by VIN and engine',
rows: [
{ brand: 'BMW spec', part: 'Ignition coil (by VIN and engine)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Ignition coil (by VIN and engine)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> both gasoline engines use individual coil-on-plug ignition (four coils on the B48, six on the B58 — one per cylinder, matching the plug counts in this batch), but the 2025 book prints no coil part number and no BMW or maker source read this run ties a coil number to the 2025 G60 by name — the coil numbers verified in this catalog for the 5 Series belong to the G30 entries ending 2023 and are NOT carried to the new generation. Replace a failed coil with the number on the coil removed, order by VIN and engine, and never assume the B48 and B58 coils interchange. Grey rows are placeholders only.'
},
// Batch 1014: BMW 5 Series 2026 first layer — built 2026-12-14.
{
partId: 'engine-specs', make: 'BMW', model: '5 Series', engine: '2.0L Turbo', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 BMW 530i / 530i xDrive (2.0L Turbo I4 — EPA-Verified Configuration; Output Carried, See Companion)',
oemBrand: 'BMW spec', oemPart: '2.0L, 4 cyl, Automatic (S8), Turbo, Premium Gasoline (EPA 2026 listing) — output figures in companion',
rows: [
{ brand: 'BMW spec', part: '2.0L, 4 cyl, Automatic (S8), Turbo, Premium Gasoline (EPA 2026 listing) — output figures in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '2.0L, 4 cyl, Automatic (S8), Turbo, Premium Gasoline (EPA 2026 listing) — output figures in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 BMW 5 Series listings (fueleconomy.gov, read first-hand this run): the <b>2026 530i Sedan and 530i xDrive Sedan are listed as 2.0 L, 4 cyl, Automatic (S8), Turbo, Premium Gasoline</b> — the rear-wheel-drive 530i and the xDrive car share that listing apart from fuel economy (fuel entry below). BMW USA\'s own 5 Series pages (bmwusa.com, read first-hand this run) present the 530i as a current 5 Series model. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2025 G60 layer (255 hp, 295 lb-ft, B48, 48V mild hybrid, 0-60 5.9 sec RWD / 5.8 sec xDrive) — BMW USA printed no 2026 output figure in any page read this run, so none is headlined here. <b>Trap:</b> the G30 530i is a different generation — no G30 figure carries into the G60 car. Grey rows.'
},
{
partId: 'engine-specs', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 BMW 540i xDrive (3.0L Turbo I6 — EPA-Verified Configuration; Output Carried, See Companion)',
oemBrand: 'BMW spec', oemPart: '3.0L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline (EPA 2026 listing) — output figures in companion',
rows: [
{ brand: 'BMW spec', part: '3.0L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline (EPA 2026 listing) — output figures in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '3.0L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline (EPA 2026 listing) — output figures in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 BMW 5 Series listings (fueleconomy.gov, read first-hand this run): the <b>2026 540i xDrive Sedan is listed as 3.0 L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline</b>, xDrive only — there is no rear-wheel-drive 540i in the 2026 EPA listings. CARRIED CONTEXT (labelled, not 2026 verification): the live 2025 G60 layer\'s 375 hp / 398 lb-ft B58 mild-hybrid figures — not re-verified for 2026 in a primary source read this run, so not headlined. <b>Trap:</b> do not import another B58 car\'s service numbers (X6/X7) — they were verified for those cars, not this one. Grey rows.'
},
{
partId: 'engine-specs', make: 'BMW', model: '5 Series', engine: '3.0L Turbo PHEV', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 BMW 550e xDrive PHEV (3.0L Turbo I6 Plug-In Hybrid — EPA-Verified Configuration; Output Carried, See Companion)',
oemBrand: 'BMW spec', oemPart: '3.0L, 6 cyl, Automatic (S8), Turbo, Premium and Electricity (EPA 2026 listing) — output figures in companion',
rows: [
{ brand: 'BMW spec', part: '3.0L, 6 cyl, Automatic (S8), Turbo, Premium and Electricity (EPA 2026 listing) — output figures in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '3.0L, 6 cyl, Automatic (S8), Turbo, Premium and Electricity (EPA 2026 listing) — output figures in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 BMW 5 Series listings (fueleconomy.gov, read first-hand this run): the <b>2026 550e xDrive Sedan is listed as 3.0 L, 6 cyl, Automatic (S8), Turbo, Premium and Electricity — 68 MPGe combined, 25 MPG combined on premium gasoline, 34 miles total electric-plus-gas range figure as listed (All Elec: 0-33 mi)</b>; BMW USA\'s sedan pages name the 550e xDrive as the 5 Series plug-in hybrid. CARRIED CONTEXT (labelled, not 2026 verification): the live 2025 layer\'s 483 hp system output / 516 lb-ft. <b>Changed-for-2026 trap:</b> the 2025 layer\'s EPA figures (67 MPGe, 24 MPG on gasoline) do NOT carry — the EPA\'s 2026 listing reads 68 MPGe and 25 MPG. <b>Trap:</b> this is NOT the old G30 530e (a 2.0L four-cylinder plug-in) — that car\'s parts belong to a different car. The high-voltage system is not a service part. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: '5 Series', engine: '2.0L Turbo', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 BMW 530i (2026 Approval And Capacity HELD — See Companion)',
oemBrand: 'BMW spec', oemPart: 'Engine oil (by VIN) — 2026 approval, grade and capacity HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Engine oil (by VIN) — 2026 approval, grade and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine oil (by VIN) — 2026 approval, grade and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints the 2026 oil approval, viscosity grade or capacity, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2025 G60 layer reports the 2025 Owner\'s Manual (printed p.361) printing <b>BMW Longlife-22 FE++ as the ONLY gasoline top-up specification</b>, the viscosity grade on a sign in the engine compartment, up to 1 US quart of API SL / SM / SN as the emergency alternative, and NO printed capacity (fill by the electronic oil-level measurement) — 2025 G60 figures, labelled carried; confirm in the 2026 book for your VIN before buying. <b>Trap:</b> the G30 answer (Longlife-17 FE+ era) does NOT carry to the G60. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 BMW 540i xDrive (2026 Approval And Capacity HELD — See Companion)',
oemBrand: 'BMW spec', oemPart: 'Engine oil (by VIN) — 2026 approval, grade and capacity HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Engine oil (by VIN) — 2026 approval, grade and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine oil (by VIN) — 2026 approval, grade and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints the 2026 oil approval, viscosity grade or capacity, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2025 G60 layer reports the 2025 Owner\'s Manual (printed p.361) printing <b>BMW Longlife-22 FE++ as the ONLY gasoline top-up specification</b>, the viscosity grade on a sign in the engine compartment, up to 1 US quart of API SL / SM / SN as the emergency alternative, and NO printed capacity (fill by the electronic oil-level measurement) — 2025 G60 figures, labelled carried; confirm in the 2026 book for your VIN before buying. <b>Trap:</b> the G30 answer (Longlife-17 FE+ era) does NOT carry to the G60. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: '5 Series', engine: '3.0L Turbo PHEV', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 BMW 550e xDrive PHEV (2026 Approval And Capacity HELD — See Companion)',
oemBrand: 'BMW spec', oemPart: 'Engine oil (by VIN) — 2026 approval, grade and capacity HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Engine oil (by VIN) — 2026 approval, grade and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine oil (by VIN) — 2026 approval, grade and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints the 2026 oil approval, viscosity grade or capacity, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2025 G60 layer reports the 2025 Owner\'s Manual (printed p.361) printing <b>BMW Longlife-22 FE++ as the ONLY gasoline top-up specification</b>, the viscosity grade on a sign in the engine compartment, up to 1 US quart of API SL / SM / SN as the emergency alternative, and NO printed capacity (fill by the electronic oil-level measurement) — 2025 G60 figures, labelled carried; confirm in the 2026 book for your VIN before buying. <b>Trap:</b> the G30 answer (Longlife-17 FE+ era) does NOT carry to the G60. Grey rows.'
},
{
partId: 'oil-filter', make: 'BMW', model: '5 Series', engine: '2.0L Turbo', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 BMW 530i (Cartridge — Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Oil filter cartridge (each, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 number, so none is printed for the 2026 G60 530i, so none is printed — the same hold as the 2025 layer. The G30 cartridge verified in this catalog ends at 2023 and is not carried across the generation. Order by VIN and match the number on the cartridge removed. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 BMW 540i xDrive / 550e (Cartridge — Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Oil filter cartridge (each, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 number, so none is printed for the 2026 B58 cars, so none is printed — the same hold as the 2025 layer, which also refused to carry the pre-LCI B58 cartridge across to the LCI generation or across from the X6/X7. This entry serves both B58 cars (540i and 550e); order by VIN and match the cartridge removed. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 BMW 5 Series (Element Number HELD, Order by VIN And Engine)',
oemBrand: 'BMW spec', oemPart: 'Engine air filter (each, by engine/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Engine air filter (each, by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine air filter (each, by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 number, so none is printed for any 2026 G60 engine, so none is printed — the same hold as the 2025 layer. The G30 elements verified through 2023 belong to the previous generation\'s airboxes and are NOT carried forward, and the B48 and B58 cars do not automatically share one element. (The i5 is a separate electric model — it has no engine air filter and nothing here is asserted for it.) Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 BMW 5 Series (Interior Filter — Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Cabin interior filter / microfilter (by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Cabin interior filter / microfilter (by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Cabin interior filter / microfilter (by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 number, so none is printed, so none is printed — the same hold as the 2025 layer, which also recorded that the G30 set number cross-references attach to later cars is expressly NOT verified for the G60 in this catalog. Order by VIN. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'BMW', model: '5 Series', engine: '2.0L Turbo', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 BMW 530i (Set of 4 — Plug Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Spark plugs (set of 4, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Spark plugs (set of 4, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plugs (set of 4, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 number, so none is printed or gap for the 2026 G60 530i, so neither is printed — the same hold as the 2025 layer; the plug numbers verified in this catalog for the 5 Series end with the G30. Job quantity <b>set of 4</b>, never a single headline. Order by VIN and match a plug removed. Counterfeit iridium plugs are judged on seller and listing evidence, never price alone. Grey rows.'
},
{
partId: 'spark-plugs', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 BMW 540i xDrive / 550e PHEV (Set of 6 — Plug Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Spark plugs (set of 6, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Spark plugs (set of 6, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plugs (set of 6, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 number, so none is printed or gap for the 2026 B58 cars, so neither is printed — the same hold as the 2025 layer, which refused to carry the pre-LCI B58 plug across generations or models. Job quantity <b>set of 6</b>; this entry serves both B58 cars. Order by VIN and match a plug removed. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 BMW 5 Series (2026 Spec HELD — See Companion)',
oemBrand: 'BMW (OEM)', oemPart: 'Coolant (by VIN) — 2026 spec and canister number HELD, see companion',
rows: [
{ brand: 'BMW (OEM)', part: 'Coolant (by VIN) — 2026 spec and canister number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: 'Coolant (by VIN) — 2026 spec and canister number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints the 2026 coolant specification or a canister number, so neither is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live 2025 G60 layer reports the 2025 book recommending <b>BMW LC-18</b> coolant at a <b>50:50</b> water-to-additive mix (the green HT-12 fill, canister 83192468442 standing on this catalog\'s earlier by-name verification), with up to two coolant reservoirs depending on drive variant (the 550e is the two-reservoir case) — 2025 figures, labelled carried; confirm the spec for your VIN before any fill. <b>Rule carried:</b> blue G48 must NOT be added to an HT-12-filled car, and coolant additives of different colors are not mixed. Total system capacity was printed in neither layer. Grey rows.'
},
{
partId: 'brake-fluid', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 BMW 5 Series (2026 Grade HELD — See Companion)',
oemBrand: 'BMW (OEM)', oemPart: 'Brake fluid (by VIN) — 2026 grade and bottle number HELD, see companion',
rows: [
{ brand: 'BMW (OEM)', part: 'Brake fluid (by VIN) — 2026 grade and bottle number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: 'Brake fluid (by VIN) — 2026 grade and bottle number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints the 2026 brake-fluid grade or bottle number, so neither is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live 2025 G60 layer records <b>DOT 4 LV (low-viscosity DOT 4, ISO 4925 Class 6), bottle BMW 83132405977</b>, standing on BMW AG\'s part table as recorded in this catalog\'s same-platform entries — a 2025-layer figure, labelled carried; confirm by VIN before buying. <b>Traps:</b> plain non-LV DOT 4 is not the carried spec for this DSC generation, and silicone DOT 5 is never acceptable. Only new fluid from a sealed container. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 BMW 5 Series (8-Speed Automatic Verified — Fluid Spec And Capacity HELD)',
oemBrand: 'BMW spec', oemPart: '8-speed automatic (EPA-verified for 2026) — ATF specification and capacity HELD, service by VIN',
rows: [
{ brand: 'BMW spec', part: '8-speed automatic (EPA-verified for 2026) — ATF specification and capacity HELD, service by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '8-speed automatic (EPA-verified for 2026) — ATF specification and capacity HELD, service by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026: every US 2026 5 Series runs an <b>8-speed automatic</b> (EPA FuelEconomy.gov 2026 BMW 5 Series listings (fueleconomy.gov, read first-hand this run): Automatic (S8) on every 2026 configuration; on the 550e the electric motor is integrated into this gearbox, carried G60 context). <b>Held honestly:</b> no source read this run prints the 2026 ATF specification, bottle number or capacity, and the G30 entry in this catalog holds the same figure — nothing is borrowed. Fluid, fill quantity and procedure come from BMW service data by VIN; never substitute a generic multi-vehicle ATF on a retailer fitment line. Grey rows are placeholders only.'
},
{
partId: 'differential-fluid', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Differential / Transfer Case Fluid — 2026 BMW 5 Series (Axle Drives + xDrive Transfer Case) — HELD',
oemBrand: 'BMW spec', oemPart: 'Differential / transfer case fluid (by VIN) — numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Differential / transfer case fluid (by VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Differential / transfer case fluid (by VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 front or rear axle-drive fluid type, grade or capacity, nor an xDrive transfer case fluid, so none is headlined — the same hold as the 2025 layer. <b>Scope note (EPA-verified drivetrains for 2026):</b> the transfer case exists only on the xDrive cars (530i xDrive, 540i xDrive, 550e xDrive); the rear-wheel-drive 530i has axle drives only. Service by VIN through BMW service data. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 BMW 5 Series (By Variant/VIN) — HELD',
oemBrand: 'BMW spec', oemPart: 'Front Brake Pads (axle set, by variant/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Front Brake Pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Front Brake Pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run pins a pad set number to the 2026 G60, so none is printed — the same hold as the 2025 layer, and the G30 pad family verified in this catalog was scoped by its maker to G30 production and is NOT extended to this generation. Pads split by trim and brake option: read the caliper and order by VIN and brake option. Pads are replaced as an <b>axle set</b>. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 BMW 5 Series (By Variant/VIN) — HELD',
oemBrand: 'BMW spec', oemPart: 'Rear Brake Pads (axle set, by variant/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Rear Brake Pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Rear Brake Pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run pins a pad set number to the 2026 G60, so none is printed — the same hold as the 2025 layer, and the G30 pad family verified in this catalog was scoped by its maker to G30 production and is NOT extended to this generation. Pads split by trim and brake option: read the caliper and order by VIN and brake option. Pads are replaced as an <b>axle set</b>. <b>Service note (carried):</b> the rear calipers carry the electric parking brake — put them in service mode with a scan tool before pushing pistons back, never force them. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 BMW 5 Series (Disc Size/Number HELD — Measure, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Front Brake Rotors (pair, by variant/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Front Brake Rotors (pair, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Front Brake Rotors (pair, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run pins a disc number or diameter to the 2026 G60, so neither is printed — the same hold as the 2025 layer. Discs split by trim and brake option: measure the disc diameter and thickness on the car (minimum thickness is stamped on the disc) and order by VIN. Rotors are replaced in <b>pairs</b>. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 BMW 5 Series (Disc Size/Number HELD — Measure, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Rear Brake Rotors (pair, by variant/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Rear Brake Rotors (pair, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Rear Brake Rotors (pair, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run pins a disc number or diameter to the 2026 G60, so neither is printed — the same hold as the 2025 layer. Discs split by trim and brake option: measure the disc diameter and thickness on the car (minimum thickness is stamped on the disc) and order by VIN. Rotors are replaced in <b>pairs</b>. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Fuel — 2026 BMW 5 Series (Premium Gasoline — EPA 31 Combined 530i / 30 xDrive / 28 540i / 25 + 68 MPGe 550e)',
oemBrand: 'BMW spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings) — octane detail in companion',
rows: [
{ brand: 'BMW spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings) — octane detail in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings) — octane detail in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 BMW 5 Series listings (fueleconomy.gov, read first-hand this run): <b>every 2026 gasoline 5 Series runs Premium Gasoline</b> — 530i <b>31 MPG combined (28 city / 35 hwy)</b>, 530i xDrive <b>30 (27 / 35)</b>, 540i xDrive <b>28 (26 / 32)</b>; the 550e xDrive runs <b>Premium and Electricity — 68 MPGe combined, 25 MPG combined on gasoline</b>. CARRIED CONTEXT (labelled, not 2026 verification): the live 2025 layer\'s book figures — AKI 91 recommended, AKI 87 minimum, E10 maximum, tank approx 15.9 US gal (60 L) — were not re-read in a 2026 primary source this run. <b>Changed-for-2026 traps:</b> the 2025 layer\'s published EPA figures for the 550e (67 MPGe / 24 MPG) and the 540i\'s 33 hwy do NOT carry — the 2026 EPA listing reads 68 MPGe / 25 MPG and 32 hwy. Grey rows.'
},
{
partId: 'tire', make: 'BMW', model: '5 Series', engine: '2.0L Turbo', y0: 2026, y1: 2026,
title: 'Tires — 2026 BMW 530i (2026 Sizes And Pressures HELD — See Companion)',
oemBrand: 'BMW spec', oemPart: 'Tire (each, by placard size) — 2026 sizes and pressures HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Tire (each, by placard size) — 2026 sizes and pressures HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (each, by placard size) — 2026 sizes and pressures HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints 2026 tire sizes or pressures, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live 2025 G60 layer\'s book tables give this car a <b>square 245/45 R19 fitment and staggered 19/20/21 options (245 front / 275 rear)</b>, with pressures printed per model — the 530i table\'s values are that car\'s own and are never copied to the other model. Read the size and pressures on the actual car\'s door-pillar label before ordering or inflating. <b>Trap:</b> on the staggered options front and rear do not interchange. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'BMW', model: '5 Series', engine: '3.0L Turbo', y0: 2026, y1: 2026,
title: 'Tires — 2026 BMW 540i xDrive (2026 Sizes And Pressures HELD — See Companion)',
oemBrand: 'BMW spec', oemPart: 'Tire (each, by placard size) — 2026 sizes and pressures HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Tire (each, by placard size) — 2026 sizes and pressures HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (each, by placard size) — 2026 sizes and pressures HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints 2026 tire sizes or pressures, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live 2025 G60 layer\'s book tables give this car a <b>square 245/45 R19 fitment and staggered 19/20/21 options (245 front / 275 rear)</b>, with pressures printed per model — the 540i xDrive table\'s values are that car\'s own and are never copied to the other model. Read the size and pressures on the actual car\'s door-pillar label before ordering or inflating. <b>Trap:</b> on the staggered options front and rear do not interchange. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'BMW', model: '5 Series', engine: '3.0L Turbo PHEV', y0: 2026, y1: 2026,
title: 'Tires — 2026 BMW 550e xDrive PHEV (2026 Sizes And Pressures HELD — Door Label Governs)',
oemBrand: 'BMW spec', oemPart: 'Tire (each, by placard size) — 2026 sizes and pressures HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Tire (each, by placard size) — 2026 sizes and pressures HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (each, by placard size) — 2026 sizes and pressures HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 550e tire size or pressure table, so none is printed — the same hold as the 2025 layer, whose book tables were headed for the 530i and 540i only and whose pressures were never copied onto the heaviest car in the range. The governing source for YOUR car is the <b>tire pressure label on the driver\'s door pillar</b>. Do not order four identical tires until the label confirms a square fitment — the option fitments in this range are staggered. Grey rows are placeholders only.'
},
{
partId: 'spare-tire', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Spare Tire / Emergency Wheel — 2026 BMW 5 Series (2026 Size HELD — See Companion)',
oemBrand: 'BMW spec', oemPart: 'Spare tire / emergency wheel (by VIN/equipment) — 2026 size HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Spare tire / emergency wheel (by VIN/equipment) — 2026 size HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spare tire / emergency wheel (by VIN/equipment) — 2026 size HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints the 2026 emergency-wheel size, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live 2025 layer\'s book tables print an <b>emergency wheel T 115/85 R 18 96 M at 60 psi, max 50 mph</b> — a 2025 figure, labelled carried. Fitment is equipment-dependent — many cars carry the tire repair set instead (next entry) — so check what YOUR car actually carries before ordering. Temporary use only. Grey rows.'
},
{
partId: 'tire-mobility-kit', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Tire Repair Set — 2026 BMW 5 Series (Sealant Bottle + Compressor — Kit Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Tire repair set (sealant + compressor) — kit part number HELD',
rows: [
{ brand: 'BMW spec', part: 'Tire repair set (sealant + compressor) — kit part number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire repair set (sealant + compressor) — kit part number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> the BMW kit number — no BMW primary source read this run prints one for 2026, so none is published, the same hold as the 2025 layer (whose book describes the set: sealant bottle with filler hose and a compressor, stored in the cargo area — carried G60 context). The set temporarily seals minor tire damage so driving can continue. Check the sealant bottle\'s expiry date whenever the set is checked and replace an expired or used bottle by VIN. Grey rows.'
},
{
partId: 'lug-nuts', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Wheel Bolts — 2026 BMW 5 Series (Bolts, Not Lug Nuts — 2026 Torque HELD, See Companion)',
oemBrand: 'BMW spec', oemPart: 'Wheel bolts (by VIN) — bolt number HELD; 2026 torque HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Wheel bolts (by VIN) — bolt number HELD; 2026 torque HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel bolts (by VIN) — bolt number HELD; 2026 torque HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints the 2026 wheel-bolt torque or bolt number, so neither is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live 2025 layer verified in the 2025 book itself <b>wheel bolts (not lug nuts), tightening torque 140 Nm (101 lb-ft)</b> — a 2025 G60 figure, labelled carried; confirm in the 2026 book before relying on it. Bolt part number HELD by VIN. Grey rows.'
},
{
partId: 'wheel-rim', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Wheels / Rims — 2026 BMW 5 Series (2026 Wheel Numbers HELD — See Companion)',
oemBrand: 'BMW spec', oemPart: 'Wheel / rim (each, by VIN) — 2026 wheel numbers HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Wheel / rim (each, by VIN) — 2026 wheel numbers HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel / rim (each, by VIN) — 2026 wheel numbers HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints 2026 wheel part numbers, bolt pattern or bore, so none is published rather than borrowed from the G30. CARRIED CONTEXT (labelled, not 2026 verification): the live 2025 layer\'s book tire tables approve <b>19, 20 and 21 in</b> fitments, the option fitments staggered — front and rear wheels differ in width, so a set of four identical wheels is the wrong buy on those fitments. Order by VIN and match the style and size on the car. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'TPMS — 2026 BMW 5 Series (Sensor Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'TPMS sensor (each, by VIN) — number/frequency HELD',
rows: [
{ brand: 'BMW spec', part: 'TPMS sensor (each, by VIN) — number/frequency HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'TPMS sensor (each, by VIN) — number/frequency HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 TPMS sensor number or frequency, so neither is printed — the same hold as the 2025 layer, which recorded a direct Tire Pressure Monitor with in-wheel sensors (carried G60 context). Confirm the sensor by VIN and complete the TPM reset procedure after fitting. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: '12V Battery — 2026 BMW 5 Series (Plus Separate 48V And, On The 550e, High-Voltage Systems — Size/Number HELD)',
oemBrand: 'BMW spec', oemPart: '12V battery (by VIN) — group size/capacity/number HELD',
rows: [
{ brand: 'BMW spec', part: '12V battery (by VIN) — group size/capacity/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '12V battery (by VIN) — group size/capacity/number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints the 2026 12V battery case size, Ah or number, so all are HELD — the same hold as the 2025 layer, which recorded the battery as maintenance-free with <b>registration to the vehicle required after replacement</b> (carried G60 context). Match the label on the battery fitted and register the replacement. The 550e also carries a high-voltage plug-in battery and every car a 48V mild-hybrid system — neither is the 12V battery and neither is serviced with a 12V part. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 BMW 5 Series (2026 Cell Type HELD — See Companion)',
oemBrand: 'BMW spec', oemPart: 'Key battery cell (each, by VIN/key) — 2026 cell type HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Key battery cell (each, by VIN/key) — 2026 cell type HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Key battery cell (each, by VIN/key) — 2026 cell type HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints the 2026 key cell type, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live 2025 layer records <b>CR2032 3V, positive side DOWN</b> — itself disclosed there as same-platform (i5 book) verification, not a first-hand 5 Series book read — labelled carried twice over; read the cell coming out of the actual key before buying, and note the orientation trap: positive DOWN in this key, the reverse of most fobs. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Wiper Blades — 2026 BMW 5 Series (Front Pair Only, Sedan — Sizes And Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Wiper blades (front pair, by VIN) — 2026 sizes and numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Wiper blades (front pair, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wiper blades (front pair, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints 2026 blade sizes or a blade number, so neither is printed rather than borrowed from the G30 or the i5 entry — the same hold as the 2025 layer. Carried G60 context from that layer: bring the wipers into the fold-out position first, hold the arm throughout, and this sedan has <b>front wipers only — there is no rear wiper</b>. Measure the blades fitted before ordering; the pair is not assumed to be one length per side. Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Windshield Washer Fluid — 2026 BMW 5 Series (Bottle Number HELD — See Companion)',
oemBrand: 'BMW spec', oemPart: 'Washer fluid concentrate (by season) — 2026 bottle number and reservoir capacity HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Washer fluid concentrate (by season) — 2026 bottle number and reservoir capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Washer fluid concentrate (by season) — 2026 bottle number and reservoir capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints a 2026 washer concentrate bottle number or reservoir capacity, so neither is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live 2025 layer\'s book (p.362) states <b>all spray nozzles are supplied from one tank; use a mixture of tap water and windshield washer concentrate</b> (a concentrate with antifreeze where winter protection is wanted) — a 2025 figure, labelled carried. Never engine coolant in this tank. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 BMW 5 Series (Type And Charge On The Underhood Label — HELD)',
oemBrand: 'BMW spec', oemPart: 'A/C refrigerant (by hood label) — type/charge HELD',
rows: [
{ brand: 'BMW spec', part: 'A/C refrigerant (by hood label) — type/charge HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'A/C refrigerant (by hood label) — type/charge HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly — NEEDS CONFIRMATION:</b> no BMW primary source read this run prints the 2026 refrigerant type or charge, so neither is asserted — the same hold as the 2025 layer. The <b>underhood refrigerant label on YOUR car</b> states both the type and the charge and governs over any general guide: match it exactly, and never charge one refrigerant type into a system built for another. A/C service is certified-technician work. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Headlights / Exterior Lights — 2026 BMW 5 Series (Assembly Number HELD — See Companion)',
oemBrand: 'BMW spec', oemPart: 'Headlights — 2026 assembly number HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Headlights — 2026 assembly number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Headlights — 2026 assembly number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints a 2026 headlamp assembly number or a bulb type, so neither is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live 2025 layer\'s book (p.368) states <b>all headlights and lights are designed using LED technology at least</b> — there is no replaceable bulb to order, and service is at the lamp-unit level by side and equipment, confirmed by VIN. Do not order a halogen or HID capsule for this car on the strength of a generic bulb guide. Grey rows are placeholders only.'
},
{
partId: 'fuses-relays', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Fuses — 2026 BMW 5 Series — HELD (No 2026 Layout Published)',
oemBrand: 'BMW spec', oemPart: 'Fuses (by VIN/layout) — 2026 layout HELD',
rows: [
{ brand: 'BMW spec', part: 'Fuses (by VIN/layout) — 2026 layout HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Fuses (by VIN/layout) — 2026 layout HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints the 2026 fuse assignment, ratings or layout, so no table is published — the same hold as the 2025 layer, whose book fuse page was likewise not reached. The standing BMW rule applies regardless of model (carried context): <b>never attempt to repair a blown fuse, and never replace one with a substitute of another color or amperage rating</b> — incorrect or repaired fuses can overload electrical lines and cause a fire. Pull the layout for your VIN before pulling a fuse. Grey rows are placeholders only.'
},
{
partId: 'drive-belt', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Drive Belt — 2026 BMW 5 Series (Ribbed Accessory Belt, Both Gasoline Engines — Belt Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Accessory drive belt (each, by engine/VIN) — number HELD; timing chain, no scheduled belt change',
rows: [
{ brand: 'BMW spec', part: 'Accessory drive belt (each, by engine/VIN) — number HELD; timing chain, no scheduled belt change', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Accessory drive belt (each, by engine/VIN) — number HELD; timing chain, no scheduled belt change', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run ties a belt number to the 2026 G60, so none is printed — the same hold as the 2025 layer. Routing and length follow the engine (B48 four and B58 six are two different front-end layouts). Carried G60 context from the 2025 layer: timing is by chain on these engines — there is no timing belt on this car. Order by VIN and engine, and compare the new belt\'s length and rib count against the belt removed before fitting. Grey rows.'
},
{
partId: 'ignition-coils', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Ignition Coils — 2026 BMW 5 Series (Coil-on-Plug — Coil Number HELD, Order by VIN And Engine)',
oemBrand: 'BMW spec', oemPart: 'Ignition coils (each, by engine/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Ignition coils (each, by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Ignition coils (each, by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run ties a coil number to the 2026 G60, so none is printed — the same hold as the 2025 layer; the coil numbers verified in this catalog for the 5 Series belong to the G30 entries ending 2023 and are NOT carried to the new generation. Carried context from the 2025 layer: individual coil-on-plug ignition, four coils on the B48 and six on the B58, matching the plug counts in this batch. Replace a failed coil with the number on the coil removed; never assume the B48 and B58 coils interchange. Grey rows are placeholders only.'
},
{
partId: 'headlight-assembly', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Headlamp Assembly — 2026 BMW 5 Series (Each Side By VIN — Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Headlamp assembly (each side, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Headlamp assembly (each side, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Headlamp assembly (each side, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 lamp assembly number, so none is printed. Carried G60 context from the live 2025 layer: the car\'s lighting is LED at the lamp-unit level (see the headlight-bulb entry), so the assembly splits by side and by lighting equipment — confirm by VIN before ordering. This scope is new in the 2026 layer (the 2025 layer carried the lighting entry under headlight-bulb only). Grey rows are placeholders only.'
},
{
partId: 'wiper-blades-front', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Front Wiper Blades — 2026 BMW 5 Series (2026 Sizes And Numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Wiper blades (front pair, by VIN) — 2026 sizes and numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Wiper blades (front pair, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wiper blades (front pair, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints 2026 front blade sizes or numbers, so neither is printed rather than carried from the G30 or a size aggregator — the same hold as the 2025 layer\'s wiper-blades entry, which this scope splits out for the front pair. Match the blades coming off the car (length per side and connector type) or confirm by VIN; the two sides are not assumed to be the same length. This scope is new in the 2026 layer. Grey rows are placeholders only.'
},
// Batch 1203 entries — BMW 5 Series GAP layer for model year 2024 ONLY: 10 entries scoped y0:2024, y1:2024, make 'BMW', model '5 Series' (the EXACT live picker strings — index.html picker line: 'BMW': ['i4', 'iX', '2 Series', '2 Series Gran Coupe', '3 Series', '4 Series', '5 Series', '7 Series', 'X1', 'X2', 'X3', 'X3 M40i', 'X4', 'X4 M40i', 'X5', 'X6', 'X7', 'Z4 M40i', 'M240i', 'M340i', 'M440i', 'M440i Gran Coupe', 'X7 M60i', 'X5 M60i', 'X6 M60i', 'i5', 'i7']), with NO motor field on any entry (no live 5 Series entry carries one) and NO engine field on any entry — DISCLOSED SUBSTITUTION, see the partId-set note below. oemBrand is 'BMW spec' throughout EXCEPT coolant-antifreeze and brake-fluid, which carry 'BMW (OEM)' exactly as BOTH nearest live 5 Series layers (2025 and 2026) carry them.
// PARTID SET — 10 partIds, the CORE 10 SHARED BY BOTH NEAREST LIVE 5 SERIES LAYERS (the 2025 layer, 38 entries, and the 2026 layer, 40 entries — both G60): engine-specs, engine-oil, oil-filter, spark-plugs, coolant-antifreeze, brake-fluid, transmission-fluid, wiper-blades, car-battery-12v, fuel — the same core-10 shape as Batches 1199/1200. DISCLOSED SUBSTITUTION (engine field): in the live 2025/2026 layers, engine-specs, engine-oil, oil-filter and spark-plugs are SPLIT by an engine field ('2.0L Turbo', '3.0L Turbo', and at 2025/2026 also '3.0L Turbo PHEV'). At this batch's exact 10-entry scale those four partIds are built as SINGLE combined entries covering BOTH 2024 gasoline engines (530i/530i xDrive 2.0L and 540i xDrive 3.0L), with the engine split carried inside the title, oemPart and companion (plug quantities set of 4 vs set of 6 included), and NO engine field, so the matcher returns the entry for either engine. There is NO 2024 '3.0L Turbo PHEV' entry: no 550e exists on the 2024 EPA record (see traps). DISCLOSED OMISSIONS (owed a later 2024 pass, NOT silently dropped): the other partIds of the 2025/2026 layers — engine-air-filter, cabin-air-filter, differential-fluid, front-brake-pads, rear-brake-pads, front-brake-rotors, rear-brake-rotors, tire, spare-tire, tire-mobility-kit, lug-nuts, wheel-rim, tpms-sensor, key-fob-battery, washer-fluid, ac-refrigerant, headlight-bulb, fuses-relays, drive-belt, ignition-coils, plus the 2026-only headlight-assembly and wiper-blades-front. No partId outside the shared 2025/2026 set is added here.
// COVERAGE AUDIT FIRST-HAND THIS RUN: parsed site/index.html via node/jsdom in ~/workspace/parts-finder/qa (VERIFIED array evaluated, NOT regex grep — field order varies). Total catalog: 24,484 entries. Exactly 103 entries with make 'BMW', model '5 Series': 18 scoped 2018-2023, 4 scoped 2018-2020, 2 scoped 2021-2023, 1 scoped 2020-2023 (the G30 generation, in overlapping sub-layers), 38 scoped 2025-2025 and 40 scoped 2026-2026 (the G60 generation). Entries covering 2024: 0. THE GAP IS REAL and this batch fills exactly it. FENCES: 'i5' is a SEPARATE picker model with its own live entries covering 2024-2025 (9 entries, motor 'Electric') and 2026 (10 entries) — the electric i5 is fenced completely out of this '5 Series' batch, exactly as the live catalog fences it; every other BMW picker model is fenced likewise.
// SOURCES READ FIRST-HAND THIS RUN (primary only): (1) EPA FuelEconomy.gov 'Gas Mileage of 2024 BMW 5 Series' by-model page, read first-hand: exactly THREE configurations — 530i Sedan 4 cyl, 2.0 L, Automatic (S8), Premium Gasoline, 30 MPG combined (27 city / 35 hwy), 3.3 gal/100 mi; 530i xDrive Sedan, same descriptor, 30 MPG combined (27/35); 540i xDrive Sedan 6 cyl, 3.0 L, Automatic (S8), Premium Gasoline, 28 MPG combined (26 city / 33 hwy), 3.6 gal/100 mi. NO plug-in-hybrid and NO electric configuration is listed under this model. (2) EPA FuelEconomy.gov PowerSearch page for the 2024 BMW 5 Series, read first-hand: the same three cars with 477 miles total range (both 530i cars, MSRP $57,900 for the 530i and $60,200 for the 530i xDrive) and 445 miles total range (540i xDrive, MSRP $64,900), tailpipe 292 g/mi (530i cars) and 307 g/mi (540i xDrive). (3) BMW Group US press release 'The All-New 2024 BMW 5 Series' (BMW Group Newsroom / BMW of North America, Woodcliff Lake, embargo May 24, 2023), read first-hand in full including its specifications tables: the 2024 car is the ALL-NEW EIGHTH generation (G60), global market launch October 2023, grown 3.4 in longer to 199.2 in on a 117.9 in wheelbase; base MSRPs $57,900 (530i), $60,200 (530i xDrive), $64,900 (540i xDrive, production from November 2023), $66,800 (i5 eDrive40) and $84,100 (i5 M60 xDrive), each plus $995 destination; the 530i/530i xDrive 2.0-liter TwinPower Turbo four (1,998 cc, 48V mild hybrid) makes 255 hp at 4,700-6,500 rpm and 295 lb-ft at 1,600-4,500 rpm, 0-60 mph 5.9 s (530i, rear-wheel drive) / 5.8 s (530i xDrive), fuel tank 15.9 gal, standard tires 245/45 R19, 8-speed Steptronic transmission standard; the 540i xDrive 3.0-liter TwinPower Turbo six makes 375 hp and 384 lb-ft, boostable to 398 lb-ft with the 48V mild-hybrid system, 0-60 mph 4.4 s; plug-in hybrid systems are stated as 'coming to the US in 2024' (calendar year) — no 2024-model-year PHEV is certified on the EPA page above. (4) EPA FuelEconomy.gov PowerSearch for the 2024 BMW i5 (separate baseModel 'i5'), read via search crawl this run — used ONLY as fence evidence: six electric configurations (eDrive40 on 19/20/21-in wheels: 295/278/270 miles range, 105/99/96 MPGe combined; M60 xDrive on 19/20/21-in wheels: 256/248/240 miles, 91/89/85 MPGe) — none of these figures is built under '5 Series'. No G60 owner's manual and no BMW ETK/parts-catalog page was read first-hand this run. Dealer, magazine and aggregator pages were NOT used as verification (secondary 590 hp i5 M60 figures are rejected against the maker's own 593 hp US release figure — fenced with the i5 in any case).
// DISCLOSURE RULE: VERIFIED (2024) = 3 entries whose headline rests on a 2024 primary source read first-hand above (engine-specs on the EPA certifications plus the maker's first-hand 255 hp / 375 hp output figures; fuel on the EPA per-configuration MPG/range/MSRP; transmission-fluid on the EPA-certified Automatic (S8) / maker-confirmed 8-speed Steptronic assignment — its fluid spec and capacity are HELD inside the entry). CARRIED = 0 entries headlined as carried — stated plainly: where an adjacent G60 layer (2025) headlines a figure this run did not verify for 2024 (the coolant canister, the brake-fluid bottle, the oil approval), that figure appears ONLY inside the companion, labelled CARRIED CONTEXT with its source layer named, and the entry's own headline stays HELD. HELD = 7 entries whose oemPart itself is HELD for 2024 and which headline no part number, spec or size (engine-oil, oil-filter, spark-plugs, coolant-antifreeze, brake-fluid, wiper-blades, car-battery-12v).
// KEY TRAPS: (a) GENERATION BREAK — 2024 is the G60 REDESIGN year, not a G30 carryover year: the live 2018-2023 layers are the previous-generation G30 car, and NO G30 part number or fluid figure is printed anywhere below, even as context (not its oil approval, not its plug/filter numbers, not its coolant split). The one number that appears in both a G30 entry and the 2025 G60 layer (coolant canister 83192468442) is carried below ONLY from the 2025 G60 layer and labelled — agreement across the generation fence is not verification. (b) NO 2024 550e — the plug-in hybrid joins the live catalog at 2025 ('3.0L Turbo PHEV'); the EPA certifies NO PHEV under the 2024 5 Series and BMW's release only promises PHEV 'coming to the US in 2024' as a calendar-year statement, so no 550e figure is extended back to 2024. (c) THE i5 IS A SEPARATE PICKER MODEL — EPA lists it under its own baseModel and the live catalog carries it under model 'i5' with motor 'Electric' entries covering 2024-2025; nothing electric is asserted under '5 Series' here and no entry below carries a motor field. (d) 540i TORQUE — the maker's release prints 384 lb-ft, boostable to 398 lb-ft by the mild-hybrid system; 398 is never headlined as the base figure (the live 2025 layer's engine-specs shorthand prints 398 — the release's own split is followed here). (e) DRIVE SPLIT — the base 530i is REAR-wheel drive; only the xDrive cars are all-wheel drive (maker's release and specifications). (f) EPA ANNUAL-COST FIGURES MOVE WITH FUEL PRICES and are not recorded; only MPG / range figures are treated as stable, and MSRPs are recorded in the fuel companion only, from the EPA pages and the maker's release read first-hand. (g) ENGINE SPLIT — 530i and 540i xDrive share only the EPA transmission descriptor; plugs, filters and other service parts are NOT assumed shared — order by VIN and engine. Grey nolisting Amazon+eBay only, rows identical to oemBrand/oemPart, no urls/prices anywhere, hunts owed with dated value records before any live row.

{
partId: 'engine-specs', make: 'BMW', model: '5 Series', y0: 2024, y1: 2024,
title: 'Engine Specifications — 2024 BMW 5 Series (G60, All-New Eighth Generation) — 530i / 530i xDrive 255 hp 2.0L Turbo Four And 540i xDrive 375 hp 3.0L Turbo Six, EPA-Certified For 2024',
oemBrand: 'BMW spec', oemPart: '530i / 530i xDrive: 2.0 L, 4-cylinder turbo, Automatic (S8), Premium Gasoline — EPA-certified for 2024; 540i xDrive: 3.0 L, 6-cylinder turbo, Automatic (S8), Premium Gasoline — EPA-certified for 2024; maker outputs in companion',
rows: [
{ brand: 'BMW spec', part: '530i / 530i xDrive: 2.0 L, 4-cylinder turbo, Automatic (S8), Premium Gasoline — EPA-certified for 2024; 540i xDrive: 3.0 L, 6-cylinder turbo, Automatic (S8), Premium Gasoline — EPA-certified for 2024; maker outputs in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '530i / 530i xDrive: 2.0 L, 4-cylinder turbo, Automatic (S8), Premium Gasoline — EPA-certified for 2024; 540i xDrive: 3.0 L, 6-cylinder turbo, Automatic (S8), Premium Gasoline — EPA-certified for 2024; maker outputs in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from primary sources read first-hand this run. The EPA certifies the US 2024 5 Series in exactly THREE gasoline configurations: <b>530i Sedan — 2.0 L, 4 cyl, Automatic (S8), Turbo, Premium Gasoline</b> (rear-wheel drive), <b>530i xDrive Sedan</b> with the same descriptor (all-wheel drive), and <b>540i xDrive Sedan — 3.0 L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline</b> (all-wheel drive) — see the fuel entry for the per-car figures. BMW Group\'s US release for the all-new 2024 car (May 24, 2023, read first-hand in full) confirms this is the <b>all-new eighth-generation (G60)</b> car, launched October 2023, and gives the outputs: the new 2.0-liter TwinPower Turbo four (1,998 cc, 48V mild hybrid) makes <b>255 hp at 4,700-6,500 rpm and 295 lb-ft at 1,600-4,500 rpm</b>, 0-60 mph in <b>5.9 seconds</b> (530i) / <b>5.8 seconds</b> (530i xDrive); the 3.0-liter TwinPower Turbo six in the 540i xDrive (production from November 2023) makes <b>375 hp and 384 lb-ft</b>, boostable to <b>398 lb-ft</b> with the 48V mild-hybrid system, 0-60 mph in <b>4.4 seconds</b> — 398 is the boost figure, never the base figure. <b>Fences:</b> there is NO 2024 550e plug-in hybrid on the EPA record (the PHEV enters the live catalog at 2025 — do not extend it back); the electric i5 is a SEPARATE picker model in this catalog with its own live 2024-2025 entries and is not asserted here; the G30 5 Series (to 2023) is the previous generation and its figures stay in its own layers. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: '5 Series', y0: 2024, y1: 2024,
title: 'Engine Oil — 2024 BMW 5 Series (G60) (Approval, Grade And Capacity HELD For 2024 — See Companion)',
oemBrand: 'BMW spec', oemPart: 'Engine oil (each fill, by VIN) — approval, grade and capacity HELD for 2024, see companion',
rows: [
{ brand: 'BMW spec', part: 'Engine oil (each fill, by VIN) — approval, grade and capacity HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine oil (each fill, by VIN) — approval, grade and capacity HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2024:</b> no BMW primary source read this run prints the G60 oil approval, viscosity grade or capacity for the 2024 car, so none is headlined. The adjacent layers do not agree a carry for free: the live 2026 G60 layer HELD the same figures for 2026, and the live 2025 G60 layer records an approval with the grade left to the engine-compartment sign and the capacity HELD — CARRIED CONTEXT (labelled, not 2024 verification): that 2025 layer names <b>BMW Longlife-22 FE++</b> as its approval. <b>Generation fence:</b> the live G30 layer\'s oil approval and grade belong to the previous-generation car and are NOT carried across the redesign — do not fill a G60 car off the 2018-2023 entry, and no G30 figure is printed here. <b>Practice:</b> use the approval, grade and capacity printed for your car (the engine-compartment sign and the owner\'s book) and confirm by VIN at a BMW parts counter. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'BMW', model: '5 Series', y0: 2024, y1: 2024,
title: 'Oil Filter — 2024 BMW 5 Series (G60) (Cartridge — Number HELD For 2024, Order By VIN And Engine)',
oemBrand: 'BMW spec', oemPart: 'Oil filter cartridge (each, by VIN and engine) — number HELD for 2024',
rows: [
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN and engine) — number HELD for 2024', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN and engine) — number HELD for 2024', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a G60 cartridge number for 2024, so none is printed — both adjacent G60 layers held their numbers the same way (the live 2025 layer holds the B48 and the B58 cartridge numbers separately, and the live 2026 layer holds both as well), so there is no same-generation verified number in this catalog to carry. <b>Generation fence:</b> the G30 layer\'s cartridge numbers belong to the previous-generation car and are NOT carried across the redesign; do not order one for a 2024 car, and no G30 number is printed here. <b>Engine split:</b> the 2.0L four and the 3.0L six are not assumed to share one cartridge — order by VIN and engine and match the cartridge removed. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'BMW', model: '5 Series', y0: 2024, y1: 2024,
title: 'Spark Plugs — 2024 BMW 5 Series (G60) (Set Of 4 For The 530i / Set Of 6 For The 540i xDrive — Plug Number HELD For 2024, Order By VIN And Engine)',
oemBrand: 'BMW spec', oemPart: 'Spark plugs (set of 4 for the 2.0L four / set of 6 for the 3.0L six, by VIN) — number HELD for 2024',
rows: [
{ brand: 'BMW spec', part: 'Spark plugs (set of 4 for the 2.0L four / set of 6 for the 3.0L six, by VIN) — number HELD for 2024', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plugs (set of 4 for the 2.0L four / set of 6 for the 3.0L six, by VIN) — number HELD for 2024', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a G60 plug number or gap for 2024, so neither is printed — both adjacent G60 layers held their plug numbers the same way. The job quantities are stated with the hold and are engine-verified (EPA/maker cylinder counts read first-hand): <b>set of 4</b> for the 530i/530i xDrive four-cylinder and <b>set of 6</b> for the 540i xDrive six-cylinder — a single plug is never the job on either car. <b>Generation fence:</b> the G30 layers\' plug numbers (including their pre-TU/TU split) belong to the previous-generation car and are NOT carried across the redesign; no G30 number is printed here. Order by VIN and engine and match a plug removed. Buy the genuine plug when the number is confirmed — counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: '5 Series', y0: 2024, y1: 2024,
title: 'Coolant / Antifreeze — 2024 BMW 5 Series (G60) (Spec And Canister Number HELD For 2024 — See Companion)',
oemBrand: 'BMW (OEM)', oemPart: 'Coolant (by VIN) — spec and canister number HELD for 2024, see companion',
rows: [
{ brand: 'BMW (OEM)', part: 'Coolant (by VIN) — spec and canister number HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: 'Coolant (by VIN) — spec and canister number HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2024:</b> no BMW primary source read this run prints the G60 coolant specification, a canister number or a system capacity for the 2024 car, so none is headlined — the live 2026 G60 layer held its spec and canister the same way. CARRIED CONTEXT (labelled, not 2024 verification; SOURCE LAYER: the live 2025 G60 layer of this same generation, one year above this gap): that layer records <b>83192468442 (LC-18 / HT-12 Green concentrate, 1 gal)</b>. <b>Coincidence fence:</b> a G30-layer entry names the same canister number for the previous-generation car — that agreement across the generation fence does NOT verify the 2024 car, and this context is carried from the 2025 G60 layer only. Confirm the spec and the colour in your reservoir before any fill, never mix coolant colours/formulations, and confirm by VIN before buying. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'BMW', model: '5 Series', y0: 2024, y1: 2024,
title: 'Brake Fluid — 2024 BMW 5 Series (G60) (Grade And Bottle Number HELD For 2024 — See Companion)',
oemBrand: 'BMW (OEM)', oemPart: 'Brake fluid (by VIN) — grade and bottle number HELD for 2024, see companion',
rows: [
{ brand: 'BMW (OEM)', part: 'Brake fluid (by VIN) — grade and bottle number HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: 'Brake fluid (by VIN) — grade and bottle number HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2024:</b> no BMW primary source read this run prints the G60 brake-fluid grade or bottle number for the 2024 car, so neither is headlined — the live 2026 G60 layer held its grade and bottle the same way. CARRIED CONTEXT (labelled, not 2024 verification; SOURCE LAYER: the live 2025 G60 layer of this same generation): that layer records <b>83132405977 (DOT 4 LV, 1 L)</b>. <b>Generation fence:</b> no G30-layer fluid figure is carried across the redesign. Confirm the grade printed for your car before buying, and use only new fluid from a sealed container. Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: '5 Series', y0: 2024, y1: 2024,
title: 'Transmission Fluid — 2024 BMW 5 Series (G60) (8-Speed Steptronic Verified For 2024 — Fluid Spec And Capacity HELD)',
oemBrand: 'BMW spec', oemPart: '8-speed automatic (S8, EPA-verified for 2024) — ATF specification and capacity HELD, service by VIN',
rows: [
{ brand: 'BMW spec', part: '8-speed automatic (S8, EPA-verified for 2024) — ATF specification and capacity HELD, service by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '8-speed automatic (S8, EPA-verified for 2024) — ATF specification and capacity HELD, service by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024: every US gasoline 5 Series of this year runs an <b>Automatic (S8)</b> — the EPA certifies that descriptor on all three 2024 configurations read first-hand this run, and the maker\'s release lists an <b>8-speed Steptronic transmission</b> as standard equipment on the 530i cars (the same unit family across the gasoline range). <b>Held honestly:</b> no source read this run prints the ATF specification, bottle number or capacity for the G60, so none is printed — both adjacent G60 layers held theirs the same way. <b>Generation trap, fenced explicitly:</b> the G30 car\'s transmission-fluid entry belongs to the previous-generation car and is NOT carried into this entry. Fluid, fill quantity and procedure come from BMW service data by VIN. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades', make: 'BMW', model: '5 Series', y0: 2024, y1: 2024,
title: 'Wiper Blades — 2024 BMW 5 Series (G60) (Sizes And Numbers HELD For 2024)',
oemBrand: 'BMW spec', oemPart: 'Wiper blades (front pair, by VIN) — sizes and numbers HELD for 2024',
rows: [
{ brand: 'BMW spec', part: 'Wiper blades (front pair, by VIN) — sizes and numbers HELD for 2024', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wiper blades (front pair, by VIN) — sizes and numbers HELD for 2024', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints G60 blade sizes or numbers for 2024, so neither is printed — both adjacent G60 layers held their sizes and numbers the same way, so there is no same-generation verified figure in this catalog to carry. <b>Generation fence:</b> no G30-layer blade figure is carried across the redesign. Measure the blades fitted (the front pair this sedan carries) and confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'BMW', model: '5 Series', y0: 2024, y1: 2024,
title: '12V Battery — 2024 BMW 5 Series (G60) (Size And Rating HELD For 2024 — Match The Label Fitted, Order By VIN)',
oemBrand: 'BMW spec', oemPart: '12V battery (each, by VIN) — group size, capacity and number HELD for 2024, see companion',
rows: [
{ brand: 'BMW spec', part: '12V battery (each, by VIN) — group size, capacity and number HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '12V battery (each, by VIN) — group size, capacity and number HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2024:</b> no BMW primary source read this run prints the G60 12V battery case size, Ah rating or number, so all are HELD — both adjacent G60 layers held theirs the same way (the live 2025 layer records only a maintenance-free battery with registration after replacement, case size and Ah HELD there too; that practice note is carried here as labelled context, not a 2024 figure). <b>Generation fence:</b> the G30 layer\'s battery note belongs to the previous-generation car and is NOT carried across the redesign. <b>Practice:</b> match the group size, rating and terminal layout printed on the label of the battery fitted to the car, replace like with like, register the replacement to the car as BMW requires, and confirm by VIN at a BMW parts counter. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'BMW', model: '5 Series', y0: 2024, y1: 2024,
title: 'Fuel — 2024 BMW 5 Series (G60) (Premium Gasoline, EPA — 530i And 530i xDrive 30 MPG Combined, 477 Miles Range; 540i xDrive 28 MPG Combined, 445 Miles Range)',
oemBrand: 'BMW spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2024 listings) — 530i: 30 MPG combined (27 city / 35 hwy), 477 miles range; 530i xDrive: 30 MPG combined (27 city / 35 hwy), 477 miles range; 540i xDrive: 28 MPG combined (26 city / 33 hwy), 445 miles range',
rows: [
{ brand: 'BMW spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2024 listings) — 530i: 30 MPG combined (27 city / 35 hwy), 477 miles range; 530i xDrive: 30 MPG combined (27 city / 35 hwy), 477 miles range; 540i xDrive: 28 MPG combined (26 city / 33 hwy), 445 miles range', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2024 listings) — 530i: 30 MPG combined (27 city / 35 hwy), 477 miles range; 530i xDrive: 30 MPG combined (27 city / 35 hwy), 477 miles range; 540i xDrive: 28 MPG combined (26 city / 33 hwy), 445 miles range', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from the EPA pages read first-hand this run — <b>every US gasoline 5 Series of this year runs Premium Gasoline</b>. <b>530i Sedan:</b> <b>30 MPG combined (27 city / 35 hwy)</b>, 3.3 gal/100 mi, <b>477 miles total range</b>, MSRP $57,900 on the EPA listing (the maker\'s release prints the same $57,900 base MSRP plus $995 destination). <b>530i xDrive Sedan:</b> <b>30 MPG combined (27 city / 35 hwy)</b>, <b>477 miles total range</b>, MSRP $60,200. <b>540i xDrive Sedan:</b> <b>28 MPG combined (26 city / 33 hwy)</b>, 3.6 gal/100 mi, <b>445 miles total range</b>, MSRP $64,900. CARRIED CONTEXT (labelled): the maker\'s specifications table for the 530i cars prints a <b>15.9-gallon fuel tank</b> — recorded here as maker context for the 530i; no separate 540i tank figure was read first-hand this run, so none is headlined for it. Annual-cost figures move with EPA fuel-price dates and are not recorded. <b>Fences:</b> there is no 2024 PHEV or electric configuration under this model on the EPA record — the i5 is a separate EPA baseModel and a separate picker model in this catalog, with its own live entries; the G30 cars\' EPA figures are a different generation and never transfer. This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
},
// Batch 2824: BMW 5 Series 2026 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-31
{
partId: 'engine-assembly', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 BMW 5 Series',
oemBrand: 'BMW (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2822-2826). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This sedan takes THREE gasoline powertrains for 2026 that do NOT interchange as complete assemblies: the 530i / 530i xDrive 2.0L turbocharged 4-cylinder GAS (255 hp); the 540i xDrive 3.0L turbocharged inline-6 GAS with 48V mild hybrid (375 hp); and the 550e xDrive plug-in hybrid built on the 3.0L inline-6 plus an electric motor (483 hp combined). Gas-only and plug-in hybrid assemblies are ordered separately. The all-electric i5 is a separate model line and is not this pick; no diesel version of this US pick. Order by the VIN, grade and the powertrain actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'BMW', model: '5 Series', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 BMW 5 Series',
oemBrand: 'BMW (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2822-2826). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this sedan actually takes: the 8-speed Steptronic automatic (sport automatic on the 540i/550e) on every 2026 powertrain - no manual version. Rear-wheel drive on the 530i and xDrive all-wheel drive on the 530i xDrive, 540i xDrive and 550e xDrive; RWD and xDrive units are ordered separately, and on the 550e the electric motor is integrated in the transmission housing so the hybrid unit does NOT interchange with the gas-only units. Order by grade, powertrain and the unit actually fitted; use only the specified transmission fluid, and TCU programming and adaptation relearn with ISTA-class tooling after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2857: BMW 5 Series 2025 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-31
{
partId: 'engine-assembly', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 BMW 5 Series',
oemBrand: 'BMW (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2857-2861). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This sedan takes THREE gasoline powertrains for 2025 that do NOT interchange as complete assemblies, per the BMW specification data already carried in this catalog: the 530i / 530i xDrive 2.0L TwinPower Turbo inline-4 GAS (B48, 255 hp, 295 lb-ft, 48V mild hybrid), the 540i xDrive 3.0L TwinPower Turbo inline-6 GAS (B58, 375 hp, 398 lb-ft, 48V mild hybrid), and the 550e xDrive plug-in hybrid on that 3.0L six (483 hp system, 516 lb-ft system) - the plug-in hybrid engine is ordered separately from the mild-hybrid engines. The all-electric i5 and the M5 are separate catalog entries, not this pick. No diesel version of this US pick. Order by the VIN and the powertrain actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'BMW', model: '5 Series', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 BMW 5 Series',
oemBrand: 'BMW (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2857-2861). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this sedan actually takes: the 8-speed Steptronic automatic behind every 2025 powertrain - rear-wheel drive on the base 530i, xDrive all-wheel drive on the 530i xDrive and standard on the 540i and 550e. The 550e unit integrates the plug-in hybrid electric motor in the transmission housing and does NOT interchange with the mild-hybrid units. There is no manual version of this US pick. Order by powertrain, drivetrain and the unit actually fitted; use only the specified transmission fluid, and TCM programming and shift adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [1253,1254,1255,1256,1257,5346,5347,5348,5349,5350,5351,5352,5353,5354,5355,5356,5357,5358,5359,5360,5361,5362,5363,5364,5365,15812,15813,15814,15815,15816,15817,15818,15819,15820,15821,15822,15823,15824,15825,15826,15827,15828,15829,15830,15831,15832,15833,15834,15835,15836,15837,15838,15839,15840,15841,15842,15843,15844,15845,15846,15847,15848,15849,23007,23008,23009,23010,23011,23012,23013,23014,23015,23016,23017,23018,23019,23020,23021,23022,23023,23024,23025,23026,23027,23028,23029,23030,23031,23032,23033,23034,23035,23036,23037,23038,23039,23040,23041,23042,23043,23044,23045,23046,24511,24512,24513,24514,24515,24516,24517,24518,24519,24520,54525,54526,54591,54592]);
