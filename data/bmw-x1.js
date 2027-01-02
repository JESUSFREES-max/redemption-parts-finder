RPF_REGISTER("bmw|x1", [
{
partId: 'oil-filter', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: 'Oil Filter — 2016–2022 BMW X1 xDrive28i (F48, 2.0L B46)',
oemBrand: 'BMW', oemPart: '11428593186',
rows: [
{ brand: 'BMW', part: '11428593186', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW', part: '11428593186', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 1238D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 6012 z KIT', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which filter housing does your X1 have?',
helpText: 'BMW fitted two different filter housings during this car\'s run, and the elements do <b>not</b> interchange. The housing maker is marked on the housing itself: cars with the earlier <b>MAHLE</b> housing take element <b>11428570590</b>; the later housing takes <b>11428593186</b>. Check the marking before ordering.',
options: [
{ label: 'Later housing — 11428593186', useEntry: true },
{ label: 'Earlier MAHLE housing — 11428570590', oemBrand: 'BMW', oemPart: '11428570590',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 6015 z KIT', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 6015 z KIT', price: '—', where: 'eBay', nolisting: true },
{ brand: 'BMW', part: '11428570590', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW', part: '11428570590', price: '—', where: 'eBay', nolisting: true }
],
note: 'Earlier-housing cars take BMW <b>11428570590</b> (MANN-FILTER <b>HU 6015 z KIT</b>). No verified in-stock listing was confirmed for these rows in the 2026-12-06 design audit — the one US listing found was out of stock — so they stay grey until a live listing verifies.' }
]
},
companion: 'CARTRIDGE element kit (with seals) — BMW <b>11428593186</b> for the transverse-engine F48: a genuine-BMW listing names this kit for the F48 X1 (2016–2019 and LCI 2018–2022) with the B46 engine, and Febi 170546 crosses to the same OE number for the X1 (F48). Maker-verified crosses: <b>MAHLE OX 1238D</b> (MAHLE\'s own launch bulletin names the X1 (F48)) and <b>MANN HU 6012 z KIT</b>. <b>Housing caveat:</b> cars with the earlier MAHLE filter housing take the MANN HU 6015 z KIT instead — answer the housing question above before ordering. <b>Big trap:</b> BMW 11428575211 (MANN HU 6014/1 z family) is the LONGITUDINAL B48/B58 filter used by the rear-drive cars — it does NOT fit this transverse X1, despite flooding generic "B48" searches.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: 'Engine Air Filter — 2016–2022 BMW X1 xDrive28i (F48, 2.0L B46)',
oemBrand: 'BMW', oemPart: '13718513944',
rows: [
{ brand: 'BMW', part: '13718513944', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW', part: '13718513944', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 22 018', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LX 4060', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel element, about 211 × 294 mm — BMW <b>13718513944</b> (the earlier BMW number 13717619267 covers the same element in the cross lists). Maker-verified crosses naming the F48: <b>MANN C 22 018</b> and <b>MAHLE LX 4060</b> (MAHLE fitment names the F48 2.0L petrol cars). <b>Hengst held:</b> cross lists name two different Hengst numbers (E1280L and E526L) against this OE number with no Hengst catalog confirmation, so no Hengst row is published. <b>Trap:</b> the longitudinal BMW models\' air elements do not fit this transverse car.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: 'Cabin Air Filter (Microfilter Set) — 2016–2022 BMW X1 (F48)',
oemBrand: 'BMW', oemPart: '64116835404',
rows: [
{ brand: 'BMW', part: '64116835404', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW', part: '64116835404', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 23 015-2', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'When was your X1 built?',
helpText: 'BMW changed this car\'s cabin microfilter set in early 2016: cars built to January 2016 take the early set, cars built from February 2016 (nearly every US 2016–2022 X1) take the later set below. The build month is on the driver\'s door-jamb sticker. Not sure? Both variants are shown — match the number on your old set.',
options: [
{ label: 'Built February 2016 or later', useEntry: true },
{ label: 'Built to January 2016', oemBrand: 'BMW', oemPart: '64116823725',
rows: [
{ brand: 'BMW', part: '64116823725', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 23 005-2', price: '—', where: 'eBay', nolisting: true }
],
note: 'The early set — BMW set <b>64116823725</b> (element 64119321875), maker cross <b>MANN CUK 23 005-2</b>, fitted June 2015–January 2016 production; fitment data for this set names the F48 B46 X1 28i explicitly. The early set uses separate spacer pieces the later set does not need.' }
]
},
companion: 'TWO-piece microfilter set — the later set is BMW <b>64116835404</b> with maker cross <b>MANN CUK 23 015-2</b>: MANN\'s own FreciousPlus overview lists "X1 (F48) 02/16– CUK 23 015-2" (the FP 23 015-2 is the anti-allergen version of the same set). The two production variants are NOT interchangeable — use the build-date question above.'
},
{
partId: 'spark-plugs', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: 'Spark Plugs — 2016–2022 BMW X1 xDrive28i (F48, 2.0L B46)',
oemBrand: 'BMW', oemPart: '12120040551',
rows: [
{ brand: 'NGK', part: 'SILZKGR8B8S (94201)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKGR8B8S (94201)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'BMW', part: '12120040551', price: '—', where: 'eBay', nolisting: true },
{ brand: 'BMW', part: '12120041666', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 4 — BMW <b>12120040551</b> and its paired number <b>12120041666</b> (both numbers are published because no BMW source confirming the supersession direction was found): DENSO\'s own manufacturer-number cross list ties 12120041666 directly to NGK <b>SILZKGR8B8S</b> (stock <b>94201</b>), and fitment data for this plug set names the B46 engine. <b>Gap — sources conflict, disclosed:</b> cross data gives 0.8 mm while NGK-derived figures give about 0.75–0.76 mm; buy the plug pre-gapped and do not re-gap it on either figure. <b>Traps:</b> BMW 12122455258 / NGK 96206 is the later B58TU plug and does NOT fit; NGK 97506 is the older N20-era plug.'
},
// Batch 335: BMW X1 depth (12) + Mercedes-Benz GLA depth (10) — built 2026-12-08.
{
partId: 'engine-oil', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: 'Engine Oil — 2016–2022 BMW X1 xDrive28i / sDrive28i (0W-20, BMW Longlife-17 FE+ — 5.25 L with filter)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-17 FE+ (SAE 0W-20)',
rows: [
{ brand: 'BMW spec', part: 'Longlife-17 FE+ 0W-20', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Longlife-17 FE+ 0W-20', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the X1 manuals narrow the spec across the run: the 2019 manual allows Longlife-01 FE, Longlife-14 FE+ and Longlife-17 FE+; the 2021 manual lists <b>Longlife-17 FE+ only</b>, at <b>SAE 0W-20</b> (0W-30 also listed). Capacity <b>5.25 litres with filter</b> — BMW SI B11 07 17\'s own parts table gives "B46 – 5.25 liters" for this engine, and Castrol\'s own finder (5.3 L service refill) agrees. <b>Disclosed:</b> secondary maintenance sites claiming 5.5 L for this engine are not supported by any BMW document found. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: 'Coolant / Antifreeze — 2016–2022 BMW X1 (PRODUCTION SPLIT: LC-87 blue to 2018 / LC-18 HT-12 green from 2019)',
oemBrand: 'BMW (OEM)', oemPart: '82141467704 (LC-87, to 12/2018 production)',
rows: [
{ brand: 'BMW (OEM)', part: '82141467704 (LC-87 blue)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '82141467704 (LC-87 blue)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'When was your X1 built? (driver\'s door-jamb sticker)',
helpText: 'This car does NOT take one coolant — BMW changed the factory fill mid-run. The build date, not the model year, decides. Never mix the blue and green coolants.',
options: [
{ label: 'Built to Dec 2018 — BMW LC-87 (blue), 82141467704', useEntry: true },
{ label: 'Built from Jan 2019 — BMW LC-18 / HT-12 (green), 83192468442', oemBrand: 'BMW (OEM)', oemPart: '83192468442 (LC-18 / HT-12, green)',
rows: [
{ brand: 'BMW (OEM)', part: '83192468442 (LC-18 / HT-12, green)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83192468442 (LC-18 / HT-12, green)', price: '—', where: 'eBay', nolisting: true }
],
note: 'Production from 01.01.2019: <b>BMW LC-18 (Frostox HT-12), green</b>, per BMW\'s ISTA operating-fluids document for the F48 — late F48s are factory HT-12 cars. The LC-18 spec and switch date are BMW-primary; the 83192468442 gallon number itself is cross-reference level (it is the genuine HT-12 gallon verified elsewhere in this catalog for the G01 cars).' }
]
},
companion: 'BMW\'s ISTA operating-fluids document ("Technically suitable antifreeze," 02/2019) lists the F48 group explicitly: production <b>until 31.12.2018 → BMW LC-87</b> (nitrite-free, <b>blue</b>); production <b>from 01.01.2019 → BMW LC-18</b> (Frostox HT-12, <b>green</b>), both at a 50% mix. The LC-87 US gallon <b>82141467704</b> is confirmed in BMW\'s ISTA LC-87 document. <b>Correction caught:</b> the smaller blue bottle 83192211191 is also LC-87 — a secondary source mislabels it "HT-12 green," which is wrong. Check your build date and the color in the reservoir before ordering. Capacity is held: no BMW primary figure was retrieved. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: 'Brake Fluid — 2016–2022 BMW X1 (DOT 4 LV, 83132405977)',
oemBrand: 'BMW (OEM)', oemPart: '83132405977',
rows: [
{ brand: 'BMW (OEM)', part: '83132405977 (DOT 4 LV)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83132405977 (DOT 4 LV)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — BMW\'s own product data identifies <b>83132405977</b> as the 1-litre bottle of <b>DOT 4 LV</b> (low-viscosity, ISO 4925 Class 6, SAE J1704), the fluid this catalog verifies across the current BMW range; Pentosin\'s DOT 4 LV carries the matching BMW QV 34 001 approval. <b>Disclosed:</b> the F48 owner\'s manual itself defers to the dealer on brake fluid, so the pairing is confirmed at BMW-product level, not F48-manual level. <b>Traps:</b> ordinary non-LV DOT 4 is not the specified fluid for this DSC generation, and silicone DOT 5 is never approved by BMW. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: 'Transmission Fluid — 2016–2022 BMW X1 (BMW ATF 6, 83222355599 — Aisin box; ZF-box trap inside)',
oemBrand: 'BMW (OEM)', oemPart: '83222355599',
rows: [
{ brand: 'BMW (OEM)', part: '83222355599 (ATF 6)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83222355599 (ATF 6)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — most US F48 28i cars carry the <b>Aisin 8-speed (GA8F22AW)</b>, which takes <b>BMW ATF 6, 83222355599</b>: a genuine-BMW listing names this number for the F48 2016–2022 28i by name, and RAVENOL\'s own data ties 83222355599 / ATF 6 to the GA8F22AW and the AW-1 / JWS 3324 fluid family. <b>Trap:</b> some F48s carry the ZF GA8G45XAW box instead, which takes a DIFFERENT fluid — BMW ATF 7 (83222413477). Confirm which gearbox your car has before ordering; the fluids do not interchange. Capacity is held: published figures conflict (7.0 / 7.2 / 7.65 L in secondary sources) and no BMW or Aisin primary figure was found. No verified specific listing yet — grey rows.'
},
{
partId: 'differential-fluid', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: 'Rear Differential Fluid — 2016–2022 BMW X1 xDrive28i (Hypoid Axle Oil G3 to 02/2020 / G5 from 03/2020)',
oemBrand: 'BMW (OEM)', oemPart: '83222413512 (G3, to 02/2020)',
rows: [
{ brand: 'BMW (OEM)', part: '83222413512 (Hypoid Axle Oil G3)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83222413512 (Hypoid Axle Oil G3)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'When was your X1 built?',
helpText: 'BMW changed this car\'s rear-differential oil in early 2020. The build month is on the driver\'s door-jamb sticker.',
options: [
{ label: 'Built to Feb 2020 — Hypoid Axle Oil G3, 83222413512', useEntry: true },
{ label: 'Built from Mar 2020 — Hypoid Axle Oil G5, 83222471487', oemBrand: 'BMW (OEM)', oemPart: '83222471487 (G5, from 03/2020)',
rows: [
{ brand: 'BMW (OEM)', part: '83222471487 (Hypoid Axle Oil G5)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83222471487 (Hypoid Axle Oil G5)', price: '—', where: 'eBay', nolisting: true }
],
note: 'Production from 03/2020: <b>Hypoid Axle Oil G5, 83222471487</b> (500 ml bottle) per BMW\'s ISTA rear-differential document for the transverse group including the F48.' }
]
},
companion: 'Spec entry, xDrive cars only — BMW\'s ISTA rear-differential document (Enclosure to SI 33 01 96) assigns the transverse group including the F48 <b>Hypoid Axle Oil G3 (83222413512)</b> up to 02/2020 production and <b>G5 (83222471487)</b> from 03/2020. <b>Two traps:</b> (1) the rear hang-on clutch (HOC) is a SEPARATE unit with its own fluid — BMW SIB 33 01 22 specifies HOC Oil <b>83222413513</b> for F48 xDrive built 11/2014–05/2020; do not fill it with diff oil or vice versa. (2) Do NOT put BMW DTF 1 transfer-case fluid in this car on the usual "all xDrive" assumption — BMW\'s ISTA transfer-box document puts the F48 in the separate PTO group, not the DTF 1 group, and the PTO fluid number itself is held this pass, so no transfer-case entry is published for the F48 yet. The front differential is integrated with the transaxle (no separate fill found). No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: '12V Battery — 2016–2022 BMW X1 (AGM — ETK lists 80 Ah 61217555719; 70 Ah variant disclosed)',
oemBrand: 'BMW (OEM)', oemPart: '61217555719 (80 Ah AGM)',
rows: [
{ brand: 'BMW (OEM)', part: '61217555719', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '61217555719', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Fitment entry from ETK-derived catalog data: an <b>80 Ah AGM battery, 61217555719</b>, is listed for the F48. <b>Conflict disclosed:</b> F48s were also built with a <b>70 Ah AGM</b> (an original battery label from an F48 reads 70 Ah / 720 A EN under numbers 616806756 / 619381780 — a European diesel example), so the fitted size is equipment-dependent and the exact US-28i rating could not be confirmed from a BMW primary source this pass. <b>Match the Ah rating on your old battery\'s label before ordering</b> — the two sizes are not interchangeable without coding — and register the replacement to the car as BMW requires. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: 'Key Fob Battery — 2016–2022 BMW X1 (CR2032)',
oemBrand: 'BMW spec', oemPart: 'CR2032',
rows: [
{ brand: 'BMW spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The 2019 X1 owner\'s manual (p.71, "Replacing the battery") states: "Insert a <b>type CR 2032</b> battery with the positive side facing up." Applies across the F48 run. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: 'Front Brake Pads — 2016–2022 BMW X1 (34106876245)',
oemBrand: 'BMW (OEM)', oemPart: '34106876245',
rows: [
{ brand: 'BMW (OEM)', part: '34106876245', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '34106876245', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BMW of North America\'s own <b>F48 Service Parts List bulletin</b> (Oct 2015, hosted on NHTSA) names the front pad set as <b>34106876245</b> for the X1 (front wear sensor 34356865613). <b>Disclosed:</b> this number sits in a supersession family in cross-reference data, and BMW\'s bulletin itself instructs confirming by VIN in ETK — do that, and match the shape against your old pads. Brembo cross-reference data (TecDoc-based, NOT read on Brembo\'s own site this pass) gives Brembo P 06 093 for this OE family — carried here as a cross-reference note only, not a maker-verified row. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: 'Rear Brake Pads — 2016–2022 BMW X1 (34216860403)',
oemBrand: 'BMW (OEM)', oemPart: '34216860403',
rows: [
{ brand: 'BMW (OEM)', part: '34216860403', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '34216860403', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BMW of North America\'s <b>F48 Service Parts List bulletin</b> names the rear pad set as <b>34216860403</b> (rear wear sensor 34356865612). As with the front, cross-reference data shows a supersession family around this number — <b>confirm by VIN in ETK</b> and match the shape against your old pads. Brembo P 06 094 appears for this OE family in TecDoc-based cross data only (not read on Brembo\'s own site) and is noted, not printed as maker-verified. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-rotors', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: 'Front Brake Rotors — 2016–2022 BMW X1 (34116865713, 330 mm)',
oemBrand: 'BMW (OEM)', oemPart: '34116865713',
rows: [
{ brand: 'BMW (OEM)', part: '34116865713', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '34116865713', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BMW of North America\'s <b>F48 Service Parts List bulletin</b> names the front disc as <b>34116865713</b>, both sides. Brembo cross-reference data (TecDoc-based) pairs its 09.C351.11 with this OE number at <b>330 mm diameter × 24 mm, vented</b> — the diameter is consistent across independent listings but is cross-reference level, not read on Brembo\'s own site this pass, and is labeled that way. Priced each — rotors are replaced in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: 'Rear Brake Rotors — 2016–2022 BMW X1 (34216799369, 300 mm)',
oemBrand: 'BMW (OEM)', oemPart: '34216799369',
rows: [
{ brand: 'BMW (OEM)', part: '34216799369', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '34216799369', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BMW of North America\'s <b>F48 Service Parts List bulletin</b> names the rear disc as <b>34216799369</b>, both sides. Brembo cross-reference data pairs its 09.C743.11 with this OE number at <b>300 mm × 20 mm, internally vented</b> — again cross-reference level (not read on Brembo\'s own site this pass), labeled honestly. Priced each — rotors are replaced in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'BMW', model: 'X1', y0: 2016, y1: 2022,
title: 'Wiper Blades — 2016–2022 BMW X1 (front set 61612407288 / rear 61627356223)',
oemBrand: 'BMW (OEM)', oemPart: '61612407288 (front set) / 61627356223 (rear)',
rows: [
{ brand: 'BMW (OEM)', part: '61612407288 (front set)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '61627356223 (rear)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Genuine blade numbers from BMW of North America\'s <b>F48 Service Parts List bulletin</b>: front set <b>61612407288</b>, rear blade <b>61627356223</b>. Front sizes: SWF (Valeo\'s maker brand) set 119271, which cross-references the genuine front set, is <b>650 mm / 400 mm (26 in / 16 in)</b> — the only front size tracing to a maker\'s set for this OE number. <b>Conflict disclosed:</b> some US listings push 26 in / 20 in and low-quality guides claim 24 in / 19 in for this car; neither traces to a maker source for the OE set. The rear blade\'s length is held (no maker source tied to its number). No verified specific listing yet — grey rows.'
},
// Batch 1018: BMW X1 2026 first layer — built 2026-12-14.
{
partId: 'engine-specs', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 BMW X1 xDrive28i / M35i (2.0L Turbo I4 — EPA-Verified Configuration; Output In Companion)',
oemBrand: 'BMW spec', oemPart: '2.0L, 4 cyl, Automatic (AM-S7), Turbo, Premium Gasoline (EPA 2026 listing) — output figures in companion',
rows: [
{ brand: 'BMW spec', part: '2.0L, 4 cyl, Automatic (AM-S7), Turbo, Premium Gasoline (EPA 2026 listing) — output figures in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '2.0L, 4 cyl, Automatic (AM-S7), Turbo, Premium Gasoline (EPA 2026 listing) — output figures in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 BMW X1 listings (fueleconomy.gov, read first-hand this run): exactly two US configurations — <b>2026 X1 xDrive28i, 2.0 L, 4 cyl, Automatic (AM-S7), Turbo, Premium Gasoline</b> and <b>2026 X1 M35i, 2.0 L, 4 cyl, Automatic (AM-S7), Turbo, Premium Gasoline</b>; both are xDrive all-wheel drive. BMW USA\'s own X1 pages (bmwusa.com, read first-hand this run) present the same two models, X1 xDrive28i and X1 M35i, and name no plug-in hybrid X1 for the US — the iX1 electric is not a US model and nothing here is asserted for it. Output figures (241 hp xDrive28i / 312 hp M35i, 295 lb-ft both) appear on BMW USA\'s current X1 model pages for these same U11 models but were not read in a 2026-dated BMW primary source this run, so they are stated here in the companion only and are NOT headlined as 2026-verified. <b>Traps:</b> the X2 is a different model (its coupe-roof sibling) — no X2 figure is borrowed; X3 figures never transfer to the smaller X1; the F48 X1 (to 2022) is the previous generation. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 BMW X1 (2026 Approval And Capacity HELD — See Companion)',
oemBrand: 'BMW spec', oemPart: 'Engine oil (by VIN) — 2026 approval, grade and capacity HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Engine oil (by VIN) — 2026 approval, grade and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine oil (by VIN) — 2026 approval, grade and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints the 2026 U11 oil approval, viscosity grade or capacity, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live F48 layer reports <b>BMW Longlife-17 FE+ at SAE 0W-20, 5.25 litres with filter</b> for the earlier B46 car — F48 figures, carried only; the U11 approval and capacity must be confirmed in the 2026 book for your VIN before buying. <b>Generation trap:</b> the live earlier layer is the F48 (2016-2022) — the 2026 car is the U11 generation (in the US since 2023), a different car; no F48 number is headlined here and every F48 figure below is labelled CARRIED context only, confirm by VIN before buying for a 2026 car. Grey rows.'
},
{
partId: 'oil-filter', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 BMW X1 (Cartridge — Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Oil filter cartridge (each, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 U11 number, so none is printed. CARRIED CONTEXT (labelled, not 2026 verification): the live F48 layer headlines cartridge kit <b>11428593186</b> (earlier MAHLE-housing cars 11428570590) for the transverse F48 — carried only, never assumed for the U11; order by VIN and match the cartridge removed. <b>Generation trap:</b> the live earlier layer is the F48 (2016-2022) — the 2026 car is the U11 generation (in the US since 2023), a different car; no F48 number is headlined here and every F48 figure below is labelled CARRIED context only, confirm by VIN before buying for a 2026 car. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 BMW X1 (Element Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Engine air filter (each, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Engine air filter (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine air filter (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 U11 element number, so none is printed. CARRIED CONTEXT (labelled, not 2026 verification): the live F48 layer headlines panel element <b>13718513944</b> for the F48 airbox — carried only; the U11 airbox is a different generation, so match the element removed and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 BMW X1 (Interior Filter — Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Cabin interior filter / microfilter (by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Cabin interior filter / microfilter (by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Cabin interior filter / microfilter (by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 U11 microfilter number, so none is printed. CARRIED CONTEXT (labelled, not 2026 verification): the live F48 layer headlines the two-piece set <b>64116835404</b> (from Feb 2016 production) — carried only; confirm the U11 set by VIN. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 BMW X1 (Set of 4 — Plug Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Spark plugs (set of 4, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Spark plugs (set of 4, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plugs (set of 4, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 U11 plug number or gap, so neither is printed. CARRIED CONTEXT (labelled, not 2026 verification): the live F48 layer headlines BMW <b>12120040551 / 12120041666</b> with NGK SILZKGR8B8S (94201) for the B46 — carried only; the xDrive28i and the higher-output M35i may not share one plug, so order by VIN and trim and match a plug removed. Job quantity <b>set of 4</b>, never a single headline. Counterfeit iridium plugs are judged on seller and listing evidence, never price alone. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 BMW X1 (2026 Spec HELD — See Companion)',
oemBrand: 'BMW (OEM)', oemPart: 'Coolant (by VIN) — 2026 spec and canister number HELD, see companion',
rows: [
{ brand: 'BMW (OEM)', part: 'Coolant (by VIN) — 2026 spec and canister number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: 'Coolant (by VIN) — 2026 spec and canister number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints the 2026 U11 coolant specification or a canister number, so neither is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live F48 layer records the split <b>LC-87 blue to Dec 2018 / LC-18 HT-12 green (canister 83192468442) from Jan 2019</b> — F48-era context, carried only; confirm the U11 spec and the colour in your reservoir before any fill, and never mix blue and green coolants. Total system capacity was printed in neither layer. Grey rows.'
},
{
partId: 'brake-fluid', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 BMW X1 (2026 Grade HELD — See Companion)',
oemBrand: 'BMW (OEM)', oemPart: 'Brake fluid (by VIN) — 2026 grade and bottle number HELD, see companion',
rows: [
{ brand: 'BMW (OEM)', part: 'Brake fluid (by VIN) — 2026 grade and bottle number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: 'Brake fluid (by VIN) — 2026 grade and bottle number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints the 2026 U11 brake-fluid grade or bottle number, so neither is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live F48 layer records <b>DOT 4 LV (low-viscosity DOT 4, ISO 4925 Class 6), bottle BMW 83132405977</b> at BMW-product level — carried only; confirm by VIN before buying. <b>Traps:</b> plain non-LV DOT 4 is not the carried spec for this DSC generation, and silicone DOT 5 is never acceptable. Only new fluid from a sealed container. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 BMW X1 (7-Speed Automatic Verified — Fluid Spec And Capacity HELD)',
oemBrand: 'BMW spec', oemPart: '7-speed automatic (AM-S7, EPA-verified for 2026) — DCT fluid specification and capacity HELD, service by VIN',
rows: [
{ brand: 'BMW spec', part: '7-speed automatic (AM-S7, EPA-verified for 2026) — DCT fluid specification and capacity HELD, service by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '7-speed automatic (AM-S7, EPA-verified for 2026) — DCT fluid specification and capacity HELD, service by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026: every US 2026 X1 runs an <b>Automatic (AM-S7)</b> — a 7-speed automatic (EPA FuelEconomy.gov 2026 BMW X1 listings (fueleconomy.gov, read first-hand this run): Automatic (AM-S7) on both 2026 configurations). <b>Held honestly:</b> no source read this run prints the 2026 DCT fluid specification, bottle number or capacity, so none is printed. <b>Generation trap, fenced explicitly:</b> the live F48 layer\'s BMW ATF 6 (83222355599) belongs to that car\'s Aisin 8-speed — the U11 gearbox is a different unit and that fluid is NOT carried into this entry; do not order it for a 2026 car. Fluid, fill quantity and procedure come from BMW service data by VIN. Grey rows are placeholders only.'
},
{
partId: 'differential-fluid', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Differential Fluid — 2026 BMW X1 xDrive (Axle Drive — HELD)',
oemBrand: 'BMW spec', oemPart: 'Differential fluid (by VIN, xDrive cars) — numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Differential fluid (by VIN, xDrive cars) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Differential fluid (by VIN, xDrive cars) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 U11 rear axle-drive fluid type, grade or capacity, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live F48 layer records <b>Hypoid Axle Oil G3 83222413512 to Feb 2020 / G5 83222471487 from Mar 2020</b>, with the hang-on clutch as a separate unit on its own fluid — F48 figures, carried only, never assumed for the U11. Both 2026 cars are xDrive (EPA, read first-hand this run), so this scope applies to every 2026 X1. Service by VIN through BMW service data. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 BMW X1 (By Variant/VIN) — HELD',
oemBrand: 'BMW spec', oemPart: 'Front brake pads (axle set, by variant/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Front brake pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Front brake pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run pins a pad set number to the 2026 U11, so none is printed. CARRIED CONTEXT (labelled, not 2026 verification): the live F48 layer headlines front pad set <b>34106876245</b> from BMW NA\'s F48 bulletin — carried only. Pads split by trim and brake option: the M35i\'s brakes are not assumed to be the xDrive28i\'s — read the caliper and order by VIN and brake option. Pads are replaced as an <b>axle set</b>. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 BMW X1 (By Variant/VIN) — HELD',
oemBrand: 'BMW spec', oemPart: 'Rear brake pads (axle set, by variant/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Rear brake pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Rear brake pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run pins a pad set number to the 2026 U11, so none is printed. CARRIED CONTEXT (labelled, not 2026 verification): the live F48 layer headlines rear pad set <b>34216860403</b> from BMW NA\'s F48 bulletin — carried only; confirm by VIN and match the shape against your old pads. Pads are replaced as an <b>axle set</b>. <b>Service note (carried):</b> the rear calipers carry the electric parking brake — put them in service mode with a scan tool before pushing pistons back, never force them. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 BMW X1 (Disc Size/Number HELD — Measure, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Front brake rotors (pair, by variant/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Front brake rotors (pair, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Front brake rotors (pair, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run pins a disc number or diameter to the 2026 U11, so neither is printed. CARRIED CONTEXT (labelled, not 2026 verification): the live F48 layer headlines front disc <b>34116865713</b> at 330 mm (cross-reference level there) — carried only. Discs split by trim and brake option: measure the disc diameter and thickness on the car (minimum thickness is stamped on the disc) and order by VIN. Rotors are replaced in <b>pairs</b>. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 BMW X1 (Disc Size/Number HELD — Measure, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Rear brake rotors (pair, by variant/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Rear brake rotors (pair, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Rear brake rotors (pair, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run pins a disc number or diameter to the 2026 U11, so neither is printed. CARRIED CONTEXT (labelled, not 2026 verification): the live F48 layer headlines rear disc <b>34216799369</b> at 300 mm (cross-reference level there) — carried only. Measure the disc on the car and order by VIN. Rotors are replaced in <b>pairs</b>. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: '12V Battery — 2026 BMW X1 (Size/Number HELD)',
oemBrand: 'BMW spec', oemPart: '12V battery (by VIN) — group size/capacity/number HELD',
rows: [
{ brand: 'BMW spec', part: '12V battery (by VIN) — group size/capacity/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '12V battery (by VIN) — group size/capacity/number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints the 2026 U11 12V battery case size, Ah or number, so all are HELD. CARRIED CONTEXT (labelled, not 2026 verification): the live F48 layer records an <b>80 Ah AGM battery, 61217555719</b>, from ETK-derived data, with a 70 Ah variant disclosed there — F48 context, carried only. Match the label on the battery fitted, keep AGM like-for-like on this stop-start car, and register the replacement to the car as BMW requires. The 48V mild-hybrid system is not the 12V battery and is not serviced with a 12V part. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 BMW X1 (2026 Cell Type HELD — See Companion)',
oemBrand: 'BMW spec', oemPart: 'Key battery cell (each, by key) — 2026 cell type HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Key battery cell (each, by key) — 2026 cell type HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Key battery cell (each, by key) — 2026 cell type HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints the 2026 U11 key cell type, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live F48 layer records <b>CR2032, positive side up</b>, from the 2019 F48 manual — carried only; the U11 key is a different design, so read the cell coming out of the actual key before buying. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Wiper Blades — 2026 BMW X1 (2026 Sizes And Numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Wiper blades (front pair + rear, by VIN) — 2026 sizes and numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Wiper blades (front pair + rear, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wiper blades (front pair + rear, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints 2026 U11 blade sizes or numbers, so neither is printed. CARRIED CONTEXT (labelled, not 2026 verification): the live F48 layer headlines front set <b>61612407288</b> / rear <b>61627356223</b> from BMW NA\'s F48 bulletin, front sizes 650/400 mm at maker-set level there — carried only; the U11 is a different generation, so measure the blades fitted (front pair and the rear blade this SUV carries) before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Fuel — 2026 BMW X1 (Premium Gasoline — EPA 28 Combined xDrive28i / 27 M35i)',
oemBrand: 'BMW spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings) — octane detail in companion',
rows: [
{ brand: 'BMW spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings) — octane detail in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings) — octane detail in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 BMW X1 listings (fueleconomy.gov, read first-hand this run): <b>every 2026 X1 runs Premium Gasoline</b> — xDrive28i <b>28 MPG combined (25 city / 34 hwy), 400-mile total range</b>; M35i <b>27 MPG combined (24 city / 32 hwy), 386-mile total range</b>. No tank capacity or octane number is printed in the EPA pages read this run, so neither is headlined here — do not borrow the F48 tank figure or another BMW model\'s octane line. <b>Trap:</b> the X2 and X3 EPA figures are different cars and never transfer. Grey rows.'
},
{
partId: 'tire', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Tires — 2026 BMW X1 (2026 Sizes And Pressures HELD — Door Label Governs)',
oemBrand: 'BMW spec', oemPart: 'Tire (each, by placard size) — 2026 sizes and pressures HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Tire (each, by placard size) — 2026 sizes and pressures HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (each, by placard size) — 2026 sizes and pressures HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no BMW primary source read this run prints 2026 U11 tire sizes or pressures, so none is headlined and none is carried — the live F48 layer carries no tire entry to carry from, and no X2/X3 size is borrowed. The governing source for YOUR car is the <b>tire pressure label on the driver\'s door pillar</b>: read the size and pressures there before ordering or inflating, and check whether the fitment is staggered before ordering four identical tires. This scope is new in the 2026 layer. Grey rows are placeholders only.'
},
// ('Batch 1199: BMW X1 2023-2025 gap layer', 2024) — built 2026-12-16.
{
partId: 'engine-specs', make: 'BMW', model: 'X1', y0: 2023, y1: 2025,
title: 'Engine Specifications — 2023-2025 BMW X1 (U11) xDrive28i 241 hp / M35i 312 hp (2024-2025 Only) — EPA-Certified 2.0L Turbo Four, AWD Only For The US',
oemBrand: 'BMW spec', oemPart: '2.0 L, 4-cylinder turbo, Automatic (AM-S7), Premium Gasoline, All-Wheel Drive — EPA-certified for every US X1 of 2023-2025; xDrive28i all three years, M35i 2024-2025 only (no 2023 M35i exists)',
rows: [
{ brand: 'BMW spec', part: '2.0 L, 4-cylinder turbo, Automatic (AM-S7), Premium Gasoline, All-Wheel Drive — EPA-certified for every US X1 of 2023-2025; xDrive28i all three years, M35i 2024-2025 only (no 2023 M35i exists)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '2.0 L, 4-cylinder turbo, Automatic (AM-S7), Premium Gasoline, All-Wheel Drive — EPA-certified for every US X1 of 2023-2025; xDrive28i all three years, M35i 2024-2025 only (no 2023 M35i exists)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2023-2025 from primary sources read first-hand this run. The EPA certifies the US X1 in these years as <b>2.0 L, 4 cyl, Automatic (AM-S7), Turbo, Premium Gasoline, All-Wheel Drive</b> — the xDrive28i in 2023, 2024 and 2025, and the M35i in 2024 and 2025 (see the fuel entry for the per-year figures). The maker\'s own releases confirm the outputs: BMW Group\'s 2023 X1 release (May 31, 2022, read first-hand) gives the xDrive28i a revised 2-liter TwinPower Turbo four with Miller combustion cycle and dual (direct and port) injection making <b>241 hp between 4,500-6,500 rpm and 295 lb-ft between 1,500-4,000 rpm</b>, 0-60 mph in <b>6.2 seconds</b>, mated exclusively to a <b>7-speed Dual Clutch Transmission</b> with standard xDrive. BMW Group\'s M35i release (June 27, 2023, read first-hand) gives the M35i <b>312 hp between 5,750-6,500 rpm and 295 lb-ft between 2,000-4,500 rpm</b>, 0-60 mph in <b>5.2 seconds</b>, top speed 155 mph. <b>The 2023 M35i trap:</b> there is NO 2023 M35i — the EPA lists exactly one 2023 configuration and BMW introduced the M35i as a 2024 car; secondary sources printing 313 hp for the M35i are not the maker\'s figure (BMW prints 312 hp). <b>Fences:</b> the electric iX1 is not a US car and nothing here is asserted for it; there is no US sDrive (front-drive) U11 X1; the F48 X1 (to 2022) is the previous generation and its figures stay in its own layer. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: 'X1', y0: 2023, y1: 2025,
title: 'Engine Oil — 2023-2025 BMW X1 (U11) (Approval, Grade And Capacity HELD For 2023-2025 — See Companion)',
oemBrand: 'BMW spec', oemPart: 'Engine oil (each fill, by VIN) — approval, grade and capacity HELD for 2023-2025, see companion',
rows: [
{ brand: 'BMW spec', part: 'Engine oil (each fill, by VIN) — approval, grade and capacity HELD for 2023-2025, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine oil (each fill, by VIN) — approval, grade and capacity HELD for 2023-2025, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2023-2025:</b> no BMW primary source read this run prints the U11 oil approval, viscosity grade or capacity, so none is headlined. This matches the catalog\'s own position: the live 2026 U11 layer HELD the same figures for 2026, so there is no same-generation verified figure to carry. <b>Generation fence:</b> the live F48 layer\'s oil approval and capacity belong to the previous-generation car and are NOT carried across the generation break — do not fill a U11 car off the 2016-2022 entry. <b>Practice:</b> use the approval, grade and capacity printed in the owner\'s book for your car and confirm by VIN at a BMW parts counter. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'BMW', model: 'X1', y0: 2023, y1: 2025,
title: 'Oil Filter — 2023-2025 BMW X1 (U11) (Cartridge — Number HELD, Order By VIN)',
oemBrand: 'BMW spec', oemPart: 'Oil filter cartridge (each, by VIN) — number HELD for 2023-2025',
rows: [
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN) — number HELD for 2023-2025', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN) — number HELD for 2023-2025', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a U11 cartridge number, so none is printed — the live 2026 U11 layer held its number the same way. <b>Generation fence:</b> the F48 layer\'s cartridge number belongs to the previous-generation car and is NOT carried across the generation break; do not order it for a 2023-2025 car. Order by VIN and match the cartridge removed. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'BMW', model: 'X1', y0: 2023, y1: 2025,
title: 'Spark Plugs — 2023-2025 BMW X1 (U11) (Set Of 4 — Plug Number HELD, Order By VIN And Trim)',
oemBrand: 'BMW spec', oemPart: 'Spark plugs (set of 4, by VIN) — number HELD for 2023-2025',
rows: [
{ brand: 'BMW spec', part: 'Spark plugs (set of 4, by VIN) — number HELD for 2023-2025', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plugs (set of 4, by VIN) — number HELD for 2023-2025', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a U11 plug number or gap, so neither is printed — the live 2026 U11 layer held its number the same way. The job quantity is stated with the hold: <b>set of 4</b> — this is a four-cylinder engine, and a single plug is never the job. <b>Generation fence:</b> the F48 layer\'s plug numbers belong to the previous-generation car and are NOT carried across the generation break. <b>Trim warning:</b> the xDrive28i and the higher-output M35i (2024-2025) are not assumed to share one plug — order by VIN and trim and match a plug removed. Buy the genuine plug when the number is confirmed — counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: 'X1', y0: 2023, y1: 2025,
title: 'Coolant / Antifreeze — 2023-2025 BMW X1 (U11) (Spec And Canister Number HELD For 2023-2025 — See Companion)',
oemBrand: 'BMW (OEM)', oemPart: 'Coolant (by VIN) — spec and canister number HELD for 2023-2025, see companion',
rows: [
{ brand: 'BMW (OEM)', part: 'Coolant (by VIN) — spec and canister number HELD for 2023-2025, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: 'Coolant (by VIN) — spec and canister number HELD for 2023-2025, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2023-2025:</b> no BMW primary source read this run prints the U11 coolant specification, a canister number or a system capacity, so none is headlined — the live 2026 U11 layer held its spec the same way. <b>Generation fence:</b> the F48 layer\'s coolant split and canister belong to the previous-generation car and are NOT carried across the generation break. Confirm the spec and the colour in your reservoir before any fill, never mix coolant colours/formulations, and confirm by VIN before buying. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'BMW', model: 'X1', y0: 2023, y1: 2025,
title: 'Brake Fluid — 2023-2025 BMW X1 (U11) (Grade And Bottle Number HELD For 2023-2025 — See Companion)',
oemBrand: 'BMW (OEM)', oemPart: 'Brake fluid (by VIN) — grade and bottle number HELD for 2023-2025, see companion',
rows: [
{ brand: 'BMW (OEM)', part: 'Brake fluid (by VIN) — grade and bottle number HELD for 2023-2025, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: 'Brake fluid (by VIN) — grade and bottle number HELD for 2023-2025, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2023-2025:</b> no BMW primary source read this run prints the U11 brake-fluid grade or bottle number, so neither is headlined — the live 2026 U11 layer held its grade the same way. <b>Generation fence:</b> the F48 layer\'s fluid entry belongs to the previous-generation car and is NOT carried across the generation break. Confirm the grade printed for your car before buying, and use only new fluid from a sealed container. Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: 'X1', y0: 2023, y1: 2025,
title: 'Transmission Fluid — 2023-2025 BMW X1 (U11) (7-Speed Dual-Clutch Verified For 2023-2025 — Fluid Spec And Capacity HELD)',
oemBrand: 'BMW spec', oemPart: '7-speed automatic (AM-S7, EPA-verified for 2023-2025) — DCT fluid specification and capacity HELD, service by VIN',
rows: [
{ brand: 'BMW spec', part: '7-speed automatic (AM-S7, EPA-verified for 2023-2025) — DCT fluid specification and capacity HELD, service by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '7-speed automatic (AM-S7, EPA-verified for 2023-2025) — DCT fluid specification and capacity HELD, service by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2023-2025: every US X1 of these years runs an <b>Automatic (AM-S7)</b> — the EPA certifies that descriptor on every 2023, 2024 and 2025 configuration read first-hand this run, and the maker\'s releases name the unit a <b>7-speed Dual Clutch Transmission</b> (2023 xDrive28i release) / 7-speed Steptronic double-clutch (2024 M35i release). <b>Held honestly:</b> no source read this run prints the DCT fluid specification, bottle number or capacity for the U11, so none is printed. <b>Generation trap, fenced explicitly:</b> the F48 car\'s automatic-transmission fluid belongs to that car\'s different gearbox and is NOT carried into this entry — do not order it for a 2023-2025 car. Fluid, fill quantity and procedure come from BMW service data by VIN. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades', make: 'BMW', model: 'X1', y0: 2023, y1: 2025,
title: 'Wiper Blades — 2023-2025 BMW X1 (U11) (Sizes And Numbers HELD For 2023-2025)',
oemBrand: 'BMW spec', oemPart: 'Wiper blades (front pair + rear, by VIN) — sizes and numbers HELD for 2023-2025',
rows: [
{ brand: 'BMW spec', part: 'Wiper blades (front pair + rear, by VIN) — sizes and numbers HELD for 2023-2025', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wiper blades (front pair + rear, by VIN) — sizes and numbers HELD for 2023-2025', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints U11 blade sizes or numbers, so neither is printed — the live 2026 U11 layer held its sizes the same way. <b>Generation fence:</b> the F48 layer\'s blade set numbers and sizes belong to the previous-generation car and are NOT carried across the generation break. Measure the blades fitted (the front pair and the rear blade this SUV carries) and confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'BMW', model: 'X1', y0: 2023, y1: 2025,
title: '12V Battery — 2023-2025 BMW X1 (U11) (Size And Rating HELD For 2023-2025 — Match The Label Fitted, Order By VIN)',
oemBrand: 'BMW spec', oemPart: '12V battery (each, by VIN) — group size, capacity and number HELD for 2023-2025, see companion',
rows: [
{ brand: 'BMW spec', part: '12V battery (each, by VIN) — group size, capacity and number HELD for 2023-2025, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '12V battery (each, by VIN) — group size, capacity and number HELD for 2023-2025, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2023-2025:</b> no BMW primary source read this run prints the U11 12V battery case size, Ah rating or number, so all are HELD — the live 2026 U11 layer held its battery the same way. <b>Generation fence:</b> the F48 layer\'s battery figure belongs to the previous-generation car and is NOT carried across the generation break. <b>Practice:</b> match the group size, rating and terminal layout printed on the label of the battery fitted to the car, replace like with like, register the replacement to the car as BMW requires, and confirm by VIN at a BMW parts counter. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'BMW', model: 'X1', y0: 2023, y1: 2025,
title: 'Fuel — 2023-2025 BMW X1 (U11) (Premium Gasoline, EPA — xDrive28i 28 MPG Combined All Three Years; M35i 26 MPG, 2024-2025 Only; Year Split In Companion)',
oemBrand: 'BMW spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2023, 2024 and 2025 listings) — xDrive28i: 28 MPG combined (25 city / 34 hwy in 2023-2024; 24 city / 33 hwy in 2025), 400 miles range; M35i (2024-2025 only): 26 MPG combined (23 city / 31 hwy), 372 miles range; split by year in companion',
rows: [
{ brand: 'BMW spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2023, 2024 and 2025 listings) — xDrive28i: 28 MPG combined (25 city / 34 hwy in 2023-2024; 24 city / 33 hwy in 2025), 400 miles range; M35i (2024-2025 only): 26 MPG combined (23 city / 31 hwy), 372 miles range; split by year in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2023, 2024 and 2025 listings) — xDrive28i: 28 MPG combined (25 city / 34 hwy in 2023-2024; 24 city / 33 hwy in 2025), 400 miles range; M35i (2024-2025 only): 26 MPG combined (23 city / 31 hwy), 372 miles range; split by year in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2023-2025 from the EPA pages read first-hand this run — <b>every US X1 of these years runs Premium Gasoline</b> (the EPA vehicle pages record Fuel Type: Premium Gasoline Recommended). <b>2023:</b> xDrive28i only — <b>28 MPG combined (25 city / 34 hwy)</b>, 400 miles total range; MSRP $38,600 per the maker\'s 2023 release and the EPA listing. <b>2024:</b> xDrive28i <b>28 MPG combined (25 city / 34 hwy)</b>, 400 miles range, MSRP $40,500 per the EPA listing; M35i <b>26 MPG combined (23 city / 31 hwy)</b>, 372 miles range, MSRP $49,900 per the EPA listing and the maker\'s M35i release. <b>2025:</b> xDrive28i <b>28 MPG combined (24 city / 33 hwy)</b>, 400 miles range, MSRP $41,350 per the EPA listing; M35i <b>26 MPG combined (23 city / 31 hwy)</b>, 372 miles range, MSRP $50,800 per the EPA listing. <b>The year split that matters:</b> the 2025 xDrive28i city/highway figures (24/33) differ from 2023-2024 (25/34) at the same 28 combined — do not quote one pair for all three years. The EPA vehicle page for the 2024 car also prints a <b>14.3-gallon tank</b> (the EPA page notes its MSRP and tank-size data are provided by Edmunds.com — recorded with that attribution, not headlined). Annual-cost figures move with EPA fuel-price dates and are not recorded. <b>Fences:</b> there is no 2023 M35i line on the EPA record; the X2 and X3 EPA figures are different cars and never transfer; the electric iX1 is not a US car. This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
},
// Batch 3037: engine/transmission assemblies (340-tree reopen) - 2027-01-02
{
partId: 'engine-assembly', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026 BMW X1',
oemBrand: 'BMW (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2027-01-02 engine/transmission assembly stocking, batches 3037-3041). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Exactly two US configurations cover this pick per this catalog\'s verified entries (EPA 2026 listings read first-hand): the X1 xDrive28i and the X1 M35i, both 2.0L turbocharged fours on premium gasoline, both xDrive - and they do NOT share one output tune (241 hp xDrive28i / 312 hp M35i per BMW USA), so an assembly is trim-specific. This catalog\'s 2026 oil, plug and filter numbers are all HELD (the live F48-generation figures are a different car and are never carried into the U11). The iX1 electric is not a US model and no engine entry applies to it. Order by the VIN and trim; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 3037: engine/transmission assemblies (340-tree reopen) - 2027-01-02
{
partId: 'transmission-assembly', make: 'BMW', model: 'X1', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026 BMW X1',
oemBrand: 'BMW (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2027-01-02 engine/transmission assembly stocking, batches 3037-3041). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this car actually takes, verified for 2026 in this catalog\'s own entries: an Automatic (AM-S7) - a 7-speed automatic (dual-clutch family) on both US configurations; there is no manual or conventional 8-speed option on this pick. The F48-generation car\'s Aisin 8-speed and its BMW ATF 6 fluid belong to a different unit and must never be substituted. DCT fluid specification and capacity are HELD in this catalog - service data comes from BMW by VIN. Order by VIN and trim; TCM programming / adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [1341,1342,1343,1344,4098,4099,4100,4101,4102,4103,4104,4105,4106,4107,4108,4109,23167,23168,23169,23170,23171,23172,23173,23174,23175,23176,23177,23178,23179,23180,23181,23182,23183,23184,23185,24471,24472,24473,24474,24475,24476,24477,24478,24479,24480,54951,54952]);
