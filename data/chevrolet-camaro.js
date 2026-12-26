RPF_REGISTER("chevrolet|camaro", [
// Batch 388: Chevrolet Camaro depth (NEW picker model) — built 2026-12-08.
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Camaro', engine: '2.0L Turbo', y0: 2016, y1: 2023,
title: 'Engine Oil — 2016–2023 Chevrolet Camaro (2.0L Turbo LTG — SAE 5W-30 dexos1, 5.0 qt)',
oemBrand: 'ACDelco spec', oemPart: 'SAE 5W-30 dexos1 full synthetic — 5.0 qt (4.7 L) with filter, integrated oil cooler / 5.5 qt (5.2 L) external oil cooler',
rows: [
{ brand: 'ACDelco', part: 'dexos1 5W-30', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'dexos1 5W-30', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — verified in the 2019 and 2022 Camaro books (Engine Oil sections + capacities tables, identical): the 2.0L turbo (LTG) takes <b>full synthetic oil meeting dexos1, SAE 5W-30</b>, at <b>5.0 qt (4.7 L) with filter on the integrated-cooler car and 5.5 qt (5.2 L) with the external oil cooler</b> (the 2017 book prints the same pair as without/with engine oil cooler). Below −29 °C (−20 °F), SAE 0W-30 may be used for cold starting. Range ends at 2023 — the 2.0L was dropped for 2024. <b>Trap:</b> the V6 takes more oil and the V8 takes a different grade entirely from 2019 — never swap figures between Camaro engines. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Camaro', engine: '3.6L', y0: 2016, y1: 2024,
title: 'Engine Oil — 2016–2024 Chevrolet Camaro (3.6L V6 LGX — SAE 5W-30 dexos1, 5.5 qt)',
oemBrand: 'ACDelco spec', oemPart: 'SAE 5W-30 dexos1 full synthetic — 5.5 qt (5.2 L) with filter / 6.0 qt (5.7 L) with auxiliary cooler',
rows: [
{ brand: 'ACDelco', part: 'dexos1 5W-30', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'dexos1 5W-30', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 3.6L V6 (LGX) runs <b>SAE 5W-30 oil meeting dexos1</b> in every book checked (2017, 2019, 2022 and 2023), at <b>5.5 qt (5.2 L) with filter, or 6.0 qt (5.7 L) on cars with the auxiliary cooler</b> — the capacities never change across the run. Below −29 °C (−20 °F), SAE 0W-30 may be used. <b>Trap:</b> filling this engine to the 2.0L turbo figure underfills it, and the SS V8\'s 0W-40 spec (2019+) does NOT apply to the V6. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Camaro', engine: '6.2L', y0: 2016, y1: 2018,
title: 'Engine Oil — 2016–2018 Chevrolet Camaro SS (6.2L V8 LT1 — SAE 5W-30 dexos1, 10.0 qt)',
oemBrand: 'ACDelco spec', oemPart: 'SAE 5W-30 dexos1 — 10.0 qt (9.5 L) with filter',
rows: [
{ brand: 'ACDelco', part: 'dexos1 5W-30', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'dexos1 5W-30', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry for the EARLY sixth-gen SS only — the 2017 Camaro book\'s fluids table specifies <b>engine oil meeting the dexos1 specification</b> with no engine split, and its oil section prints <b>SAE 5W-30</b> for the LT1, at <b>10.0 qt (9.5 L) with filter</b>. <b>Split warning:</b> GM changed this engine\'s oil for 2019 — 2019+ SS cars take 0W-40 (see the 2019–2024 entry). A chart that prints one oil for every sixth-gen SS is wrong for half the run. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Camaro', engine: '6.2L', y0: 2019, y1: 2024,
title: 'Engine Oil — 2019–2024 Chevrolet Camaro SS (6.2L V8 LT1 — SAE 0W-40 dexos2 → dexosR, 10.0 qt)',
oemBrand: 'ACDelco spec', oemPart: 'SAE 0W-40 dexos2 (2019–2022 books) / dexosR (2023–2024 books) — 10.0 qt (9.5 L) with filter',
rows: [
{ brand: 'ACDelco', part: 'dexos2 / dexosR 0W-40', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'dexos2 / dexosR 0W-40', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry with a disclosed spec-name change — the 2019 book moved the LT1 to <b>SAE 0W-40 oil meeting dexos2</b> (factory fill; approved for track and street; 15W-50 full synthetic is track-only and must be changed back for street use; if 0W-40 is unavailable, SAE 5W-30 dexos1 full synthetic may be used for street use), at <b>10.0 qt (9.5 L) with filter</b>. The 2022 book repeats dexos2; the <b>2023 book renames the specification to dexosR</b> (same 0W-40 grade, same 5W-30 full-synthetic street substitute under the new name) — the oil did not change, GM\'s spec label did. <b>Trap:</b> 2016–2018 SS cars take 5W-30 dexos1 — see that entry. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Camaro', engine: '2.0L Turbo', y0: 2016, y1: 2023,
title: 'Oil Filter — 2016–2023 Chevrolet Camaro (2.0L Turbo LTG — ACDelco PF64)',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF64 — GM 12640445 (2017/2019 books) → 12696048 (2022 book) → 12706595 (2023 book), spin-on',
rows: [
{ brand: 'ACDelco', part: 'PF64', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B094YWQCNT?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'PF64', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified by name in the Maintenance Replacement Parts tables of four Camaro books: the 2.0L turbo takes the spin-on <b>ACDelco PF64</b> in every year — only the GM part number behind it progresses (<b>12640445 → 12696048 → 12706595</b>), so any of those numbers on a genuine PF64 box is the right filter. <b>Bypass trap (GM bulletin 17-NA-157):</b> the PF64\'s bypass valve opens at 22 PSI (150 kPa); the look-alike PF48/PF48E opens at 15 PSI and must NOT be substituted. <b>Also not this car:</b> the PF2263G cartridge belongs to the UFI-cap Sonic/Trax family — no Camaro uses it. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Camaro', engine: '3.6L', y0: 2016, y1: 2024,
title: 'Oil Filter — 2016–2024 Chevrolet Camaro (3.6L V6 LGX — PF63E → UPF63R, Split in Note)',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF63E / GM 19330000 (2017 + 2019 books) → UPF63R / GM 12693541 (2022 + 2023 books), spin-on',
rows: [
{ brand: 'ACDelco', part: 'PF63E / UPF63R (year split — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'PF63E / UPF63R (year split — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry with a book-to-book split disclosed, not flattened: the 2017 and 2019 Camaro books list the V6 filter as <b>ACDelco PF63E, GM 19330000</b>; the 2022 and 2023 books list <b>ACDelco UPF63R (Ultraguard), GM 12693541</b>. Order the filter your car\'s year calls for — the changeover sits between the 2019 and 2022 books and the intervening books were not read, so no exact change year is claimed. <b>Bypass trap (GM bulletin 17-NA-157):</b> this filter family opens at 22 PSI (150 kPa); the look-alike PF48/PF48E (15 PSI) must NOT be substituted, and the 2.0L/SS PF64 is a different filter — do not swap by badge. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Camaro', engine: '6.2L', y0: 2016, y1: 2024,
title: 'Oil Filter — 2016–2024 Chevrolet Camaro SS (6.2L V8 LT1 — ACDelco PF64)',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF64 — GM 12640445 (2017/2019/2022 books) → 12706595 (2023 book), spin-on',
rows: [
{ brand: 'ACDelco', part: 'PF64', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B094YWQCNT?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'PF64', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified by name in four Camaro books\' parts tables: the SS\'s LT1 takes the spin-on <b>ACDelco PF64</b> across the whole run (GM number <b>12640445</b>, progressing to <b>12706595</b> in the 2023 book). <b>Bypass trap (GM bulletin 17-NA-157, which names the LT1):</b> the PF64 opens its bypass at 22 PSI (150 kPa) for this engine\'s gallery-feedback oil pump — the same-size PF48/PF48E opens at 15 PSI and can circulate debris and damage bearings; it is NOT an acceptable substitute however well it threads on. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Camaro', y0: 2016, y1: 2024,
title: 'Engine Air Filter — 2016–2024 Chevrolet Camaro 2.0L Turbo / 3.6L V6 (ACDelco A3178C)',
oemBrand: 'ACDelco (OEM)', oemPart: 'A3178C — GM 20857930 (2.0L L4 and 3.6L V6 engines)',
rows: [
{ brand: 'ACDelco', part: 'A3178C', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'A3178C', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified by name in the parts tables of the 2017, 2019, 2022 and 2023 Camaro books, unchanged: the 2.0L turbo and the 3.6L V6 share the <b>ACDelco A3178C / GM 20857930</b> engine air filter. <b>Trap:</b> the SS V8 takes a different, larger filter (A3223C — see its entry); and this same A3178C is the number a Cadillac XT5 entry once wrongly carried — on the Camaro it is correct, on the XT5 it is not. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Camaro', engine: '6.2L', y0: 2016, y1: 2024,
title: 'Engine Air Filter — 2016–2024 Chevrolet Camaro SS (6.2L V8 LT1 — ACDelco A3223C)',
oemBrand: 'ACDelco (OEM)', oemPart: 'A3223C — GM 23323508',
rows: [
{ brand: 'ACDelco', part: 'A3223C', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'A3223C', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified by name in four Camaro books\' parts tables, unchanged across the run: the LT1\'s air filter is <b>ACDelco A3223C / GM 23323508</b>. <b>Trap:</b> the four-cylinder and V6 Camaros take the smaller A3178C — the two filters are not interchangeable, so an air filter sold as fitting "all Camaros" needs its ACDelco number checked against this one. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Chevrolet', model: 'Camaro', y0: 2016, y1: 2024,
title: 'Cabin Air Filter — 2016–2024 Chevrolet Camaro (ACDelco CF185)',
oemBrand: 'ACDelco (OEM)', oemPart: 'CF185 — GM 13508023 (passenger compartment air filter, all engines)',
rows: [
{ brand: 'ACDelco', part: 'CF185', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00KUL71CE?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'CF185', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified by name in the 2017, 2019, 2022 and 2023 Camaro books, one filter for the whole car and run: <b>ACDelco CF185 / GM 13508023</b>, behind the glove box. Mind the airflow arrow on the frame when fitting the new one. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Camaro', engine: '2.0L Turbo', y0: 2016, y1: 2023,
title: 'Spark Plugs — 2016–2023 Chevrolet Camaro (2.0L Turbo LTG — ACDelco 41-125, Iridium)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-125 — GM 12647827, iridium — gap 0.75–0.90 mm (0.030–0.035 in)',
rows: [
{ brand: 'ACDelco', part: '41-125', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: '41-125', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified by name in four Camaro books\' parts tables: the 2.0L turbo takes <b>ACDelco 41-125 / GM 12647827</b>, with the books\' Engine Specifications gap at <b>0.75–0.90 mm (0.030–0.035 in)</b> — the tightest gap of the three Camaro engines. The 2022 book adds: <b>gaps are preset by the manufacturer and re-gapping is not recommended</b> (it can damage the plug). Each Camaro engine takes a different plug — the V6\'s 41-130 and the V8\'s 41-114 are not substitutes. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Camaro', engine: '3.6L', y0: 2016, y1: 2024,
title: 'Spark Plugs — 2016–2024 Chevrolet Camaro (3.6L V6 LGX — ACDelco 41-130, Iridium)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-130 — GM 12646780, iridium — gap 0.80–0.90 mm (0.031–0.035 in)',
rows: [
{ brand: 'ACDelco', part: '41-130', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: '41-130', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified by name in four Camaro books\' parts tables: the 3.6L V6 takes <b>ACDelco 41-130 / GM 12646780</b>, gap <b>0.80–0.90 mm (0.031–0.035 in)</b> per the books\' Engine Specifications. Gaps are factory preset — the 2022 book warns against re-gapping. <b>Trap:</b> three Camaro engines, three different plugs and three different gaps; a "Camaro spark plug" listing without the ACDelco number is not verified for this engine. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Camaro', engine: '6.2L', y0: 2016, y1: 2024,
title: 'Spark Plugs — 2016–2024 Chevrolet Camaro SS (6.2L V8 LT1 — ACDelco 41-114, Iridium)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-114 — GM 12622441, iridium — gap 0.95–1.10 mm (0.037–0.043 in)',
rows: [
{ brand: 'ACDelco', part: '41-114 (ONE plug — buy 8)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00DU255AU?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: '41-114', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified by name in four Camaro books\' parts tables: the LT1 takes <b>ACDelco 41-114 / GM 12622441</b> — the same plug the GM trucks use — with the widest gap of the Camaro range, <b>0.95–1.10 mm (0.037–0.043 in)</b>. Eight plugs. Gaps are factory preset; the 2022 book warns that re-gapping can damage the plug. Do not fit the turbo four\'s 41-125 or the V6\'s 41-130 in this engine. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Camaro', y0: 2016, y1: 2024,
title: 'Coolant / Antifreeze — 2016–2024 Chevrolet Camaro (DEX-COOL 50/50; Capacities by Engine in Note)',
oemBrand: 'ACDelco spec', oemPart: 'DEX-COOL 50/50 — system: 2.0L 9.0 qt / 3.6L 10.7–14.5 qt / 6.2L 12.3–13.9 qt (see note)',
rows: [
{ brand: 'ACDelco', part: 'DEX-COOL Coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'DEX-COOL Coolant', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — every Camaro book checked specifies a <b>50/50 mixture of clean, drinkable water and DEX-COOL coolant only</b>. System capacities from the 2019/2022 books: <b>2.0L turbo 9.0 qt (8.5 L) without auxiliary cooler; 3.6L V6 10.7 qt (10.1 L) with engine oil cooler / 14.5 qt (13.7 L) with auxiliary cooler (2022 book also prints a 10.1 qt base line); 6.2L V8 12.3 qt (11.6 L) without auxiliary cooler / 13.9 qt (13.2 L) with</b>. <b>Drift disclosed:</b> the 2017 book prints slightly different totals for the same engines (2.0L 9.3/10.84 qt, V6 10.74/14.5 qt, V8 11.84/13.96 qt) — capacities are system totals either way; fill to the surge-tank marks and recheck after a heat cycle. Never mix green conventional coolant into DEX-COOL. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Chevrolet', model: 'Camaro', y0: 2016, y1: 2024,
title: 'Brake Fluid — 2016–2024 Chevrolet Camaro (DOT 3 Early Books → DOT 4 Later Books, Split in Note)',
oemBrand: 'GM spec', oemPart: 'DOT 3 Hydraulic Brake Fluid (2017 book GM 19299818; 2019 book GM 19353126) → DOT 4 Hydraulic Brake Fluid (2022 + 2023 books)',
rows: [
{ brand: 'ACDelco', part: 'Brake fluid DOT 3 / DOT 4 (year split — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'Brake fluid DOT 3 / DOT 4 (year split — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry with the split stated plainly: the 2017 Camaro book lists <b>DOT 3 Hydraulic Brake Fluid, GM 19299818</b> and the 2019 book lists the same DOT 3 under a new bottle number, <b>GM 19353126</b>; the <b>2022 and 2023 books specify DOT 4 Hydraulic Brake Fluid</b> (no bottle number printed). The change year between the 2019 and 2022 books was not located — the 2020/2021 books were not read — so <b>check your own car\'s book or reservoir cap before buying</b>. Use only fresh fluid from a sealed container. Never substitute DOT 5 (silicone). No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Chevrolet', model: 'Camaro', y0: 2016, y1: 2024,
title: 'Transmission Fluid — 2016–2024 Chevrolet Camaro (8AT DEXRON-HP / 10AT DEXRON ULV / 6MT by Engine)',
oemBrand: 'ACDelco spec', oemPart: '8-speed auto: DEXRON-HP — 10-speed auto: DEXRON ULV (GM 19352619) — manual L4/V6: DEXRON-VI — manual V8: GM 88861800',
rows: [
{ brand: 'ACDelco', part: 'Transmission Fluid (type by gearbox — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'Transmission Fluid (type by gearbox — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — four gearboxes, four fluids, all from the books\' Recommended Fluids tables. <b>8-speed automatic: DEXRON-HP</b> (the 2017 book adds GM 19300536). <b>10-speed automatic: DEXRON ULV</b> (2019 book: GM 19352619; the 2017 book lists no 10-speed — it arrived later in the run). <b>6-speed manual, 2.0L/3.6L cars: DEXRON-VI automatic transmission fluid</b> — yes, the manual box is specified an ATF. <b>6-speed manual, V8 cars: Manual Transmission Fluid GM 88861800</b>. The manual-gearbox names come from the 2017 + 2019 books; the 2022/2023 books replace those rows with "See your dealer," disclosed here rather than hidden. <b>Never swap DEXRON-HP and DEXRON ULV between the two automatics.</b> No verified specific listing yet — grey rows.'
},
{
partId: 'differential-fluid', make: 'Chevrolet', model: 'Camaro', y0: 2016, y1: 2019,
title: 'Differential (Rear Axle) Fluid — 2016–2019 Chevrolet Camaro (Dexron LS / non-LSD by Drivetrain)',
oemBrand: 'GM spec', oemPart: 'L4/V6 auto: Dexron non-LSD Gear Oil GM 88863089, 0.53 qt — L4/V6 manual + V8: Dexron LS Gear Oil GM 88862624, 1.2 qt',
rows: [
{ brand: 'ACDelco', part: 'Rear axle gear oil (type by drivetrain — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'Rear axle gear oil (type by drivetrain — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, verified word-for-word in the 2017 and 2019 Camaro books: <b>2.0L/3.6L cars with the automatic take Dexron non-LSD Gear Oil, GM 88863089, at 0.53 qt (0.5 L); 2.0L/3.6L cars with the manual and all V8 cars take Dexron LS Gear Oil, GM 88862624, at 1.2 qt (1.1 L)</b> — the limited-slip additive is built into the LS oil, and the two oils are not interchangeable. <b>Scope note:</b> the 2022/2023 books defer the rear axle to the dealer, so this entry is scoped to the years the books actually name the fluids. <b>eLSD warning:</b> SS 1LE and ZL1 cars carry an electronic limited-slip unit with its own fluid story in the High Performance supplement — those figures are held in this catalog (see the research file); do not service an eLSD car off this entry. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Chevrolet', model: 'Camaro', y0: 2016, y1: 2024,
title: 'Wheel Nuts — 2016–2024 Chevrolet Camaro (Torque 140 lb-ft / 190 N·m)',
oemBrand: 'GM spec', oemPart: 'Wheel nut torque 140 lb-ft (190 N·m)',
rows: [
{ brand: 'GM (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, cross-checked across FOUR manual years — the capacities tables of the <b>2017, 2019, 2022 and 2023 Camaro manuals all print wheel nut torque 190 N·m (140 lb-ft)</b>, no split anywhere in the run and notably higher than the 100 lb-ft of smaller GM cars — do not carry a Sonic/Cruze figure onto this car. The nut thread size and hex are NOT printed in these manuals, so they are not claimed here — match the nuts on the car before ordering replacements. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Chevrolet', model: 'Camaro', engine: '6.2L', y0: 2016, y1: 2024,
title: 'Tires — 2016–2024 Chevrolet Camaro SS (245/40ZR20 Front / 275/35ZR20 Rear; Placard Governs)',
oemBrand: 'GM spec', oemPart: 'SS: 245/40ZR20 (95Y) front / 275/35ZR20 (98Y) rear — high-speed cold pressure 280 kPa (41 psi); normal pressures on the tire placard',
rows: [
{ brand: 'GM spec', part: 'Tire (size + pressure — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Tire (size + pressure — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry on exactly the basis the books give — no more: the Camaro manuals print <b>no trim-level size/pressure table</b> and send you to the car\'s Tire and Loading Information label for sizes and normal cold pressures. What the books DO name is the SS fitment — <b>245/40ZR20 front and 275/35ZR20 rear</b> high-performance summer tires (low-profile sections, 2019 + 2020 books) — and the High Speed Operation table\'s cold pressure for those sizes, <b>280 kPa (41 psi)</b> (2021 book), to be returned to placard pressure when high-speed driving ends. Summer-compound warning from the books: these tires can crack below −7 °C (20 °F). Other trims\' sizes are held to the placard — retailer trim tables were not printed as verified. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Chevrolet', model: 'Camaro', y0: 2016, y1: 2024,
title: 'Key Fob (RKE Transmitter) Battery — 2016–2024 Chevrolet Camaro (CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2032 (3V lithium coin) or equivalent',
rows: [
{ brand: 'CR2032', part: 'CR2032 coin cell', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'CR2032', part: 'CR2032 coin cell', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified at both ends of the run: the 2019 Camaro book\'s transmitter-battery section says <b>replace with a CR2032 or equivalent battery</b>, and the 2022 book repeats the same CR2032 instruction. A swap does not unpair the transmitter. No verified specific listing yet — grey rows.'
},
{
partId: 'washer-fluid', make: 'Chevrolet', model: 'Camaro', y0: 2016, y1: 2024,
title: 'Windshield Washer Fluid — 2016–2024 Chevrolet Camaro (Fill As Required)',
oemBrand: 'GM spec', oemPart: 'Automotive windshield washer fluid meeting regional freeze protection requirements',
rows: [
{ brand: 'GM spec', part: 'Washer fluid (fill as required)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Washer fluid (fill as required)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — one wording across the run: the Recommended Fluids tables (2017 book through the 2023 book) specify <b>automotive windshield washer fluid that meets regional freeze protection requirements</b>. <b>No reservoir capacity is printed in these books, so none is claimed.</b> Never put engine coolant in the washer reservoir. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Chevrolet', model: 'Camaro', y0: 2016, y1: 2024,
title: 'A/C Refrigerant — 2016–2024 Chevrolet Camaro (Type + Charge HELD, Label Governs)',
oemBrand: 'GM spec', oemPart: 'Refrigerant type and charge HELD — see the refrigerant label under the hood',
rows: [
{ brand: 'GM spec', part: 'A/C refrigerant (spec held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'A/C refrigerant (spec held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no refrigerant type or charge is printed here, on purpose:</b> every Camaro book checked (2017, 2019, 2022, 2023) defers both in its capacities section — <b>"For the air conditioning system refrigerant type and charge amount, see the refrigerant label under the hood"</b> — and no book read names R-134a or R-1234yf for this car, so no changeover year is claimed either way. <b>Read the label under YOUR car\'s hood before any A/C service</b> — it, not a chart, governs. A/C charging is weighed, licensed work. Grey rows are placeholders only.'
},
{
partId: 'serpentine-belt', make: 'Chevrolet', model: 'Camaro', y0: 2016, y1: 2024,
title: 'Serpentine (Accessory Drive) Belt — 2016–2024 Chevrolet Camaro (HELD: No Part Number in the Owner Books)',
oemBrand: 'GM spec', oemPart: 'Belt part number HELD — manuals print routing diagrams only',
rows: [
{ brand: 'GM spec', part: 'Accessory drive belt (spec held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Accessory drive belt (spec held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no belt part number is printed in any Camaro owner manual checked</b> (the 2019 book\'s Technical Data prints Engine Drive Belt Routing diagrams — separate diagrams for the 2.0L LTG, 3.6L LGX and 6.2L LT1 — but no number). Belt length and routing differ by engine, so match the belt on the car or an OEM catalog number before ordering — never a generic "Camaro belt." Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Chevrolet', model: 'Camaro', y0: 2016, y1: 2018,
title: 'Car Battery (12V) — 2016–2018 Chevrolet Camaro (Group 48 AGM — ACDelco 48AGM, GM Bulletin Verified)',
oemBrand: 'ACDelco (OEM)', oemPart: 'Group 48 (H6) AGM — OEM GM 23423787 (700 CCA); ACDelco replacement 48AGM (GM 88864541, 760 CCA)',
rows: [
{ brand: 'ACDelco', part: '48AGM', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: '48AGM', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified by a GM source naming this car: <b>GM Bulletin 15-06-03-002J</b> (and the matching GM TechLink battery table) lists the <b>Camaro, all engines (L4, V6 & V8), 2016–2018</b> at <b>OEM GM 23423787, 700 CCA, with the ACDelco replacement 48AGM (service GM 88864541, 760 CCA) — an AGM battery, BCI Group 48 (H6)</b>. The battery lives in the trunk; it must be an AGM and vented as the original. <b>Scope note:</b> the entry is held to the bulletin\'s years — ACDelco application lists continue the 48AGM onto later Camaros, but that later-year coverage was seen only in retailer application data this pass, so it is flagged here, not printed as verified scope. No verified specific listing yet — grey rows.'
}
], [5128,5129,5130,5131,5132,5133,5134,5135,5136,5137,5138,5139,5140,5141,5142,5143,5144,5145,5146,5147,5148,5149,5150,5151]);
