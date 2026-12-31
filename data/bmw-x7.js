RPF_REGISTER("bmw|x7", [
// Batch 122 (BMW X7 G07 xDrive40i standard four 2019-2022; Mercedes-Benz S-Class W222 facelift 2018-2020 — S450 M276 + S560 M176 engine-scoped oil/plugs, S450 air, chassis-wide cabin; S560 air HELD, no primary source names its OE number; every number verified for the X7 / S-Class BY NAME in maker catalog + dealer-catalog-grade data (research batch122-research-x7.md / batch122-research-sclass.md); NO verified Amazon ASIN and NO verified eBay item for any part in this batch — every row honestly grey under the verified-listing-only rule, logged in demand-gaps.md) merged 2026-12-04, DEPLOY PENDING.
// Batch 170 (BMW X7 xDrive40i G07 SUPERSEDE of Batch 122's four X7 entries — same partIds replaced in place, cabin extended to 2024, LCI air + coolant + brake fluid added; research batch170-research-x7.md: the X7's LCI came MY2023, a year BEFORE the X5/X6, so pre-LCI scopes end 2022 and the held window is 2023-2024; oil gains the live MANN Amazon row B07FBVHG3Z reused from the X5/X6 entries; every other row grey nolisting) built 2026-12-06.
{
partId: 'oil-filter', make: 'BMW', model: 'X7', y0: 2019, y1: 2022,
title: 'Oil Filter — 2019–2022 BMW X7 xDrive40i (G07, 3.0L Turbo, B58)',
oemBrand: 'BMW (OEM)', oemPart: '11428583898',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 6022 z', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07FBVHG3Z?tag=redemptionm06-20' },
{ brand: 'MANN-FILTER', part: 'HU 6022 z', price: '—', where: 'eBay', nolisting: true },
{ brand: 'BMW (OEM)', part: '11428583898', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 1146 D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'WIX', part: 'WL7575', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE kit — BMW <b>11428583898</b>, verified FOR THE X7 xDrive40i BY NAME: BMW ETK-derived fitment data lists <b>G07 | X7 40iX | B58C | 2018–2022</b> for this cartridge — the pre-LCI car only. The same cartridge is also carried under BMW <b>11427826799</b> (and the later 11425B4C845) — one element, successive OE numbers. Maker crosses: <b>MANN HU 6022 z</b> (Amazon row reuses the verified listing already carried in this catalog for this exact filter — first pick), <b>MAHLE OX 1146 D</b>, <b>WIX WL7575</b>. <b>Traps:</b> the B48 cartridge 11428575211 / HU 6014/1 z does NOT fit the B58, and 11428092620 / HU 6032 z is the S58 filter. <b>2023–2024 LCI held:</b> no maker source names the 375 hp LCI car for this filter — check by VIN.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: 'X7', y0: 2019, y1: 2022,
title: 'Engine Air Filter — 2019–2022 BMW X7 xDrive40i (G07, 3.0L Turbo, B58)',
oemBrand: 'BMW (OEM)', oemPart: '13718577171',
rows: [
{ brand: 'BMW (OEM)', part: '13718577171', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '13718577171', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 28 038', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LX 4625', price: '—', where: 'eBay', nolisting: true },
{ brand: 'WIX', part: 'WA9895', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter (273 × 219 × 59 mm, with pre-filter) — BMW <b>13718577171</b>, verified FOR THE X7 xDrive40i BY NAME: a MANN listing names the X7 G07 explicitly for the <b>C 28 038</b> cross, and Dinan\'s maker fitment for its cross lists the X5/X6/X7 40i with this OEM number. Maker crosses: <b>MANN C 28 038</b>, <b>MAHLE LX 4625</b>, <b>WIX WA9895</b>. <b>Conflict disclosed:</b> some X7 catalog data groups the taller sedan element chain (13718577170 → 13718691835, MANN C 28 037) with this car, while the X5/X6 data treats that element as a different, taller part — the two chains are NOT merged here; order by the number on your old filter if they differ. <b>Traps:</b> 13718581691 is the X3/X4 M40i element, and 13718613250/251 are the V8 xDrive50i/M50i left/right pair. The 2023 LCI car takes a different filter again — see the 2023–2024 entry.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: 'X7', y0: 2023, y1: 2024,
title: 'Engine Air Filter — 2023–2024 BMW X7 xDrive40i LCI (G07, 3.0L Turbo, B58)',
oemBrand: 'BMW (OEM)', oemPart: '13715A24FB2',
rows: [
{ brand: 'BMW (OEM)', part: '13715A24FB2', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '13715A24FB2', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter — BMW <b>13715A24FB2</b>, verified FOR THE LCI X7 xDrive40i BY NAME: BMW ETK fitment data lists <b>X7 | G07N | 40iX | B58N | 2022–2027</b> (production years) for this element — the X7 facelift came for MODEL YEAR 2023, a year before the X5/X6 LCI, so this entry starts at 2023. The LCI car does NOT take the pre-LCI 13718577171 — the airbox changed with the facelift. <b>Maker cross held:</b> no MANN/MAHLE/WIX cross for this number is verified yet, so only the BMW rows are shown — check by VIN if a boxed number disagrees.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: 'X7', y0: 2019, y1: 2024,
title: 'Cabin Air Filter — 2019–2024 BMW X7 xDrive40i (G07)',
oemBrand: 'BMW (OEM)', oemPart: '64115A1BDB6',
rows: [
{ brand: 'BMW (OEM)', part: '64115A1BDB6', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '64115A1BDB6', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 23 014-2', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cabin microfilter SET — BMW <b>64115A1BDB6</b> is a set of TWO activated-charcoal cartridges in the passenger footwell, verified FOR THE X7 BY NAME: MANN\'s official FreciousPlus overview names the X7 (G07) directly for the <b>CUK 23 014-2</b> set, and BMW ETK fitment runs a single row <b>X7 40iX (B58C/B58N) 2018–2027</b> under this set — spanning both generations, so the whole 2019–2024 scope is covered, facelift included. Maker cross: <b>MANN CUK 23 014-2</b> (the -2 is the two-piece set; FP 23 014-2 is the premium biofunctional version). Cars built from 03/2021 may carry the nanoparticle variant 64115A29D99 in the same fitment family — same housing, check by VIN if your car lists it. <b>Traps:</b> 64119382886 is the X3/X4/3 Series set and does NOT fit the G07, and the previous F15 set 64119248294 does not fit either.'
},
{
partId: 'spark-plugs', make: 'BMW', model: 'X7', y0: 2019, y1: 2022,
title: 'Spark Plugs — 2019–2022 BMW X7 xDrive40i (G07, 3.0L Turbo, B58)',
oemBrand: 'BMW (OEM)', oemPart: '12122455258',
rows: [
{ brand: 'NGK', part: 'SILZKGR8E8S (96206)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKGR8E8S (96206)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'BMW (OEM)', part: '12122455258', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Iridium plugs, set of 6 — BMW <b>12122455258</b> (also 12125A4EF60) = NGK <b>SILZKGR8E8S</b> (stock <b>96206</b>), verified FOR THE X7 xDrive40i BY NAME: B58 plug fitment data compiled from NGK/BMW listing data names the <b>G05/G06/G07 40i</b> for this plug, and DENSO\'s official OE cross pairs this BMW number with the NGK type; the 96206 SUPERSEDES the earlier NGK 95248 (SILZKGR8C8S) — a supersession, not a year split. The G07 was TU-generation from its first 2019 cars — there is no Gen-1 year in this model. <b>Trap:</b> NGK 94201 / BMW 12120040551 is the Gen-1 B58 plug for the F-chassis cars — it is WRONG for every G07, 2019 included. <b>2023–2024 LCI held:</b> the LCI car is a newer B58 generation and no primary source names its plug for this car — check by VIN.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: 'X7', y0: 2019, y1: 2024,
title: 'Coolant / Antifreeze — 2019–2024 BMW X7 xDrive40i (G07, B58)',
oemBrand: 'BMW (OEM)', oemPart: '83192468442',
rows: [
{ brand: 'BMW (OEM)', part: '83192468442 (HT-12 Green, 1 gal)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83192468442 (HT-12 Green, 1 gal)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Zerex (Valvoline)', part: 'HT-12 Green', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec: <b>BMW LC-18 — Frostox HT-12, GREEN</b> (Si-OAT), mixed <b>1:1</b> with water. HT-12 has been BMW\'s factory fill since January 2018 — the G07 launched after the changeover, so every X7, pre-LCI and LCI alike, is an HT-12 car, and BMW service literature names <b>Valvoline HT-12 Coolant Green</b> (the Zerex HT-12) among the antifreezes released by name. US 1-gallon canister <b>83192468442</b>. <b>Rule:</b> HT-12 may go into a car filled with blue G48, but <b>G48 blue (82141467704) must NOT be added to an HT-12-filled car</b> — blue is not headlined here.'
},
{
partId: 'brake-fluid', make: 'BMW', model: 'X7', y0: 2019, y1: 2024,
title: 'Brake Fluid (DOT 4 LV) — 2019–2024 BMW X7 xDrive40i (G07)',
oemBrand: 'BMW (OEM)', oemPart: '83132405977',
rows: [
{ brand: 'BMW (OEM)', part: '83132405977', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83132405977', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Pentosin', part: 'DOT 4 LV', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec: <b>DOT 4 LV</b> (low-viscosity DOT 4, ISO 4925 Class 6) — brake fluid is a Condition Based Service item on the G07 (both the pre-LCI and the 2024 LCI owner\'s manuals carry brake-fluid service as a scheduled item), and BMW AG\'s own part table identifies <b>83132405977</b> as the 1-litre DOT 4 LV bottle (ISO 4925 Class 6), the specified fluid for this DSC generation. Maker cross: <b>Pentosin DOT 4 LV</b>. <b>Traps:</b> ordinary non-LV DOT 4 is not the specified fluid for this car\'s DSC/ABS hydraulics, and silicone DOT 5 is never approved by BMW.'
},
// Batch 824: BMW X7 2025 — built 2026-12-12.
{
partId: 'engine-specs', make: 'BMW', model: 'X7', engine: '3.0L Turbo (B58)', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 BMW X7 xDrive40i (3.0L Turbo I6, B58, 2,998 cm3, 375 hp, 398 lb-ft)',
oemBrand: 'BMW spec', oemPart: '3.0L TwinPower Turbo inline-6 (B58), 2,998 cm3, 375 hp, 398 lb-ft, 48V mild hybrid',
rows: [
{ brand: 'BMW spec', part: '3.0L turbo inline-6 engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '3.0L turbo inline-6 engine (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BMW dealer specification tables for the 2025 car, read this run: <b>3.0-liter BMW TwinPower Turbo inline 6-cylinder, 375 hp @ 5200-6250 rpm, 398 lb-ft @ 1850-5000 rpm, 0-60 mph in 5.6 seconds, 48V mild hybrid system, 8-speed automatic, xDrive</b>; displacement <b>2,998 cm3</b> per the 2025 specification data read this run. The 2025 Owner\'s Manual itself (mirror read, pp.410-412) prints the car\'s dimensions (203.6 in long, 122.2 in wheelbase) and weights but no engine table, so the output figures stand on the BMW-channel spec tables named in the batch header, not on the book. This is the LCI B58 — the same 375 hp tune the facelift introduced for 2023. Grey rows.'
},
{
partId: 'engine-specs', make: 'BMW', model: 'X7', engine: '4.4L V8 (S68)', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 BMW X7 M60i (4.4L Twin-Turbo V8, S68, 4,395 cm3, 523 hp, 553 lb-ft)',
oemBrand: 'BMW spec', oemPart: '4.4L M TwinPower Turbo V8 (S68), 4,395 cm3, 523 hp, 553 lb-ft, 48V mild hybrid',
rows: [
{ brand: 'BMW spec', part: '4.4L twin-turbo V8 engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '4.4L twin-turbo V8 engine (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BMW dealer specification tables for the 2025 car, read this run: <b>4.4-liter BMW M TwinPower Turbo V-8, 523 hp @ 5500-6000 rpm, 553 lb-ft @ 1800-4600 rpm, 0-60 mph in 4.5 seconds, 48V mild hybrid technology, 8-speed automatic, xDrive</b>; displacement <b>4,395 cm3</b>. The engine is the S68 — the same engine family carried in this catalog\'s X7 M60i entries. The 2025 book prints no engine table (see the xDrive40i engine entry), so these figures stand on the BMW-channel spec tables named in the batch header. <b>Trap:</b> the M60i is a separate picker model (\'X7 M60i\') elsewhere in this catalog for its service parts — this entry sits under model X7 per this depth build\'s convention, and the engine field is what separates it. Grey rows.'
},
{
partId: 'engine-specs', make: 'BMW', model: 'X7', engine: '4.4L V8 (ALPINA Bi-Turbo)', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 BMW ALPINA XB7 (4.4L Bi-Turbo V8, 4,395 cm3, 631 hp, 590 lb-ft)',
oemBrand: 'BMW ALPINA spec', oemPart: '4.4L ALPINA Bi-Turbo V8, 4,395 cm3, 631 hp, 590 lb-ft, 48V mild hybrid',
rows: [
{ brand: 'BMW ALPINA spec', part: '4.4L ALPINA Bi-Turbo V8 engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW ALPINA spec', part: '4.4L ALPINA Bi-Turbo V8 engine (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BMW dealer specification table for the 2025 car, read this run: <b>4.4L BMW ALPINA Bi-Turbo V8, 631 hp @ 5600-6500 rpm, 590 lb-ft @ 1800-5600 rpm, 8-speed automatic, xDrive</b>, 0-60 mph in 3.9-4.0 seconds per the 2025 spec data read this run. <b>Conflict disclosed:</b> one BMW dealer research page read this run prints 640 lb-ft for this engine against the 590 lb-ft in the dealer spec table and the wider 2025 consensus (KBB and the US spec tables) — 590 lb-ft is headlined and the 640 figure is treated as that page\'s error, not averaged in. The XB7 is ALPINA\'s tuned version of the 4.4L V8, NOT the M60i engine with a badge — service parts are ordered by VIN and no M60i part number in this batch is asserted for the XB7. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: 'X7', engine: '3.0L Turbo (B58)', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 BMW X7 xDrive40i (BMW Longlife-01 FE / Longlife-22 FE++ — Capacity HELD, Grade on Engine-Compartment Sign)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-01 FE or Longlife-22 FE++ — viscosity grade on the engine-compartment sign, capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'Longlife-01 FE / Longlife-22 FE++ motor oil (grade per engine-compartment sign)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Longlife-01 FE / Longlife-22 FE++ motor oil (grade per engine-compartment sign)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.385, read first-hand this run (mirror — see batch header): for topping up, <b>the following oil specification applies — Gasoline engine: BMW Longlife-01 FE, BMW Longlife-22 FE++</b>; if neither is available, up to 1 US quart of API SL / SM / SN oil may be added (p.385), and <b>the suitable viscosity grade is indicated on a sign in the engine compartment</b> — the 2025 book prints NO viscosity list and NO oil capacity, so both stay off this headline: fill and top up by the electronic oil-level measurement (pp.382-384), never to a printed litre figure. <b>CHANGE FLAGGED:</b> the 2024 book listed Longlife-17 FE+ alongside these two; the 2025 book does not — do not carry a 2024 oil answer onto this car. No oil additives (p.384). Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: 'X7', engine: '4.4L V8 (S68)', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 BMW X7 M60i (BMW Longlife-01 FE ONLY — Longlife-22 FE++ NOT Suitable for the 60i, Capacity HELD)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-01 FE — Longlife-22 FE++ expressly NOT suitable for the 60i gasoline engine, capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'Longlife-01 FE motor oil (grade per engine-compartment sign)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Longlife-01 FE motor oil (grade per engine-compartment sign)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.385, read first-hand this run (mirror — see batch header): the book\'s top-up list is Longlife-01 FE and Longlife-22 FE++, and it states in the same section <b>the BMW Longlife-22 FE++ oil specification is not suitable for the 60i gasoline engine</b> — so for the M60i the book-supported fill is <b>Longlife-01 FE</b>, full stop. The XB7 is not the 60i in the book\'s wording and its oil is ordered by VIN through ALPINA/BMW channels; no XB7 oil spec is asserted here. As on the six-cylinder car, the 2025 book prints no viscosity list (grade on the engine-compartment sign) and no capacity — fill by the electronic measurement. <b>Trap:</b> a 0W-12 LL-22 FE++ oil bought for a 40i must never go into the M60i on the strength of the shared book page. Grey rows.'
},
{
partId: 'oil-filter', make: 'BMW', model: 'X7', engine: '3.0L Turbo (B58)', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 BMW X7 xDrive40i (LCI B58 Cartridge — Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Cartridge — LCI filter number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Oil filter cartridge (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter cartridge (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly, exactly as the live catalog already held it:</b> the pre-LCI cartridge BMW <b>11428583898</b> (MANN HU 6022 z) is verified in this catalog FOR THE X7 xDrive40i BY NAME only through 2022 (live 2019-2022 oil-filter entry, whose ETK fitment runs 2018-2022 and which states the 2023-2024 LCI filter is held because no maker source names the 375 hp LCI car for it). The 2025 car is that same LCI car, the 2025 book prints no filter number, and no source read this run names a cartridge for the 2025 LCI car — so <b>11428583898 is NOT carried forward to 2025</b> and no number is published. Order by VIN and match the number on the cartridge removed. Grey rows.'
},
{
partId: 'oil-filter', make: 'BMW', model: 'X7', engine: '4.4L V8 (S68)', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 BMW X7 M60i (S68 Cartridge, BMW 11425A33C43)',
oemBrand: 'BMW (OEM)', oemPart: '11425A33C43',
rows: [
{ brand: 'BMW (OEM)', part: '11425A33C43', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '11425A33C43', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cartridge element — BMW <b>11425A33C43</b>. Disclosure: the number stands on this catalog\'s earlier X7-BY-NAME verification (live X7 M60i 2023-2024 oil-filter entry: ETK-derived catalog data lists the X7 M60iX S68T for this cartridge, with maker crosses MANN HU 8007 z and MAHLE OX 353/7D verified there); the 2025 book read this run confirms the oil service item but prints no filter number, and the 2025 M60i is the unchanged LCI S68 car. <b>Traps:</b> 11425A33C42 is the N63 M50i number — cross lists lump the two and the ETK data separates them; the B58 cartridge does NOT fit the V8. Not asserted for the ALPINA XB7 — order the XB7 filter by VIN. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: 'X7', engine: '3.0L Turbo (B58)', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 BMW X7 xDrive40i LCI (BMW 13715A24FB2)',
oemBrand: 'BMW (OEM)', oemPart: '13715A24FB2',
rows: [
{ brand: 'BMW (OEM)', part: '13715A24FB2', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '13715A24FB2', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter — BMW <b>13715A24FB2</b>. Disclosure: the number stands on this catalog\'s earlier X7-BY-NAME verification (live 2023-2024 LCI engine-air-filter entry: BMW ETK fitment data lists <b>X7 | G07N | 40iX | B58N | 2022-2027</b> production years for this element — a fitment range that on its face includes the 2025 car); the 2025 book read this run prints no element number. <b>Trap:</b> the pre-LCI element 13718577171 does NOT fit the LCI airbox — the facelift changed it. No maker cross was verified for this number in the earlier pass, so none is printed here either. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: 'X7', engine: '4.4L V8 (S68)', y0: 2025, y1: 2025,
title: 'Engine Air Filters (Pair) — 2025 BMW X7 M60i (BMW 13718091495 + 13718091496)',
oemBrand: 'BMW (OEM)', oemPart: '13718091495 (cyl 1-4) + 13718091496 (cyl 5-8)',
rows: [
{ brand: 'BMW (OEM)', part: '13718091495 + 13718091496 (Pair)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '13718091495 + 13718091496 (Pair)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'TWO different elements, one per bank — <b>13718091495 (cyl 1-4)</b> and <b>13718091496 (cyl 5-8)</b>; order both. Disclosure: the numbers stand on this catalog\'s earlier X7-BY-NAME verification (live X7 M60i 2023-2024 engine-air-filter entry: ETK-derived catalog data, G07N M60iX rows); the 2025 book prints no element numbers and no maker cross was verified for the pair, so none is printed. <b>Traps:</b> the B58 car\'s single element does NOT fit, the N63 pair 13718613250/251 does not carry over, and 13719845089/090 seen in some listings are intake silencers, not filter elements. Not asserted for the ALPINA XB7. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 BMW X7 (Activated-Charcoal Set of 2, BMW 64115A1BDB6)',
oemBrand: 'BMW (OEM)', oemPart: '64115A1BDB6 (set of 2)',
rows: [
{ brand: 'BMW (OEM)', part: '64115A1BDB6 (Set of 2)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '64115A1BDB6 (Set of 2)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cabin microfilter SET of TWO activated-charcoal cartridges — BMW <b>64115A1BDB6</b> (maker cross MANN CUK 23 014-2, verified in the live entry). Disclosure: the number stands on this catalog\'s earlier X7-BY-NAME verification (live 2019-2024 cabin entry: MANN\'s FreciousPlus overview names the X7 G07 for the CUK 23 014-2 set, and BMW ETK fitment runs a single row <b>X7 40iX (B58C/B58N) 2018-2027</b> under this set — spanning the 2025 car on its face — and the live X7 M60i entry carries the same set across the range); the 2025 book confirms the interior filter as a service item but prints no number. Cars built from 03/2021 may carry the nanoparticle variant 64115A29D99 in the same housing — check by VIN. <b>Trap:</b> single-filter listings for older BMWs do NOT fit — this car takes the 2-piece set. Grey rows.'
},
{
partId: 'spark-plugs', make: 'BMW', model: 'X7', engine: '3.0L Turbo (B58)', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 BMW X7 xDrive40i (LCI B58, Set of 6 — Plug Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Set of 6 — LCI plug number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Spark plug set of 6 (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plug set of 6 (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly, exactly as the live catalog already held it:</b> the pre-LCI plug BMW <b>12122455258</b> (NGK SILZKGR8E8S / 96206) is verified in this catalog FOR THE X7 xDrive40i BY NAME only through 2022, and the live 2019-2022 plug entry states the LCI car is a newer B58 generation whose plug no primary source names for this car. The 2025 car is that LCI car, the 2025 book prints no plug number, and no source read this run names one — so <b>12122455258 is NOT carried forward to 2025</b>. Set of 6. Order by VIN and match the number on a plug removed from the car. Grey rows.'
},
{
partId: 'spark-plugs', make: 'BMW', model: 'X7', engine: '4.4L V8 (S68)', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 BMW X7 M60i (S68, Set of 8, BMW 12120057704)',
oemBrand: 'BMW (OEM)', oemPart: '12120057704 (set of 8)',
rows: [
{ brand: 'BMW (OEM)', part: '12120057704', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '12120057704', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Plugs, set of <b>8</b> — BMW <b>12120057704</b>. Disclosure: the number stands on this catalog\'s earlier X7-BY-NAME verification (live X7 M60i 2023-2024 spark-plug entry: ETK-derived data lists the X7 M60iX S68T from 2022-08 production for this plug, DENSO SXB24LCF-D6 is DENSO\'s official OE cross there, and BMW SIB 62 02 25 puts the correct S68 change interval at about 40,000 miles); the 2025 book prints no plug number. No NGK designation was verified for this plug, so no NGK row is printed. <b>Trap:</b> the B58 car\'s NGK 96206 plugs do NOT fit the S68. Not asserted for the ALPINA XB7 — order by VIN. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Coolant / Antifreeze — 2025 BMW X7 (BMW LC-18 / HT-12 Green, 50:50 — Canister 83192468442)',
oemBrand: 'BMW (OEM)', oemPart: '83192468442 (LC-18 / HT-12 Green concentrate, 1 gal)',
rows: [
{ brand: 'BMW (OEM)', part: '83192468442 (HT-12 Green, 1 gal)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83192468442 (HT-12 Green, 1 gal)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.385, read first-hand this run (mirror — see batch header): <b>the vehicle manufacturer recommends using coolant with the BMW LC-18 specification; do not mix coolant additives of different colors; use a 50:50 mixing ratio of water to coolant additive</b> — and p.386 puts the level at the max mark in the reservoir filler neck, checked cold. The LC-18 fill for this car is the green HT-12: the canister number <b>83192468442</b> and the HT-12 identification stand on this catalog\'s earlier X7-BY-NAME verification (live 2019-2024 coolant entry: BMW LC-18 — Frostox HT-12, GREEN, US 1-gallon canister 83192468442, Valvoline/Zerex HT-12 named in BMW service literature); the 2025 book confirms the LC-18 spec itself. <b>Rule, unchanged:</b> blue G48 (82141467704) must NOT be added to an HT-12-filled car. <b>Held:</b> total system capacity — the book prints none, so none is published. Grey rows.'
},
{
partId: 'brake-fluid', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 BMW X7 (DOT 4 LV, BMW 83132405977)',
oemBrand: 'BMW (OEM)', oemPart: '83132405977 (DOT 4 LV, 1 L)',
rows: [
{ brand: 'BMW (OEM)', part: '83132405977', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83132405977', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec: <b>DOT 4 LV</b> (low-viscosity DOT 4, ISO 4925 Class 6), bottle BMW <b>83132405977</b> (current use-number 83135A82511 per the live X7 M60i entry). Disclosure: the 2025 book read this run does NOT print a brake-fluid grade — what it verifies is brake fluid as a Condition Based Service item on this car; the grade and bottle stand on this catalog\'s earlier X7 verification (live 2019-2024 brake-fluid entry: BMW AG\'s own part table identifies 83132405977 as the 1-litre DOT 4 LV bottle for this DSC generation; maker cross Pentosin DOT 4 LV, carried in the live entries). <b>Traps:</b> plain non-LV DOT 4 is not the specified fluid for this car\'s DSC/ABS hydraulics, and silicone DOT 5 is never acceptable. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Transmission Fluid — 2025 BMW X7 (8-Speed Steptronic — Fluid Spec and Capacity HELD)',
oemBrand: 'BMW spec', oemPart: '8-speed Steptronic automatic — ATF specification and capacity HELD, service by VIN',
rows: [
{ brand: 'BMW spec', part: 'Transmission fluid (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Transmission fluid (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> every 2025 X7 uses the <b>8-speed Steptronic automatic</b> (2025 spec tables read this run), but the 2025 Owner\'s Manual read this run prints NO transmission fluid specification, bottle number or capacity, and no BMW primary source read this run names one for the 2025 car — so none is published rather than borrowed from an earlier G07 book or a fluid maker\'s chart. BMW treats this gearbox fill as a service-data item: fluid, fill quantity and procedure come from BMW service data by VIN. Never substitute a generic multi-vehicle ATF on the strength of a retailer fitment line. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Transfer Case Fluid — 2025 BMW X7 xDrive — HELD (2025 Book Prints No Transfer Case Fluid)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the 2025 Owner\'s Manual read first-hand this run prints no transfer case (xDrive) fluid type, bottle number or capacity — its fluid sections cover fuel, engine oil, coolant and washer fluid only. No fluid is headlined rather than borrowed from an earlier-car book or a retailer chart. The transfer case is a real service item on this AWD car, so the slot is kept HELD until a BMW primary source for the 2025 car is read; service by VIN in the meantime. Grey rows are placeholders only.'
},
{
partId: 'differential-fluid', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Differential Fluid — 2025 BMW X7 (Front / Rear Axle Drives) — HELD (No 2025 Primary Source)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> neither the 2025 book read this run nor any BMW primary source read this run prints a front or rear axle-drive fluid type, grade or capacity for the 2025 X7, and the M60i\'s M Sport differential is a different unit from the standard rear drive — one more reason no single axle fluid is asserted across the range. No fluid is headlined rather than guessed; service by VIN through BMW service data. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Front Brake Pads — 2025 BMW X7 — HELD (No Primary Number Verified for 2025)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no BMW primary source read this run — and no live entry in this catalog — pins a front pad set number to the 2025 X7, and front brakes split by trim and brake option on this car (the xDrive40i, M60i and XB7 do not share one front brake). The 2025 book covers the brake system as a service item only and prints no pad data. No number is headlined rather than guessed from a pad maker\'s application chart; measure the disc, read the caliper, and order by VIN. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 BMW X7 — HELD (No Primary Number Verified for 2025)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no BMW primary source read this run pins a rear pad set number to the 2025 X7. <b>Service note:</b> the rear calipers carry the electric parking brake — put them in service mode with a scan tool before pushing pistons back, never force them. Order by VIN and brake option; do not assume the M60i and xDrive40i rear sets interchange. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Front Brake Rotors — 2025 BMW X7 — HELD (No Primary Number Verified for 2025)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no BMW primary source read this run pins a front disc number or diameter to the 2025 X7, and the front discs split by trim/brake option. Measure the disc diameter and thickness on the car (the minimum thickness is stamped on the disc) and order by VIN — a disc bought off a generic application chart for the wrong brake option fits nothing. Priced each when ordered — rotors are replaced in pairs. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 BMW X7 — HELD (No Primary Number Verified for 2025)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no BMW primary source read this run pins a rear disc number or diameter to the 2025 X7. Measure before ordering and confirm by VIN and brake option; the electric parking brake acts on these calipers (see the rear pads entry). Priced each when ordered — replaced in pairs. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Fuel — 2025 BMW X7 (AKI 91 Recommended, M Performance AKI 93, Minimum AKI 87, E10 Max — Tank 21.9 US gal / 83.0 L)',
oemBrand: 'BMW spec', oemPart: 'Premium unleaded AKI 91 (M Performance AKI 93), minimum AKI 87, max E10 — tank approx 21.9 US gal (83.0 L)',
rows: [
{ brand: 'BMW spec', part: 'Premium unleaded AKI 91 gasoline', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Premium unleaded AKI 91 gasoline', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, read first-hand this run (mirror — see batch header): p.382 — <b>Recommended gas quality: BMW recommends AKI 91; M Performance model: BMW recommends AKI 93. Minimum fuel grade: BMW recommends AKI 87</b>, with knocking possible at that minimum at high outside temperatures and no effect on engine life; p.381 — <b>fuels with a maximum ethanol content of 10%, i.e. E10, may be used</b>, the power and consumption specifications refer to operating with <b>RON 98 E10</b> fuel, fuels marked as containing metal must not be used, and leaded gasoline and metallic additives are prohibited; p.412 (Filling capacities) — <b>fuel tank approx 21.9 US gal / 83.0 liters</b> for the X7 range. Buy from Top Tier retailers per the book\'s recommendation. Grey rows.'
},
{
partId: 'tire', make: 'BMW', model: 'X7', engine: '3.0L Turbo (B58)', y0: 2025, y1: 2025,
title: 'Tires — 2025 BMW X7 xDrive40i (Book Tables pp.349-351: 285/45R21 35/41 psi, 255/55R20 38/45, Staggered 22 in 36/44, 23 in 36/44)',
oemBrand: 'BMW spec', oemPart: '285/45 R21, 255/55 R20, staggered 275/40 R22 + 315/35 R22, staggered HL 275/35 R23 + HL 315/30 R23 — pressures in companion',
rows: [
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual tire pressure tables, read first-hand this run (mirror — see batch header), cold tires, speeds up to 100 mph/160 km/h (pp.349-350): <b>285/45 R 21 113 H XL — 35 psi front / 41 psi rear; 255/55 R 20 110 H XL M+S — 38 / 45 psi; staggered 22 in — front 275/40 R 22 107 Y XL 36 psi, rear 315/35 R 22 111 Y XL 44 psi; staggered 23 in — front HL 275/35 R 23 108 Y XL 36 psi, rear HL 315/30 R 23 111 Y XL 44 psi</b> (the 22 in M+S winter fitment carries the same sizes and pressures). For speeds over 100 mph the same tables (p.351) raise every fitment — e.g. the 21 in goes to 42 / 49 psi — so use the table matching your speed, and the tire pressure label on the driver\'s door pillar carries the same specifications. <b>Trap:</b> the 22 in and 23 in fitments are STAGGERED — front and rear do not interchange and four identical tires are the wrong buy. Grey rows.'
},
{
partId: 'tire', make: 'BMW', model: 'X7', engine: '4.4L V8 (S68)', y0: 2025, y1: 2025,
title: 'Tires — 2025 BMW X7 M60i (Book Tables pp.350-351: 285/45R21 35/41 psi, 255/55R20 38/45, Staggered 22 in 36/44, 23 in 36/44)',
oemBrand: 'BMW spec', oemPart: '285/45 R21, 255/55 R20, staggered 275/40 R22 + 315/35 R22, staggered HL 275/35 R23 + HL 315/30 R23 — pressures in companion',
rows: [
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The 2025 book prints a SEPARATE M60i table (pp.350-351, read first-hand this run, mirror — see batch header) and its cold-tire values up to 100 mph/160 km/h are the same as the xDrive40i table: <b>285/45 R 21 — 35 psi front / 41 psi rear; 255/55 R 20 M+S — 38 / 45 psi; staggered 22 in 275/40 front 36 psi / 315/35 rear 44 psi; staggered 23 in HL 275/35 front 36 psi / HL 315/30 rear 44 psi</b>, rising to 42 / 49 psi territory in the over-100-mph table. The tables are printed per model in the book, so this entry is kept separate rather than merged — and the door-pillar label on the actual car governs. The ALPINA XB7\'s fitments are NOT in these tables — XB7 tire sizes and pressures come from the car\'s label and ALPINA documentation, and none is asserted here. Grey rows.'
},
{
partId: 'spare-tire', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Spare Tire / Emergency Wheel — 2025 BMW X7 (T 155/80 R 19 114 M, 60 psi, Max 50 mph)',
oemBrand: 'BMW spec', oemPart: 'Emergency wheel T 155/80 R 19 114 M at 4.2 bar / 60 psi, max 50 mph (80 km/h)',
rows: [
{ brand: 'BMW spec', part: 'Emergency wheel T 155/80 R 19', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Emergency wheel T 155/80 R 19', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual tire tables, read first-hand this run (mirror — see batch header), printed identically in both the xDrive40i and M60i tables (pp.350-351): <b>Emergency wheel T 155/80 R 19 114 M, pressure 4.2 bar / 60 psi, speed up to a max of 50 mph / 80 km/h</b>. The book also directs checking the emergency wheel\'s pressure regularly where equipped (p.349). Fitment is equipment-dependent — many 2025 cars carry the tire repair set instead (next entry) — so check what YOUR car actually carries before ordering a wheel. Temporary use only. Grey rows.'
},
{
partId: 'tire-mobility-kit', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Tire Repair Set — 2025 BMW X7 (Sealant Bottle + Compressor, Book p.358 — Kit Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Tire repair set (sealant + compressor) — kit part number held',
rows: [
{ brand: 'BMW spec', part: 'Tire repair set', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire repair set', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.358, read first-hand this run (mirror — see batch header): the <b>tire repair set</b> temporarily seals minor tire damage so driving can continue — sealant bottle and compressor, stored under the cargo area floor, at the side of the cargo area, or behind a side trim panel depending on equipment; the set may be insufficient if the damage measures more than approx 0.16 in / 4 mm, and foreign objects that have penetrated the tire are not removed unless visibly protruding. <b>Held:</b> the BMW kit number — the book prints none, so none is published; check the sealant bottle\'s expiry date whenever the set is checked and replace an expired or used bottle by VIN. Grey rows.'
},
{
partId: 'lug-nuts', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Wheel Bolts — 2025 BMW X7 (Bolts, Not Nuts; 140 Nm / 101 lb-ft Crosswise, Book p.374)',
oemBrand: 'BMW spec', oemPart: 'Wheel bolts — tighten crosswise to 140 Nm (101 lb-ft) per the 2025 book',
rows: [
{ brand: 'BMW spec', part: 'Wheel bolts (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel bolts (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, read first-hand this run (mirror — see batch header): the X7 fastens its wheels with <b>lug bolts</b>, and p.374 states for the lug bolt lock <b>the tightening torque is 101 lbs ft / 140 Nm</b>, tightened crosswise and checked with a calibrated torque wrench (the wheel-change section, pp.372-374; the book also warns to use only a lug wrench, never an impact wrench, on the wheel lock bolt). <b>Error flagged:</b> one secondary torque table read this run misprints this figure as 140 lb-ft / 190 Nm — that is a unit swap and must not be used; the book\'s 140 Nm / 101 lb-ft governs. The OE bolt part number is not printed in the book and stays held — order by VIN. Grey rows.'
},
{
partId: 'wheel-rim', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Wheels / Rims — 2025 BMW X7 (20-23 in per Book Tire Tables; 5x112, 66.6 mm Bore — Wheel Part Numbers HELD)',
oemBrand: 'BMW spec', oemPart: '20, 21, 22 and 23 in wheels per the book tire tables — 5x112 bolt pattern, wheel numbers held',
rows: [
{ brand: 'BMW spec', part: 'Wheel (by VIN / style on the car)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel (by VIN / style on the car)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The 2025 book\'s tire tables (pp.349-351, read first-hand this run) approve <b>20 in, 21 in, 22 in and 23 in</b> fitments for this car, staggered at 22 in and 23 in — so front and rear wheels differ in width on those fitments and a set of four identical wheels is the wrong buy. The G07 hub data carried in the fitment sources read this run is <b>5x112 bolt pattern, 66.6 mm center bore, M14x1.25 wheel bolts</b> (secondary fitment data, disclosed as such — the book itself prints the bolt torque, p.374, but not the pattern). <b>Held:</b> BMW wheel style/part numbers — none is printed in the book or verified for 2025 this run; order by VIN and match the style and size on the car. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'TPMS — 2025 BMW X7 (Tire Pressure Monitor With Wheel Sensors — Sensor Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Direct Tire Pressure Monitor — sensor part number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, read first-hand this run (mirror — see batch header): the car\'s <b>Tire Pressure Monitor</b> displays the current and reference pressure for each mounted tire on the control display (pp.348-349), corrected pressures are applied automatically, and a TPM reset is required for tires that cannot be found in the display\'s pressure values — a direct, sensor-based system, not an ABS-inferred one. <b>Held:</b> the wheel sensor\'s BMW part number — the book prints none and no primary source read this run names one for the 2025 car, so no universal-sensor number is published on resemblance. Order by VIN; a sensor swap is finished with the TPM reset procedure in the book. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: '12V Battery — 2025 BMW X7 (Maintenance-Free, Registration Required — Size and Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Maintenance-free 12V battery, register after replacement — case size / Ah HELD',
rows: [
{ brand: 'BMW spec', part: '12V battery (match the old label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '12V battery (match the old label)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, read first-hand this run (mirror — see batch header): p.392 — <b>the battery is maintenance-free</b>, and only vehicle batteries recommended by the vehicle manufacturer may be used; p.393 — after a battery change the manufacturer recommends <b>registering the battery to the vehicle</b> (registration restores all comfort features without limitation), and charging is only via the jump-start terminals in the engine compartment, with the hood open on Mild Hybrid cars. <b>Held:</b> the book prints NO case size, Ah or cold-cranking figure and no battery part number, so none is published — match the group size and rating on the label of the battery fitted, and register the replacement. <b>Separate part, same pages:</b> the 48V Mild Hybrid battery sits under a cover in the engine compartment on the front passenger side and the book states plainly <b>do not exchange or work on the battery for the Mild Hybrid technology</b> (p.394) — it is not this entry and not a service part. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Key Fob Battery — 2025 BMW X7 (CR2032 3V, Positive Side DOWN — Book p.74)',
oemBrand: 'BMW spec', oemPart: 'CR2032 3V',
rows: [
{ brand: 'BMW spec', part: 'CR2032 3V coin battery', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'CR2032 3V coin battery', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.74, read first-hand this run (mirror — see batch header): <b>insert a CR2032 3V battery with the positive side facing down</b> — the book\'s own words, and the orientation is the trap: positive DOWN in this key, the reverse of most fobs. The book\'s general rule stands alongside it: always replace the discharged battery with one of the same voltage, the same size and the same specification. This confirms the cell type carried in this catalog\'s other G-chassis BMW key entries, here verified in the 2025 X7 book itself. Grey rows.'
},
{
partId: 'wiper-blades', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Wiper Blades — 2025 BMW X7 (Front Pair + Rear, Book Procedure pp.391-392 — Sizes and Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Front and rear wiper blades — blade sizes and part number HELD, match the blades fitted',
rows: [
{ brand: 'BMW spec', part: 'Wiper blades (match the blades fitted)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wiper blades (match the blades fitted)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, read first-hand this run (mirror — see batch header): p.391 gives the front-blade procedure (fold-out position, press the button, turn the blade slightly clockwise and pull it forward and out; the new blade must snap in audibly) and p.392 the rear blade (it engages in the middle of the wiper arm). <b>Held honestly:</b> the book prints NO blade lengths and NO part number, and no maker source read this run ties a blade set to the 2025 X7 by name — so no size is published rather than borrowed from the G05 X5 or an earlier G07 listing. Measure the blades fitted before ordering. Grey rows.'
},
{
partId: 'washer-fluid', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Windshield Washer Fluid — 2025 BMW X7 (Tap Water + Washer Concentrate, One Tank — Book p.386)',
oemBrand: 'BMW spec', oemPart: 'Windshield washer concentrate mixed with tap water — reservoir capacity not printed in the book',
rows: [
{ brand: 'BMW spec', part: 'Windshield washer fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Windshield washer fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.386, read first-hand this run (mirror — see batch header): <b>all spray nozzles are supplied from one tank; use a mixture of tap water and windshield washer concentrate</b> (a concentrate with antifreeze where winter protection is wanted, per the book\'s washer section). <b>Held:</b> the reservoir capacity — the 2025 book prints none, so none is published; fill to the neck. Never engine coolant in this tank. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 BMW X7 — HELD / NEEDS CONFIRMATION (Read the Underhood Label)',
oemBrand: 'BMW spec', oemPart: 'HELD — refrigerant type and charge NEED CONFIRMATION from the underhood label',
rows: [
{ brand: 'BMW spec', part: 'HELD — see underhood refrigerant label', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD — see underhood refrigerant label', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly — NEEDS CONFIRMATION:</b> the 2025 Owner\'s Manual read first-hand this run prints no refrigerant type and no charge amount in the sections read, and no BMW primary source read this run states one for the 2025 X7 — so neither is published here rather than asserted from the model line\'s general practice. The underhood refrigerant label on YOUR car states both the type and the charge and governs over any general guide: match it exactly, and never charge one refrigerant type into a system built for another. A/C service is certified-technician work. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Headlights / Exterior Lights — 2025 BMW X7 (All LED, Book p.392 — No Replaceable Bulb)',
oemBrand: 'BMW spec', oemPart: 'LED headlights and lights — no replaceable bulb, assembly by VIN',
rows: [
{ brand: 'BMW spec', part: 'LED headlight assembly (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'LED headlight assembly (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.392, read first-hand this run (mirror — see batch header): <b>all headlights and lights are designed using LED technology at least</b>, and in the event of a malfunction the manufacturer recommends having the work performed by an authorized or qualified service center — there is <b>no replaceable bulb</b> to order for this car. The same page notes the inside of the headlight glass can fog in cool or humid weather and clears with the lights on; persistent water droplets mean the headlight needs checking, not a bulb. Do not order a halogen or HID capsule for this car on the strength of a generic bulb guide. Assembly numbers stay held, order by VIN. Grey rows.'
},
{
partId: 'fuses-relays', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Fuses — 2025 BMW X7 (No Table in the Book — Layout at fusecard.bmw.com, Book p.394)',
oemBrand: 'BMW spec', oemPart: 'Fuse layout online only (fusecard.bmw.com) — never substitute a different color or amperage',
rows: [
{ brand: 'BMW spec', part: 'Fuse (rating per fusecard.bmw.com layout)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Fuse (rating per fusecard.bmw.com layout)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.394, read first-hand this run (mirror — see batch header): <b>the fuses are located at different places in the vehicle, and information on the fuse layout and the positions of the fuse boxes is available on the Internet: fusecard.bmw.com</b> — the book prints NO fuse table, so no fuse assignment or rating is published here. The book\'s warning governs every replacement: <b>never attempt to repair a blown fuse, and do not replace a nonworking fuse with a substitute of another color or amperage rating</b> — incorrect or repaired fuses can overload electrical lines and cause a fire. Pull the layout for your VIN before pulling a fuse. Grey rows.'
},
{
partId: 'drive-belt', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Drive Belt — 2025 BMW X7 (Ribbed Accessory Belt, All Engines — Belt Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Ribbed accessory drive belt — belt part number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Drive belt (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Drive belt (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no belt part number is printed for the 2025 car.</b> All three 2025 engines drive their accessories with a ribbed belt, but routing and length follow the engine (B58 six, S68 V8, ALPINA V8 are three different front-end layouts), the 2025 book prints no belt data, and no maker or BMW source read this run ties a belt number to the 2025 X7 by name — so none is published. Order by VIN and engine, and compare the new belt\'s length and rib count against the belt removed before fitting. Timing is by chain on these engines — there is no timing belt on this car. Grey rows.'
},
// Batch 1011: BMW X7 2026 first layer — built 2026-12-14.
{
partId: 'engine-specs', make: 'BMW', model: 'X7', engine: '3.0L Turbo (B58)', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 BMW X7 xDrive40i (3.0L Turbo I6, B58, 2,998 cm3, 375 hp, 398 lb-ft)',
oemBrand: 'BMW spec', oemPart: '3.0L TwinPower Turbo inline-6 (B58), 2,998 cm3, 375 hp, 398 lb-ft, 48V mild hybrid',
rows: [
{ brand: 'BMW spec', part: '3.0L TwinPower Turbo inline-6 (B58), 2,998 cm3, 375 hp, 398 lb-ft, 48V mild hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '3.0L TwinPower Turbo inline-6 (B58), 2,998 cm3, 375 hp, 398 lb-ft, 48V mild hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Canada (bmw.ca) BMW X7 (G07) technical data page, read first-hand this run: <b>gasoline 48 Volt mild-hybrid, 375 hp, 398 lb-ft, 8-speed automatic, all-wheel drive, 6 cylinders, 2,998 cm3 displacement, tank capacity 83 L</b>; length 5,172 mm, wheelbase 3,105 mm. bmwusa.com All BMW Models page, read first-hand this run lists the <b>2026 X7 xDrive40i, 3.0-liter BMW TwinPower Turbo inline 6-cylinder, xDrive, starting MSRP $87,500</b> — the 2026 car and this powertrain are confirmed by BMW itself. Same output tune as the 2025 LCI car in this catalog, but these figures were read on BMW pages this run, not carried. Grey rows, reference entry.'
},
{
partId: 'engine-specs', make: 'BMW', model: 'X7', engine: '4.4L V8 (S68)', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 BMW X7 M60i (4.4L Twin-Turbo V8, S68, 4,395 cm3, 523 hp, 553 lb-ft)',
oemBrand: 'BMW spec', oemPart: '4.4L M TwinPower Turbo V8 (S68), 4,395 cm3, 523 hp, 553 lb-ft, 48V mild hybrid',
rows: [
{ brand: 'BMW spec', part: '4.4L M TwinPower Turbo V8 (S68), 4,395 cm3, 523 hp, 553 lb-ft, 48V mild hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '4.4L M TwinPower Turbo V8 (S68), 4,395 cm3, 523 hp, 553 lb-ft, 48V mild hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Canada (bmw.ca) BMW X7 (G07) technical data page, read first-hand this run: <b>gasoline 48 Volt mild-hybrid, 523 hp, 553 lb-ft, 8-speed automatic, all-wheel drive, 8 cylinders, 4,395 cm3, tank 83 L</b>. bmwusa.com All BMW Models page, read first-hand this run lists the 2026 X7 M60i alongside the xDrive40i. <b>Trap:</b> the M60i is a separate picker model (\'X7 M60i\') elsewhere in this catalog for its service parts — this entry sits under model X7 per this depth build\'s convention, and the engine field is what separates it. Grey rows, reference entry.'
},
{
partId: 'engine-specs', make: 'BMW', model: 'X7', engine: '4.4L V8 (ALPINA Bi-Turbo)', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 BMW ALPINA XB7 (4.4L Bi-Turbo V8, 4,395 cm3, 631 hp, 590 lb-ft)',
oemBrand: 'BMW ALPINA spec', oemPart: '4.4L ALPINA Bi-Turbo V8, 4,395 cm3, 631 hp, 590 lb-ft, 48V mild hybrid',
rows: [
{ brand: 'BMW ALPINA spec', part: '4.4L ALPINA Bi-Turbo V8, 4,395 cm3, 631 hp, 590 lb-ft, 48V mild hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW ALPINA spec', part: '4.4L ALPINA Bi-Turbo V8, 4,395 cm3, 631 hp, 590 lb-ft, 48V mild hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Authorized BMW dealer factory build record for a 2026 ALPINA XB7 (BMW and MINI of San Francisco, bmwsf.com, read first-hand this run): <b>4.4L ALPINA Bi-Turbo V8 with 48-volt mild-hybrid system, 631 hp and 590 lb-ft, SAE net 631 @ 5600 rpm, torque 590 @ 1800 rpm, 8-speed ALPINA Switch-Tronic automatic, xDrive</b>. <b>Conflict fenced:</b> a magazine figure of 640 lb-ft for the XB7 circulates — it is NOT used; the BMW-channel figure is 590 lb-ft, matching this catalog\'s 2025 XB7 entry. A limited 2026 XB7 Manufaktur edition also exists; it changes trim, not the engine figures. Grey rows, reference entry.'
},
{
partId: 'engine-oil', make: 'BMW', model: 'X7', engine: '3.0L Turbo (B58)', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 BMW X7 xDrive40i (2026 Approval and Capacity HELD)',
oemBrand: 'BMW spec', oemPart: 'Engine oil (by VIN) — 2026 approval and capacity HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Engine oil (by VIN) — 2026 approval and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine oil (by VIN) — 2026 approval and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints this for the 2026 car, and the 2026 Owner\'s Manual was not publicly accessible this run (BMW manuals are served by VIN / the My BMW app; only the 2019 G07 book surfaced in search and was NOT used). Carried context, pointed at and NOT stretched: this catalog\'s 2025 xDrive40i entry carries <b>BMW Longlife-01 FE or Longlife-22 FE++</b>, viscosity grade read off the engine-compartment sign, capacity held even for 2025. A secondary oil database quoting a 2026 viscosity and capacity was surfaced in search and was NOT used as verification — it admits its own filter figure is the 2025 one. Read the sign on the actual car and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'engine-oil', make: 'BMW', model: 'X7', engine: '4.4L V8 (S68)', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 BMW X7 M60i (2026 Approval and Capacity HELD)',
oemBrand: 'BMW spec', oemPart: 'Engine oil (by VIN) — 2026 approval and capacity HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Engine oil (by VIN) — 2026 approval and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine oil (by VIN) — 2026 approval and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints this for the 2026 car, and the 2026 Owner\'s Manual was not publicly accessible this run (BMW manuals are served by VIN / the My BMW app; only the 2019 G07 book surfaced in search and was NOT used). Carried context, pointed at and NOT stretched: this catalog\'s 2025 M60i entry carries <b>BMW Longlife-01 FE</b> and warns <b>Longlife-22 FE++ is expressly NOT suitable for the 60i gasoline engine</b> — that warning is why no oil is headlined for 2026 until a 2026 BMW source is read. Capacity was held even for 2025. Confirm approval and fill by VIN and the engine-compartment sign. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'BMW', model: 'X7', engine: '3.0L Turbo (B58)', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 BMW X7 xDrive40i (2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Oil filter cartridge (each, by VIN) — 2026 number HELD',
rows: [
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints this for the 2026 car, and the 2026 Owner\'s Manual was not publicly accessible this run (BMW manuals are served by VIN / the My BMW app; only the 2019 G07 book surfaced in search and was NOT used), so no 2026 filter number is printed. Carried context: this catalog held the LCI B58 filter number at the 2025 scope too and orders it by VIN — a secondary database number for this engine was NOT used, as that source itself flags the figure as the 2025 one. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'BMW', model: 'X7', engine: '4.4L V8 (S68)', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 BMW X7 M60i (2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Oil filter (each, by VIN) — 2026 number HELD',
rows: [
{ brand: 'BMW spec', part: 'Oil filter (each, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter (each, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 number is printed. This catalog verifies BMW <b>11425A33C43</b> at the <b>2025</b> scope for the S68 — that scope is pointed at, not stretched to 2026: confirm the 2026 number by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: 'X7', engine: '3.0L Turbo (B58)', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 BMW X7 xDrive40i (2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Engine air filter (each, by VIN) — 2026 number HELD',
rows: [
{ brand: 'BMW spec', part: 'Engine air filter (each, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine air filter (each, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 number is printed. This catalog verifies BMW <b>13715A24FB2</b> at the <b>2025</b> scope for the B58 — pointed at, not stretched: confirm by VIN or by matching the element removed. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: 'X7', engine: '4.4L V8 (S68)', y0: 2026, y1: 2026,
title: 'Engine Air Filters — 2026 BMW X7 M60i (Pair; 2026 Numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Engine air filters (pair, by VIN) — 2026 numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Engine air filters (pair, by VIN) — 2026 numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine air filters (pair, by VIN) — 2026 numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 numbers are printed. This catalog verifies BMW <b>13718091495 (cyl 1-4) + 13718091496 (cyl 5-8)</b> at the <b>2025</b> scope — the V8 takes <b>two different elements, one per bank</b>, never two of the same. Those scopes are pointed at, not stretched: confirm both by VIN. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 BMW X7 (Set of 2; 2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Cabin air filter (set of 2, by VIN) — 2026 number HELD',
rows: [
{ brand: 'BMW spec', part: 'Cabin air filter (set of 2, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Cabin air filter (set of 2, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 number is printed. This catalog verifies BMW <b>64115A1BDB6 (set of 2)</b> at the <b>2025</b> scope — pointed at, not stretched: confirm by VIN. Job quantity is the <b>set of 2</b>, never a single element headline. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'BMW', model: 'X7', engine: '3.0L Turbo (B58)', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 BMW X7 xDrive40i (Set of 6; 2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Spark plugs, set of 6 — 2026 number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Spark plugs, set of 6 — 2026 number HELD, order by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plugs, set of 6 — 2026 number HELD, order by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 plug number is printed — this catalog held the LCI B58 plug number at the 2025 scope as well. Job quantity <b>set of 6</b>, never a single headline. Confirm by VIN. Counterfeit iridium plugs are judged on seller and listing evidence, never price alone. Grey rows.'
},
{
partId: 'spark-plugs', make: 'BMW', model: 'X7', engine: '4.4L V8 (S68)', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 BMW X7 M60i (Set of 8; 2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Spark plugs, set of 8 — 2026 number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Spark plugs, set of 8 — 2026 number HELD, order by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plugs, set of 8 — 2026 number HELD, order by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 number is printed. This catalog verifies BMW <b>12120057704</b> at the <b>2025</b> scope for the S68 — pointed at, not stretched: confirm by VIN. Job quantity <b>set of 8</b>. Counterfeit iridium plugs are judged on seller and listing evidence, never price alone. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Coolant — 2026 BMW X7 (2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Engine coolant (each bottle, by VIN) — 2026 number HELD',
rows: [
{ brand: 'BMW spec', part: 'Engine coolant (each bottle, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine coolant (each bottle, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 coolant number is printed. This catalog verifies BMW <b>83192468442 (LC-18 / HT-12 Green concentrate, 1 gal)</b> at the <b>2025</b> scope — pointed at, not stretched: buy by the BMW LC-18 / HT-12 spec and confirm by VIN; never mix a different-colour universal coolant on a colour guess. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 BMW X7 (2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Brake fluid (each bottle, by VIN) — 2026 number HELD',
rows: [
{ brand: 'BMW spec', part: 'Brake fluid (each bottle, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Brake fluid (each bottle, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 number is printed. This catalog verifies BMW <b>83132405977 (DOT 4 LV, 1 L)</b> at the <b>2025</b> scope — pointed at, not stretched: buy by the <b>DOT 4 LV</b> (low-viscosity) spec, not plain DOT 4, and confirm by VIN. Only new fluid from a sealed container. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 BMW X7 (8-Speed Automatic; Spec and Capacity HELD)',
oemBrand: 'BMW spec', oemPart: '8-speed Steptronic automatic — ATF specification and capacity HELD, service by VIN',
rows: [
{ brand: 'BMW spec', part: '8-speed Steptronic automatic — ATF specification and capacity HELD, service by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '8-speed Steptronic automatic — ATF specification and capacity HELD, service by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified hardware (BMW Canada (bmw.ca) BMW X7 (G07) technical data page, read first-hand this run): every 2026 X7 powertrain read this run is an <b>8-speed automatic with all-wheel drive</b>. <b>HELD:</b> the ATF specification and capacity — held at the 2025 scope in this catalog as well, and no BMW primary source read this run prints this for the 2026 car, and the 2026 Owner\'s Manual was not publicly accessible this run (BMW manuals are served by VIN / the My BMW app; only the 2019 G07 book surfaced in search and was NOT used). BMW treats this as a service-by-VIN item; do not buy fluid on a generic 8-speed label. Grey rows are placeholders only.'
},
{
partId: 'transfer-case-fluid', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Transfer Case Fluid — 2026 BMW X7 xDrive (2026 Grade and Capacity HELD)',
oemBrand: 'BMW spec', oemPart: 'xDrive transfer case fluid — grade and capacity HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'xDrive transfer case fluid — grade and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'xDrive transfer case fluid — grade and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> held at the 2025 scope in this catalog and held again for 2026 — no BMW primary source read this run prints this for the 2026 car, and the 2026 Owner\'s Manual was not publicly accessible this run (BMW manuals are served by VIN / the My BMW app; only the 2019 G07 book surfaced in search and was NOT used). Every 2026 X7 is xDrive all-wheel drive (BMW Canada (bmw.ca) BMW X7 (G07) technical data page, read first-hand this run), so the transfer case exists on every car; its fluid grade and capacity are confirmed by VIN before anything is bought. Grey rows are placeholders only.'
},
{
partId: 'differential-fluid', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Differential Fluid — 2026 BMW X7 (2026 Grade and Capacity HELD)',
oemBrand: 'BMW spec', oemPart: 'Differential fluid — grade and capacity HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Differential fluid — grade and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Differential fluid — grade and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> held at the 2025 scope in this catalog and held again for 2026 — no BMW primary source read this run prints this for the 2026 car, and the 2026 Owner\'s Manual was not publicly accessible this run (BMW manuals are served by VIN / the My BMW app; only the 2019 G07 book surfaced in search and was NOT used). Front and rear differentials are not assumed to take the same fluid; the M60i\'s M Sport differential is a further split. Confirm each unit by VIN. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 BMW X7 (Axle Set; 2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Front pads (axle set, by VIN) — 2026 number HELD',
rows: [
{ brand: 'BMW spec', part: 'Front pads (axle set, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Front pads (axle set, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> held at the 2025 scope in this catalog and held again for 2026 — no BMW primary source read this run prints a pad number, and brake hardware splits by model and brake option (the M60i carries M Sport brakes), so nothing is borrowed from an earlier year or a retailer fitment badge. Identify the caliper on the actual car and confirm by VIN. Pads are replaced as an <b>axle set</b> with their wear sensor and hardware. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 BMW X7 (Axle Set; 2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Rear pads (axle set, by VIN) — 2026 number HELD',
rows: [
{ brand: 'BMW spec', part: 'Rear pads (axle set, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Rear pads (axle set, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> as on the front entry — held at the 2025 scope, held for 2026, confirm by VIN on the actual car. Rear calipers carry the electric parking brake: use the service procedure / scan tool before pushing pistons back, never force them. Job label <b>axle set</b>. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 BMW X7 (2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Front brake rotor (each / pair, by VIN) — 2026 number HELD',
rows: [
{ brand: 'BMW spec', part: 'Front brake rotor (each / pair, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Front brake rotor (each / pair, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> held at the 2025 scope in this catalog and held again for 2026 — no rotor diameter or number was primary-verified for the 2026 car this run, so neither is printed rather than carried from 2025. Measure the disc on the actual car (diameter and thickness) and confirm by VIN; rotors are replaced in <b>pairs</b>. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 BMW X7 (2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Rear brake rotor (each / pair, by VIN) — 2026 number HELD',
rows: [
{ brand: 'BMW spec', part: 'Rear brake rotor (each / pair, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Rear brake rotor (each / pair, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> as on the front entry — held at the 2025 scope, held for 2026. Measure the disc on the actual car and confirm by VIN; rotors are replaced in <b>pairs</b>, and the rear discs work with the electric parking brake calipers. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Fuel — 2026 BMW X7 (Tank 83 L Verified; 2026 Grade HELD)',
oemBrand: 'BMW spec', oemPart: 'Fuel tank 83 L (approx 21.9 US gal) verified; fuel grade HELD for 2026, see companion',
rows: [
{ brand: 'BMW spec', part: 'Fuel tank 83 L (approx 21.9 US gal) verified; fuel grade HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Fuel tank 83 L (approx 21.9 US gal) verified; fuel grade HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW Canada (bmw.ca) BMW X7 (G07) technical data page, read first-hand this run: <b>tank capacity 83 L</b> on every powertrain table read this run — the tank figure is verified for the current G07 car. <b>Grade HELD for 2026:</b> no 2026 BMW source read this run prints the fuel grade, so none is headlined. Carried context, pointed at and NOT stretched: this catalog\'s 2025 entry carries premium unleaded AKI 91 recommended (AKI 93 on M Performance), minimum AKI 87, max E10. Read the filler-flap label on the actual car. Grey rows.'
},
{
partId: 'tire', make: 'BMW', model: 'X7', engine: '3.0L Turbo (B58)', y0: 2026, y1: 2026,
title: 'Tires — 2026 BMW X7 xDrive40i (2026 Sizes HELD)',
oemBrand: 'BMW spec', oemPart: 'Tire (each, by size/trim) — 2026 sizes HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Tire (each, by size/trim) — 2026 sizes HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (each, by size/trim) — 2026 sizes HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints the 2026 tire table, so no size is headlined for 2026. Carried context, pointed at and NOT stretched: this catalog\'s 2025 entry carries 285/45 R21, 255/55 R20, staggered 275/40 R22 + 315/35 R22 and staggered HL 275/35 R23 + HL 315/30 R23 fitments. <b>Stagger trap:</b> on the staggered fitments the front and rear sizes differ — never order four of one size. Buy the size and load rating on the door-jamb placard of the car in hand; pressures come off that placard, checked cold. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'BMW', model: 'X7', engine: '4.4L V8 (S68)', y0: 2026, y1: 2026,
title: 'Tires — 2026 BMW X7 M60i (2026 Sizes HELD)',
oemBrand: 'BMW spec', oemPart: 'Tire (each, by size/trim) — 2026 sizes HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Tire (each, by size/trim) — 2026 sizes HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (each, by size/trim) — 2026 sizes HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> as on the xDrive40i entry — the 2026 tire table was not primary-verified this run, and the 2025 sizes in this catalog (285/45 R21, 255/55 R20, staggered 275/40 R22 + 315/35 R22, staggered HL 275/35 R23 + HL 315/30 R23) are pointed at, not stretched. The M60i\'s factory fitments run to the larger staggered sizes; read the door-jamb placard on the actual car for size, load rating and pressures. Grey rows are placeholders only.'
},
{
partId: 'spare-tire', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Spare Tire — 2026 BMW X7 (2026 Fitment HELD)',
oemBrand: 'BMW spec', oemPart: 'Spare tire — 2026 fitment HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Spare tire — 2026 fitment HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spare tire — 2026 fitment HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run confirms what spare, if any, a 2026 X7 carries, so none is headlined. Carried context, pointed at and NOT stretched: this catalog\'s 2025 entry carries an emergency wheel T 155/80 R 19 114 M at 4.2 bar / 60 psi, max 50 mph (80 km/h). Check what the actual car carries before ordering anything; a temporary spare is for temporary use only, at the restricted speed printed on it. Grey rows are placeholders only.'
},
{
partId: 'tire-mobility-kit', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Tire Mobility Kit — 2026 BMW X7 (2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Tire repair set (sealant + compressor) — 2026 kit number HELD',
rows: [
{ brand: 'BMW spec', part: 'Tire repair set (sealant + compressor) — 2026 kit number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire repair set (sealant + compressor) — 2026 kit number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 kit number is printed — the kit number was held at the 2025 scope in this catalog as well. Sealant and a compressor make a temporary repair to reach a tire shop, not a permanent fix; check the sealant bottle\'s expiry date whenever the spare area is checked, and replace an expired or used bottle by VIN. Grey rows are placeholders only.'
},
{
partId: 'lug-nuts', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Wheel Bolts — 2026 BMW X7 (2026 Torque HELD)',
oemBrand: 'BMW spec', oemPart: 'Wheel bolts (set, by VIN) — 2026 torque HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Wheel bolts (set, by VIN) — 2026 torque HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel bolts (set, by VIN) — 2026 torque HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 torque is printed. Carried context, pointed at and NOT stretched: this catalog\'s 2025 entry carries <b>wheel bolts tightened crosswise to 140 Nm (101 lb-ft) per the 2025 book</b> — this car uses bolts, not nuts on studs. Confirm the 2026 figure in the car\'s own manual before torquing, and re-check after the first miles. Grey rows are placeholders only.'
},
{
partId: 'wheel-rim', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Wheels — 2026 BMW X7 (2026 Numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Wheel (each, by size/VIN) — 2026 numbers HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Wheel (each, by size/VIN) — 2026 numbers HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel (each, by size/VIN) — 2026 numbers HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 wheel number is printed. Carried context, pointed at and NOT stretched: this catalog\'s 2025 entry carries 20, 21, 22 and 23 in wheels per the book tire tables on a 5x112 bolt pattern, wheel numbers held even then. Match diameter, width, offset and load rating to the wheel coming off the car and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'tpms-sensor', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'TPMS — 2026 BMW X7 (2026 Sensor Number HELD)',
oemBrand: 'BMW spec', oemPart: 'TPMS sensor (each, by VIN) — 2026 sensor number HELD',
rows: [
{ brand: 'BMW spec', part: 'TPMS sensor (each, by VIN) — 2026 sensor number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'TPMS sensor (each, by VIN) — 2026 sensor number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 sensor number is printed — held at the 2025 scope in this catalog as well, where the system is a direct Tire Pressure Monitor. Confirm the sensor by VIN before selling one, and reset / relearn the system after a sensor or rotation service per the car\'s manual. A persistent warning with correct placard pressures is a system diagnosis first. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: '12V Battery — 2026 BMW X7 (2026 Size and Rating HELD)',
oemBrand: 'BMW spec', oemPart: '12-volt battery (each, by label) — 2026 case size / Ah HELD',
rows: [
{ brand: 'BMW spec', part: '12-volt battery (each, by label) — 2026 case size / Ah HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '12-volt battery (each, by label) — 2026 case size / Ah HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 battery size or rating is printed — case size / Ah were held at the 2025 scope in this catalog as well. Carried context from that entry: the battery is maintenance-free and <b>must be registered to the car after replacement</b>. Match the fitted battery label, tray size and terminal layout and confirm by VIN. Note this car also carries a separate 48V mild-hybrid system (BMW Canada (bmw.ca) BMW X7 (G07) technical data page, read first-hand this run: 0.4 kWh battery capacity) — the 48V battery is not a 12V replacement part. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 BMW X7 (2026 Cell HELD)',
oemBrand: 'BMW spec', oemPart: 'Key fob battery (each) — 2026 cell HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Key fob battery (each) — 2026 cell HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Key fob battery (each) — 2026 cell HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 cell is printed. Carried context, pointed at and NOT stretched: this catalog\'s 2025 entry carries <b>CR2032 3V</b> for this key. Read the cell coming out of the actual fob before buying — a CR2032 bought on the 2025 figure alone is a guess for 2026. No reprogramming is needed after a battery change. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Wiper Blades — 2026 BMW X7 (2026 Sizes and Numbers HELD)',
oemBrand: 'BMW spec', oemPart: 'Wiper blades (front pair + rear, by VIN) — 2026 sizes and numbers HELD',
rows: [
{ brand: 'BMW spec', part: 'Wiper blades (front pair + rear, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wiper blades (front pair + rear, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> held at the 2025 scope in this catalog and held again for 2026 — no BMW primary source read this run prints blade sizes or numbers. Match the blades coming off the car (length per side and connector type); the two front sides are not assumed to be the same length. Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Washer Fluid — 2026 BMW X7 (Capacity Not Printed)',
oemBrand: 'BMW spec', oemPart: 'Windshield washer concentrate mixed with tap water — reservoir capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'Windshield washer concentrate mixed with tap water — reservoir capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Windshield washer concentrate mixed with tap water — reservoir capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry following this catalog\'s 2025 treatment: <b>windshield washer concentrate mixed with tap water</b>, rated for the temperatures the car will see — never plain water alone in freezing weather. <b>HELD:</b> the reservoir capacity was not printed in the 2025 book and no 2026 figure was primary-verified this run, so none is printed — fill to the neck. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 BMW X7 (Type and Charge on the Under-Hood Label — Read the Car)',
oemBrand: 'BMW spec', oemPart: 'Refrigerant type and quantity on the under-hood label — HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Refrigerant type and quantity on the under-hood label — HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Refrigerant type and quantity on the under-hood label — HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> this catalog held the refrigerant type and charge at the 2025 scope — <b>NEEDS CONFIRMATION from the underhood label</b> — and no 2026 BMW source read this run prints either, so neither is asserted here and no refrigerant type is headlined on inference from other BMW cars. Charge by weight from the label on the actual car, never by pressure alone. Pressurised system — certified technicians only. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Headlight Bulb — 2026 BMW X7 (LED — No Replaceable Bulb; Assembly by VIN)',
oemBrand: 'BMW spec', oemPart: 'LED headlights and lights — no replaceable bulb, assembly by VIN; 2026 number HELD',
rows: [
{ brand: 'BMW spec', part: 'LED headlights and lights — no replaceable bulb, assembly by VIN; 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'LED headlights and lights — no replaceable bulb, assembly by VIN; 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry following this catalog\'s 2025 treatment: the X7\'s headlights are <b>LED units with no replaceable bulb</b> — service is at the lamp-unit level, by side, confirmed by VIN. <b>HELD:</b> no 2026 assembly number was primary-verified this run. <b>Trap:</b> a halogen or HID bulb bought for an LED lamp fits nothing. Grey rows are placeholders only.'
},
{
partId: 'fuses-relays', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Fuses and Relays — 2026 BMW X7 (Layout by VIN; No Table Printed)',
oemBrand: 'BMW spec', oemPart: 'Fuse layout online only (fusecard.bmw.com) — never substitute a different color or amperage; 2026 layout by VIN',
rows: [
{ brand: 'BMW spec', part: 'Fuse layout online only (fusecard.bmw.com) — never substitute a different color or amperage; 2026 layout by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Fuse layout online only (fusecard.bmw.com) — never substitute a different color or amperage; 2026 layout by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry following this catalog\'s 2025 treatment: BMW publishes the fuse layout <b>online only at fusecard.bmw.com</b> for the specific car — no fuse table is printed here for 2026. The standing warning governs every replacement: <b>never attempt to repair a blown fuse, and do not replace a nonworking fuse with a substitute of another color or amperage rating</b> — incorrect or repaired fuses can overload electrical lines and cause a fire. Pull the layout for your VIN before pulling a fuse. Grey rows.'
},
{
partId: 'drive-belt', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Drive Belt — 2026 BMW X7 (Ribbed Accessory Belt; 2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Ribbed accessory drive belt — 2026 belt number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Ribbed accessory drive belt — 2026 belt number HELD, order by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Ribbed accessory drive belt — 2026 belt number HELD, order by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> held at the 2025 scope in this catalog and held again for 2026 — routing and length follow the engine (B58 six, S68 V8 and ALPINA V8 are three different front-end layouts) and no BMW source read this run ties a belt number to the 2026 X7. Order by VIN and engine, and compare the new belt\'s length and rib count against the belt removed before fitting. Timing is by chain on these engines — there is no timing belt on this car. Grey rows.'
},
{
partId: 'key-fob', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Remote Key — 2026 BMW X7 (2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Remote key (each, by VIN) — 2026 number HELD',
rows: [
{ brand: 'BMW spec', part: 'Remote key (each, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Remote key (each, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 remote key or transmitter number, so none is printed. A replacement remote is a programming / provisioning job, not just a part sale — confirm by VIN and budget the procedure. (The fob BATTERY is its own entry in this batch, held for 2026 with the 2025 CR2032 figure pointed at, not stretched.) Grey rows are placeholders only.'
},
{
partId: 'power-steering-fluid', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Power Steering Fluid — 2026 BMW X7 (Electric Power Steering — No Fluid, No Reservoir)',
oemBrand: 'BMW spec', oemPart: 'Electric power-assisted steering — no steering fluid to buy',
rows: [
{ brand: 'BMW spec', part: 'Electric power-assisted steering — no steering fluid to buy', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Electric power-assisted steering — no steering fluid to buy', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the honest answer to a steering-fluid lookup on this car, following this catalog\'s treatment of electric-steering cars: the G07 X7 steers electrically, so there is <b>no hydraulic steering fluid to check, top up or buy, no hydraulic pump and no reservoir</b>. No 2026 BMW source read this run lists a steering fluid for this car. Heavy steering or a steering warning is an electrical diagnosis, not a fluid top-up. Grey rows are placeholders only.'
},
{
partId: 'headlight-assembly', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Headlamp Assembly — 2026 BMW X7 (LED Unit, Each Side; 2026 Number HELD)',
oemBrand: 'BMW spec', oemPart: 'LED headlamp assembly (each side, by VIN) — 2026 number HELD',
rows: [
{ brand: 'BMW spec', part: 'LED headlamp assembly (each side, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'LED headlamp assembly (each side, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no BMW primary source read this run prints a 2026 lamp assembly number, so none is printed. Service is at the LED lamp-unit level, by side, confirmed by VIN (see also the headlight-bulb entry in this batch — there is no replaceable bulb). <b>Trap:</b> left and right units are not interchangeable, and trim / option level changes the unit. Grey rows are placeholders only.'
},
// Batch 1258: BMW X7 2024 omissions layer — built 2026-12-16.
{
partId: 'engine-specs', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '4.4L V8 (S68)',
title: 'Engine Specifications — 2024 BMW X7 M60i (4.4L Twin-Turbo V8, S68, 4,395 cm3, 523 hp, 553 lb-ft — EPA 2024: 18 MPG Combined (16 City / 21 Hwy), Verified For 2024)',
oemBrand: 'BMW spec', oemPart: 'EPA 2024: X7 M60i xDrive, 4.4 L, 8 cyl, Automatic (S8), Turbo, Premium Gasoline — 18 MPG combined (16 city / 21 hwy), 5.6 gal/100 mi, 394 miles total range, MSRP $108,700, 481 g/mi, 16.5 barrels/yr; 4.4L M TwinPower Turbo V8 (S68), 4,395 cm3, 523 hp, 553 lb-ft, 48V mild hybrid (BMW technical data; rpm ranges HELD, see companion)',
rows: [
{ brand: 'BMW spec', part: 'EPA 2024: X7 M60i xDrive, 4.4 L, 8 cyl, Automatic (S8), Turbo, Premium Gasoline — 18 MPG combined (16 city / 21 hwy), 5.6 gal/100 mi, 394 miles total range, MSRP $108,700, 481 g/mi, 16.5 barrels/yr; 4.4L M TwinPower Turbo V8 (S68), 4,395 cm3, 523 hp, 553 lb-ft, 48V mild hybrid (BMW technical data; rpm ranges HELD, see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'EPA 2024: X7 M60i xDrive, 4.4 L, 8 cyl, Automatic (S8), Turbo, Premium Gasoline — 18 MPG combined (16 city / 21 hwy), 5.6 gal/100 mi, 394 miles total range, MSRP $108,700, 481 g/mi, 16.5 barrels/yr; 4.4L M TwinPower Turbo V8 (S68), 4,395 cm3, 523 hp, 553 lb-ft, 48V mild hybrid (BMW technical data; rpm ranges HELD, see companion)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from primary sources read first-hand this run. <b>EPA FuelEconomy.gov certifies exactly ONE 2024 M60i configuration</b> (EPA id 46552, among exactly three 2024 X7 vehicles): <b>4.4 L, 8 cyl, Automatic (S8), Turbo, Premium Gasoline, all-wheel drive — 18 MPG combined (16 city / 21 hwy), 5.6 gal/100 mi, 394 miles total range, MSRP $108,700, 481 g/mi, 16.5 barrels/yr, tank 21.9 gal</b>. <b>BMW\'s own technical-data page</b> prints the power line for this car: <b>523 hp, 553 lb-ft, 4,395 cm3, gasoline 48V mild-hybrid, 8-speed automatic</b> — the S68. <b>HELD for 2024 — rpm ranges:</b> BMW\'s technical-data page as read prints no rpm range for the power or torque peaks, and no BMW primary 2024-specific range was read this run, so none is headlined (secondary tables print ranges — recorded as SECONDARY context only, not verification). <b>Year trap, disclosed:</b> the 2025 M60i EPA line reads 16 city / 20 hwy and 498 g/mi — the 2024 car is 16/21 and 481 g/mi; the two years\' EPA lines are NOT interchangeable even though the power line coincides. <b>Fences:</b> the ALPINA XB7 (EPA 2024: 17 combined (16/20), $149,400) is a separate variant on the same EPA table — no figure crosses; the xDrive40i is the six-cylinder car in its own entry below. EPA annual-cost figures move with fuel prices, so the MPG figures are the stable record. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '4.4L V8 (S68)',
title: 'Engine Oil — 2024 BMW X7 M60i (BMW Longlife-01 FE Or Longlife-17 FE+ — Longlife-22 FE++ NOT Suitable For The 60i; SAE 0W-20 Or 0W-30; Capacity HELD — Verified For 2024 From The 2024 Owner\'s Manual p.375)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-01 FE or Longlife-17 FE+ — Longlife-22 FE++ NOT suitable for the 60i gasoline engine; viscosity grades SAE 0W-20 or 0W-30 (SAE 0W-12 NOT suitable for the 60i), suitable grade on the sign in the engine compartment; capacity HELD (2024 owner\'s manual, part no. 01405A7B198 - II/23, p.375)',
rows: [
{ brand: 'BMW spec', part: 'BMW Longlife-01 FE or Longlife-17 FE+ — Longlife-22 FE++ NOT suitable for the 60i gasoline engine; viscosity grades SAE 0W-20 or 0W-30 (SAE 0W-12 NOT suitable for the 60i), suitable grade on the sign in the engine compartment; capacity HELD (2024 owner\'s manual, part no. 01405A7B198 - II/23, p.375)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'BMW Longlife-01 FE or Longlife-17 FE+ — Longlife-22 FE++ NOT suitable for the 60i gasoline engine; viscosity grades SAE 0W-20 or 0W-30 (SAE 0W-12 NOT suitable for the 60i), suitable grade on the sign in the engine compartment; capacity HELD (2024 owner\'s manual, part no. 01405A7B198 - II/23, p.375)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from the car\'s own book, read first-hand this run: the <b>2024 X7 Owner\'s Manual (part no. 01405A7B198 - II/23) p.375</b> lists the suitable top-up specifications for the gasoline engine as <b>BMW Longlife-01 FE, BMW Longlife-17 FE+ and BMW Longlife-22 FE++</b>, and states <b>the BMW Longlife-22 FE++ oil specification is not suitable for the 60i gasoline engine</b> — so for the M60i the book-supported fills are <b>LL-01 FE and LL-17 FE+</b>. The same page lists viscosity grades <b>SAE 0W-12, 0W-20 and 0W-30</b>, states the suitable grade is on a <b>sign in the engine compartment</b>, and states <b>SAE 0W-12 is not suitable for the 60i</b> — leaving 0W-20 / 0W-30 for this car. If no suitable oil is available, the book allows topping up with <b>up to 1 US quart/liter of API SL, API SM or API SN</b> oil. <b>Year trap, stated plainly:</b> this is NOT the 2025 book\'s list — the 2025 book names only LL-01 FE and LL-22 FE++, which made the 2025 M60i an LL-01 FE-only car in this catalog; that headline never scopes back onto 2024. <b>HELD — capacity:</b> the 2024 book prints no oil capacity; fill by the electronic measurement and the engine-compartment sign. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '4.4L V8 (S68)',
title: 'Oil Filter — 2024 BMW X7 M60i (S68 Cartridge — Number HELD For 2024 Under The ecs23 Value Flag, Order By VIN)',
oemBrand: 'BMW spec', oemPart: 'Oil filter cartridge (each) — number HELD for 2024, order by VIN, see companion',
rows: [
{ brand: 'BMW spec', part: 'Oil filter cartridge (each) — number HELD for 2024, order by VIN, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter cartridge (each) — number HELD for 2024, order by VIN, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024, deliberately — the same posture Batch 1234 took for 2025, applied here in full. The S68 candidate number is <b>11425A33C43</b>, named here as held context ONLY: it carries the <b>ecs23 value flag</b> — beaten 35.3% by Hengst 11427848321 on ECS, whose printed cross names the OE number while its fitment table omits the S68 cars; it is excluded from the Impact link queue pending an OE-diagram referee (best-value-remediation queue line for ecs23, 2026-12-13). The live model-\'X7\' 2025 S68 entry and the fenced \'X7 M60i\' 2023-2024 entry headline C43 on earlier by-name verifications, but <b>no 2024 primary source read this run prints a filter number or referees that flag</b> — the 2024 book specifies the oil approval (p.375) but no filter — so this layer headlines no number rather than borrow one. <b>Traps:</b> 11425A33C42 is the N63 M50i-era number and must never be substituted; the B58 cartridge does NOT fit the V8. Order by VIN and match the element removed. Grey rows are placeholders only — hunts owed, and for this part the ecs23 referee comes first.'
},
{
partId: 'spark-plugs', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '4.4L V8 (S68)',
title: 'Spark Plugs — 2024 BMW X7 M60i (S68, Set Of 8, BMW 12120057704 — Verified For The X7 M60i By Name In The Live 2023-2024 Layer)',
oemBrand: 'BMW (OEM)', oemPart: '12120057704 (set of 8)',
rows: [
{ brand: 'BMW (OEM)', part: '12120057704 (set of 8)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '12120057704 (set of 8)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure first: the number <b>12120057704</b> rests on this catalog\'s live <b>2023-2024 X7 M60i verification</b> — ETK-derived catalog data lists the plug FOR THE X7 M60i BY NAME (X7 M60iX S68T / G07N M60iX rows), and that verified scope <b>includes model year 2024 itself</b>, so the number is not carried in from 2023 or 2025: its own scope covers this car. It is counted CARRIED in this batch\'s disclosure because no 2024 primary source was re-read for the plug this run (the 2024 book prints no plug number). The job quantity on any hunt is a <b>set of 8</b> — a single plug is never the job. Buy genuine — counterfeit plugs are judged on seller and listing evidence at hunt time, never on price alone. <b>Fences:</b> the B58 six takes a different plug (held in its own entry below — the pre-LCI 12122455258 never scopes onto the LCI six, and neither six-cylinder number scopes onto this V8). Grey rows are placeholders only — hunts owed with dated value records before any live row.'
},
{
partId: 'fuel', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '4.4L V8 (S68)',
title: 'Fuel — 2024 BMW X7 M60i (Premium Unleaded AKI 91, M Performance AKI 93, Minimum AKI 87, Max E10 — Tank 21.9 US gal; EPA 2024: 18 MPG Combined (16/21), 394 Miles — Verified For 2024)',
oemBrand: 'BMW spec', oemPart: 'Premium unleaded AKI 91 (M Performance AKI 93), minimum AKI 87, max E10 — tank approx 21.9 US gal (83.0 L); EPA 2024 M60i: 18 MPG combined (16 city / 21 hwy), 394 miles total range (2024 owner\'s manual pp.371-372, 400; EPA FuelEconomy.gov 2024)',
rows: [
{ brand: 'BMW spec', part: 'Premium unleaded AKI 91 (M Performance AKI 93), minimum AKI 87, max E10 — tank approx 21.9 US gal (83.0 L); EPA 2024 M60i: 18 MPG combined (16 city / 21 hwy), 394 miles total range (2024 owner\'s manual pp.371-372, 400; EPA FuelEconomy.gov 2024)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Premium unleaded AKI 91 (M Performance AKI 93), minimum AKI 87, max E10 — tank approx 21.9 US gal (83.0 L); EPA 2024 M60i: 18 MPG combined (16 city / 21 hwy), 394 miles total range (2024 owner\'s manual pp.371-372, 400; EPA FuelEconomy.gov 2024)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from primary sources read first-hand this run. The <b>2024 Owner\'s Manual (part no. 01405A7B198 - II/23)</b> prints the grade: <b>p.371 — fill up using fuel with a maximum ethanol content of 10%, e.g. E10</b> (and do not use fuels containing methanol); <b>p.372 — BMW recommends AKI 91; M Performance model: BMW recommends AKI 93; minimum AKI 87</b> (on minimum-grade fuel the engine may knock at start in high external temperatures, with no effect on engine life); <b>p.400 — fuel tank approx. 21.9 US gal / 83.0 L</b>. <b>EPA FuelEconomy.gov\'s 2024 M60i record (id 46552)</b> agrees on Premium and prints the consumption: <b>18 MPG combined (16 city / 21 hwy), 5.6 gal/100 mi, 394 miles total range, 481 g/mi</b>. <b>Year trap:</b> the 2025 M60i EPA highway figure is 20, not 21 — do not mix the two years\' lines. <b>Scope note:</b> this fuel entry is scoped to the M60i (S68) because the M60i gaps led this batch; an xDrive40i-scoped fuel entry (EPA 2024: 22 combined (21/25), 482 miles — read first-hand this run and recorded in the batch research) is owed a later 2024 pass. This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '4.4L V8 (S68)',
title: 'Transmission Fluid — 2024 BMW X7 M60i (8-Speed Steptronic Automatic — ATF Specification And Capacity HELD, Service By VIN)',
oemBrand: 'BMW spec', oemPart: '8-speed Steptronic automatic — ATF specification and capacity HELD, service by VIN',
rows: [
{ brand: 'BMW spec', part: '8-speed Steptronic automatic — ATF specification and capacity HELD, service by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '8-speed Steptronic automatic — ATF specification and capacity HELD, service by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified existence, held specification — the same posture as the live 2025 layer. The gearbox itself is verified for 2024: <b>EPA FuelEconomy.gov certifies the 2024 M60i with an Automatic (S8)</b> and BMW\'s technical data prints an <b>8-speed automatic</b> for the car. But <b>no 2024 primary source read this run prints an ATF specification, a fluid number or a capacity</b> — the 2024 Owner\'s Manual contains no transmission-fluid specification — so none is headlined and none is carried from 2025 or any other year. Service is by VIN through BMW channels; do not fill on a generic ATF claim. Grey rows are placeholders only.'
},
{
partId: 'engine-specs', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '3.0L Turbo (B58)',
title: 'Engine Specifications — 2024 BMW X7 xDrive40i (3.0L Turbo I6, B58, 2,998 cm3, 375 hp, 398 lb-ft — EPA 2024: 22 MPG Combined (21 City / 25 Hwy), Verified For 2024)',
oemBrand: 'BMW spec', oemPart: 'EPA 2024: X7 xDrive40i, 3.0 L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline — 22 MPG combined (21 city / 25 hwy), 4.5 gal/100 mi, 482 miles total range, MSRP $81,900, 392 g/mi, 13.5 barrels/yr; 3.0L TwinPower Turbo inline-6 (B58), 2,998 cm3, 375 hp, 398 lb-ft, 48V mild hybrid (BMW technical data; rpm ranges HELD, see companion)',
rows: [
{ brand: 'BMW spec', part: 'EPA 2024: X7 xDrive40i, 3.0 L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline — 22 MPG combined (21 city / 25 hwy), 4.5 gal/100 mi, 482 miles total range, MSRP $81,900, 392 g/mi, 13.5 barrels/yr; 3.0L TwinPower Turbo inline-6 (B58), 2,998 cm3, 375 hp, 398 lb-ft, 48V mild hybrid (BMW technical data; rpm ranges HELD, see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'EPA 2024: X7 xDrive40i, 3.0 L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline — 22 MPG combined (21 city / 25 hwy), 4.5 gal/100 mi, 482 miles total range, MSRP $81,900, 392 g/mi, 13.5 barrels/yr; 3.0L TwinPower Turbo inline-6 (B58), 2,998 cm3, 375 hp, 398 lb-ft, 48V mild hybrid (BMW technical data; rpm ranges HELD, see companion)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from primary sources read first-hand this run. <b>EPA FuelEconomy.gov certifies the 2024 xDrive40i</b> (EPA id 46551): <b>3.0 L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline, all-wheel drive — 22 MPG combined (21 city / 25 hwy), 4.5 gal/100 mi, 482 miles total range, MSRP $81,900, 392 g/mi, 13.5 barrels/yr, tank 21.9 gal</b>. <b>BMW\'s own technical-data page</b> prints the power line: <b>375 hp, 398 lb-ft, 2,998 cm3, gasoline 48V mild-hybrid, 8-speed automatic</b> — the B58. <b>HELD for 2024 — rpm ranges</b> for the power/torque peaks, for the same reason as the M60i entry: BMW\'s page as read prints none and no BMW primary 2024-specific range was read this run. <b>Fences:</b> this is the LCI (facelift) B58 car — the pre-LCI 2019-2022 xDrive40i in this catalog is an earlier B58 generation and its service numbers do not scope forward here; the M60i and the ALPINA XB7 are separate cars with their own entries/records. EPA annual-cost figures move with fuel prices, so the MPG figures are the stable record. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '3.0L Turbo (B58)',
title: 'Engine Oil — 2024 BMW X7 xDrive40i (BMW Longlife-01 FE, Longlife-17 FE+ Or Longlife-22 FE++; SAE 0W-12, 0W-20 Or 0W-30; Capacity HELD — Verified For 2024 From The 2024 Owner\'s Manual p.375)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-01 FE, Longlife-17 FE+ or Longlife-22 FE++ — viscosity grades SAE 0W-12, 0W-20 or 0W-30, suitable grade on the sign in the engine compartment; capacity HELD (2024 owner\'s manual, part no. 01405A7B198 - II/23, p.375)',
rows: [
{ brand: 'BMW spec', part: 'BMW Longlife-01 FE, Longlife-17 FE+ or Longlife-22 FE++ — viscosity grades SAE 0W-12, 0W-20 or 0W-30, suitable grade on the sign in the engine compartment; capacity HELD (2024 owner\'s manual, part no. 01405A7B198 - II/23, p.375)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'BMW Longlife-01 FE, Longlife-17 FE+ or Longlife-22 FE++ — viscosity grades SAE 0W-12, 0W-20 or 0W-30, suitable grade on the sign in the engine compartment; capacity HELD (2024 owner\'s manual, part no. 01405A7B198 - II/23, p.375)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from the car\'s own book, read first-hand this run: the <b>2024 X7 Owner\'s Manual (part no. 01405A7B198 - II/23) p.375</b> lists the suitable top-up specifications for the gasoline engine as <b>BMW Longlife-01 FE, BMW Longlife-17 FE+ and BMW Longlife-22 FE++</b> and the viscosity grades as <b>SAE 0W-12, 0W-20 and 0W-30</b>, with the suitable grade on a <b>sign in the engine compartment</b>. The page\'s exclusions name only the 50i (LL-17 FE+ and 0W-20 not suitable) and the 60i (LL-22 FE++ and 0W-12 not suitable) — <b>no exclusion touches the 40i</b>, so all three specifications and all three grades stand for this car. If no suitable oil is available, the book allows topping up with <b>up to 1 US quart/liter of API SL, API SM or API SN</b> oil. <b>Cross-car trap:</b> a 0W-12 LL-22 FE++ oil that is correct for THIS car must never go into the M60i — the same book page excludes both for the 60i (see the M60i oil entry). <b>HELD — capacity:</b> the 2024 book prints no oil capacity; fill by the electronic measurement and the engine-compartment sign. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '3.0L Turbo (B58)',
title: 'Oil Filter — 2024 BMW X7 xDrive40i (LCI B58 Cartridge — Number HELD For 2024, Order By VIN)',
oemBrand: 'BMW spec', oemPart: 'Cartridge — LCI filter number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Cartridge — LCI filter number HELD, order by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Cartridge — LCI filter number HELD, order by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024, exactly as the live catalog already holds this number for the LCI car in every other year. The 2024 xDrive40i is the <b>LCI (facelift) B58</b> car: the pre-LCI cartridge <b>11428583898</b> is verified in this catalog for the 2019-2022 X7 xDrive40i only, the 2024 book prints no filter number, and no primary source read this run names the LCI cartridge for this car — so <b>no number is headlined rather than borrowed across the facelift</b>. Order by VIN and match the element removed. <b>Fence:</b> the S68 V8 cartridge question (held in its own entry above, under the ecs23 flag) is a different filter on a different engine — nothing crosses. Grey rows are placeholders only — hunts owed with dated value records before any live row.'
},
{
partId: 'spark-plugs', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '3.0L Turbo (B58)',
title: 'Spark Plugs — 2024 BMW X7 xDrive40i (LCI B58, Set Of 6 — Plug Number HELD For 2024, Order By VIN)',
oemBrand: 'BMW spec', oemPart: 'Set of 6 — LCI plug number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Set of 6 — LCI plug number HELD, order by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Set of 6 — LCI plug number HELD, order by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024, exactly as the live catalog already holds it for the LCI car: the pre-LCI plug BMW <b>12122455258</b> (NGK SILZKGR8E8S / 96206) is verified in this catalog FOR THE X7 xDrive40i BY NAME only through 2022, and the live 2019-2022 plug entry states the LCI car is a newer B58 generation whose plug no primary source names for this car. The 2024 car is that LCI car, the 2024 book prints no plug number, and no source read this run names one — so <b>12122455258 is NOT carried forward to 2024</b>. The job quantity on any hunt is a <b>set of 6</b> — a single plug is never the job. Order by VIN and match the number on a plug removed from the car. Buy genuine — counterfeit plugs are judged on seller and listing evidence at hunt time, never on price alone. Grey rows are placeholders only.'
},
// Batch 1260: BMW X7 2024 omissions layer 2 — built 2026-12-16.
{
partId: 'fuel', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '3.0L Turbo (B58)',
title: 'Fuel — 2024 BMW X7 xDrive40i (Premium Unleaded AKI 91, Minimum AKI 87, Max E10 — Tank 21.9 US gal; EPA 2024: 22 MPG Combined (21/25), 482 Miles — Verified For 2024)',
oemBrand: 'BMW spec', oemPart: 'Premium unleaded AKI 91, minimum AKI 87, max E10 — tank approx 21.9 US gal (83.0 L); EPA 2024 xDrive40i: 22 MPG combined (21 city / 25 hwy), 482 miles total range, 392 g/mi (2024 owner\'s manual pp.371-372, 400; EPA FuelEconomy.gov 2024)',
rows: [
{ brand: 'BMW spec', part: 'Premium unleaded AKI 91, minimum AKI 87, max E10 — tank approx 21.9 US gal (83.0 L); EPA 2024 xDrive40i: 22 MPG combined (21 city / 25 hwy), 482 miles total range, 392 g/mi (2024 owner\'s manual pp.371-372, 400; EPA FuelEconomy.gov 2024)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Premium unleaded AKI 91, minimum AKI 87, max E10 — tank approx 21.9 US gal (83.0 L); EPA 2024 xDrive40i: 22 MPG combined (21 city / 25 hwy), 482 miles total range, 392 g/mi (2024 owner\'s manual pp.371-372, 400; EPA FuelEconomy.gov 2024)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from the primary sources Batch 1258 read first-hand (reused here, disclosed in the batch header). The <b>2024 Owner\'s Manual (part no. 01405A7B198 - II/23)</b> prints the grade: <b>p.371 — fill up using fuel with a maximum ethanol content of 10%, e.g. E10</b>; <b>p.372 — BMW recommends AKI 91; minimum AKI 87</b> (the same page\'s AKI 93 recommendation is for the M Performance model — that is the M60i, whose fuel entry is the Batch 1258 S68 entry, not this car); <b>p.400 — fuel tank approx. 21.9 US gal / 83.0 L</b>. <b>EPA FuelEconomy.gov\'s 2024 xDrive40i record (id 46551)</b> agrees on Premium and prints the consumption: <b>22 MPG combined (21 city / 25 hwy), 4.5 gal/100 mi, 482 miles total range, 392 g/mi, 13.5 barrels/yr, MSRP $81,900</b>. <b>Year trap:</b> no 2025 EPA figure is used here — the two years\' lines are not interchangeable. This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '3.0L Turbo (B58)',
title: 'Transmission Fluid — 2024 BMW X7 xDrive40i (8-Speed Steptronic Automatic — ATF Specification And Capacity HELD, Service By VIN)',
oemBrand: 'BMW spec', oemPart: '8-speed Steptronic automatic — ATF specification and capacity HELD, service by VIN',
rows: [
{ brand: 'BMW spec', part: '8-speed Steptronic automatic — ATF specification and capacity HELD, service by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '8-speed Steptronic automatic — ATF specification and capacity HELD, service by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified existence, held specification — the same posture as the Batch 1258 S68 entry and the live 2025/2026 engine-null layers. The gearbox itself is verified for the 2024 xDrive40i: <b>EPA FuelEconomy.gov certifies the 2024 xDrive40i with an Automatic (S8)</b> and BMW\'s technical data prints an <b>8-speed automatic</b> for the car. But <b>no 2024 primary source names an ATF specification, a fluid number or a capacity</b> — the 2024 Owner\'s Manual contains no transmission-fluid specification — so none is headlined and none is carried from 2025, 2026 or any other year. Service is by VIN through BMW channels; do not fill on a generic ATF claim. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '4.4L V8 (S68)',
title: 'Engine Air Filters (Pair) — 2024 BMW X7 M60i (S68, BMW 13718091495 + 13718091496 — Verified For The X7 M60i By Name In The Live 2023-2024 Layer)',
oemBrand: 'BMW (OEM)', oemPart: '13718091495 (cyl 1-4) + 13718091496 (cyl 5-8) (pair)',
rows: [
{ brand: 'BMW (OEM)', part: '13718091495 (cyl 1-4) + 13718091496 (cyl 5-8) (pair)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '13718091495 (cyl 1-4) + 13718091496 (cyl 5-8) (pair)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure first: the pair <b>13718091495 (cyl 1-4) + 13718091496 (cyl 5-8)</b> rests on this catalog\'s live verification — the fenced picker-model \'X7 M60i\' layer lists the pair <b>FOR THE X7 M60i BY NAME scoped 2023-2024</b>, so the verified scope <b>includes model year 2024 itself</b>, and the live 2025 model-\'X7\' S68 entry headlines the same pair. It is counted CARRIED in this batch\'s disclosure because no 2024 primary source was re-read for the filters this run (the 2024 book prints no filter number). The job quantity on any hunt is the <b>pair</b> — the V8 breathes through two elements, one per bank; a single element is never the whole job. <b>Fences:</b> the B58 six takes the single element 13715A24FB2, which already covers 2024 in the live engine-null 2023-2024 entry — no B58 per-engine entry is built in this batch (disclosed in the batch header), and no six-cylinder number scopes onto this V8. Grey rows are placeholders only — hunts owed with dated value records before any live row.'
},
{
partId: 'key-fob-battery', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Key Fob Battery — 2024 BMW X7 (Cell HELD For 2024, Match The Cell Fitted)',
oemBrand: 'BMW spec', oemPart: 'Key fob battery (each) — cell HELD for 2024, match the cell fitted, see companion',
rows: [
{ brand: 'BMW spec', part: 'Key fob battery (each) — cell HELD for 2024, match the cell fitted, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Key fob battery (each) — cell HELD for 2024, match the cell fitted, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024, deliberately. The live 2025 model-\'X7\' entry headlines <b>CR2032 3V</b> — but that headline rests on the <b>2025 book (p.74)</b>, and the live 2026 layer holds its cell. <b>No 2024 primary source read for this catalog names the 2024 car\'s fob cell</b> — the 2024 book facts carried into this catalog (fuel, oil, capacities, coolant) include no fob-cell line — so the CR2032 designation is <b>NOT carried back onto 2024 as a verification</b> here. Open the fob and match the cell actually fitted before ordering. Grey rows are placeholders only.'
},
{
partId: 'lug-nuts', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Wheel Bolts — 2024 BMW X7 (Bolts, Not Nuts — Tightening Torque HELD For 2024, Order By VIN)',
oemBrand: 'BMW spec', oemPart: 'Wheel bolts (set, by VIN) — tightening torque HELD for 2024, see companion',
rows: [
{ brand: 'BMW spec', part: 'Wheel bolts (set, by VIN) — tightening torque HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel bolts (set, by VIN) — tightening torque HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024, deliberately — the same posture as the live 2026 layer. This car uses <b>wheel bolts, not lug nuts</b> (the partId name is the catalog category, not the hardware). The live 2025 entry headlines <b>140 Nm (101 lb-ft) crosswise</b> — but that figure rests on the <b>2025 book (p.374)</b>, and <b>no 2024 primary source read for this catalog prints a wheel-bolt torque for the 2024 car</b>, so the figure is <b>NOT carried back onto 2024 as a verification</b> here. Tighten crosswise in stages and confirm the torque for the specific car by VIN / the car\'s own book before relying on a number. The bolt part number is likewise held — order by VIN. Grey rows are placeholders only.'
},
{
partId: 'differential-fluid', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Differential Fluid — 2024 BMW X7 (Front / Rear Axle Drives) — HELD (No 2024 Primary Source)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024 — the same posture as the live 2025 and 2026 layers, which both hold this part for their years. <b>No 2024 primary source names a differential (front / rear axle drive) fluid grade, a fluid number or a capacity for this car</b> — the 2024 Owner\'s Manual prints no axle-drive fluid specification — so none is headlined and none is carried from another year. Service is by VIN through BMW channels; do not fill on a generic gear-oil claim, and note the front and rear axle drives may not take the same fluid. Grey rows are placeholders only.'
},
{
partId: 'transfer-case-fluid', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Transfer Case Fluid — 2024 BMW X7 xDrive — HELD (2024 Book Prints No Transfer Case Fluid)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024 — the same posture as the live 2025 layer (\'2025 Book Prints No Transfer Case Fluid\') and the live 2026 layer. The car is an <b>xDrive</b> car — EPA certifies both 2024 variants all-wheel drive — so a transfer case exists; but <b>no 2024 primary source names its fluid grade, a fluid number or a capacity</b>, and the 2024 Owner\'s Manual prints no transfer-case fluid specification, so none is headlined and none is carried from another year. Service is by VIN through BMW channels; do not fill on a generic transfer-case fluid claim. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: '12V Battery — 2024 BMW X7 (Case Size, Rating And Number HELD For 2024, Match The Battery Fitted)',
oemBrand: 'BMW spec', oemPart: '12-volt battery (each, by label) — case size / Ah HELD for 2024, see companion',
rows: [
{ brand: 'BMW spec', part: '12-volt battery (each, by label) — case size / Ah HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '12-volt battery (each, by label) — case size / Ah HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024 — the same posture as the live 2025 layer (case size / Ah held) and the live 2026 layer. <b>No 2024 primary source read for this catalog names the 2024 car\'s 12V battery case size, amp-hour rating or part number</b>, so none is headlined and none is carried from another year. Read the label on the battery actually fitted and order by VIN; a replacement battery on this platform is registered to the car after fitting through BMW diagnostic channels — confirm the procedure for the specific car rather than assuming a plain swap. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Wiper Blades — 2024 BMW X7 (Front Pair + Rear — Sizes And Part Number HELD For 2024, Match The Blades Fitted)',
oemBrand: 'BMW spec', oemPart: 'Front and rear wiper blades — blade sizes and part number HELD for 2024, match the blades fitted',
rows: [
{ brand: 'BMW spec', part: 'Front and rear wiper blades — blade sizes and part number HELD for 2024, match the blades fitted', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Front and rear wiper blades — blade sizes and part number HELD for 2024, match the blades fitted', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024 — the same posture as the live 2025 layer (sizes and number held, book procedure only) and the live 2026 layer. <b>No 2024 primary source read for this catalog names the 2024 car\'s wiper blade sizes or a blade part number</b>, so none is headlined and none is carried from another year. The job quantity on any hunt is the <b>front pair plus the rear blade</b>. Measure and match the blades actually fitted to the car before ordering. Grey rows are placeholders only — hunts owed with dated value records before any live row.'
},
{
partId: 'front-brake-pads', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Front Brake Pads — 2024 BMW X7 — HELD (No Primary Number Verified For 2024)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024 — the same posture as the live 2025 layer (\'No Primary Number Verified for 2025\') and the live 2026 layer. <b>No 2024 primary source names a front brake pad number for this car</b>, and front pads on this platform vary with the brake package fitted, so no number is headlined, guessed or carried from another year or from the fenced layers. The job quantity on any hunt is an <b>axle set</b> — front pads are never a single-side job. Order by VIN and match the pads removed. Grey rows are placeholders only — hunts owed with dated value records before any live row.'
},
// Batch 1264: BMW X7 2024 omissions layer 3 — built 2026-12-16.
{
partId: 'rear-brake-pads', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Rear Brake Pads — 2024 BMW X7 — HELD (No Primary Number Verified For 2024)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024 — the same posture as the live 2025 layer (\'No Primary Number Verified for 2025\') and the live 2026 layer. <b>No 2024 primary source names a rear brake pad number for this car</b>, and rear pads on this platform vary with the brake package fitted, so no number is headlined, guessed or carried from another year. The job quantity on any hunt is an <b>axle set</b> — rear pads are never a single-side job. Order by VIN and match the pads removed. Grey rows are placeholders only — hunts owed with dated value records before any live row.'
},
{
partId: 'rear-brake-rotors', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Rear Brake Rotors — 2024 BMW X7 — HELD (No Primary Number Verified For 2024)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024 — the same posture as the live 2025 and 2026 layers, which both hold this part for their years. <b>No 2024 primary source names a rear brake rotor number or diameter for this car</b>, and rear rotors vary with the brake package fitted, so no number is headlined, guessed or carried from another year. The job quantity on any hunt is a <b>pair (one per side)</b> unless the specific car proves otherwise. Order by VIN and match the rotors removed. Grey rows are placeholders only — hunts owed with dated value records before any live row.'
},
{
partId: 'front-brake-rotors', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Front Brake Rotors — 2024 BMW X7 — HELD (No Primary Number Verified For 2024)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024 — the same posture as the live 2025 layer (\'No Primary Number Verified for 2025\') and the live 2026 layer. <b>No 2024 primary source names a front brake rotor number or diameter for this car</b>, and front rotors vary with the brake package fitted (the front-brake-pads entry for 2024, built in Batch 1260, is held for the same reason), so no number is headlined, guessed or carried from another year. The job quantity on any hunt is a <b>pair (one per side)</b> unless the specific car proves otherwise. Order by VIN and match the rotors removed. Grey rows are placeholders only — hunts owed with dated value records before any live row.'
},
{
partId: 'tire', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '3.0L Turbo (B58)',
title: 'Tires — 2024 BMW X7 xDrive40i (Book Tables pp.339-340: 285/45R21 35/41 psi, 255/55R20 38/45, Staggered 22 in 36/44, 23 in 36/44 — Verified For 2024)',
oemBrand: 'BMW spec', oemPart: '285/45 R21, 255/55 R20, staggered 275/40 R22 + 315/35 R22, staggered HL 275/35 R23 + HL 315/30 R23 — pressures in companion',
rows: [
{ brand: 'BMW spec', part: '285/45 R21, 255/55 R20, staggered 275/40 R22 + 315/35 R22, staggered HL 275/35 R23 + HL 315/30 R23 — pressures in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '285/45 R21, 255/55 R20, staggered 275/40 R22 + 315/35 R22, staggered HL 275/35 R23 + HL 315/30 R23 — pressures in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from the car\'s own book, read first-hand this run: the <b>2024 X7 Owner\'s Manual (part no. 01405A7B198 - II/23), tire pressure tables up to 100 mph/160 km/h, pp.339-340</b>, prints for the xDrive40i the SAME size set and the SAME cold pressures as for the other 2024 variant: <b>285/45 R 21 113 H XL — 2.4 bar / 35 psi front, 2.8 / 41 rear; 255/55 R 20 110 H XL M+S — 2.6 / 38 front, 3.1 / 45 rear; staggered 275/40 R 22 107 Y XL front 2.5 / 36 and 315/35 R 22 111 Y XL rear 3.0 / 44; staggered HL 275/35 R 23 108 Y XL front 2.5 / 36 and HL 315/30 R 23 111 Y XL rear 3.0 / 44</b> (the M+S staggered 22-inch pair carries the same 36/44). <b>Over-100 mph table (p.341): every size rises to 2.9 / 42 front and 3.4 / 49 rear</b> — never run the up-to-100 pressures at sustained speeds over 100 mph. <b>Agreement, disclosed:</b> these sizes and up-to-100 pressures coincide exactly with the live 2025 layer\'s book tables — that is an agreement between two separately-read books, NOT a carry: every figure here was read from the 2024 book itself this run. The tire fitted to the specific car and the door-pillar label govern over any table. The job quantity is <b>each, by size</b> — staggered cars take different front and rear sizes and never a square set. Grey rows are placeholders only — hunts owed with dated value records before any live row.'
},
{
partId: 'tire', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '4.4L V8 (S68)',
title: 'Tires — 2024 BMW X7 M60i (Book Tables pp.339-340: 285/45R21 35/41 psi, 255/55R20 38/45, Staggered 22 in 36/44, 23 in 36/44 — Verified For 2024)',
oemBrand: 'BMW spec', oemPart: '285/45 R21, 255/55 R20, staggered 275/40 R22 + 315/35 R22, staggered HL 275/35 R23 + HL 315/30 R23 — pressures in companion',
rows: [
{ brand: 'BMW spec', part: '285/45 R21, 255/55 R20, staggered 275/40 R22 + 315/35 R22, staggered HL 275/35 R23 + HL 315/30 R23 — pressures in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '285/45 R21, 255/55 R20, staggered 275/40 R22 + 315/35 R22, staggered HL 275/35 R23 + HL 315/30 R23 — pressures in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from the car\'s own book, read first-hand this run: the <b>2024 X7 Owner\'s Manual (part no. 01405A7B198 - II/23), tire pressure tables up to 100 mph/160 km/h, pp.339-340</b>, prints for the M60i the SAME size set and the SAME cold pressures as for the other 2024 variant: <b>285/45 R 21 113 H XL — 2.4 bar / 35 psi front, 2.8 / 41 rear; 255/55 R 20 110 H XL M+S — 2.6 / 38 front, 3.1 / 45 rear; staggered 275/40 R 22 107 Y XL front 2.5 / 36 and 315/35 R 22 111 Y XL rear 3.0 / 44; staggered HL 275/35 R 23 108 Y XL front 2.5 / 36 and HL 315/30 R 23 111 Y XL rear 3.0 / 44</b> (the M+S staggered 22-inch pair carries the same 36/44). <b>Over-100 mph table (p.341): every size rises to 2.9 / 42 front and 3.4 / 49 rear</b> — never run the up-to-100 pressures at sustained speeds over 100 mph. <b>Agreement, disclosed:</b> these sizes and up-to-100 pressures coincide exactly with the live 2025 layer\'s book tables — that is an agreement between two separately-read books, NOT a carry: every figure here was read from the 2024 book itself this run. The tire fitted to the specific car and the door-pillar label govern over any table. The job quantity is <b>each, by size</b> — staggered cars take different front and rear sizes and never a square set. Grey rows are placeholders only — hunts owed with dated value records before any live row.'
},
{
partId: 'spare-tire', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Spare Tire / Emergency Wheel — 2024 BMW X7 (T 155/80 R 19 114 M, 60 psi, Max 50 mph — Verified For 2024)',
oemBrand: 'BMW spec', oemPart: 'Emergency wheel T 155/80 R 19 114 M at 4.2 bar / 60 psi, max 50 mph (80 km/h)',
rows: [
{ brand: 'BMW spec', part: 'Emergency wheel T 155/80 R 19 114 M at 4.2 bar / 60 psi, max 50 mph (80 km/h)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Emergency wheel T 155/80 R 19 114 M at 4.2 bar / 60 psi, max 50 mph (80 km/h)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from the car\'s own book, read first-hand this run: both 2024 tire tables in the <b>2024 X7 Owner\'s Manual (part no. 01405A7B198 - II/23), pp.339-341</b> close with the same emergency-wheel line — <b>T 155/80 R 19 114 M at 4.2 bar / 60 psi, speed up to a max. of 50 mph / 80 km/h</b> — for the xDrive40i and the M60i alike, in both the up-to-100 and the over-100 tables. <b>Agreement, disclosed:</b> the live 2025 layer headlines the identical emergency wheel from the 2025 book — an agreement, not a carry; the figure here was read from the 2024 book itself. The emergency wheel is an <b>optional fitment</b> — not every 2024 X7 carries one; check the cargo area under the floor before ordering, fit no more than one, and check its pressure regularly. Grey rows are placeholders only.'
},
{
partId: 'wheel-rim', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Wheels / Rims — 2024 BMW X7 (20-23 in Per The 2024 Book Tire Tables — Wheel Part Numbers HELD For 2024)',
oemBrand: 'BMW spec', oemPart: '20, 21, 22 and 23 in wheels per the 2024 book tire tables — wheel part numbers HELD for 2024, order by VIN',
rows: [
{ brand: 'BMW spec', part: '20, 21, 22 and 23 in wheels per the 2024 book tire tables — wheel part numbers HELD for 2024, order by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '20, 21, 22 and 23 in wheels per the 2024 book tire tables — wheel part numbers HELD for 2024, order by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD numbers, verified size range — the same posture as the live 2025 layer. The <b>2024 book\'s tire tables (pp.339-341, read first-hand this run)</b> verify that this car runs <b>20, 21, 22 and 23 inch wheels</b> (255/55 R20, 285/45 R21, staggered 22-inch and staggered HL 23-inch fitments — see the tire entries). But <b>no 2024 primary source read this run prints a wheel part number</b>, so none is headlined and none is carried from another year. <b>Not carried, disclosed:</b> the live 2025 entry\'s 5x112 bolt-pattern / 66.6 mm bore line rests on the 2025 layer\'s sources and is NOT repeated here as a 2024 verification — confirm pattern, bore, width and offset for the specific car by VIN before ordering. Order by VIN and match the wheel removed. Grey rows are placeholders only.'
},
{
partId: 'tpms-sensor', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'TPMS — 2024 BMW X7 (Tire Pressure Monitor With Wheel Sensors — Sensor Number HELD For 2024)',
oemBrand: 'BMW spec', oemPart: 'Direct Tire Pressure Monitor — sensor part number HELD for 2024, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Direct Tire Pressure Monitor — sensor part number HELD for 2024, order by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Direct Tire Pressure Monitor — sensor part number HELD for 2024, order by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD number, verified system — the same posture as the live 2025 and 2026 layers. The <b>2024 book\'s Tire Pressure Monitor section</b> (read first-hand this run in the 2024 manual record) confirms the car runs a <b>direct TPM with a sensor in each wheel</b> — it warns on a wheel mounted without an air pressure sensor and carries the NHTSA/FMVSS 138 TPMS declaration — but <b>no 2024 primary source read this run prints a sensor part number</b>, so none is headlined and none is carried from another year. The job quantity is <b>each</b> (one per wheel). Order by VIN; a new sensor must be recognised by the car\'s TPM reset procedure. Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Windshield Washer Fluid — 2024 BMW X7 (BMW Windshield Washer Concentrate Or Equivalent, One Tank — Minimum Fill 0.4 US gal / 2 Liters, Book pp.376-377 — Verified For 2024)',
oemBrand: 'BMW spec', oemPart: 'BMW Windshield Washer Concentrate or the equivalent — recommended minimum fill quantity 0.4 US gal / 2 liters; total reservoir capacity NOT printed in the 2024 book, see companion',
rows: [
{ brand: 'BMW spec', part: 'BMW Windshield Washer Concentrate or the equivalent — recommended minimum fill quantity 0.4 US gal / 2 liters; total reservoir capacity NOT printed in the 2024 book, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'BMW Windshield Washer Concentrate or the equivalent — recommended minimum fill quantity 0.4 US gal / 2 liters; total reservoir capacity NOT printed in the 2024 book, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from the car\'s own book, read first-hand this run: the <b>2024 X7 Owner\'s Manual (part no. 01405A7B198 - II/23), washer fluid, pp.376-377</b> — <b>use of BMW\'s Windshield Washer Concentrate or the equivalent is recommended</b>, follow the usage instructions on the container, <b>recommended minimum fill quantity 0.4 US gal / 2 liters</b>, the reservoir is in the <b>engine compartment</b>, add fluid only with the engine cooled down, do not mix different concentrates or antifreeze, and silicon-containing additives can damage the wash system. <b>HELD inside this entry — total reservoir capacity:</b> the pages read print a minimum fill quantity, NOT a total capacity, so no gallon total is headlined (the 2025 book likewise prints no total — agreement in posture, not a carry). US mixture ratios are EPA/state regulated — follow the container. Grey rows by design — this entry exists so the spec is on the record.'
},
{
partId: 'ac-refrigerant', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'A/C Refrigerant — 2024 BMW X7 — HELD / NEEDS CONFIRMATION (Read The Underhood Label)',
oemBrand: 'BMW spec', oemPart: 'HELD — refrigerant type and charge NEED CONFIRMATION from the underhood label, see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD — refrigerant type and charge NEED CONFIRMATION from the underhood label, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD — refrigerant type and charge NEED CONFIRMATION from the underhood label, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024 — the same posture as the live 2025 layer (\'HELD / NEEDS CONFIRMATION\') and the live 2026 layer. <b>No 2024 primary source read this run prints the refrigerant type or the charge quantity for this car</b>, so neither is headlined, guessed or carried from another year — the live neighbours hold theirs for exactly this reason. Read the <b>underhood label on the specific car</b> before any A/C service; refrigerant type and charge are label facts, not catalog facts. Grey rows are placeholders only.'
},
// Batch 1269: BMW X7 2024 omissions layer 4 (gap list closed; held-1258 numbers stay held) — built 2026-12-16.
{
partId: 'tire-mobility-kit', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Tire Repair Set — 2024 BMW X7 (Sealant Bottle + Compressor, Book pp.348-351 — Kit Number HELD For 2024)',
oemBrand: 'BMW spec', oemPart: 'Tire repair set (sealant + compressor) — kit part number HELD for 2024, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Tire repair set (sealant + compressor) — kit part number HELD for 2024, order by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire repair set (sealant + compressor) — kit part number HELD for 2024, order by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from the car\'s own book, read first-hand this run: the <b>2024 X7 Owner\'s Manual (part no. 01405A7B198 - II/23), Tire repair set, pp.348-351</b> — the set <b>temporarily seals minor tire damage so driving can continue</b>: a <b>sealant bottle and a compressor</b>, filled to <b>2.5 bar / 36 psi</b>, and after a repair <b>do not exceed 50 mph / 80 km/h</b> and <b>replace the faulty tire and the sealant bottle promptly</b>; the set may be insufficient if the damage measures more than <b>approx 0.16 in / 4 mm</b>, and using sealant can damage the tire pressure sensor, which the book says to have checked at the next opportunity. <b>HELD inside this entry — the kit number:</b> the book prints none, so none is headlined and none is carried from another year (the live 2025 layer holds its kit number the same way). Check the sealant bottle\'s expiry date whenever the set is checked and replace an expired or used bottle by VIN. This set is NOT the emergency wheel — that is the separate spare-tire entry for 2024 (T 155/80 R 19). Grey rows are placeholders only — hunts owed with dated value records before any live row.'
},
{
partId: 'headlight-bulb', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Headlights / Exterior Lights — 2024 BMW X7 (All LED, Book p.381 — No Replaceable Bulb)',
oemBrand: 'BMW spec', oemPart: 'LED headlights and lights — no replaceable bulb, assembly by VIN',
rows: [
{ brand: 'BMW spec', part: 'LED headlights and lights — no replaceable bulb, assembly by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'LED headlights and lights — no replaceable bulb, assembly by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from the car\'s own book, read first-hand this run: the <b>2024 X7 Owner\'s Manual (part no. 01405A7B198 - II/23), Lights and bulbs, p.381</b> — <b>all headlights and other lights use at least LED technology</b>, and in the event of a fault the manufacturer recommends having the work performed by an authorized or qualified service partner — there is <b>no replaceable bulb</b> to order for this car. The same section covers the headlight glass: the inside can fog in cool or humid weather and clears with the lights on; persistent water droplets mean the headlight needs checking, not a bulb. Do not order a halogen or HID capsule for this car on the strength of a generic bulb guide. Assembly numbers stay held (see the headlight-assembly entry), order by VIN. Grey rows are placeholders only.'
},
{
partId: 'headlight-assembly', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Headlamp Assembly — 2024 BMW X7 (LED Unit, Each Side — Assembly Number HELD For 2024)',
oemBrand: 'BMW spec', oemPart: 'LED headlamp assembly (each side, by VIN) — assembly number HELD for 2024',
rows: [
{ brand: 'BMW spec', part: 'LED headlamp assembly (each side, by VIN) — assembly number HELD for 2024', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'LED headlamp assembly (each side, by VIN) — assembly number HELD for 2024', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024 — the same posture as the live 2026 layer, which holds this part for its year. <b>No 2024 primary source read this run prints a headlamp assembly number for this car</b> — the 2024 book\'s Lights and bulbs section (p.381) establishes only that the lamps are LED units serviced at the assembly level — so no number is headlined, guessed or carried from another year, and no number from a used-parts or retailer listing is promoted here. Service is at the <b>LED lamp-unit level, each side, confirmed by VIN</b> (see also the headlight-bulb entry — there is no replaceable bulb). <b>Trap:</b> left and right units are not interchangeable, and trim / option level changes the unit. Grey rows are placeholders only — hunts owed with dated value records before any live row.'
},
{
partId: 'fuses-relays', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Fuses — 2024 BMW X7 (No Table in the Book — Layout at fusecard.bmw.com, Book p.383)',
oemBrand: 'BMW spec', oemPart: 'Fuse layout online only (fusecard.bmw.com) — never substitute a different color or amperage',
rows: [
{ brand: 'BMW spec', part: 'Fuse layout online only (fusecard.bmw.com) — never substitute a different color or amperage', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Fuse layout online only (fusecard.bmw.com) — never substitute a different color or amperage', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from the car\'s own book, read first-hand this run: the <b>2024 X7 Owner\'s Manual (part no. 01405A7B198 - II/23), Fuses, p.383</b> — <b>the fuses are located at different positions in the vehicle, and information on fuse assignment, as well as the positions of the fuse boxes, is available on the Internet: fusecard.bmw.com</b> — the book prints NO fuse table, so no fuse assignment or rating is published here. The book\'s warning governs every replacement: <b>incorrect or repaired fuses can overload electrical cables and components — there is a risk of fire; do not repair blown fuses or replace them with fuses with a different colour or amp rating</b>, and the manufacturer recommends having fuses changed by an authorized or qualified service partner or a specialist workshop. Pull the layout for your VIN before pulling a fuse. Grey rows are placeholders only.'
},
{
partId: 'drive-belt', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Drive Belt — 2024 BMW X7 (Ribbed Accessory Belt, All Engines — Belt Number HELD For 2024, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Ribbed accessory drive belt — belt part number HELD for 2024, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Ribbed accessory drive belt — belt part number HELD for 2024, order by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Ribbed accessory drive belt — belt part number HELD for 2024, order by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024 — the same posture as the live 2025 and 2026 layers, which both hold this part for their years. <b>No 2024 primary source read this run prints a drive-belt number for this car</b>, and routing and length follow the engine (the B58 six and the S68 V8 are two different front-end layouts), so no number is headlined, guessed or carried from another year or engine. Order by VIN and engine, and compare the new belt\'s length and rib count against the belt removed before fitting. Timing is by chain on these engines — there is no timing belt on this car. Grey rows are placeholders only — hunts owed with dated value records before any live row.'
},
{
partId: 'key-fob', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Remote Key — 2024 BMW X7 (Key Number HELD For 2024, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Remote key (each, by VIN) — key part number HELD for 2024',
rows: [
{ brand: 'BMW spec', part: 'Remote key (each, by VIN) — key part number HELD for 2024', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Remote key (each, by VIN) — key part number HELD for 2024', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2024 — the same posture as the live 2026 layer, which holds this part for its year. The <b>2024 book\'s vehicle-key sections (replace battery, vehicle key p.74; integrated key p.74; malfunction, vehicle key p.76 — index-confirmed this run)</b> cover using the key but print <b>no remote-key or transmitter part number</b>, and no other 2024 primary source read this run prints one — so none is headlined, guessed or carried from another year. A replacement remote is a <b>programming / provisioning job, not just a part sale</b> — confirm by VIN and budget the procedure. The fob BATTERY is its own entry (key-fob-battery, live for 2024 from Batch 1260, its cell held there). Grey rows are placeholders only.'
},
{
partId: 'power-steering-fluid', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Power Steering Fluid — 2024 BMW X7 (Electric Power Steering — No Fluid, No Reservoir)',
oemBrand: 'BMW spec', oemPart: 'Electric power-assisted steering — no steering fluid to buy',
rows: [
{ brand: 'BMW spec', part: 'Electric power-assisted steering — no steering fluid to buy', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Electric power-assisted steering — no steering fluid to buy', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 — the honest answer to a steering-fluid lookup on this car, following this catalog\'s treatment of electric-steering cars and the live 2026 X7 layer: the G07 X7 steers <b>electrically</b>, so there is <b>no hydraulic steering fluid to check, top up or buy, no hydraulic pump and no reservoir</b>. Consistent with that, the <b>2024 book\'s operating-fluids record (fuel p.371-372, engine oil p.375, coolant LC-18 — read first-hand by Batch 1258)</b> names no steering fluid for this car, and no 2024 primary source read this run lists one. Heavy steering or a steering warning is an <b>electrical diagnosis, not a fluid top-up</b>. Grey rows are placeholders only — this entry exists so the answer is on the record.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: 'X7', y0: 2024, y1: 2024, engine: '3.0L Turbo (B58)',
title: 'Engine Air Filter — 2024 BMW X7 xDrive40i LCI (BMW 13715A24FB2 — Carried, Scope Includes 2024)',
oemBrand: 'BMW (OEM)', oemPart: '13715A24FB2',
rows: [
{ brand: 'BMW (OEM)', part: '13715A24FB2', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '13715A24FB2', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED, disclosed — panel filter, BMW <b>13715A24FB2</b>. This is the exact-scoped per-engine record the sibling layers carry (the live 2025 layer separates this partId per engine and headlines the same number for the B58 car); it is built alongside the live engine-null range entry (2023-2024, same number, titled xDrive40i LCI) that already covers 2024 — <b>coverage disclosed, no new number introduced and no new verification claimed</b>, exactly the Batch 1265 precedent for an exact-scoped record beside a covering range entry. The number\'s verification stands where it has always stood in this catalog: the live range entry\'s X7-by-name verification, and the live 2025 entry\'s disclosure that BMW ETK fitment data lists <b>X7 | G07N | 40iX | B58N | 2022-2027</b> production years for this element — a range that on its face includes the 2024 car; the 2024 book prints no element number and none was re-verified from a 2024 primary source this run. <b>Traps:</b> the pre-LCI element 13718577171 does NOT fit the LCI airbox — the facelift changed it; the S68 car takes its own pair of elements (Batch 1260), never this single element; not asserted for the ALPINA XB7. No maker cross was verified for this number in the earlier passes, so none is printed here. Grey rows are placeholders only — hunts owed with dated value records before any live row.'
},
// Batch 2810: BMW X7 2026 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-31
{
partId: 'engine-assembly', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 BMW X7',
oemBrand: 'BMW (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2807-2811). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This full-size three-row SUV takes THREE gasoline powertrains for 2026 that do NOT interchange as complete assemblies: the xDrive40i 3.0L TwinPower Turbo inline-6 with 48V mild hybrid (375 hp, 398 lb-ft); the M60i 4.4L TwinPower Turbo V8 with 48V mild hybrid (523 hp, 553 lb-ft); and the ALPINA XB7 4.4L ALPINA Bi-Turbo V8 (631 hp, 590 lb-ft, ALPINA-tuned and ordered separately from the M60i V8). All-wheel drive is standard on every version. No diesel, hybrid plug-in or pure-electric version of this pick. Order by the VIN and the powertrain actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'BMW', model: 'X7', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 BMW X7',
oemBrand: 'BMW (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2807-2811). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: the 8-speed Steptronic automatic (ALPINA SWITCH-TRONIC tuning on the XB7) on every 2026 version - no manual version. All versions are xDrive all-wheel drive with a separate transfer case, and the XB7 unit is ordered separately from the 40i and M60i units. Order by the unit actually fitted; use only the specified transmission fluid, and TCM programming, calibration and adaptation relearn with a capable scan tool (ISTA-class) after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2858: BMW X7 2024 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-31
{
partId: 'engine-assembly', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Engine Assembly (Complete / Long Block) \u2014 2024\u20132024 BMW X7',
oemBrand: 'BMW (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2857-2861). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV takes THREE gasoline powertrains for 2024 that do NOT interchange as complete assemblies, per the BMW and EPA data already carried in this catalog: the xDrive40i 3.0L TwinPower Turbo inline-6 GAS (B58, 375 hp, 398 lb-ft, 48V mild hybrid), the M60i 4.4L M TwinPower Turbo V8 GAS (S68, 523 hp, 553 lb-ft, 48V mild hybrid), and the ALPINA XB7 version of that 4.4L V8, which is ordered separately from both. 2024 is an LCI (facelift) car - pre-LCI assemblies do NOT interchange. No diesel or electric version of this US pick. Order by the VIN, grade and the powertrain actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Transmission Assembly (Complete) \u2014 2024\u20132024 BMW X7',
oemBrand: 'BMW (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2857-2861). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: the 8-speed Steptronic automatic behind every 2024 powertrain, with xDrive all-wheel drive standard on every version - there is no rear-wheel-drive, dual-clutch or manual version of this US pick. Gearing and calibration differ by powertrain, and the ALPINA XB7 unit is ordered separately, so order by the unit actually fitted. Order by powertrain and the unit actually fitted; use only the specified transmission fluid, and TCM programming and shift adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2859: BMW X7 2025 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-31
{
partId: 'engine-assembly', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 BMW X7',
oemBrand: 'BMW (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2857-2861). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV takes THREE gasoline powertrains for 2025 that do NOT interchange as complete assemblies, per the BMW specification data already carried in this catalog: the xDrive40i 3.0L TwinPower Turbo inline-6 GAS (B58, 375 hp, 398 lb-ft, 48V mild hybrid), the M60i 4.4L M TwinPower Turbo V8 GAS (S68, 523 hp, 553 lb-ft, 48V mild hybrid), and the ALPINA XB7 4.4L Bi-Turbo V8 GAS (631 hp, 590 lb-ft), which is ordered separately from both. No diesel or electric version of this US pick. Order by the VIN, grade and the powertrain actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'BMW', model: 'X7', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 BMW X7',
oemBrand: 'BMW (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2857-2861). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: the 8-speed Steptronic automatic behind every 2025 powertrain, with xDrive all-wheel drive standard on every version - there is no rear-wheel-drive, dual-clutch or manual version of this US pick. Gearing and calibration differ by powertrain, and the ALPINA XB7 unit is ordered separately, so order by the unit actually fitted. Order by powertrain and the unit actually fitted; use only the specified transmission fluid, and TCM programming and shift adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [1268,1269,1270,1271,1272,1273,1274,15474,15475,15476,15477,15478,15479,15480,15481,15482,15483,15484,15485,15486,15487,15488,15489,15490,15491,15492,15493,15494,15495,15496,15497,15498,15499,15500,15501,15502,15503,15504,15505,15506,15507,15508,15509,15510,22887,22888,22889,22890,22891,22892,22893,22894,22895,22896,22897,22898,22899,22900,22901,22902,22903,22904,22905,22906,22907,22908,22909,22910,22911,22912,22913,22914,22915,22916,22917,22918,22919,22920,22921,22922,22923,22924,22925,22926,25019,25020,25021,25022,25023,25024,25025,25026,25027,25028,25039,25040,25041,25042,25043,25044,25045,25046,25047,25048,25079,25080,25081,25082,25083,25084,25085,25086,25087,25088,25123,25124,25125,25126,25127,25128,25129,25130,54497,54498,54593,54594,54595,54596]);
