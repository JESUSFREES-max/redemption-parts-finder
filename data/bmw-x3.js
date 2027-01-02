RPF_REGISTER("bmw|x3", [
// Batch 119 (BMW X3 G01 xDrive30i standard four — oil/air/cabin 2018-24, plugs 2019-24 with the 2018 plug held; Mercedes-Benz GLC 300 X253 — shared oil + cabin 2016-22, engine-split air + plugs M274 2016-19 / M264 2020-22, M264 air scoped 2021-22 with 2020 held; verified for the X3 and GLC specifically from dealer-catalog-grade fitment tables (Pelican/Darkside) and maker catalog/cross data (MANN/MAHLE/WIX/Hengst/NGK/M-Filter) — NOT carried over from the G20 330i / W205 C300 entries unverified; NO verified Amazon ASIN and NO verified eBay item for any part in this batch — every row honestly grey under the verified-listing-only rule, logged in demand-gaps.md) merged 2026-12-03, DEPLOY PENDING.
{
partId: 'oil-filter', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Oil Filter — 2018–2024 BMW X3 xDrive30i (2.0L Turbo, B46/B48)',
oemBrand: 'BMW (OEM)', oemPart: '11428575211',
rows: [
{ brand: 'BMW (OEM)', part: '11428575211', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '11428575211', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 6014/1 z', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE kit (element + cap O-ring + drain-plug seal) — BMW <b>11428575211</b> for the G01 X3 xDrive30i / sDrive30i with the B46/B48 2.0L: the same B48 cartridge as the G20 330i, verified for the X3 in dealer-catalog-grade fitment data for the G01 and by the maker cross. Maker-verified cross: <b>MANN HU 6014/1 z</b>. <b>Trap:</b> MANN <b>HU 6022 z</b> / BMW 11428583898 is the <b>B58 3.0L</b> filter (X3 M40i) — it does NOT fit the 30i.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Engine Air Filter — 2018–2024 BMW X3 xDrive30i (2.0L Turbo, B46/B48)',
oemBrand: 'BMW (OEM)', oemPart: '13718577171',
rows: [
{ brand: 'BMW (OEM)', part: '13718577171', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '13718577171', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 28 038', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LX 4625', price: '—', where: 'eBay', nolisting: true },
{ brand: 'WIX', part: 'WA9895', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter in the engine airbox — BMW <b>13718577171</b> for the G01 X3 30i with the B46/B48, verified in dealer-catalog-grade fitment data naming the G01 X3 30i / 30iX by chassis and engine. Maker-verified crosses: <b>MANN C 28 038</b>, <b>MAHLE LX 4625</b>, <b>WIX WA9895</b>. This is a DIFFERENT filter from the G20 330i sedan — the X3 airbox takes this larger element; do not interchange them.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Cabin Air Filter — 2018–2024 BMW X3 xDrive30i (2.0L Turbo, B46/B48)',
oemBrand: 'BMW (OEM)', oemPart: '64119382886',
rows: [
{ brand: 'BMW (OEM)', part: '64119382886', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '64119382886', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 30 007', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CU 30 007', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cabin microfilter — the headline service part is the <b>activated-charcoal</b> BMW <b>64119382886</b>, verified for the G01 X3 (the G01 shares this microfilter with the G20 3 Series); <b>64119382885</b> is the plain particle version of the same filter. Maker-verified crosses (MANN-FILTER catalog): <b>MANN CUK 30 007</b> (charcoal) and <b>CU 30 007</b> (particle).'
},
{
partId: 'spark-plugs', make: 'BMW', model: 'X3', y0: 2019, y1: 2024,
title: 'Spark Plugs — 2019–2024 BMW X3 xDrive30i (2.0L Turbo, B46/B48)',
oemBrand: 'BMW (OEM)', oemPart: '12122455258',
rows: [
{ brand: 'NGK', part: 'SILZKGR8E8S (96206)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKGR8E8S (96206)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'BMW (OEM)', part: '12122455258', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Iridium plugs, set of 4 — BMW <b>12122455258</b> is the NGK <b>SILZKGR8E8S</b> (NGK stock <b>96206</b>), the current B46/B48 plug verified in maker catalog data for the B48 family and for the G01-era cars. <b>Scope stop at both ends:</b> 2025 and later cars take a different High Power plug, and the <b>2018 first-year X3 is NOT covered here</b> — early B48 builds used the predecessor plug family and no primary source this pass assigns the 2018 X3 by name, so it is held rather than guessed; check a 2018 car by VIN.'
},
// Batch 334: BMW X3 depth (11) + Mercedes-Benz GLB depth (10) — built 2026-12-08.
{
partId: 'engine-oil', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Engine Oil — 2018–2024 BMW X3 xDrive30i / sDrive30i (0W-20, BMW Longlife-17 FE+)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-17 FE+ (SAE 0W-20)',
rows: [
{ brand: 'BMW spec', part: 'Longlife-17 FE+ 0W-20', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Longlife-17 FE+ 0W-20', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the X3 owner\'s manuals narrow the spec across the run: the 2019 manual allows Longlife-01 FE, <b>Longlife-14 FE+</b> and <b>Longlife-17 FE+</b>; the 2022 manual lists LL-14 FE+ / LL-17 FE+ at <b>SAE 0W-20</b>; the 2023 manual lists <b>Longlife-17 FE+ only</b>. LL-17 FE+ 0W-20 is the safe spec for every year here. <b>Capacity NOT printed as settled, on purpose:</b> no X3 manual figure was retrieved this pass and secondary sources conflict (5.25 L, 5.3 L and about 5.55 qt all circulate; a 6.5 qt figure belongs to the six-cylinder car). Fill to the electronic oil-level readout, not to a printed number. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Coolant / Antifreeze — 2018–2024 BMW X3 (BMW LC-18 / HT-12 green, 83192468442)',
oemBrand: 'BMW (OEM)', oemPart: '83192468442',
rows: [
{ brand: 'BMW (OEM)', part: '83192468442 (LC-18 / HT-12, green)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83192468442 (LC-18 / HT-12, green)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BMW SI (Enclosure 5 to SI 17 01 96, ISTA printout for a G01 xDrive30i) specifies <b>Frostox HT-12 = BMW LC-18</b> for this car, mixed <b>1:1</b> with water, and names the US/Canada 1-gallon canister as <b>83192468442</b> — the same genuine bottle this catalog verifies for the X3 M40i, now confirmed for the G01 generally. The 2023 X3 manual corroborates: coolant to the <b>BMW LC-18</b> specification, 50:50, <b>do not mix colors</b>. This car is a GREEN HT-12 car, not the older blue G48/LC-87 — do not top up with blue coolant. Capacity is held: no primary figure was retrieved. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Brake Fluid — 2018–2024 BMW X3 (DOT 4 LV, 83132405977)',
oemBrand: 'BMW (OEM)', oemPart: '83132405977',
rows: [
{ brand: 'BMW (OEM)', part: '83132405977 (DOT 4 LV)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83132405977 (DOT 4 LV)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — BMW AG\'s own product information (CA-222) identifies <b>83132405977</b> as the 1-litre bottle of <b>BMW DOT 4 LV</b> (low-viscosity DOT 4, ISO 4925 Class 6), the fluid this catalog verifies across the current BMW range. <b>Disclosed:</b> that sheet is a general BMW product document, not a G01-specific page. <b>Traps:</b> ordinary non-LV DOT 4 is not the specified fluid for this car\'s DSC/ABS hydraulics, and silicone DOT 5 is never approved by BMW. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Transmission Fluid — 2018–2024 BMW X3 (ZF LifeguardFluid 8 / BMW ATF 3+ — bottle numbers conflict, see note)',
oemBrand: 'BMW (OEM)', oemPart: 'BMW ATF 3+ (see note)',
rows: [
{ brand: 'ZF', part: 'LifeguardFluid 8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: 'ATF 3+', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the G01 30i\'s gearbox is the ZF 8HP51 (GA8HP51Z). <b>ZF\'s own List of Lubricants TE-ML 11</b> places the 8HP51 in the <b>ZF LifeguardFluid 8</b> group, cross-referenced to <b>BMW ATF 3+</b>. <b>Bottle-number conflict disclosed:</b> the ATF 3+ 1-litre number in circulation is <b>83222289720</b> (per BMW SI B24 02 15 as quoted secondarily), while the ZF cross-reference also gives a newer BMW oil number, <b>83225A12A00</b> — neither is printed here as the sole settled bottle; buy by the ATF 3+ / LifeguardFluid 8 spec and match the bottle at the dealer if in doubt. Capacity is held (no primary figure; published service/dry figures conflict widely). This is a sealed-for-life-style fill by BMW\'s schedule — service is a level-set procedure at a specified fluid temperature, not a dipstick check. No verified specific listing yet — grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Transfer Case Fluid — 2018–2024 BMW X3 xDrive30i (BMW DTF 1, 83222409710)',
oemBrand: 'BMW (OEM)', oemPart: '83222409710',
rows: [
{ brand: 'BMW (OEM)', part: '83222409710 (DTF 1)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83222409710 (DTF 1)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'xDrive cars only. <b>RAVENOL\'s own product data sheet</b> for its Transfer Fluid DTF-1 lists the genuine spec as <b>BMW DTF-1 83222409710</b> (predecessors 83220306816 and 83222397244; TF-0870 family) — the transfer-case fluid for the ATC case in this car. <b>Disclosed:</b> the maker sheet is not G01-specific. Do NOT substitute ATF or a hypoid gear oil in the transfer case, and do not confuse this with the differential oils (see the differential-fluid entry). No verified specific listing yet — grey rows.'
},
{
partId: 'differential-fluid', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Differential Fluid — 2018–2024 BMW X3 xDrive30i (G1-vs-G2 assignment HELD, see note)',
oemBrand: 'BMW (OEM)', oemPart: 'Hypoid Axle Oil assignment HELD (see note)',
rows: [
{ brand: 'BMW (OEM)', part: 'Hypoid Axle Oil (grade held — confirm by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: 'Hypoid Axle Oil (grade held — confirm by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no differential oil grade is printed as settled for this car yet, on purpose:</b> BMW SI (Enclosure 1 to SI 33 01 96, ISTA printout for a G01 xDrive30i) lists Hypoid Axle Oil G1, G3, G4 and G5 among the rear-axle oils, but the retrieved table could not definitively assign <b>G1 vs G2 (83222413511)</b> to this car\'s front and rear differentials — the evidence leans G2, and a BMW of North America SDS does confirm 83222413511 as genuine Hypoid Axle Oil G2, but leaning is not verifying. <b>Confirm the grade by VIN in the BMW catalog before filling either differential</b>; the transfer case is a different fluid entirely (DTF 1 — see the transfer-case entry). No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: '12V Battery — 2018–2024 BMW X3 (AGM — ETK lists 80 Ah 61217555719; size conflict disclosed)',
oemBrand: 'BMW (OEM)', oemPart: '61217555719 (80 Ah AGM)',
rows: [
{ brand: 'BMW (OEM)', part: '61217555719', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '61217555719', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Fitment entry from ETK-derived catalog data: <b>61217555719, an 80 Ah AGM battery</b>, is listed for the G01 X3. <b>Conflict disclosed:</b> non-primary fitment compilations put the xDrive30i on BOTH an 80 Ah H7/LN4 AGM (800 CCA) and a 95 Ah H8/LN5 AGM (850 CCA) depending on version, and generic sources claim still other sizes — the fitted battery appears equipment-dependent, so <b>match the Ah rating and case size printed on your old battery\'s label before ordering</b>, and register/code the replacement to the car as BMW requires. AGM type itself is consistent across every source. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Key Fob Battery — 2018–2024 BMW X3 (CR2032)',
oemBrand: 'BMW spec', oemPart: 'CR2032',
rows: [
{ brand: 'BMW spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The 2019 X3 owner\'s manual (remote-control battery section) states: "Insert a <b>type CR 2032</b> battery with the positive side facing up." That covers the standard remote for the whole run. <b>Exception:</b> the optional BMW Display Key is a rechargeable unit — it does not take a coin cell. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Front Brake Pads — 2018–2024 BMW X3 xDrive30i (OEM number HELD — brake split, see note)',
oemBrand: 'BMW (OEM)', oemPart: 'OEM front pad number HELD (see note)',
rows: [
{ brand: 'BMW (OEM)', part: 'Front pad set (number held — confirm by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: 'Front pad set (number held — confirm by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no front pad number is printed for the standard 30i brake yet, on purpose:</b> no BMW ETK page for the G01 30i brakes and no Brembo-own-catalog G01 entry was retrieved this pass, and this car has a real brake split — non-primary sources report a standard front disc around 330 mm and an M Sport disc around 348 mm, and the pad numbers that dominate search results (the 34106888482 / 34106883510 families) belong to the larger brake, NOT confirmed for the standard 30i. <b>Confirm the pad set by VIN and match the shape against your old pads before ordering.</b> No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Rear Brake Pads — 2018–2024 BMW X3 xDrive30i (OEM number HELD, see note)',
oemBrand: 'BMW (OEM)', oemPart: 'OEM rear pad number HELD (see note)',
rows: [
{ brand: 'BMW (OEM)', part: 'Rear pad set (number held — confirm by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: 'Rear pad set (number held — confirm by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no rear pad number is printed yet, on purpose:</b> the rear numbers in aftermarket cross data for this car (a family around 34216873093 / 34212468436) were not confirmed in any BMW ETK page or maker\'s own catalog retrieved this pass, so they are not printed as verified. The front pads are held for the same reason (see the front-brake-pads entry). <b>Confirm the rear pad set by VIN and match the shape against your old pads before ordering.</b> No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Wiper Blades — 2018–2024 BMW X3 (front set 61617469820 — inch sizes HELD, see note)',
oemBrand: 'BMW (OEM)', oemPart: '61617469820 (front set)',
rows: [
{ brand: 'BMW (OEM)', part: '61617469820 (front set)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '61617469820 (front set)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The genuine front wiper set for the G01 X3 / G02 X4 is <b>61617469820</b> — consistently identified in retailer listings and trade records under that BMW catalog number, though no ETK page was directly retrieved this pass, so it is carried as strongly supported rather than ETK-verified. <b>Inch sizes HELD on purpose:</b> non-maker sources conflict (26 in + 20 in in some listings, 24 in + 19 in in others) and Bosch\'s own catalog page for this car was not retrieved — order by the genuine set number, or measure your old blades before buying an aftermarket set by length. The rear blade number is likewise unverified this pass. No verified specific listing yet — grey rows.'
},
// Batch 645: BMW X3 depth — built 2026-12-10.
{
partId: 'fuel', make: 'BMW', model: 'X3', y0: 2019, y1: 2022,
title: 'Fuel — 2019–2022 BMW X3 30i (AKI 91 Recommended, 89 Minimum)',
oemBrand: 'BMW spec', oemPart: 'Premium unleaded AKI 91 recommended, AKI 89 minimum, max 25% ethanol',
rows: [
{ brand: 'BMW spec', part: 'Fuel (AKI 91 / 89 min)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Fuel (AKI 91 / 89 min)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW manuals 2019 (01402896703) p.290, 2021 (01405A10E93) p.285 and 2022 (01405A38514) p.363: <b>AKI 91 recommended, AKI 89 minimum</b>, max 25% ethanol (E10 or E25), no methanol or metal-containing fuel. 2020 bracketed by identical 2019/2021 pages, not directly read. <b>Trap:</b> 2023 minimum drops to 87 — separate entry; 2018 page not retrieved. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'BMW', model: 'X3', y0: 2023, y1: 2023,
title: 'Fuel — 2023 BMW X3 30i (AKI 91 Recommended, 87 Minimum; 17.2 gal)',
oemBrand: 'BMW spec', oemPart: 'Premium unleaded AKI 91 recommended, AKI 87 minimum, max 25% ethanol — tank approx 65.0 L (17.2 gal)',
rows: [
{ brand: 'BMW spec', part: 'Fuel (AKI 91 / 87 min)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Fuel (AKI 91 / 87 min)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 manual 01405A602E0 pp.363-364,392: <b>AKI 91 recommended, minimum now AKI 87</b> (was 89 through 2022), max 25% ethanol, Top Tier recommended, tank approx <b>17.2 gal / 65.0 L</b>. 2024 HELD — no 2024-edition manual confirmed, a mirror relabeling this book is not proof. No verified specific listing yet — grey rows.'
},
{
partId: 'washer-fluid', make: 'BMW', model: 'X3', y0: 2018, y1: 2023,
title: 'Windshield Washer Fluid — 2018–2023 BMW X3 (No Silicon Additives)',
oemBrand: 'BMW spec', oemPart: 'BMW Windshield Washer Concentrate or equivalent, no silicon-containing additives — capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'Washer concentrate', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Washer concentrate', price: '—', where: 'eBay', nolisting: true },
],
companion: '2018 manual 01402984955 and 2023 01405A602E0 pp.368-369: one tank for all jets, tap water plus concentrate, <b>no silicon-containing water-repelling additives</b>, do not mix concentrates; 0.2 gal / 1 L is a minimum fill, NOT capacity (capacity HELD). BMW NA SIB 61 23 15 (G01 named): silicone fluid defeats the capacitive level sensor. Grey rows only.'
},
{
partId: 'lug-nuts', make: 'BMW', model: 'X3', y0: 2018, y1: 2018,
title: 'Wheel Bolts — 2018 BMW X3 (140 Nm / 101 lb-ft as Printed; Thread Held)',
oemBrand: 'BMW spec', oemPart: 'Lug bolt torque 140 Nm (101 lb ft as printed) — thread/pattern HELD',
rows: [
{ brand: 'BMW spec', part: 'Wheel bolts (thread held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel bolts (thread held)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2018 manual 01402984955, wheel change: <b>tighten lug bolts crosswise, torque 101 lb ft / 140 Nm</b> — BMW pair published as printed, not reconverted. Thread, bolt pattern, bore and socket were secondary-only this pass and are HELD. Later-year torque page not directly retrieved, hence 2018 scope. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'BMW', model: 'X3', y0: 2022, y1: 2022,
title: 'Tires — 2022 BMW X3 sDrive30i / xDrive30i (245/50R19 Runflat Standard)',
oemBrand: 'BMW spec', oemPart: '245/50R19 all-season runflat standard (square) — 20/21 in sizes HELD',
rows: [
{ brand: 'BMW spec', part: '245/50R19 runflat', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '245/50R19 runflat', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Group Newsroom June 8 2021: sDrive30i and xDrive30i standard 19-in style 693 with <b>245/50R19 all-season runflat</b>; M Sport 19-in 887M same size. <b>HELD:</b> 20/21-in and staggered sizes — secondary guides conflict on the 21-in stagger, so none printed. Load/speed from door-pillar label. Grey rows only.'
},
{
partId: 'tire-mobility-kit', make: 'BMW', model: 'X3', y0: 2023, y1: 2023,
title: 'Spare / Mobility — 2023 BMW X3 (Runflat, Repair Set or Emergency Wheel by Equipment)',
oemBrand: 'BMW spec', oemPart: 'Equipment-dependent: RSC runflats, sealant repair set, or compact emergency wheel — spare size HELD',
rows: [
{ brand: 'BMW spec', part: 'Mobility kit (check equipment)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Mobility kit (check equipment)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 manual pp.338,343,358-359 covers all three paths: runflat RSC (max 50 mph, about 50 miles favorable), sealant plus compressor repair set, and compact emergency wheel under cargo floor (one only). <b>Trap: no blanket no-spare claim</b> — space-saver was factory option code 300 in the 2021 NA ordering guide. Check under the floor and sidewall RSC mark; spare size HELD. Grey rows only.'
},
{
partId: 'ignition-coils', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Ignition Coils — 2018–2024 BMW X3 30i G01 (BMW 12138643360, x4)',
oemBrand: 'BMW (OEM)', oemPart: '12138643360 ignition coil, 4 per car',
rows: [
{ brand: 'BMW (OEM)', part: '12138643360', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '12138643360', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Meyle', part: '12138643360 (PreOrder — est. ships Jan 2027; priced each)', price: 'See today\'s price', where: 'ECS Tuning',
url: 'https://enthusiastautoholdingseah.onepath.io/9VKrby' }
],
companion: 'G01-specific retailer/catalog data names <b>12138643360</b> for 2018-2024 X3 G01 B46/B48 30i, 4 per car; interchange family 12138678438 / 12138647463. <b>Disclosure:</b> retailer-supported, no BMW dealer ETK page retrieved this pass; Bosch/NGK/Delphi crosses seen only in aggregators and not headlined. Confirm by VIN. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-drain-plug', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Oil Drain Plug — BMW X3 G01 30i (11137535106, M12x16)',
oemBrand: 'BMW (OEM)', oemPart: '11137535106 screw plug M12x16 — sealing ring number HELD',
rows: [
{ brand: 'BMW (OEM)', part: '11137535106', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '11137535106', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW-original catalog aggregation lists <b>11137535106</b> for G01 X3 30i / 30iX, USA region, M12x16; Elring/Febi crosses in same data. <b>Disclosure:</b> aggregated catalog, years not itemised and no VIN diagram read; A12x16 sealing-ring number seen only in other-engine context, so ring HELD — replace the seal, confirm both by VIN. Grey rows only.'
},
{
partId: 'rear-brake-rotors', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Rear Brake Rotors — 2018–2024 BMW X3 30i (Standard 330x20 vs M Sport 345 Held)',
oemBrand: 'BMW (OEM)', oemPart: 'Standard left 34216882245 330x20 mm (not S2NHA); right/M Sport numbers HELD',
rows: [
{ brand: 'BMW (OEM)', part: '34216882245 (standard left)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '34216882245 (standard left)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Both designs. Pelican trim-explicit: <b>34216882245 left, 330x20, xDrive30i 2018-24 / sDrive30i 2019-24, not for M Sport Brakes S2NHA</b>, 2-piece aluminium-hub OE design. Right candidate and 345 mm M Sport rear are weaker evidence and <b>HELD as verified numbers</b>. How to tell: measure disc diameter / check S2NHA option before ordering. Grey rows only.'
},
{
partId: 'front-brake-rotors', make: 'BMW', model: 'X3', y0: 2018, y1: 2023,
title: 'Front Brake Rotors — 2018–2023 BMW X3 30i (330x24 vs 348x36 M Sport; Numbers Held)',
oemBrand: 'BMW spec', oemPart: 'Standard 330x24 mm OR M Sport 348x36 mm — OEM numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Front rotors (measure first)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Front rotors (measure first)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held-number entry, split real: G01 30i catalog data shows <b>330x24 standard vs 348x36 optional M Sport</b>, plus a 348x30 trap in X3 data. Candidate numbers traced to G20 330i or untrimmed X3 pages, so none published as verified. Measure diameter and thickness, check S2NHA, confirm by VIN — do not transfer M40i numbers. Grey rows are placeholders only.'
},
{
partId: 'radiator-cap', make: 'BMW', model: 'X3', y0: 2019, y1: 2019,
title: 'Expansion Tank Cap — 2019 BMW X3 30i (17117639020, 140 kPa)',
oemBrand: 'BMW (OEM)', oemPart: '17117639020 screw cap, 140 kPa / 1.4 bar',
rows: [
{ brand: 'BMW (OEM)', part: '17117639020', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '17117639020', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Genuine-catalog data lists <b>17117639020, 140 kPa</b> for 2019 G01 X3 30i and 30iX explicitly. <b>Traps:</b> 17117639021 is a 200 kPa cap; the charge-cooler/aux tank has its own cap — two caps on the car, do not confuse. Other years not itemised, hence 2019 scope. Grey rows only.'
},
{
partId: 'tpms-sensor', make: 'BMW', model: 'X3', y0: 2019, y1: 2020,
title: 'TPMS Sensor — 2019–2020 BMW X3 (36106887147, 433 MHz Direct)',
oemBrand: 'BMW (OEM)', oemPart: '36106887147, 433 MHz clamp-in — supersession chain HELD',
rows: [
{ brand: 'BMW (OEM)', part: '36106887147', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '36106887147', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Sensor catalog data supports <b>36106887147, 433 MHz</b> for X3 2019-2020 explicit; 2023 manual pp.344-346 confirms direct valve sensors measuring pressure and temperature where equipped (separate Flat Tire Monitor variant also documented). <b>HELD:</b> 2018 and 2021-2024 years and possible supersession — frequency and VIN check required. Grey rows only.'
},
{
partId: 'thermostat', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Thermostat / Heat Management Module — 2018–2024 BMW X3 30i (Gen1 vs TU, Held)',
oemBrand: 'BMW spec', oemPart: 'Electronically controlled heat-management module — OEM number HELD by engine generation',
rows: [
{ brand: 'BMW spec', part: 'Heat management module (held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Heat management module (held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held-spec entry: this is an <b>electronically controlled module, not a simple thermostat</b>, and aggregators conflate early B46A (2018-2019) and B46D/TU (2020-2024) numbers together, with a B58 trap number in the same crosses. Direction of the split unconfirmed in BMW catalog data, so no number printed. Confirm by VIN and engine code. Grey rows only.'
},
{
partId: 'water-pump', make: 'BMW', model: 'X3', y0: 2019, y1: 2020,
title: 'Water Pump — 2019–2020 BMW X3 (Mechanical Main Pump, OE 11518482250 / GMB 115-3360)',
oemBrand: 'BMW (OEM)', oemPart: '11518482250 belt-driven main pump; GMB 115-3360',
rows: [
{ brand: 'BMW (OEM)', part: '11518482250', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '11518482250', price: '—', where: 'eBay', nolisting: true },
],
companion: 'GMB maker bulletin Aug 2023 names X3 2019-2020 for <b>115-3360, OE 11518482250</b>. Main pump is <b>belt-driven mechanical</b>; small electric aux pumps are other circuits — never the F25/N20 electric main pump. <b>Disclosure:</b> GMB did not name trim; B46A vs B46D and 2018/2021-2024 unresolved, confirm by VIN. Grey rows only.'
},
// Batch 801: BMW X3 2025 — built 2026-12-11.
{
partId: 'fuel', make: 'BMW', model: 'X3', engine: '2.0L Turbo (B48)', y0: 2025, y1: 2025,
title: 'Fuel — 2025 BMW X3 30 xDrive 2.0L (AKI 91 Recommended, AKI 87 Minimum, E10 Max)',
oemBrand: 'BMW spec', oemPart: 'Gasoline AKI 91 (min AKI 87), tank approx 17.2 US gal',
rows: [
{ brand: 'BMW spec', part: 'Gasoline AKI 91 (min AKI 87), tank approx 17.2 US gal', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Gasoline AKI 91 (min AKI 87), tank approx 17.2 US gal', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.366: <b>BMW recommends AKI 91</b> for this car and <b>AKI 87 minimum</b> (knocking at start in high heat on the minimum grade has no effect on engine life). P.365: fuels up to <b>E10 (max 10 percent ethanol)</b> may be used, never leaded gasoline or metallic additives, and Top Tier gasoline is highly recommended. Fuel tank is <b>approx. 17.2 US gal / 65 L</b> p.395. The M50 takes a different recommended grade — see the 3.0L fuel entry; do not merge the two. Grey rows.'
},
{
partId: 'fuel', make: 'BMW', model: 'X3', engine: '3.0L Turbo (B58)', y0: 2025, y1: 2025,
title: 'Fuel — 2025 BMW X3 M50 xDrive 3.0L (AKI 93 Recommended For M Performance, AKI 87 Minimum)',
oemBrand: 'BMW spec', oemPart: 'Gasoline AKI 93 (min AKI 87), tank approx 17.2 US gal',
rows: [
{ brand: 'BMW spec', part: 'Gasoline AKI 93 (min AKI 87), tank approx 17.2 US gal', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Gasoline AKI 93 (min AKI 87), tank approx 17.2 US gal', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.366 splits the recommendation by model: <b>M Performance model: BMW recommends AKI 93</b>, above the AKI 91 recommended for the rest of the range; the <b>AKI 87 minimum</b> on the same page applies range-wide. P.365: max <b>E10</b>, no leaded fuel or metallic additives, Top Tier recommended. Fuel tank <b>approx. 17.2 US gal / 65 L</b> p.395 (printed once for the model, not split by engine). Grey rows.'
},
{
partId: 'tire', make: 'BMW', model: 'X3', engine: '2.0L Turbo (B48)', y0: 2025, y1: 2025,
title: 'Tires — 2025 BMW X3 30 xDrive (19 To 22 in Fitments, Cold Pressures By Size Pp.332-333)',
oemBrand: 'BMW spec', oemPart: 'Tire (each, by size) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Tire (each, by size) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (each, by size) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) pp.332-333 print the 30 xDrive cold, full-load table: <b>245/50 R 19 at 35 psi front / 39 psi rear</b>; staggered 20 in <b>255/45 front 35 psi / 285/40 rear 36 psi</b>; staggered 21 in <b>255/40 front 35 / 285/35 rear 39</b>; staggered 22 in <b>HL 255/35 front 38 / HL 285/30 rear 42</b>. Pressures are size-specific — the door pillar label on the exact car governs (p.331). Tire brand and part numbers are not printed — HELD. M50 pressures differ on the same sizes (3.0L tire entry). Grey rows.'
},
{
partId: 'tire', make: 'BMW', model: 'X3', engine: '3.0L Turbo (B58)', y0: 2025, y1: 2025,
title: 'Tires — 2025 BMW X3 M50 xDrive (Pressures Split From 30 xDrive In The Book, Pp.332-333)',
oemBrand: 'BMW spec', oemPart: 'Tire (each, by size) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Tire (each, by size) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (each, by size) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.333 prints a separate M50 cold, full-load table: <b>245/50 R 19 at 36 psi front / 41 psi rear</b> (the 30 xDrive runs 35/39 on the same size, p.332); staggered 20 in <b>255/45 front 35 / 285/40 rear 36</b>; staggered 21 in <b>255/40 front 36 / 285/35 rear 41</b>; staggered 22 in <b>HL 255/35 front 39 / HL 285/30 rear 44</b>. Same sizes, different pressures by model — never carry 30 xDrive pressures onto an M50. Brand/part numbers not printed — HELD. Grey rows.'
},
{
partId: 'engine-specs', make: 'BMW', model: 'X3', engine: '2.0L Turbo (B48)', y0: 2025, y1: 2025,
title: 'Weights And Towing — 2025 BMW X3 30 xDrive (GVWR 5,512 lb, Braked Trailer 4,001 lb)',
oemBrand: 'BMW spec', oemPart: 'See companion — no service part',
rows: [
{ brand: 'BMW spec', part: 'See companion — no service part', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'See companion — no service part', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.395 (30 xDrive): <b>maximum permissible total weight 5,512 lb / 2,500 kg</b>, payload 1,107 lb, front axle 2,590 lb, rear axle 3,230 lb; towing <b>braked trailer 4,001 lb / 1,815 kg at 12 percent gradient, unbraked 1,653 lb, drawbar nose weight 397 lb</b>. Shared dimensions p.394: length 187.2 in, width 75.6 in without mirrors, wheelbase 112.8 in. The book prints <b>no engine displacement, power or oil/coolant capacity table</b> in its Technical data — those figures are HELD, never borrowed from the G01 car or press material. Grey rows.'
},
{
partId: 'engine-specs', make: 'BMW', model: 'X3', engine: '3.0L Turbo (B58)', y0: 2025, y1: 2025,
title: 'Weights And Towing — 2025 BMW X3 M50 xDrive (GVWR 5,776 lb, Braked Trailer 4,850 lb)',
oemBrand: 'BMW spec', oemPart: 'See companion — no service part',
rows: [
{ brand: 'BMW spec', part: 'See companion — no service part', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'See companion — no service part', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.396 (M50 xDrive): <b>maximum permissible total weight 5,776 lb / 2,620 kg</b>, payload 1,107 lb, front axle 2,767 lb, rear axle 3,274 lb; towing <b>braked trailer 4,850 lb / 2,200 kg, unbraked 1,653 lb, drawbar nose weight 441 lb</b> — every figure differs from the 30 xDrive on p.395, which is why this entry is split. No displacement, power or capacity table is printed in this book — HELD. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 BMW X3 (BMW Longlife-22 FE++ Spec; Viscosity On Engine Compartment Sign Only)',
oemBrand: 'BMW spec', oemPart: 'Engine oil (per quart) — BMW Longlife-22 FE++',
rows: [
{ brand: 'BMW spec', part: 'Engine oil (per quart) — BMW Longlife-22 FE++', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine oil (per quart) — BMW Longlife-22 FE++', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.369: the top-up specification for the gasoline engine is <b>BMW Longlife-22 FE++</b>; if no suitable oil is available, up to <b>1 US quart of API SL, SM or SN</b> oil may be added as an alternative. The <b>viscosity grade is NOT printed in this book</b> — pp.366/369 both send it to the sign in the engine compartment of the exact car, so no grade is claimed here. Oil level is electronic only (monitoring plus detailed measurement, p.367) — there is no dipstick figure to check. <b>Oil capacity with filter is not printed in this book — HELD</b>, never borrowed from the G01 X3. Grey rows.'
},
{
partId: 'oil-filter', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 BMW X3 (Number Not Printed In This Book) — HELD',
oemBrand: 'BMW spec', oemPart: 'Oil filter (each, by engine/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Oil filter (each, by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter (each, by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) prints <b>no oil filter part number</b> anywhere in the pages read, so none is claimed — HELD by VIN. Trap: the live 2018-2024 G01 entries carry BMW 11428575211 for the old car; the G45 is a new generation and that number is <b>NOT extended to 2025</b> by this batch. Service timing is Condition Based Service (p.372), not a printed mileage interval. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Coolant — 2025 BMW X3 (BMW LC-18 Specification, 50:50 Mix; Capacity Not Printed)',
oemBrand: 'BMW spec', oemPart: 'Coolant additive — BMW LC-18 spec, 50:50 with water',
rows: [
{ brand: 'BMW spec', part: 'Coolant additive — BMW LC-18 spec, 50:50 with water', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Coolant additive — BMW LC-18 spec, 50:50 with water', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.369: the manufacturer recommends coolant with the <b>BMW LC-18 specification</b>, mixed <b>50:50 water to additive</b>, and additives of different colors are not to be mixed; p.370 repeats that too much water cuts frost and corrosion protection. <b>Total coolant capacity is not printed in this book — HELD</b>; the G01 coolant figures are not carried forward. Level is read at the max mark in the reservoir filler neck, cold (p.370). Grey rows.'
},
{
partId: 'coolant-reservoir', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Coolant Reservoirs — 2025 BMW X3 (Up To Two, Depending On Drive Variant) — HELD',
oemBrand: 'BMW spec', oemPart: 'Coolant reservoir (each, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Coolant reservoir (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Coolant reservoir (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.370: <b>depending on the drive variant there are up to two coolant reservoirs</b> in the engine compartment, and levels in both are to be checked regularly; p.362 labels them <b>coolant reservoir, engine</b> and, depending on motorization, <b>coolant reservoir for additional radiator</b>. Which variant a given car carries is equipment-dependent — <b>NEEDS CONFIRMATION</b> on the exact car. Tank and cap numbers are not printed — HELD by VIN. Grey rows.'
},
{
partId: 'radiator-cap', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Coolant Reservoir Cap — 2025 BMW X3 (Pressure Rating Not Printed) — HELD',
oemBrand: 'BMW spec', oemPart: 'Coolant reservoir cap (each) — rating/number HELD',
rows: [
{ brand: 'BMW spec', part: 'Coolant reservoir cap (each) — rating/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Coolant reservoir cap (each) — rating/number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.370 gives the cap procedure (turn slightly counterclockwise to bleed excess pressure before opening, engine cooled down first, p.369) but prints <b>no cap pressure rating and no part number</b> — both HELD; match the rating printed on the cap coming off the exact car. With up to two reservoirs (p.370) there may be two caps; do not assume they interchange — <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'water-pump', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Water Pump — 2025 BMW X3 (Number And Drive Not Printed) — HELD',
oemBrand: 'BMW spec', oemPart: 'Water pump (each, by engine/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Water pump (each, by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Water pump (each, by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) prints <b>no water pump part number, drive arrangement or change interval</b> in the pages read — all HELD by VIN. Both 2025 engines are 48V mild hybrids (the mild hybrid battery and its handling rules are printed p.378), so do not assume the G01 belt-drive layout carries over; pump drive on the exact car is <b>NEEDS CONFIRMATION</b> in BMW service information. Coolant for any pump job is the LC-18 entry. Grey rows.'
},
{
partId: 'thermostat', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Thermostat — 2025 BMW X3 (Opening Temperature Not Printed) — HELD',
oemBrand: 'BMW spec', oemPart: 'Thermostat (each, by engine/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Thermostat (each, by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Thermostat (each, by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) prints <b>no thermostat opening temperature and no part number</b> in the pages read — both HELD by VIN. Never borrow a temperature rating from the 2018-2024 G01 entries or from a B48/B58 listing for another model; the G45 cooling system (up to two reservoirs, p.370) is new-generation hardware. Grey rows.'
},
{
partId: 'spark-plugs', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 BMW X3 (No Number, Gap Or Interval Printed In This Book) — HELD',
oemBrand: 'BMW spec', oemPart: 'Spark plugs (by engine/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Spark plugs (by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plugs (by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) prints <b>no spark plug part number, gap or replacement interval</b> in the pages read — all HELD by VIN, with service driven by Condition Based Service (p.372). The plug numbers in the live 2018-2024 X3 entries belong to the G01 car and are <b>not extended to the G45</b>; plug count and spec follow the exact engine (2.0L four-cylinder vs 3.0L six-cylinder) by VIN. Grey rows.'
},
{
partId: 'ignition-coils', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Ignition Coils — 2025 BMW X3 (By Engine/VIN) — HELD',
oemBrand: 'BMW spec', oemPart: 'Ignition coils (by engine/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Ignition coils (by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Ignition coils (by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) prints <b>no ignition coil part number</b> in the pages read — HELD by VIN and engine. Coil count follows the engine (four-cylinder 30 xDrive vs six-cylinder M50), and 2.0L/3.0L coil interchange is <b>NEEDS CONFIRMATION</b> — never assume the G01 coil or a shared B48/B58 coil from another model fits the G45 application. Swap-test a coil between cylinders before buying a set. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 BMW X3 (Number Not Printed) — HELD',
oemBrand: 'BMW spec', oemPart: 'Engine air filter (each, by engine/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Engine air filter (each, by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine air filter (each, by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) prints <b>no engine air filter part number or change interval</b> in the pages read — HELD by VIN, service by Condition Based Service (p.372). The G01 filter in the live 2018-2024 entries is a different generation and is not claimed to fit the G45 airbox. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Interior (Cabin) Filter — 2025 BMW X3 (Number Not Printed) — HELD',
oemBrand: 'BMW spec', oemPart: 'Interior filter (each, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Interior filter (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Interior filter (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) treats the cabin filter as the <b>interior filter (p.280, per the book index)</b> and prints <b>no part number or fixed interval</b> for it in the pages read — HELD by VIN, service by Condition Based Service (p.372). Do not carry the G01 cabin filter number forward to the G45. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Vehicle Battery 12V — 2025 BMW X3 (Maintenance-Free; Registration Required; Size Not Printed) — HELD',
oemBrand: 'BMW spec', oemPart: 'Vehicle battery 12V (each, by VIN) — size/number HELD',
rows: [
{ brand: 'BMW spec', part: 'Vehicle battery 12V (each, by VIN) — size/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Vehicle battery 12V (each, by VIN) — size/number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.376: the vehicle battery is <b>maintenance-free</b>, and only batteries recommended by the manufacturer may be used (p.377). P.377: after a battery change the new battery must be <b>registered to the vehicle</b> or comfort functions stay limited and Check Control messages persist. Charging is only via the <b>jump-start terminals in the engine compartment</b> — never through a socket or cigarette lighter (pp.377-378). The book prints <b>no battery size, capacity or part number</b> — all HELD by VIN. Separately, the 48V mild hybrid battery sits below the cargo area floor and is <b>not to be exchanged or worked on</b> (p.378). Grey rows.'
},
{
partId: 'key-fob-battery', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Vehicle Key Battery — 2025 BMW X3 (CR2032 3V, Positive Terminal Facing DOWN)',
oemBrand: 'BMW spec', oemPart: 'CR2032 3V coin battery (each)',
rows: [
{ brand: 'BMW spec', part: 'CR2032 3V coin battery (each)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'CR2032 3V coin battery (each)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) pp.75-76 print the replacement procedure: remove the cover and battery housing, then <b>insert a CR2032 3V battery with the positive terminal facing DOWN</b> — the reverse of most key fobs, and the trap on this car: a battery fitted positive-up will not power the key. Always match voltage, size and specification of the battery coming out (p.75). The key itself and its programming are by VIN (key-fob context in the research notes). Grey rows.'
},
{
partId: 'brake-fluid', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 BMW X3 (Specification Not Printed In This Book) — HELD',
oemBrand: 'BMW spec', oemPart: 'Brake fluid (per bottle) — specification HELD',
rows: [
{ brand: 'BMW spec', part: 'Brake fluid (per bottle) — specification HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Brake fluid (per bottle) — specification HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) prints <b>no brake fluid specification</b> (no DOT grade) in the pages read, so none is claimed — HELD to BMW service information for the exact car; do not import a DOT spec from the G01 entries. What the book does print: some maintenance is time-dependent, e.g. replacing operating fluids (p.372), and new brake disks and pads need approx. <b>300 miles / 500 km</b> of cautious break-in driving (p.306). Grey rows.'
},
{
partId: 'front-brake-pads', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Front Brake Pads — 2025 BMW X3 (Axle Set) — HELD',
oemBrand: 'BMW spec', oemPart: 'Front brake pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Front brake pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Front brake pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) prints <b>no front pad part number, shape or wear-sensor split</b> in the pages read — HELD by VIN. P.306: brake disks and pads must be broken in, driving cautiously for the first approx. <b>300 miles / 500 km</b>, and the same break-in applies after part replacement. 30 xDrive vs M50 front brake interchange is <b>NEEDS CONFIRMATION</b> — M Performance brakes are not assumed shared. Grey rows.'
},
{
partId: 'rear-brake-pads', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 BMW X3 (Axle Set, Electric Parking Brake) — HELD',
oemBrand: 'BMW spec', oemPart: 'Rear brake pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Rear brake pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Rear brake pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) prints <b>no rear pad number</b> in the pages read — HELD by VIN. The parking brake is electric, and p.378 lists <b>initialize the parking brake</b> among the steps needed after a power interruption — relevant before and after rear pad work; confirm the service procedure in BMW service information. Break-in is approx. 300 miles / 500 km (p.306). Grey rows.'
},
{
partId: 'front-brake-rotors', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Front Brake Rotors — 2025 BMW X3 (Pair) — HELD',
oemBrand: 'BMW spec', oemPart: 'Front rotors (pair, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Front rotors (pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Front rotors (pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) prints <b>no front rotor diameter, thickness or minimum thickness</b> in the pages read — all HELD by VIN; measure the rotors on the exact car. P.306 break-in (approx. 300 miles / 500 km) applies to new disks as well as pads. M50 vs 30 xDrive rotor interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 BMW X3 (Pair) — HELD',
oemBrand: 'BMW spec', oemPart: 'Rear rotors (pair, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Rear rotors (pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Rear rotors (pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) prints <b>no rear rotor size or minimum thickness</b> in the pages read — HELD by VIN. Front/rear interchange <b>NEEDS CONFIRMATION</b>; rear rotors work with the electric parking brake (initialization note, p.378). Grey rows.'
},
{
partId: 'lug-nuts', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Lug Bolts — 2025 BMW X3 (Tightening Torque 101 lb-ft / 140 Nm, Crosswise)',
oemBrand: 'BMW spec', oemPart: 'Lug bolts (by VIN) — number HELD; torque 101 lb-ft / 140 Nm',
rows: [
{ brand: 'BMW spec', part: 'Lug bolts (by VIN) — number HELD; torque 101 lb-ft / 140 Nm', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Lug bolts (by VIN) — number HELD; torque 101 lb-ft / 140 Nm', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.360 states the wheel-change figure directly: <b>tighten the lug bolts crosswise — tightening torque 101 lb-ft / 140 Nm</b>, then re-check tightness with a calibrated torque wrench; the lug bolt lock on p.358 carries the same <b>101 lb-ft / 140 Nm</b>. Bolt part number, thread and seat are not printed — HELD by VIN. This 140 Nm figure replaces any G01 figure for 2025 work; do not mix the two generations. Grey rows.'
},
{
partId: 'wheel-rim', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Wheels — 2025 BMW X3 (19, 20, 21 And 22 in Fitments In The Book Tables) — HELD',
oemBrand: 'BMW spec', oemPart: 'Wheel (each, by size/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Wheel (each, by size/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel (each, by size/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) pp.332-333 approve <b>19 in (245/50), staggered 20 in (255/45 + 285/40), staggered 21 in (255/40 + 285/35) and staggered 22 in (HL 255/35 + HL 285/30)</b> fitments across the two models — staggered cars take different front and rear wheels, so a square set is the trap. Wheel part numbers, widths, offsets and finishes are not printed — HELD by VIN and position. Grey rows.'
},
{
partId: 'spare-tire', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Emergency Wheel — 2025 BMW X3 (T 125/85 R 18 101 M, 60 psi, Max 50 mph)',
oemBrand: 'BMW spec', oemPart: 'Emergency wheel T 125/85 R 18 101 M (each) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Emergency wheel T 125/85 R 18 101 M (each) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Emergency wheel T 125/85 R 18 101 M (each) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) pp.332-333 list the same emergency wheel for both models: <b>T 125/85 R 18 101 M at 4.2 bar / 60 psi, speed up to a max. of 50 mph / 80 km/h</b>. P.360: mount <b>one emergency wheel maximum</b>, for temporary use only until the faulty wheel is replaced, and check its pressure in the cargo area regularly. The wheel part number is not printed — HELD; whether a given car carries the emergency wheel or the tire repair set is equipment-dependent (p.341). Grey rows.'
},
{
partId: 'tire-repair-kit', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Tire Repair Set — 2025 BMW X3 (Sealant And Compressor; Seals Damage Up To Approx 4 mm)',
oemBrand: 'BMW spec', oemPart: 'Tire repair set / sealant (each, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Tire repair set / sealant (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire repair set / sealant (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.341: the tire repair set temporarily seals minor tire damage so driving can continue; the sealant closes the damage from inside as it hardens and the compressor checks pressure. The set <b>may be insufficient for damage over approx. 0.16 in / 4 mm</b>, and foreign objects are left in the tire unless visibly protruding. Storage varies by equipment (under the cargo floor, side of the cargo area, or behind a side trim panel). Kit and sealant numbers and any sealant expiry are not printed in the pages read — HELD by VIN. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'TPMS Sensors — 2025 BMW X3 (Valve Sensors Measure Pressure And Temperature) — HELD',
oemBrand: 'BMW spec', oemPart: 'TPMS sensor (each, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'TPMS sensor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'TPMS sensor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.346: the Tire Pressure Monitor uses <b>sensors in the tire valves that measure tire pressure and tire temperature</b>, and wheels with tire pressure sensors must be mounted for reliable loss reporting; after a tire or wheel change the system detects and updates the mounted tires after a short trip. The book prints <b>no sensor part number or frequency</b> — HELD by VIN. Grey rows.'
},
{
partId: 'wiper-blades-front', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Front Wiper Blades — 2025 BMW X3 (Lengths Not Printed) — HELD',
oemBrand: 'BMW spec', oemPart: 'Front wiper blades (pair) — size/number HELD',
rows: [
{ brand: 'BMW spec', part: 'Front wiper blades (pair) — size/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Front wiper blades (pair) — size/number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.375 prints the replacement procedure (move wipers to the fold-out position, press the button on the wiper, turn the blade slightly clockwise and pull it forward and out; the new blade snaps in audibly) but <b>no blade lengths</b> — sizes HELD; measure the blades coming off. Never fold in or switch on a wiper with no blade installed, and fold wipers down before opening the hood (p.375). Grey rows.'
},
{
partId: 'wiper-blades-rear', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Rear Wiper Blade — 2025 BMW X3 (Length Not Printed) — HELD',
oemBrand: 'BMW spec', oemPart: 'Rear wiper blade (each) — size/number HELD',
rows: [
{ brand: 'BMW spec', part: 'Rear wiper blade (each) — size/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Rear wiper blade (each) — size/number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.376: the rear wiper blade is engaged on the end of the wiper arm — push the lever on the arm down and pull the blade off; the new blade must engage audibly. <b>No rear blade length is printed</b> in the pages read — HELD; measure the blade coming off before ordering. Grey rows.'
},
{
partId: 'washer-fluid', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Washer Fluid — 2025 BMW X3 (Tap Water Plus Concentrate; Min Fill 0.4 US gal / 2 L)',
oemBrand: 'BMW spec', oemPart: 'Windshield washer concentrate (each bottle) — BMW spec',
rows: [
{ brand: 'BMW spec', part: 'Windshield washer concentrate (each bottle) — BMW spec', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Windshield washer concentrate (each bottle) — BMW spec', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.371: use a <b>mixture of tap water and windshield washer concentrate</b> (an antifreeze-containing concentrate if desired), with a <b>recommended minimum fill quantity of 0.4 US gal / 2 liters</b>; use of BMW Windshield Washer Concentrate or equivalent is recommended. <b>Never add silicon-containing additives</b> (they can damage the car wash) and never mix different concentrates or antifreeze. All spray nozzles, windshield and sensors, draw from the one tank. Grey rows.'
},
{
partId: 'fuses-relays', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Fuses — 2025 BMW X3 (No Fuse Table Printed In This Book — Layout Online Only)',
oemBrand: 'BMW spec', oemPart: 'Fuses (each, by position) — ratings by fuse card',
rows: [
{ brand: 'BMW spec', part: 'Fuses (each, by position) — ratings by fuse card', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Fuses (each, by position) — ratings by fuse card', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) pp.378-379 print <b>no fuse table and no ratings</b>: fuse layout and fuse box positions are published online only, on the BMW fuse card site named in the book. Rules that are printed: <b>never repair a blown fuse, and never substitute a fuse of another color or amperage rating</b> (p.379), and BMW recommends having fuses replaced by an authorized or qualified service center. Any rating quoted from a G01 fuse card does not apply to this car. Grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Exterior Lights — 2025 BMW X3 (All LED At Least — No Serviceable Bulbs)',
oemBrand: 'BMW spec', oemPart: 'No exterior bulb fitted — LED units (each, by position/VIN) HELD',
rows: [
{ brand: 'BMW spec', part: 'No exterior bulb fitted — LED units (each, by position/VIN) HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'No exterior bulb fitted — LED units (each, by position/VIN) HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) p.376: <b>all headlights and lights are designed using LED technology at least</b>, and on a malfunction BMW recommends having the work done by an authorized or qualified service center — there is <b>no owner-serviceable exterior bulb</b> on this car and no bulb type table is printed. Do not sell a G01 bulb set for a 2025 X3. Assembly numbers are HELD by VIN and position. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 BMW X3 (Type And Charge Not Printed In This Book) — HELD',
oemBrand: 'BMW spec', oemPart: 'Refrigerant (by label/VIN) — type/charge HELD',
rows: [
{ brand: 'BMW spec', part: 'Refrigerant (by label/VIN) — type/charge HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Refrigerant (by label/VIN) — type/charge HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) prints <b>no refrigerant type, charge weight or compressor oil specification</b> in the pages read — all HELD to the label on the exact car and BMW service information. The G01 refrigerant figures in older catalog entries are a different generation and are <b>not carried forward</b> to the G45. Compressor number likewise HELD by VIN. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Transmission Fluid — 2025 BMW X3 (8-Speed Steptronic; Spec And Capacity Not Printed) — HELD',
oemBrand: 'BMW spec', oemPart: 'Transmission fluid (per quart) — specification HELD',
rows: [
{ brand: 'BMW spec', part: 'Transmission fluid (per quart) — specification HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Transmission fluid (per quart) — specification HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 BMW X3 Owner Manual (Online Edition for Part no. 01405B45FC2 - VI/24, 416 pp) prints <b>no automatic transmission fluid specification, capacity or change interval</b> in the pages read — all HELD to BMW service information by VIN; service notifications come from Condition Based Service (p.372). Never fill a G45 Steptronic with a fluid spec borrowed from the G01 entries. Grey rows.'
},
// Batch 1004: BMW X3 2026 first layer — built 2026-12-14.
{
partId: 'tire', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Tires — 2026 BMW X3 (30 xDrive 245/50 R19 / M50 255/45 R20 + 285/40 R20 staggered)',
oemBrand: 'BMW spec', oemPart: 'Tire (each, by size/position) — BMW sizes verified; brand/model number HELD',
rows: [
{ brand: 'BMW spec', part: 'Tire (each, by size/position) — BMW sizes verified; brand/model number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (each, by size/position) — BMW sizes verified; brand/model number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Group U.S. press release, G45 specifications (June 18, 2024, read first-hand this run): <b>X3 30 xDrive — 245/50 R19 front and rear; X3 M50 xDrive — 255/45 R20 front / 285/40 R20 rear (staggered)</b>, and bmwusa.com sells both models unchanged in output for 2026 (255 hp / 393 hp pages read this run). Buy the size, load and speed rating on the door-jamb placard for the car in hand — optional 20/21-inch packages change the 30 xDrive fitment. <b>Trap:</b> the M50 is a staggered car on different-width rims; never sell it a square set or the 30 fitment. Brand/model beyond size HELD. Grey rows.'
},
{
partId: 'wheel-rim', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Wheels — 2026 BMW X3 (19-in. standard on 30 / 20-in. Style 1036M on M50; numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Wheel (each, by size/position/VIN) — BMW sizes verified; number HELD',
rows: [
{ brand: 'BMW spec', part: 'Wheel (each, by size/position/VIN) — BMW sizes verified; number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel (each, by size/position/VIN) — BMW sizes verified; number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Group U.S. press release (June 18, 2024, read first-hand this run): <b>the X3 30 xDrive is standard on 19-inch alloy wheels (8.5J x 19) with 20-inch and 21-inch packages optional (M Sport package: 19-inch M wheels); the M50 is standard on 20-inch Style 1036M alloys, 9.0J x 20 front / 10.5J x 20 rear</b>. Wheel part numbers, offset and finish split by model/package and are HELD by VIN — the M50 rear wheel is a wider wheel, not the front wheel repeated. Grey rows.'
},
{
partId: 'lug-nuts', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Lug Bolts — 2026 BMW X3 (Number and torque HELD for 2026)',
oemBrand: 'BMW spec', oemPart: 'Lug bolts (set, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Lug bolts (set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Lug bolts (set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a lug-bolt part number, thread size or tightening torque for the 2026 car, so none is printed. The live catalog verifies <b>101 lb-ft / 140 Nm, tightened crosswise</b> for the <b>2025</b> car from its owner book — that scope is NOT stretched to 2026 here; read the torque from the book for the actual car. (BMW fits bolts, not stud-and-nut hardware, whatever generic listings say.) Grey rows are placeholders only.'
},
{
partId: 'tpms-sensor', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'TPMS Sensors — 2026 BMW X3 (Tire pressure indicator verified; number HELD)',
oemBrand: 'BMW spec', oemPart: 'TPMS sensor (each / set of 4, by VIN) — number/frequency HELD',
rows: [
{ brand: 'BMW spec', part: 'TPMS sensor (each / set of 4, by VIN) — number/frequency HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'TPMS sensor (each / set of 4, by VIN) — number/frequency HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Group U.S. press release (June 18, 2024, read first-hand this run) lists a <b>tire pressure indicator</b> in the G45 standard safety equipment for both models — the monitoring system exists, but no BMW page read this run prints a sensor number or frequency: HELD, confirm from the old sensor or by VIN and budget the relearn/initialization procedure. Grey rows.'
},
{
partId: 'spare-tire-kit', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Spare Tire Kit — 2026 BMW X3 (2026 provision NOT verified — HELD)',
oemBrand: 'BMW spec', oemPart: 'Spare tire kit (by VIN) — 2026 fitment HELD',
rows: [
{ brand: 'BMW spec', part: 'Spare tire kit (by VIN) — 2026 fitment HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spare tire kit (by VIN) — 2026 fitment HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run states what flat-tire provision a 2026 US X3 carries, so none is claimed. The live catalog verifies an emergency wheel (T 125/85 R 18 101 M) and a tire repair set for the <b>2025</b> car only — do not assume either is present or fits for 2026; check the load floor of the actual car and its window sticker. A spare kit sold for this car is an add-on whose fit is <b>NEEDS CONFIRMATION</b> per car. Grey rows.'
},
{
partId: 'engine-specs', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Engine & Drivetrain Specs — 2026 BMW X3 (B48 255 hp / B58 393 hp, 48V, 8-speed Steptronic)',
oemBrand: 'BMW spec', oemPart: 'Engine specs — BMW figures verified; no part number applies',
rows: [
{ brand: 'BMW spec', part: 'Engine specs — BMW figures verified; no part number applies', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine specs — BMW figures verified; no part number applies', price: '—', where: 'eBay', nolisting: true },
],
companion: 'bmwusa.com 2026 model pages (read first-hand this run): <b>X3 30 xDrive (code 26XD) 255 hp, 0-60 mph 6.0 sec; X3 M50 xDrive (code 26XE) 393 hp, 0-60 mph 4.4 sec</b>, both with 48V mild-hybrid technology and standard xDrive. BMW Group U.S. press release (June 18, 2024, read first-hand this run) designates the engines <b>B48B20O2 — 2.0L / 1,998 cc, 255 hp at 4,700-6,500 rpm, 295 lb-ft at 1,600-4,500 rpm</b> and <b>B58B30M2 — 3.0L / 2,998 cc, 393 hp at 5,200-6,250 rpm, 428 lb-ft at 1,900-4,800 rpm</b> (M50 page: 375 hp combustion + up to 17 hp electric drive), through an <b>8-speed Steptronic</b> (ratios 5.25 / 3.36 / 2.17 / 1.72 / 1.32 / 1.00 / 0.82 / 0.64, final drive 3.39), fuel tank <b>17.2 gal</b>, luggage 31.5-67.1 cu ft, towing up to 4,001 lb (30) / 4,850 lb (M50) properly equipped. <b>Traps:</b> system output includes the 48V contribution — it is not the bare engine rating; and the 2027 M50 power increase does not apply to a 2026 car. Grey rows, reference entry.'
},
{
partId: 'engine-oil', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 BMW X3 (2026 spec HELD; 2025 Longlife-22 FE++ NOT carried)',
oemBrand: 'BMW spec', oemPart: 'Engine oil (per quart) — 2026 specification HELD',
rows: [
{ brand: 'BMW spec', part: 'Engine oil (per quart) — 2026 specification HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine oil (per quart) — 2026 specification HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints the 2026 oil specification or capacity, so none is printed. The live catalog verifies <b>BMW Longlife-22 FE++</b> for the <b>2025</b> car, with viscosity read from the engine-compartment sign — that scope is pointed at, not stretched: confirm the 2026 spec from the sign/book for the actual car before selling oil. The B48 (4-cylinder, set by engine) and B58 (6-cylinder) capacities are different buys in any case. Grey rows.'
},
{
partId: 'oil-filter', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 BMW X3 (Number HELD for 2026)',
oemBrand: 'BMW spec', oemPart: 'Oil filter (each, by engine/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Oil filter (each, by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter (each, by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 oil filter number, and the live 2025 entry holds its number too. <b>Trap:</b> the G01 filters in the live catalog (B48 cartridge 11428575211 / B58 cartridge 11428583898) are verified for <b>2018-2024</b> cars only — the G45 engines are new designations (B48B20O2 / B58B30M2) and those numbers are NOT carried onto a 2026 car here. Buy by engine and VIN. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 BMW X3 (Number HELD for 2026)',
oemBrand: 'BMW spec', oemPart: 'Engine air filter (each, by engine/VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Engine air filter (each, by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine air filter (each, by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 air filter number. The two engines breathe through different airboxes — the live catalog shows even the G01 30i and M40i elements differ from each other — so a single all-X3 element listing is wrong on its face. Buy by engine (B48B20O2 vs B58B30M2) and VIN. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 BMW X3 (Number HELD for 2026)',
oemBrand: 'BMW spec', oemPart: 'Cabin air filter (each, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Cabin air filter (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Cabin air filter (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 cabin (interior) filter number, and the live 2025 entry holds its number as well. The G01 cabin number in the live catalog is scoped <b>2018-2024</b> and is not carried onto the G45. Confirm the filter set (BMW cabin filtration is frequently more than one element) from the car / by VIN. Grey rows.'
},
{
partId: 'spark-plugs', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 BMW X3 (Set of 4 B48 / set of 6 B58; number HELD)',
oemBrand: 'BMW spec', oemPart: 'Spark plugs (set, by engine/VIN) — number/gap HELD',
rows: [
{ brand: 'BMW spec', part: 'Spark plugs (set, by engine/VIN) — number/gap HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plugs (set, by engine/VIN) — number/gap HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 plug number, gap or interval, and the live 2025 entry holds all three as well. Verified engine context (BMW Group press release, read this run): the B48B20O2 runs an <b>ignition system with active coils and integrated electronics</b> and a new dual injection system — plug buys split by engine: <b>set of 4</b> for the 30 xDrive, <b>set of 6</b> for the M50, always by VIN. The G01 plug in the live catalog is scoped 2019-2024 and is not claimed for 2026. Job label <b>set of 4 / set of 6</b> by engine. Grey rows.'
},
{
partId: 'ignition-coils', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Ignition Coils — 2026 BMW X3 (Active coils verified; numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Ignition coil (each / set, by engine/VIN) — numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Ignition coil (each / set, by engine/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Ignition coil (each / set, by engine/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Group U.S. press release (June 18, 2024, read first-hand this run): the B48B20O2 ignition system features <b>an active coil with integrated electronics</b> — coil-on-plug with electronics in the coil, so a coil is an electronic part bought by engine and VIN, never a generic pencil coil. Counts split by engine (4 on the 30 xDrive, 6 on the M50). Coil numbers HELD — no source read this run prints one, and the live 2025 entry holds its numbers too. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Coolant — 2026 BMW X3 (2026 spec HELD; 2025 LC-18 NOT carried)',
oemBrand: 'BMW spec', oemPart: 'Coolant (by VIN) — 2026 specification HELD',
rows: [
{ brand: 'BMW spec', part: 'Coolant (by VIN) — 2026 specification HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Coolant (by VIN) — 2026 specification HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints the 2026 coolant specification or capacity, so none is printed. The live catalog verifies <b>BMW LC-18, 50:50 mix</b> for the <b>2025</b> car — pointed at, not stretched to 2026. <b>Trap:</b> BMW coolant colors/specs have changed across generations (the G01-era HT-12/LC-18 changeover is documented in the live catalog); never top a G45 from a G01 bottle on color alone — read the spec from the book for the actual car. Grey rows.'
},
{
partId: 'thermostat', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Thermostat — 2026 BMW X3 (Number HELD for 2026)',
oemBrand: 'BMW spec', oemPart: 'Thermostat (each, by engine/VIN) — number/opening temp HELD',
rows: [
{ brand: 'BMW spec', part: 'Thermostat (each, by engine/VIN) — number/opening temp HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Thermostat (each, by engine/VIN) — number/opening temp HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 thermostat number, housing form or opening temperature, and the live 2025 entry holds its number too. On modern BMW engines the thermostat is a mapped/electric unit integrated with its housing — buy the assembly by engine (B48 vs B58) and VIN, and never reuse a G01 thermostat figure for this car. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Water Pump — 2026 BMW X3 (Number and drive HELD for 2026)',
oemBrand: 'BMW spec', oemPart: 'Water pump (each, by engine/VIN) — number/drive HELD',
rows: [
{ brand: 'BMW spec', part: 'Water pump (each, by engine/VIN) — number/drive HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Water pump (each, by engine/VIN) — number/drive HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 water pump number or states its drive (belt vs electric), and the live 2025 entry holds both as well. Do not sell a G01 pump for this car: the G45 engines are new designations and the live catalog G01 pump scope ends at 2024. Confirm drive and number from the car / by VIN before quoting the job — the labor picture differs completely between the two forms. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 BMW X3 (8-speed Steptronic verified; fluid spec HELD)',
oemBrand: 'BMW spec', oemPart: 'Transmission fluid (per quart) — specification/capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'Transmission fluid (per quart) — specification/capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Transmission fluid (per quart) — specification/capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Group U.S. press release (June 18, 2024, read first-hand this run) verifies the gearbox: an <b>8-speed Steptronic transmission</b> on both models (the M50 mild-hybrid motor is integrated into this transmission). <b>HELD:</b> no source read this run prints the 2026 fluid specification or fill capacity, and the live 2025 entry holds its spec too — BMW does not publish a casual drain-and-fill figure for this box, so any listing quoting one for a 2026 car is inventing it. Fluid by VIN only. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: '12V Battery — 2026 BMW X3 (Number/group HELD for 2026; registration applies)',
oemBrand: 'BMW spec', oemPart: '12V battery (each, by VIN) — number/group HELD for 2026',
rows: [
{ brand: 'BMW spec', part: '12V battery (each, by VIN) — number/group HELD for 2026', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '12V battery (each, by VIN) — number/group HELD for 2026', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints the 2026 12V battery number, group or rating, so none is printed. The live 2025 entry verifies the pattern for this generation — maintenance-free battery, size not printed in the book, and <b>battery registration required</b> after replacement — pointed at as 2025 scope, not stretched: budget registration with any 12V swap on this car and confirm size from the battery label / by VIN. Note this car also carries a 48V mild-hybrid system; the 12V battery is not the 48V battery. Grey rows.'
},
{
partId: 'key-fob', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Key Fob / BMW Digital Key Plus — 2026 BMW X3 (Digital Key Plus verified; numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Key fob / Digital Key Plus (by VIN) — numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Key fob / Digital Key Plus (by VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Key fob / Digital Key Plus (by VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'bmwusa.com 2026 BMW X3 page (read first-hand this run): <b>BMW Digital Key Plus</b> lets the driver lock and unlock the car with a smartphone within range — the phone-key system is verified 2026 equipment. Physical fob, transmitter and provisioning numbers HELD by VIN; a replacement fob or key setup is a programming job through BMW channels, not just a part sale. (The fob BATTERY is its own entry in this batch.) Grey rows.'
},
{
partId: 'key-fob-battery', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 BMW X3 (Cell HELD for 2026)',
oemBrand: 'BMW spec', oemPart: 'Key fob battery (each) — cell HELD for 2026',
rows: [
{ brand: 'BMW spec', part: 'Key fob battery (each) — cell HELD for 2026', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Key fob battery (each) — cell HELD for 2026', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints the 2026 fob cell. The live catalog verifies <b>one CR2032 3V, positive terminal facing down</b> for the <b>2025</b> car — that scope is NOT stretched to 2026 here; match the cell stamped in the fob in hand before selling one. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 BMW X3 (Single-piston floating 30 / four-piston fixed M50; number HELD)',
oemBrand: 'BMW spec', oemPart: 'Front brake pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Front brake pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Front brake pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Group U.S. press release specifications (June 18, 2024, read first-hand this run): <b>30 xDrive front brakes are vented discs with single-piston floating calipers; M50 front brakes are vented discs with four-piston fixed calipers</b> (M Sport brakes standard on the M50, optional on the 30 via the M Sport / M Sport Professional packages, which also offer red or blue painted calipers) — so front pads split at least three ways and are bought by VIN, never by model name. Pad numbers and rotor dimensions HELD. Job label <b>axle set</b>. Grey rows.'
},
{
partId: 'rear-brake-pads', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 BMW X3 (Number HELD; verify parking-brake form by VIN)',
oemBrand: 'BMW spec', oemPart: 'Rear brake pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Rear brake pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Rear brake pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Group U.S. press release specifications (June 18, 2024, read first-hand this run): <b>rear brakes on both models are vented discs with single-piston floating calipers</b>. <b>HELD:</b> no source read this run prints a rear pad number or the parking-brake service procedure for the 2026 car (the live 2025 entry is titled for an electric parking brake at 2025 scope) — confirm the actuator form and service mode from the car before rear pad work; never force a piston back. Numbers HELD by VIN. Job label <b>axle set</b>. Grey rows.'
},
{
partId: 'front-brake-rotors', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 BMW X3 (Vented; dimensions HELD)',
oemBrand: 'BMW spec', oemPart: 'Front brake rotor (each / pair, by VIN) — number/dimensions HELD',
rows: [
{ brand: 'BMW spec', part: 'Front brake rotor (each / pair, by VIN) — number/dimensions HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Front brake rotor (each / pair, by VIN) — number/dimensions HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified context only (BMW Group press release, read this run): <b>front rotors are vented discs on both models</b>, under single-piston floating calipers (30) or four-piston fixed M Sport calipers (M50) — the M50 front rotor is a different buy from the base-car rotor. <b>HELD:</b> no source read this run prints a rotor number, diameter or minimum thickness for the 2026 car; dimensions are service data, HELD by VIN. Job label <b>pair</b> where both sides are replaced. Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 BMW X3 (Vented; dimensions HELD)',
oemBrand: 'BMW spec', oemPart: 'Rear brake rotor (each / pair, by VIN) — number/dimensions HELD',
rows: [
{ brand: 'BMW spec', part: 'Rear brake rotor (each / pair, by VIN) — number/dimensions HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Rear brake rotor (each / pair, by VIN) — number/dimensions HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified context only (BMW Group press release, read this run): <b>rear rotors are vented discs with single-piston floating calipers on both models</b>. <b>HELD:</b> no source read this run prints a rear rotor number or diameter for the 2026 car, so none is claimed — and no G01 rotor figure is borrowed onto the G45. Buy by VIN; inspect for corrosion as well as wear. Job label <b>pair</b> where both sides are replaced. Grey rows.'
},
{
partId: 'brake-caliper', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Brake Calipers — 2026 BMW X3 (Floating vs M50 four-piston fixed split; numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Brake caliper (each, by corner/VIN) — numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Brake caliper (each, by corner/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Brake caliper (each, by corner/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Group U.S. press release (June 18, 2024, read first-hand this run): <b>30 xDrive — single-piston floating calipers front and rear; M50 — four-piston fixed calipers at the front, single-piston floating at the rear</b>, with M Sport brakes standard on the M50 and optional on the 30 (M Sport Professional adds a choice of red or blue painted calipers). A fixed four-piston caliper has no slide pins and takes a different pad form — identify the caliper on the car and confirm by corner and VIN. Caliper numbers HELD. Grey rows.'
},
{
partId: 'brake-fluid', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 BMW X3 (2026 specification HELD)',
oemBrand: 'BMW spec', oemPart: 'Brake fluid (per bottle) — specification HELD',
rows: [
{ brand: 'BMW spec', part: 'Brake fluid (per bottle) — specification HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Brake fluid (per bottle) — specification HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints the 2026 brake fluid specification, and the live 2025 entry holds its specification too — so no DOT grade is printed here. The braking system context is verified (integrated braking system with DSC, press release), which makes correct fluid and a proper bleed procedure matter more, not less. Read the spec from the reservoir cap / book for the actual car. Grey rows are placeholders only.'
},
{
partId: 'abs-wheel-speed-sensor', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'ABS Wheel Speed Sensors — 2026 BMW X3 (DSC incl. ABS verified; numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'ABS wheel speed sensor (each, by corner/VIN) — numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'ABS wheel speed sensor (each, by corner/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'ABS wheel speed sensor (each, by corner/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Group U.S. press release (June 18, 2024, read first-hand this run): <b>DSC including ABS, DTC, Cornering Brake Control and Dynamic Brake Control</b> is standard on both models, networked with xDrive — every one of those systems reads wheel speed, so one sensor fault surfaces across several systems at once. <b>HELD:</b> no source read this run prints a sensor number; diagnose the corner before selling parts, and buy by corner and VIN. Grey rows.'
},
{
partId: 'front-suspension-strut', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Front Suspension Struts — 2026 BMW X3 (Double-joint spring strut; Adaptive M / DDC splits; numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Front strut (each / pair, by side/VIN) — numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Front strut (each / pair, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Front strut (each / pair, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Group U.S. press release (June 18, 2024, read first-hand this run): the front axle is a <b>double-joint spring strut axle in lightweight aluminum construction</b> on both models; the M50 adds an <b>Adaptive M Sport suspension with electronically controlled dampers</b> as standard, and Dynamic Damper Control is separately optional on the 30 — an electronic damper is not interchangeable with a standard strut. Numbers HELD by side, model, suspension option and VIN. Job label <b>pair</b> where both sides are replaced. Grey rows.'
},
{
partId: 'rear-shock-absorber', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Rear Shock Absorbers — 2026 BMW X3 (Five-link rear axle; numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Rear shock absorber (each / pair, by side/VIN) — numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Rear shock absorber (each / pair, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Rear shock absorber (each / pair, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Group U.S. press release (June 18, 2024, read first-hand this run): the rear axle is a <b>five-link axle in lightweight aluminum/steel construction</b> on both models, with M-specific elastokinematics and electronically controlled Adaptive M dampers on the M50. Damper numbers HELD by model, suspension option and VIN — never sell an M50 electronic damper as a 30 part or the reverse. Job label <b>pair</b> where both sides are replaced. Grey rows.'
},
{
partId: 'sway-bar-link', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Sway Bar Links — 2026 BMW X3 (Numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Sway bar link (each / pair, by VIN) — numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Sway bar link (each / pair, by VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Sway bar link (each / pair, by VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a sway (stabilizer) bar link number for the 2026 car, or separates link part numbers by axle. Verified architecture only: double-joint spring strut front / five-link rear (press release) — links are bought by axle and VIN, and M50 chassis tuning is not assumed to share the 30 link. Grey rows are placeholders only.'
},
{
partId: 'control-arm', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Control Arms — 2026 BMW X3 (Numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Control arm (each, by side/position/VIN) — numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Control arm (each, by side/position/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Control arm (each, by side/position/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a control arm number for the 2026 car. Verified architecture only (press release): the front is a double-joint spring strut axle — which uses paired links rather than one classic lower arm per side — and the rear is a five-link axle, so arm/link buys split by side and position and are confirmed from the car / by VIN. Grey rows are placeholders only.'
},
{
partId: 'tie-rod-end', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Tie Rod Ends — 2026 BMW X3 (EPS car; numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Tie rod end (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Tie rod end (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tie rod end (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a tie rod end number. Verified steering context (press release): <b>Electric Power Steering</b> on both models (variable sport steering standard on the M50, optional on the 30) — there is no hydraulic rack or fluid on this car. Ends are bought by side and VIN and an alignment follows the job. Grey rows.'
},
{
partId: 'steering-rack', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Steering Rack / EPS Gear — 2026 BMW X3 (Electric, ratios 15.7 / 15.8; number HELD)',
oemBrand: 'BMW spec', oemPart: 'Steering gear / EPS rack (each, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Steering gear / EPS rack (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Steering gear / EPS rack (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Group U.S. press release specifications (June 18, 2024, read first-hand this run): steering is <b>Electric Power Steering (EPS)</b> — overall ratio <b>15.7:1</b> on the 30 xDrive (Servotronic optional, sport steering available) and <b>15.8:1 sport steering with Servotronic</b> on the M50, whose Variable Sport Steering bmwusa.com also lists as standard 2026 equipment. The rack is an electric gear with model-specific calibration — gear number and calibration HELD by VIN, and there is no power steering fluid to sell for this car. Grey rows.'
},
{
partId: 'wheel-hub-assembly', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Wheel Hub Assemblies — 2026 BMW X3 (Numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Wheel hub assembly (each, by corner/VIN) — numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Wheel hub assembly (each, by corner/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel hub assembly (each, by corner/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a hub/bearing number for the 2026 car. Both models are xDrive all-wheel drive (bmwusa.com, read this run), so all four corners are driven corners — hub buys split by corner and VIN, and the staggered M50 wheel fitment makes front/rear assumptions unsafe. Grey rows are placeholders only.'
},
{
partId: 'cv-axle', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Drive Half-Shafts — 2026 BMW X3 (xDrive; numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Half-shaft / drive axle (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Half-shaft / drive axle (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Half-shaft / drive axle (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a half-shaft number. Verified drive layout (bmwusa.com / press release, read this run): <b>xDrive all-wheel drive is standard on both 2026 models</b>, so the car carries front and rear drive shafts through the transfer case — buy by axle, side and VIN, and never by a rear-drive BMW listing. Grey rows are placeholders only.'
},
{
partId: 'headlight-assembly', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Headlight Assemblies — 2026 BMW X3 (LED, double light signature; numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'LED headlight assembly (each side, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'LED headlight assembly (each side, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'LED headlight assembly (each side, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'bmwusa.com 2026 BMW X3 page (read first-hand this run) describes <b>double light signature headlights</b>, and the BMW Group press release (read this run) details them: <b>daytime driving lights, side markers and turn signals produced by L-shaped overlapping LED light sources; Full LED headlights with cornering light functions optionally available, as are M Shadowline lights</b> — there is no owner bulb to sell for these lamps. Assembly numbers split by side and option and are HELD by VIN. Grey rows.'
},
{
partId: 'tail-light-assembly', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Tail Light Assemblies — 2026 BMW X3 (T-shaped / double-L LED; numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'LED tail light assembly (each side, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'LED tail light assembly (each side, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'LED tail light assembly (each side, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Group U.S. press release (June 18, 2024, read first-hand this run): the rear lights carry a <b>fresh interpretation of the T-shaped graphic with a satin-finished horizontal bar and integral turn signal indicators</b>, and bmwusa.com describes the M50 rear as <b>double L-shaped rear lights</b> — rear lamps are LED assemblies, not bulb holders. Assembly numbers by side HELD by VIN; never sell incandescent bulbs for this car by habit from older BMWs. Grey rows.'
},
{
partId: 'side-mirror', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Side Mirrors — 2026 BMW X3 (Numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Side mirror assembly (each side, by VIN) — number HELD',
rows: [
{ brand: 'BMW spec', part: 'Side mirror assembly (each side, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Side mirror assembly (each side, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a mirror part number or a full mirror equipment split for the 2026 car, so none is claimed. Mirrors on a car with standard blind-spot and camera driver-assistance systems (bmwusa.com lists Active Blind Spot Detection as standard 2026 equipment) can carry indicators/cameras beyond the glass — buy the assembly by side and VIN, never glass-only by shape. Grey rows are placeholders only.'
},
{
partId: 'windshield', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Windshield — 2026 BMW X3 (Glass number HELD; plan camera calibration)',
oemBrand: 'BMW spec', oemPart: 'Windshield glass (each, by VIN) — glass number HELD',
rows: [
{ brand: 'BMW spec', part: 'Windshield glass (each, by VIN) — glass number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Windshield glass (each, by VIN) — glass number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a windshield glass number for the 2026 car, so none is printed. Verified context (bmwusa.com, read this run): the 2026 car carries standard camera-based driver assistance (Frontal Collision Warning with City Collision Mitigation, Lane Departure Warning, Active Driving Assistant) behind this glass — plan camera calibration with any glass job, and confirm rain/light sensor and HUD variants by VIN. Grey rows.'
},
{
partId: 'wiper-blades', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Wiper Blades — 2026 BMW X3 (Sizes HELD for 2026)',
oemBrand: 'BMW spec', oemPart: 'Wiper blades (front pair / rear, by VIN) — 2026 sizes HELD',
rows: [
{ brand: 'BMW spec', part: 'Wiper blades (front pair / rear, by VIN) — 2026 sizes HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wiper blades (front pair / rear, by VIN) — 2026 sizes HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints 2026 wiper blade lengths or numbers, and the live 2025 entries hold their lengths too (front pair and rear blade are separate entries at 2025 scope). Match the blades fitted to the car rather than borrowing a G01 size — the G45 glass and arms are a new generation. Grey rows are placeholders only.'
},
{
partId: 'ac-compressor', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'A/C Compressor — 2026 BMW X3 (Number, refrigerant and charge HELD for 2026)',
oemBrand: 'BMW spec', oemPart: 'A/C compressor (each, by VIN) — number/refrigerant/charge HELD',
rows: [
{ brand: 'BMW spec', part: 'A/C compressor (each, by VIN) — number/refrigerant/charge HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'A/C compressor (each, by VIN) — number/refrigerant/charge HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 compressor number, refrigerant type or charge weight, and the live 2025 refrigerant entry holds its type and charge as well — so none is claimed here. Read refrigerant type and charge from the underhood label of the actual car before any A/C work; never carry a G01 refrigerant figure onto the G45. Compressor by VIN only. Grey rows.'
},
// Batch 2643: BMW X3 2026 engine/transmission assemblies (340-tree reopen, 40 part types) - 2026-12-29
{
partId: 'engine-assembly', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 BMW X3',
oemBrand: 'BMW (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2641-2645). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV takes the 2.0L turbocharged I4 GAS mild-hybrid (xDrive30) or the 3.0L turbocharged I6 GAS mild-hybrid (M50) for 2026 in the US - the two assemblies do NOT interchange, and there is no diesel X3 for the US on this generation. Order by the VIN engine code and model (xDrive30 vs M50); a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'BMW', model: 'X3', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 BMW X3',
oemBrand: 'BMW (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2641-2645). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: an 8-speed automatic only, AWD (xDrive) only in the US - units differ by engine (I4 vs I6) and they do NOT interchange. Order by the unit actually fitted and engine; TCM programming and adaptation relearn with capable BMW tooling after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2807: BMW X3 2025 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-31
{
partId: 'engine-assembly', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 BMW X3',
oemBrand: 'BMW (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2807-2811). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This compact SUV (fourth generation, G45, all-new for 2025) takes TWO gasoline powertrains for the US market that do NOT interchange as complete assemblies: the 30 xDrive 2.0L TwinPower Turbo 4-cylinder with 48V mild hybrid (255 hp, 295 lb-ft) and the M50 xDrive 3.0L TwinPower Turbo inline-6 with 48V mild hybrid (393 hp, 428 lb-ft). All-wheel drive is standard on both US versions. No diesel, plug-in hybrid or pure-electric version of this US pick (plug-in and diesel X3s are other markets). Order by the VIN and the powertrain actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'BMW', model: 'X3', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 BMW X3',
oemBrand: 'BMW (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2807-2811). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: the 8-speed Steptronic automatic (with the 48V mild-hybrid motor integrated) on every US 2025 grade - no manual version. The 30 xDrive and M50 xDrive units are ordered separately and do NOT interchange without verification; the xDrive transfer case is a separate assembly. Order by the unit actually fitted; use only the specified transmission fluid, and TCM programming, calibration and adaptation relearn with a capable scan tool (ISTA-class) after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 3052: engine/transmission assemblies (340-tree reopen) - 2027-01-02
{
partId: 'engine-assembly', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Engine Assembly (Complete / Long Block) \u2014 2018-2024 BMW X3',
oemBrand: 'BMW (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2027-01-02 engine/transmission assembly stocking, batches 3052-3056). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. The verified entries in this pick are the G01 xDrive30i / sDrive30i with the B46/B48 2.0L turbo (cartridge filter 11428575211, oil BMW Longlife-17 FE+ 0W-20). Trap: the B58 3.0L in the X3 M40i is a different engine with a different filter (11428583898 / MANN HU 6022 z) - its assembly does NOT interchange with the 30i. This pick\'s range also spans other X3 trims and engines whose assemblies differ again - never order any X3 assembly off a 30i line. Order by the VIN and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 3052: engine/transmission assemblies (340-tree reopen) - 2027-01-02
{
partId: 'transmission-assembly', make: 'BMW', model: 'X3', y0: 2018, y1: 2024,
title: 'Transmission Assembly (Complete) \u2014 2018-2024 BMW X3',
oemBrand: 'BMW (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2027-01-02 engine/transmission assembly stocking, batches 3052-3056). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this car actually takes per its own verified entries: the ZF 8HP51 (GA8HP51Z) 8-speed automatic on the G01 30i, fluid ZF LifeguardFluid 8 / BMW ATF 3+ (bottle numbers conflict in the catalog\'s own fluid entry, so buy by spec). It is a sealed-for-life-style fill by BMW\'s schedule - service is a level-set procedure at a specified fluid temperature, not a dipstick check. Order by VIN and drivetrain (sDrive vs xDrive); programming / adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [1237,1238,1239,1240,4077,4078,4079,4080,4081,4082,4083,4084,4085,4086,4087,10312,10313,10314,10315,10316,10317,10318,10319,10320,10321,10322,10323,10324,10325,14647,14648,14649,14650,14651,14652,14653,14654,14655,14656,14657,14658,14659,14660,14661,14662,14663,14664,14665,14666,14667,14668,14669,14670,14671,14672,14673,14674,14675,14676,14677,14678,14679,14680,14681,14682,22607,22608,22609,22610,22611,22612,22613,22614,22615,22616,22617,22618,22619,22620,22621,22622,22623,22624,22625,22626,22627,22628,22629,22630,22631,22632,22633,22634,22635,22636,22637,22638,22639,22640,22641,22642,22643,22644,22645,22646,54165,54166,54491,54492,54981,54982]);
