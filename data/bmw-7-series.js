RPF_REGISTER("bmw|7 series", [
// Batch 143 (BMW 7 Series 740i (G11/G12) 2020-2022 x4 + Mercedes-Benz GLS 450 (X167) 2020-2023 x3 — NEW picker models '7 Series' (BMW) and 'GLS' (Mercedes-Benz); research in batch143-research-7series.md / batch143-research-gls.md: 7 Series oil 11427826799 + MANN HU 6022 z (one verified live Amazon row B07FBVHG3Z reused from the GR Supra entry) / MAHLE OX 1146 D / WIX WL7575 from TecDoc data naming G11 740i B58B30C 2019-2022; 7 Series air 13718577170 + MANN C 28 037 / WIX WA9916 — the TALLER sedan element, TecDoc C 28 037 list names the LCI 740i verbatim, C 28 038 G11 list stops at 2019 pre-LCI, MAHLE cross HELD on conflicting LX 4635/LX 4636 lists, 13718577171 X5/X6 trap disclosed; 7 Series cabin 64115A1BDB6 + MANN CUK 23 014-2 from MANN FreciousPlus overview naming 7 (G11/G12) + febi 49649 naming 7 (G11/G12); 7 Series plugs NGK SILZKGR8C8S 95248 from NGK Catalogue 2024 naming 7 Series 740/745 B58B30C/B58B30M1 from 01/19, gap 0.8 mm, BMW OE plug number HELD by name (12122455258 lead names G05/G06/G07/G20/G30 but not G11/G12); GLS oil A2561840000 + MANN HU 6028 z / MAHLE OX 1301D from AutohausAZ GLS450-by-name catalog + TecDoc cross chain naming GLS; GLS air A2640940100 + MANN C 36 016 / MAHLE LX 4872 / WIX WA11088 from Pipercross PP2078 fitment naming GLS (X167) 450 M256.930 + the OE cross chain (one WA9926 conflict in a TecDoc description disclosed in research, WA11088 kept on Tectonic interchange + Batch 140); GLS cabin A1678350400 + MANN CUK 26 023 / FP 26 023 from MANN configurator data naming GLS (X167); GLS spark plugs HELD ENTIRELY — no primary source names GLS 450 / M256.930 for any NGK plug (SILZKFR8F7S covers only V8 X167 variants in NGK's own list), Mercedes OE plug A-number also held; all other rows grey nolisting, ZERO new search links) built 2026-12-05.
{
partId: 'oil-filter', make: 'BMW', model: '7 Series', y0: 2020, y1: 2022,
title: 'Oil Filter — 2020–2022 BMW 740i (G11/G12, 3.0L Turbo, B58)',
oemBrand: 'BMW (OEM)', oemPart: '11427826799',
rows: [
{ brand: 'BMW (OEM)', part: '11427826799', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '11427826799', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 6022 z', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07FBVHG3Z?tag=redemptionm06-20' },
{ brand: 'MAHLE', part: 'OX 1146 D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'WIX', part: 'WL7575', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE kit — BMW <b>11427826799</b> is the current OE number for the LCI G11/G12 740i B58TU filter (the earlier B58 number <b>11428583898</b> is the same element). Verified FOR THE 740i BY NAME: TecDoc data lists the G11 \'740i, Li 3.0 (B58B30C), 340 hp, 2019–2022\' in this filter family, with the maker crosses on the same chain. Maker-verified crosses: <b>MANN HU 6022 z</b>, <b>MAHLE OX 1146 D</b>, <b>WIX WL7575</b>. <b>Traps:</b> the B48 2.0L filter (11428575211 / HU 6014/1 z) does NOT fit the B58, and the 750i V8 filter is a different part again.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: '7 Series', y0: 2020, y1: 2022,
title: 'Engine Air Filter — 2020–2022 BMW 740i (G11/G12, 3.0L Turbo, B58)',
oemBrand: 'BMW (OEM)', oemPart: '13718577170',
rows: [
{ brand: 'BMW (OEM)', part: '13718577170', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '13718577170', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 28 037', price: '—', where: 'eBay', nolisting: true },
{ brand: 'WIX', part: 'WA9916', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter in the engine airbox — BMW <b>13718577170</b> (the same OE set also carries <b>13718691835</b>), the TALLER 67 mm element, verified for the LCI 740i by name in TecDoc data (the MANN C 28 037 application lists the G11 \'740i, Li 3.0 (B58B30C), 340 hp, 2019–2022\'; the FILTRON AP 028/9 data names the 7 (G11, G12) for this OE set). Maker-verified crosses: <b>MANN C 28 037</b>, <b>WIX WA9916</b>. <b>Conflict disclosed:</b> some listings lump this car with the SHORTER 13718577171 / C 28 038 element the X5/X6 take — that family\'s G11 application stops at the 2019 pre-LCI car, so check the number stamped on the old element or by VIN before ordering. <b>Traps:</b> 13718581691 is the X3/X4 M40i element and 13718699811 is the 750i V8 element — neither fits. The MAHLE cross is held (conflicting cross lists).'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: '7 Series', y0: 2020, y1: 2022,
title: 'Cabin Air Filter — 2020–2022 BMW 740i (G11/G12, 3.0L Turbo, B58)',
oemBrand: 'BMW (OEM)', oemPart: '64115A1BDB6',
rows: [
{ brand: 'BMW (OEM)', part: '64115A1BDB6', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '64115A1BDB6', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 23 014-2', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cabin microfilter SET — BMW <b>64115A1BDB6</b> is a set of TWO activated-charcoal cartridges in the passenger footwell, verified for the 7 Series by name in maker data (MANN\'s own model overview lists \'7 (G11/G12) 06/15–\' for the cross; febi 49649 lists the 7 (G11) and 7 (G12) for this OE number). Maker-verified cross: <b>MANN CUK 23 014-2</b> (the -2 is the two-piece set). <b>Traps:</b> the previous F01/F02 7 Series set (MANN CUK 2533-2 family) and the E65 set do NOT fit the G11/G12.'
},
{
partId: 'spark-plugs', make: 'BMW', model: '7 Series', y0: 2020, y1: 2022,
title: 'Spark Plugs — 2020–2022 BMW 740i (G11/G12, 3.0L Turbo, B58)',
oemBrand: 'NGK', oemPart: 'SILZKGR8C8S (95248)',
rows: [
{ brand: 'NGK', part: 'SILZKGR8C8S (95248)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKGR8C8S (95248)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Iridium plugs, set of 6 — NGK <b>SILZKGR8C8S</b> (stock <b>95248</b>), factory gap <b>0.8 mm</b>, preset — do not re-gap. Verified FOR THIS CAR BY NAME: NGK\'s own catalogue lists the 7 Series G11/G12 \'740, 745\' with engines B58B30C / B58B30M1 from 01/19 for this plug. <b>The BMW OE plug number is held by name:</b> the current B58TU BMW plug 12122455258 (= NGK SILZKGR8E8S 96206, which supersedes the 95248) is verified for the B58TU family, but no primary source found names the G11/G12 740i for that BMW number, so no BMW-box number is headlined — check by VIN. <b>Traps:</b> the Gen-1 B58 plug 12120040551 / NGK 94201 is the 2016–2019 pre-LCI 740i plug and does NOT fit the TU car, and the G70 740i plug 12125A523E0 is a different plug again.'
},
// Batch 855: BMW 7 Series 2025 (G70) depth — built 2026-12-12.
{
partId: 'engine-specs', make: 'BMW', model: '7 Series', engine: '3.0L Turbo (B58)', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 BMW 740i / 740i xDrive (3.0L Turbo I6, B58, 2,998 cm3, 375 hp, 398 lb-ft)',
oemBrand: 'BMW spec', oemPart: '3.0L TwinPower Turbo inline-6 (B58), 2,998 cm3, 375 hp, 398 lb-ft, 48V mild hybrid',
rows: [
{ brand: 'BMW spec', part: '3.0L turbo inline-6 engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '3.0L turbo inline-6 engine (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW dealer specification tables for the 2025 car, read this run: <b>3.0-liter BMW TwinPower Turbo inline 6-cylinder, 375 hp @ 5200-6250 rpm, 398 lb-ft, 48V mild hybrid system, 8-speed Steptronic</b> — the 740i is <b>rear-wheel drive</b> (0-60 mph in 5.2 seconds) and the 740i xDrive is all-wheel drive (4.9 seconds). EPA figures as published this run: <b>25 city / 31 highway / 28 combined mpg</b> (740i) and <b>24 / 31 / 27</b> (740i xDrive) on premium gasoline. Displacement <b>2,998 cm3</b> per the 2025 specification data read this run. The 2025 Owner\'s Manual itself prints the car\'s dimensions and the 19.5 gal tank in its Technical Data (pp.394-395) but no engine table, so the output figures stand on the BMW-channel spec tables named in the batch header. This is the G70 car — the i7 is a SEPARATE model in this catalog and nothing here is asserted for it. Grey rows.'
},
{
partId: 'engine-specs', make: 'BMW', model: '7 Series', engine: '3.0L Turbo PHEV', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 BMW 750e xDrive PHEV (3.0L Turbo I6 + Electric Motor, 483 hp System, 516 lb-ft)',
oemBrand: 'BMW spec', oemPart: '3.0L TwinPower Turbo inline-6 (B58) + electric motor, 483 hp system output, 516 lb-ft, plug-in hybrid',
rows: [
{ brand: 'BMW spec', part: '3.0L turbo inline-6 PHEV powertrain (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '3.0L turbo inline-6 PHEV powertrain (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The 750e xDrive pairs the <b>B58 3.0-liter turbo inline-six (308 hp from the gasoline engine alone per KBB\'s 2025 table) with an electric motor integrated into the 8-speed Steptronic</b> for a <b>system output of 483 hp and 516 lb-ft</b> (BMW dealer specification tables, MotorTrend and KBB, read this run), xDrive standard, 0-60 mph in 4.6 seconds. EPA data as published this run: <b>34 miles of electric range, 65 MPGe, and 25 mpg combined running on gasoline alone</b>. <b>Traps:</b> this is NOT the old G12 745e — its parts belong to a different car; and the high-voltage system is not a service part — no owner-serviceable hybrid component is listed anywhere in this batch. The i7 is a separate model and is fenced out. Grey rows.'
},
{
partId: 'engine-specs', make: 'BMW', model: '7 Series', engine: '4.4L V8 (S68)', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 BMW 760i xDrive (4.4L Twin-Turbo V8, S68, 4,395 cm3, 536 hp, 553 lb-ft)',
oemBrand: 'BMW spec', oemPart: '4.4L TwinPower Turbo V8 (S68), 4,395 cm3, 536 hp, 553 lb-ft, 48V mild hybrid',
rows: [
{ brand: 'BMW spec', part: '4.4L twin-turbo V8 engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '4.4L twin-turbo V8 engine (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW dealer specification tables for the 2025 car, read this run: <b>4.4-liter BMW TwinPower Turbo V-8, 536 hp @ 5200-6500 rpm, 553 lb-ft, 0-60 mph in 4.1 seconds, 48V mild hybrid technology, 8-speed Steptronic, xDrive only</b>; displacement <b>4,395 cm3</b> per the 2025 specification data read this run (engine displacement range 2,998 to 4,395 cc across the range). EPA figures as published this run: <b>18 city / 25 highway / 20 combined mpg</b> on premium gasoline. The engine is the S68 — the same engine family carried in this catalog\'s X7 M60i entries — but no X7 service number is asserted for this car in this batch (see the held filter and plug entries). The 2025 book prints no engine table, so these figures stand on the BMW-channel spec tables named in the batch header. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: '7 Series', engine: '3.0L Turbo (B58)', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 BMW 740i (BMW Longlife-01 FE / Longlife-22 FE++ Per the 2025 Book — Capacity HELD, Grade on Engine-Compartment Sign)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-01 FE or Longlife-22 FE++ — viscosity grade on the engine-compartment sign, capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'Longlife-01 FE / Longlife-22 FE++ motor oil (grade per engine-compartment sign)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Longlife-01 FE / Longlife-22 FE++ motor oil (grade per engine-compartment sign)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual, printed pp.368-369, read first-hand this run (mirror — see batch header): for topping up, <b>the following oil specifications apply — Gasoline engine: BMW Longlife-01 FE, BMW Longlife-22 FE++</b>; if no oil suitable for continuous use is available, up to 1 US quart of API SL / SM / SN oil may be added, and <b>the suitable viscosity grade is indicated on a sign in the engine compartment</b> — the 2025 book prints NO viscosity list and NO oil capacity, so both stay off this headline: fill and top up by the electronic oil-level measurement (pp.366-368), never to a printed litre figure. No oil additives (p.368). <b>Trap:</b> do not import an earlier G70 book\'s answer without checking its edition — the oil list is edition-specific in these books, and this batch stands on the VI/24 book named in the header. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: '7 Series', engine: '3.0L Turbo PHEV', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 BMW 750e xDrive PHEV (BMW Longlife-01 FE / Longlife-22 FE++ Per the 2025 Book — Capacity HELD)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-01 FE or Longlife-22 FE++ — viscosity grade on the engine-compartment sign, capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'Longlife-01 FE / Longlife-22 FE++ motor oil (grade per engine-compartment sign)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Longlife-01 FE / Longlife-22 FE++ motor oil (grade per engine-compartment sign)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual, printed pp.368-369, read first-hand this run (mirror — see batch header): for topping up, <b>the following oil specifications apply — Gasoline engine: BMW Longlife-01 FE, BMW Longlife-22 FE++</b>; if no oil suitable for continuous use is available, up to 1 US quart of API SL / SM / SN oil may be added, and <b>the suitable viscosity grade is indicated on a sign in the engine compartment</b> — the 2025 book prints NO viscosity list and NO oil capacity, so both stay off this headline: fill and top up by the electronic oil-level measurement (pp.366-368), never to a printed litre figure. No oil additives (p.368). The 750e\'s gasoline engine is the B58 six, and the book prints ONE gasoline top-up list for the whole book — no separate PHEV oil specification and no capacity for any car, so neither is published here. <b>Service note:</b> a plug-in hybrid\'s engine can run far fewer miles than the odometer shows — service follows the car\'s Condition Based Service display and the calendar, not engine hours guessed from mileage. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: '7 Series', engine: '4.4L V8 (S68)', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 BMW 760i xDrive (BMW Longlife-01 FE ONLY — Longlife-22 FE++ NOT Suitable for the 60i, Capacity HELD)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-01 FE — Longlife-22 FE++ expressly NOT suitable for the 60i gasoline engine, capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'Longlife-01 FE motor oil (grade per engine-compartment sign)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Longlife-01 FE motor oil (grade per engine-compartment sign)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual, printed pp.368-369, read first-hand this run (mirror — see batch header): the book\'s top-up list is Longlife-01 FE and Longlife-22 FE++, and it states in the same section <b>the BMW Longlife-22 FE++ oil specification is not suitable for the 60i gasoline engine</b> — the 760i is that 60i car, so for this car the book-supported fill is <b>Longlife-01 FE</b>, full stop. If no suitable oil is available, up to 1 US quart of API SL / SM / SN may be added. As on the six-cylinder cars, the 2025 book prints no viscosity list (grade on the engine-compartment sign) and no capacity — fill by the electronic measurement. <b>Trap:</b> a 0W-12 LL-22 FE++ oil bought for a 740i must never go into the 760i on the strength of the shared book page. Grey rows.'
},
{
partId: 'oil-filter', make: 'BMW', model: '7 Series', engine: '3.0L Turbo (B58)', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 BMW 740i / 750e (LCI B58 Cartridge — Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Cartridge — LCI B58 filter number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Oil filter cartridge (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter cartridge (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>held honestly, exactly as batches 824 and 833 held it for the X7 and 5 Series:</b> the pre-LCI B58 cartridge verified elsewhere in this catalog was never extended to the LCI (375 hp) generation because no maker source names the LCI car for it, and the 740i and 750e are that same LCI generation. This catalog\'s live 2020-2022 7 Series oil-filter entry (BMW 11427826799) belongs to the G11/G12 car and is NOT carried to the G70. The 2025 book prints no filter number and no source read this run names one for the 2025 G70 cars — so <b>no B58 cartridge number is carried across from another model</b>. This entry serves both B58 cars (740i and 750e); order by VIN and match the number on the cartridge removed. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'BMW', model: '7 Series', engine: '4.4L V8 (S68)', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 BMW 760i xDrive (S68 Cartridge — Number HELD for the G70, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Cartridge — S68 filter number HELD for this car, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Oil filter cartridge (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter cartridge (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>held honestly for THIS car:</b> a cartridge number for the S68 is verified in this catalog BY NAME for the X7 M60i (batch 824), but no source read this run names that cartridge for the 2025 G70 760i, and the 2025 book prints no filter number — so it is <b>not carried across models on the strength of the shared engine family</b>. Order by VIN and match the number on the cartridge removed. <b>Trap:</b> the B58 cartridge does NOT fit the V8, whatever a shared listing title suggests. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: '7 Series', engine: '3.0L Turbo (B58)', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 BMW 740i / 750e (B58 — Element Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Panel element — G70 element number HELD, order by VIN and engine',
rows: [
{ brand: 'BMW spec', part: 'Engine air filter element (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine air filter element (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>held honestly:</b> the 2025 Owner\'s Manual read this run prints no air element number, and no BMW or maker primary source read this run names an element for the 2025 G70 by name — the G11/G12 element verified in this catalog through 2022 (BMW 13718577170, live 7 Series entry) belongs to the previous generation\'s airbox and is NOT carried forward, and the B58 and V8 cars do not automatically share one element. This entry serves both B58 cars; order by VIN and engine, and match the element removed. (The i7 has no engine air filter at all — it is a separate model in this catalog and nothing here is asserted for it.) Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: '7 Series', engine: '4.4L V8 (S68)', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 BMW 760i xDrive (S68 — Element Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Panel element — G70 V8 element number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Engine air filter element (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine air filter element (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>held honestly:</b> the 2025 book prints no element number and no primary source read this run names one for the 2025 G70 V8 — the X7 M60i\'s verified pair (batch 824) belongs to the X7\'s airboxes and is NOT carried across to this sedan. Order by VIN and match the element removed; if the car takes a pair, the two sides are not assumed identical. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 BMW 7 Series (G70 Interior Filter — Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Interior filter / microfilter — G70 number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Cabin air filter (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Cabin air filter (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>held honestly, on this catalog\'s own evidence:</b> the set BMW <b>64115A1BDB6</b> is verified in this catalog for the G11/G12 7 Series (live 2020-2022 entry) and for the X7, and cross-reference catalogs attach it to every later BMW — but this catalog\'s live i5 entry states expressly that it is <b>NOT verified for the G60</b>, and no source read this run verifies it for the G70 either, so it is not published here for this car. The 2025 book confirms the interior filter as a service item (index: Interior filter, p.296) but prints no number. Order by VIN. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'BMW', model: '7 Series', engine: '3.0L Turbo (B58)', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 BMW 740i / 750e (LCI B58, Set of 6 — Plug Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Set of 6 — LCI B58 plug number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Spark plug set of 6 (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plug set of 6 (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>held honestly, exactly as batches 824 and 833 held it:</b> the pre-LCI B58 plug verified elsewhere in this catalog belongs to the earlier B58 generation — this catalog\'s live 2020-2022 7 Series plug entry (NGK SILZKGR8C8S) is scoped to the G11/G12 car — and no primary source names a plug for the LCI car. The 2025 book prints no plug number and no source read this run names one for the 2025 G70 cars — so <b>no plug number is carried across from another model or generation</b>. Set of 6; this entry serves both B58 cars (740i and 750e). Order by VIN and match the number on a plug removed from the car. Buy genuine — counterfeit iridium plugs are judged on seller and listing evidence, never price alone. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'BMW', model: '7 Series', engine: '4.4L V8 (S68)', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 BMW 760i xDrive (S68, Set of 8 — Plug Number HELD for the G70, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Set of 8 — S68 plug number HELD for this car, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Spark plug set of 8 (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plug set of 8 (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>held honestly for THIS car:</b> a plug number for the S68 is verified in this catalog BY NAME for the X7 M60i (batch 824), but no source read this run names it for the 2025 G70 760i, and the 2025 book prints no plug number — so it is <b>not carried across models on engine-family resemblance</b>. Set of 8. Order by VIN and match the number on a plug removed from the car. Buy genuine — counterfeit risk is judged on seller and listing evidence, never price alone. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Coolant / Antifreeze — 2025 BMW 7 Series (BMW LC-18 / HT-12 Green, 50:50 — Canister 83192468442)',
oemBrand: 'BMW (OEM)', oemPart: '83192468442 (LC-18 / HT-12 Green concentrate, 1 gal)',
rows: [
{ brand: 'BMW (OEM)', part: '83192468442 (LC-18 / HT-12 Green concentrate, 1 gal)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83192468442 (LC-18 / HT-12 Green concentrate, 1 gal)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual, printed pp.369-370, read first-hand this run (mirror — see batch header): <b>the vehicle manufacturer recommends using coolant with the BMW LC-18 specification; do not mix coolant additives of different colors; use a 50:50 mixing ratio of water to coolant additive</b> — and the level is correct when it is just below the max mark in the reservoir filler neck, checked cold, with <b>up to two coolant reservoirs depending on the drive variant</b> (the 750e\'s system is the two-reservoir case — check both). The LC-18 fill is the green HT-12: the canister number <b>83192468442</b> stands on this catalog\'s earlier BY-NAME verification (live X7 and 5 Series coolant entries: BMW service literature names this HT-12 canister for the LC-18 spec); the 2025 book confirms the LC-18 spec itself for this car. <b>Rule, unchanged:</b> blue G48 must NOT be added to an HT-12-filled car. <b>Held:</b> total system capacity — the book prints none, so none is published. Grey rows.'
},
{
partId: 'brake-fluid', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 BMW 7 Series (DOT 4 LV, BMW 83132405977)',
oemBrand: 'BMW (OEM)', oemPart: '83132405977 (DOT 4 LV, 1 L)',
rows: [
{ brand: 'BMW (OEM)', part: '83132405977 (DOT 4 LV, 1 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83132405977 (DOT 4 LV, 1 L)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec: <b>DOT 4 LV</b> (low-viscosity DOT 4, ISO 4925 Class 6), bottle BMW <b>83132405977</b>. Disclosure: the 2025 book read this run does NOT print a brake-fluid grade — what it verifies is brake fluid as a Condition Based Service item on this car; the grade and bottle stand on BMW AG\'s own part table as recorded in this catalog\'s live i5, X6, X7 and 5 Series entries, which identify 83132405977 as BMW\'s 1-litre DOT 4 LV bottle for this DSC generation. <b>Traps:</b> plain non-LV DOT 4 is not the specified fluid for this car\'s DSC/ABS hydraulics, and silicone DOT 5 is never acceptable. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Transmission Fluid — 2025 BMW 7 Series (8-Speed Steptronic — Fluid Spec and Capacity HELD)',
oemBrand: 'BMW spec', oemPart: '8-speed Steptronic automatic — ATF specification and capacity HELD, service by VIN',
rows: [
{ brand: 'BMW spec', part: 'Transmission fluid (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Transmission fluid (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>held honestly:</b> every 2025 car in scope uses the <b>8-speed Steptronic automatic</b> (2025 7 Series spec tables read this run; on the 750e the electric motor is integrated into this gearbox), but the 2025 Owner\'s Manual read this run prints NO transmission fluid specification, bottle number or capacity, and no BMW primary source read this run names one for the 2025 car — so none is published rather than borrowed from an earlier-car entry or a fluid maker\'s chart. Fluid, fill quantity and procedure come from BMW service data by VIN. Never substitute a generic multi-vehicle ATF on the strength of a retailer fitment line. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Transfer Case Fluid — 2025 BMW 7 Series xDrive — HELD (2025 Book Prints No Transfer Case Fluid)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the 2025 Owner\'s Manual read first-hand this run prints no transfer case (xDrive) fluid type, bottle number or capacity — its fluid sections cover fuel, engine oil, coolant and washer fluid only. No fluid is headlined rather than borrowed from an earlier-car book or a retailer chart. <b>Scope note:</b> the transfer case exists only on the xDrive cars (740i xDrive, 750e xDrive, 760i xDrive); the rear-wheel-drive 740i has no transfer case. Service by VIN in the meantime. Grey rows are placeholders only.'
},
{
partId: 'differential-fluid', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Differential / Axle Fluid — 2025 BMW 7 Series (Front / Rear Axle Drives) — HELD (No 2025 Primary Source)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> neither the 2025 book read this run nor any BMW primary source read this run prints a front or rear axle-drive fluid type, grade or capacity for the 2025 G70 — so none is headlined rather than guessed. Service by VIN through BMW service data. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Front Brake Pads — 2025 BMW 7 Series — HELD (No Primary Number Verified for 2025)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no BMW primary source read this run — and no live entry in this catalog — pins a pad set number to the 2025 G70, and front brakes split by trim and brake option on this car (the 740i, 750e and 760i do not share one front brake). The 2025 book covers the brake system as a service item only and prints no brake data. Order by VIN and brake option. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 BMW 7 Series — HELD (No Primary Number Verified for 2025)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no BMW primary source read this run — and no live entry in this catalog — pins a pad set number to the 2025 G70, and <b>Service note:</b> the rear calipers carry the electric parking brake — put them in service mode with a scan tool before pushing pistons back, never force them.. The 2025 book covers the brake system as a service item only and prints no brake data. Order by VIN and brake option. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Front Brake Rotors — 2025 BMW 7 Series — HELD (No Primary Number Verified for 2025)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no BMW primary source read this run — and no live entry in this catalog — pins a disc number or diameter to the 2025 G70, and the front discs split by trim/brake option. Measure the disc diameter and thickness on the car (the minimum thickness is stamped on the disc) and order by VIN — a disc bought off a generic application chart for the wrong brake option fits nothing. Priced each when ordered — rotors are replaced in pairs. The 2025 book covers the brake system as a service item only and prints no brake data. Order by VIN and brake option. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 BMW 7 Series — HELD (No Primary Number Verified for 2025)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no BMW primary source read this run — and no live entry in this catalog — pins a disc number or diameter to the 2025 G70, and Measure before ordering and confirm by VIN and brake option; the electric parking brake acts on these calipers (see the rear pads entry). Priced each when ordered — replaced in pairs. The 2025 book covers the brake system as a service item only and prints no brake data. Order by VIN and brake option. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Fuel — 2025 BMW 7 Series (AKI 91 Recommended, Minimum AKI 87, E10 Max — Tank 19.5 US gal / 74 L; 750e 17.2 gal)',
oemBrand: 'BMW spec', oemPart: 'Premium unleaded AKI 91, minimum AKI 87, max E10 — tank approx 19.5 US gal (74 L), 750e approx 17.2 gal',
rows: [
{ brand: 'BMW spec', part: 'Premium unleaded AKI 91 gasoline', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Premium unleaded AKI 91 gasoline', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual, read first-hand this run (mirror — see batch header): pp.365-366 — <b>Recommended gas quality: BMW recommends AKI 91. Minimum fuel grade: BMW recommends AKI 87</b>, with knocking possible at that minimum when starting at high outside temperatures and no effect on engine life; <b>fuels with a maximum ethanol content of 10%, i.e. E10, may be used</b>, the power and consumption specifications refer to operating with <b>RON 98 E10</b> fuel, fuels marked as containing metal must not be used, and leaded gasoline and metallic additives are prohibited. Tank: the book\'s Technical Data (p.395) prints <b>approx 19.5 US gal / 74 liters</b> as the sedan figure and lists weights for the 740i, 740i xDrive and 760i only — <b>no 750e section appears in the book pages read</b>; KBB\'s 2025 table (read this run) gives the 750e a <b>17.2 gal</b> tank, and that split is printed here rather than extending the book figure onto the PHEV. Buy from Top Tier retailers per the book\'s recommendation. The 750e burns this same gasoline in its engine; its charge port and high-voltage battery are not fuel-system service items. Grey rows.'
},
{
partId: 'tire', make: 'BMW', model: '7 Series', engine: '3.0L Turbo (B58)', y0: 2025, y1: 2025,
title: 'Tires — 2025 BMW 740i (Book Tables pp.333-336: 245/50 R19 at 35/35 psi, Staggered 20/21/22 in Options)',
oemBrand: 'BMW spec', oemPart: '245/50 R19; staggered 255/45 R20 + 285/40 R20, 255/40 R21 + 285/35 R21, HL 255/35 R22 + HL 285/30 R22 — pressures in companion',
rows: [
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual tire pressure tables, read first-hand this run (mirror — see batch header), cold tires, speeds up to 100 mph/160 km/h (pp.333-334): the table headed <b>740i, 740i xDrive</b> gives <b>245/50 R 19 105 H XL A/S — 35 psi front / 35 psi rear</b>, and staggered options <b>front 255/45 R 20 / rear 285/40 R 20, front 255/40 R 21 / rear 285/35 R 21 (the M+S 21 in fitment at 35 / 35 psi in the table), and HL front 255/35 R 22 / HL rear 285/30 R 22</b>. For speeds over 100 mph the following tables (pp.335-336) raise the fitments — use the table matching your speed and rating, and the tire pressure label on the driver\'s door pillar carries the same specifications and governs the actual car. <b>Trap:</b> apart from the 19 in fitment this car is STAGGERED on its options — front and rear do not interchange — and the 760i table on the same sizes is printed separately in the book; never copy one car\'s table onto the other. Grey rows.'
},
{
partId: 'tire', make: 'BMW', model: '7 Series', engine: '3.0L Turbo PHEV', y0: 2025, y1: 2025,
title: 'Tires — 2025 BMW 750e xDrive PHEV (Pressures HELD — No Separate 750e Table in the Book Pages Read, Door Label Governs)',
oemBrand: 'BMW spec', oemPart: 'Tire sizes per the door-pillar label — 750e pressure table HELD, see companion',
rows: [
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the 2025 Owner\'s Manual tire tables read first-hand this run (pp.333-336, mirror — see batch header) are headed for the 740i / 740i xDrive and the 760i xDrive only — <b>no separate 750e pressure table appears in the pages read</b>, and the 750e is the heaviest car in this batch, so neither gasoline car\'s pressures are copied onto it. The 750e runs the same G70 size family (245/50 R19 and the staggered 20/21/22 in options), but the governing source for YOUR car is the <b>tire pressure label on the driver\'s door pillar</b> plus the Tire Pressure Monitor values on the control display (book pp.332-333). Do not order four identical tires until the label confirms a square fitment — the option fitments in this range are staggered. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'BMW', model: '7 Series', engine: '4.4L V8 (S68)', y0: 2025, y1: 2025,
title: 'Tires — 2025 BMW 760i xDrive (Book Tables pp.333-336: Staggered 20 in at 32/32 psi A/S, 19/21/22 in Options)',
oemBrand: 'BMW spec', oemPart: '245/50 R19; staggered 255/45 R20 + 285/40 R20, 255/40 R21 + 285/35 R21, HL 255/35 R22 + HL 285/30 R22 — pressures in companion',
rows: [
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire (by size on the door-pillar label)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The 2025 book prints a SEPARATE 760i xDrive table (pp.333-334, read first-hand this run, mirror — see batch header) and its cold-tire values up to 100 mph/160 km/h include <b>staggered 20 in — front 255/45 R 20 105 H XL A/S 32 psi, rear 285/40 R 20 108 H XL A/S 32 psi</b>, alongside the <b>245/50 R 19</b> fitment and the staggered <b>255/40 R 21 + 285/35 R 21</b> and <b>HL 255/35 R 22 + HL 285/30 R 22</b> options, rising further in the over-100-mph tables (pp.335-336). The tables are printed per model in the book, so this entry is kept separate rather than merged — <b>never inflate a 760i to the 740i pressures or the other way round</b> — and the door-pillar label on the actual car governs. Grey rows.'
},
{
partId: 'spare-tire', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Spare Tire / Emergency Wheel — 2025 BMW 7 Series (T 155/80 R 19 114 M, 60 psi, Max 50 mph)',
oemBrand: 'BMW spec', oemPart: 'Emergency wheel T 155/80 R 19 114 M at 4.2 bar / 60 psi, max 50 mph (80 km/h)',
rows: [
{ brand: 'BMW spec', part: 'Emergency wheel T 155/80 R 19', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Emergency wheel T 155/80 R 19', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual tire tables, read first-hand this run (mirror — see batch header), printed in both the 740i and 760i tables (pp.333-334): <b>Emergency wheel T 155/80 R 19 114 M, pressure 4.2 bar / 60 psi, speed up to a max of 50 mph / 80 km/h</b>. The book also directs checking the emergency wheel\'s pressure regularly where equipped. Fitment is equipment-dependent — many 2025 cars carry the tire repair set instead (next entry) — so check what YOUR car actually carries before ordering a wheel. Temporary use only. Grey rows.'
},
{
partId: 'tire-mobility-kit', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Tire Repair Set — 2025 BMW 7 Series (Sealant Bottle + Compressor, Book pp.342-345 — Kit Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Tire repair set (sealant + compressor) — kit part number held',
rows: [
{ brand: 'BMW spec', part: 'Tire repair set', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Tire repair set', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual, printed pp.342-345, read first-hand this run (mirror — see batch header): depending on equipment the <b>tire repair set</b> is stored in the cargo area under the cargo area floor, at the left or right side of the cargo area, or behind a side trim panel — sealant bottle with filler hose and a compressor with its own tire pressure display; the set temporarily seals minor tire damage (it may be insufficient if the damage measures more than approx 0.16 in / 4 mm) so driving can continue at up to 50 mph / 80 km/h for up to 125 miles / 200 km. <b>Held:</b> the BMW kit number — the book prints none, so none is published; check the sealant bottle\'s expiry date whenever the set is checked and replace an expired or used bottle by VIN. Grey rows.'
},
{
partId: 'lug-nuts', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Wheel Bolts — 2025 BMW 7 Series (Bolts, Not Nuts; 140 Nm / 101 lb-ft, Book Wheel-Change Section)',
oemBrand: 'BMW spec', oemPart: 'Wheel bolts — tightening torque 140 Nm (101 lb-ft) per the 2025 book',
rows: [
{ brand: 'BMW spec', part: 'Wheel bolts (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel bolts (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual, read first-hand this run (mirror — see batch header): the 7 Series fastens its wheels with <b>lug bolts</b>, and the wheel-change / lug-bolt-lock section states <b>the tightening torque is 101 lbs ft / 140 Nm</b> (the book also warns to use only a lug wrench, never an impact wrench, on the wheel lock bolt). This matches the live G-chassis BMW figures in this catalog — here verified in the 2025 7 Series book itself. The OE bolt part number is not printed in the book and stays held — order by VIN. Grey rows.'
},
{
partId: 'wheel-rim', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Wheels / Rims — 2025 BMW 7 Series (19-22 in per Book Tire Tables, Staggered Options — Wheel Part Numbers HELD)',
oemBrand: 'BMW spec', oemPart: '19, 20, 21 and 22 in wheels per the book tire tables, staggered option fitments — wheel numbers held',
rows: [
{ brand: 'BMW spec', part: 'Wheel (by VIN / style on the car)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wheel (by VIN / style on the car)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The 2025 book\'s tire tables (pp.333-336, read first-hand this run) approve <b>19 in, 20 in, 21 in and 22 in</b> fitments for this car. The option fitments are staggered, so front and rear wheels differ in width and a set of four identical wheels is the wrong buy on those fitments. <b>Held:</b> BMW wheel style/part numbers and the hub data — the book prints the bolt torque but not the bolt pattern or bore, and no fitment source read this run verifies hub data for the 2025 G70 by name, so none is published rather than borrowed from the G11/G12 or an i7 listing. Order by VIN and match the style and size on the car. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'TPMS — 2025 BMW 7 Series (Tire Pressure Monitor With Wheel Sensors — Sensor Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Direct Tire Pressure Monitor — sensor part number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual, read first-hand this run (mirror — see batch header): the car\'s <b>Tire Pressure Monitor</b> uses sensors in the tire valves measuring pressure and temperature, shows the current and target pressures for each mounted tire on the control display (pp.332-333, 347ff), and a TPM reset is required for tires that cannot be found in the display\'s pressure values — a direct, sensor-based system, not an ABS-inferred one. <b>Held:</b> the wheel sensor\'s BMW part number — the book prints none and no primary source read this run names one for the 2025 car, so no universal-sensor number is published on resemblance. Order by VIN; a sensor swap is finished with the TPM reset procedure in the book. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: '12V Battery — 2025 BMW 7 Series (Maintenance-Free, Registration Required — Size and Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Maintenance-free 12V battery, register after replacement — case size / Ah HELD',
rows: [
{ brand: 'BMW spec', part: '12V battery (match the old label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '12V battery (match the old label)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual, printed pp.377-378, read first-hand this run (mirror — see batch header): <b>the vehicle battery is maintenance-free</b>, only vehicle batteries recommended by the vehicle manufacturer may be used, charging is only via the jump-start terminals in the engine compartment, and the manufacturer recommends <b>registering the battery to the vehicle after it has been changed</b> — once registered, all comfort features are available without limitation. <b>Held:</b> the book prints NO case size, Ah or cold-cranking figure and no battery part number, so none is published — match the group size and rating on the label of the battery fitted, and register the replacement. <b>Separate parts, same pages:</b> the 48V Mild Hybrid battery (under the cargo area floor, p.379) must not be exchanged or worked on, and the 750e\'s high-voltage battery is likewise not a service part — neither is this entry. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Key Fob Battery — 2025 BMW 7 Series (CR2032 3V, Positive Side DOWN — G70-Book Verification Disclosed)',
oemBrand: 'BMW spec', oemPart: 'CR2032 3V',
rows: [
{ brand: 'BMW spec', part: 'CR2032 3V coin battery', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'CR2032 3V coin battery', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure first: <b>the 2025 book\'s own vehicle-key page was not reached first-hand this run</b> (see batch header), so this cell stands on the G70 book family\'s verification read this run: the G70 Owner\'s Manual as reproduced in the sources read this run states <b>insert a type CR 2032 3V battery with the positive terminal facing down</b>, and the same-platform X7 and 5 Series books read first-hand for batches 824 and 833 print the identical cell and orientation. The orientation is the trap: positive DOWN in this key, the reverse of most fobs. The general rule stands alongside it: always replace the discharged battery with one of the same voltage, the same size and the same specification. If a future run reads the 2025 7 Series book\'s key page and finds a different cell, this entry is corrected then — until then the figure is carried on the disclosed basis above, not dressed up as a first-hand 2025 read. Grey rows.'
},
{
partId: 'wiper-blades', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Wiper Blades — 2025 BMW 7 Series (Front Pair Only, Sedan — Sizes and Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Front wiper blades — blade sizes and part number HELD, match the blades fitted',
rows: [
{ brand: 'BMW spec', part: 'Wiper blades (match the blades fitted)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wiper blades (match the blades fitted)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual, printed p.376, read first-hand this run (mirror — see batch header): the book gives the front-blade procedure (bring the wipers into the fold-out position first, hold the arm throughout so a bare arm cannot fall onto the windshield). <b>Held honestly:</b> the book prints NO blade lengths and NO part number, and no maker source read this run ties a blade set to the 2025 G70 by name, so NO size is published rather than borrowed from the G11/G12 or the i7 entry. This sedan has <b>front wipers only — there is no rear wiper</b>. Measure the blades fitted before ordering. Grey rows.'
},
{
partId: 'washer-fluid', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Windshield Washer Fluid — 2025 BMW 7 Series (Tap Water + Washer Concentrate, One Tank, Min Fill 0.4 US gal / 2 L — Book pp.371-372)',
oemBrand: 'BMW spec', oemPart: 'Windshield washer concentrate mixed with tap water — recommended minimum fill quantity 0.4 US gal / 2 liters per the book',
rows: [
{ brand: 'BMW spec', part: 'Windshield washer fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Windshield washer fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual, printed pp.371-372, read first-hand this run (mirror — see batch header): <b>all spray nozzles are supplied from one tank; use a mixture of tap water and windshield washer concentrate</b> (a concentrate with antifreeze where winter protection is wanted), the book recommends BMW\'s Windshield Washer Concentrate or equivalent, and it prints a <b>recommended minimum fill quantity of 0.4 US gal / 2 liters</b>. <b>Held:</b> the total reservoir capacity — the pages read this run print no total, so none is published; fill to the neck. Never engine coolant in this tank, and do not add silicon-containing additives. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 BMW 7 Series — HELD / NEEDS CONFIRMATION (Read the Underhood Label)',
oemBrand: 'BMW spec', oemPart: 'HELD — refrigerant type and charge NEED CONFIRMATION from the underhood label',
rows: [
{ brand: 'BMW spec', part: 'HELD — see underhood refrigerant label', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD — see underhood refrigerant label', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly — NEEDS CONFIRMATION:</b> the 2025 Owner\'s Manual read first-hand this run prints no refrigerant type and no charge amount in the sections read, and no BMW primary source read this run states one for the 2025 G70 — so neither is published here rather than asserted from the model line\'s general practice. The underhood refrigerant label on YOUR car states both the type and the charge and governs over any general guide: match it exactly, and never charge one refrigerant type into a system built for another. A/C service is certified-technician work. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Headlights / Exterior Lights — 2025 BMW 7 Series (All LED, Book pp.376-377 — No Replaceable Bulb)',
oemBrand: 'BMW spec', oemPart: 'LED headlights and lights — no replaceable bulb, assembly by VIN',
rows: [
{ brand: 'BMW spec', part: 'LED headlight assembly (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'LED headlight assembly (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual, printed pp.376-377, read first-hand this run (mirror — see batch header): <b>all headlights and lights are designed using LED technology at least</b>, and in the event of a malfunction the manufacturer recommends having the work performed by an authorized or qualified service center — there is <b>no replaceable bulb</b> to order for this car. The same pages note the inside of the headlight glass can fog in cool or humid weather and clears with the lights on; persistent water droplets mean the headlight needs checking, not a bulb. Do not order a halogen or HID capsule for this car on the strength of a generic bulb guide. Assembly numbers stay held, order by VIN. Grey rows.'
},
{
partId: 'fuses-relays', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Fuses — 2025 BMW 7 Series (No Table in the Book — Layout at fusecard.bmw.com, Book p.379)',
oemBrand: 'BMW spec', oemPart: 'Fuse layout online only (fusecard.bmw.com) — never substitute a different color or amperage',
rows: [
{ brand: 'BMW spec', part: 'Fuse (rating per fusecard.bmw.com layout)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Fuse (rating per fusecard.bmw.com layout)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual, printed p.379, read first-hand this run (mirror — see batch header): <b>the fuses are located at different places in the vehicle, and information on the fuse layout and the positions of the fuse boxes is available on the Internet: fusecard.bmw.com</b> — the book prints NO fuse table, so no fuse assignment or rating is published here. The book\'s warning governs every replacement: <b>never attempt to repair a blown fuse, and do not replace a nonworking fuse with a substitute of another color or amperage rating</b> — incorrect or repaired fuses can overload electrical lines and cause a fire. Pull the layout for your VIN before pulling a fuse. Grey rows.'
},
{
partId: 'drive-belt', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Drive Belt — 2025 BMW 7 Series (Ribbed Accessory Belt, All Engines — Belt Number HELD, Order by VIN)',
oemBrand: 'BMW spec', oemPart: 'Ribbed accessory drive belt — belt part number HELD, order by VIN',
rows: [
{ brand: 'BMW spec', part: 'Drive belt (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Drive belt (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>held honestly:</b> the 2025 Owner\'s Manual read this run prints no drive-belt number, routing or length for any engine in this batch, and no maker primary source read this run names a belt for the 2025 G70 — the B58, PHEV and S68 cars do not automatically share one belt, so no number is published rather than borrowed from another BMW model. Order by VIN and engine, lay any candidate against the old belt for rib count and length, and inspect the automatic tensioner and idlers with the belt off. Grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Ignition Coils — 2025 BMW 7 Series — HELD (No G70 Primary Coil Number Verified)',
oemBrand: 'BMW spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the 2025 specification tables read this run confirm coil-on-plug ignition on these engines in general terms, but no BMW or maker primary source read this run pins a coil number to the 2025 G70 by engine — so no coil is headlined rather than guessed, and no coil number is borrowed from the G11/G12 7 Series, the X7 or the 5 Series. Confirm by VIN at a BMW dealer, and swap a suspect coil to another cylinder to see whether the misfire follows it before buying anything. Grey rows are placeholders only.'
},
// Batch 1025: BMW 7 Series 2026 first layer — built 2026-12-14.
{
partId: 'engine-specs', make: 'BMW', model: '7 Series', engine: '3.0L Turbo (B58)', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 BMW 740i / 740i xDrive (3.0L Turbo I6, Automatic (S8), Premium — EPA-Verified Configuration; Output Carried, See Companion)',
oemBrand: 'BMW spec', oemPart: '3.0L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline (EPA 2026 listings) — output figures carried in companion',
rows: [
{ brand: 'BMW spec', part: '3.0L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline (EPA 2026 listings) — output figures carried in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '3.0L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline (EPA 2026 listings) — output figures carried in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 BMW 7 Series listings (read first-hand this run) verify the configuration for 2026: <b>2026 BMW 740i Sedan and 740i xDrive Sedan — 3.0 L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline</b>; the rear-drive 740i rates <b>28 MPG combined (25 city / 31 hwy), 546 miles total range</b> and the xDrive car <b>27 MPG combined (24 / 31), 526 miles</b>. CARRIED CONTEXT (labelled, not 2026 verification): output <b>375 hp / 398 lb-ft, 2,998 cm3, 48V mild hybrid, B58</b> is carried from this catalog\'s live 2025 7 Series layer — no BMW USA or BMW Group press page for the 2026 car was read first-hand this run (search did not surface one), so no output figure is headlined as 2026-verified. <b>Fence:</b> the i7 is a SEPARATE electric model — no i7 figure is used here. Grey rows.'
},
{
partId: 'engine-specs', make: 'BMW', model: '7 Series', engine: '3.0L Turbo PHEV', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 BMW 750e xDrive PHEV (3.0L Turbo I6, Automatic (S8), Premium And Electricity — EPA-Verified Configuration; System Output Carried)',
oemBrand: 'BMW spec', oemPart: '3.0L, 6 cyl, Automatic (S8), Turbo, Premium and Electricity, plug-in hybrid (EPA 2026 listing) — system output carried in companion',
rows: [
{ brand: 'BMW spec', part: '3.0L, 6 cyl, Automatic (S8), Turbo, Premium and Electricity, plug-in hybrid (EPA 2026 listing) — system output carried in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '3.0L, 6 cyl, Automatic (S8), Turbo, Premium and Electricity, plug-in hybrid (EPA 2026 listing) — system output carried in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 listings (read first-hand this run) verify this car for 2026: <b>2026 BMW 750e xDrive Sedan — 3.0 L, 6 cyl, Automatic (S8), Turbo, Premium and Electricity, All-Wheel Drive, 70 MPGe combined, 24 MPG combined on gasoline, 460 miles total range</b> (EPA lists 35 miles Elec + Gas, all-electric 0-34 miles). CARRIED CONTEXT (labelled, not 2026 verification): system output <b>483 hp / 516 lb-ft</b> (B58 six + electric motor integrated into the 8-speed) is carried from this catalog\'s live 2025 layer — no 2026 BMW primary page was read this run. <b>Traps:</b> the gasoline engine alone is not the system output; the i7 is a separate electric model and is fenced out. Grey rows.'
},
{
partId: 'engine-specs', make: 'BMW', model: '7 Series', engine: '4.4L V8 (S68)', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 BMW 760i xDrive (4.4L V8, Automatic (S8), Premium — EPA-Verified Configuration; Output Carried, See Companion)',
oemBrand: 'BMW spec', oemPart: '4.4L, 8 cyl, Automatic (S8), Turbo, Premium Gasoline (EPA 2026 listing) — output figures carried in companion',
rows: [
{ brand: 'BMW spec', part: '4.4L, 8 cyl, Automatic (S8), Turbo, Premium Gasoline (EPA 2026 listing) — output figures carried in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '4.4L, 8 cyl, Automatic (S8), Turbo, Premium Gasoline (EPA 2026 listing) — output figures carried in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 listings (read first-hand this run) verify the configuration for 2026: <b>2026 BMW 760i xDrive Sedan — 4.4 L, 8 cyl, Automatic (S8), Turbo, Premium Gasoline, 20 MPG combined (18 city / 25 hwy), 390 miles total range</b>, xDrive only. CARRIED CONTEXT (labelled, not 2026 verification): output <b>536 hp / 553 lb-ft, 4,395 cm3, 48V mild hybrid, S68</b> is carried from this catalog\'s live 2025 layer — no BMW USA or BMW Group press page for the 2026 car was read first-hand this run. <b>Fence:</b> no i7 (electric, separate model) or X7 M60i figure is borrowed for this sedan. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: '7 Series', engine: '3.0L Turbo (B58)', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 BMW 740i / 750e (Longlife-01 FE / Longlife-22 FE++ CARRIED From The Live 2025 Layer — Capacity HELD)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-01 FE or Longlife-22 FE++ — CARRIED from the live 2025 layer, see companion; viscosity grade on the engine-compartment sign, capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'BMW Longlife-01 FE or Longlife-22 FE++ — CARRIED from the live 2025 layer, see companion; viscosity grade on the engine-compartment sign, capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'BMW Longlife-01 FE or Longlife-22 FE++ — CARRIED from the live 2025 layer, see companion; viscosity grade on the engine-compartment sign, capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 BMW primary source read this run prints an oil approval, grade or capacity, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled): this catalog\'s live 2025 7 Series layer records from the 2025 Owner\'s Manual (pp.368-369) — <b>Gasoline engine: BMW Longlife-01 FE, BMW Longlife-22 FE++</b>; up to 1 US quart of API SL / SM / SN if no suitable oil is available; <b>the suitable viscosity grade is on a sign in the engine compartment</b>; the book prints NO viscosity list and NO capacity — fill by the electronic oil-level measurement. This entry serves both B58 cars (740i and 750e), as the live layer\'s entry does. Confirm in the 2026 book for your VIN before buying. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: '7 Series', engine: '4.4L V8 (S68)', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 BMW 760i xDrive (Longlife-01 FE ONLY CARRIED From The Live 2025 Layer — Longlife-22 FE++ NOT Suitable For The 60i, Capacity HELD)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-01 FE — CARRIED from the live 2025 layer, see companion; Longlife-22 FE++ expressly NOT suitable for the 60i gasoline engine, capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'BMW Longlife-01 FE — CARRIED from the live 2025 layer, see companion; Longlife-22 FE++ expressly NOT suitable for the 60i gasoline engine, capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'BMW Longlife-01 FE — CARRIED from the live 2025 layer, see companion; Longlife-22 FE++ expressly NOT suitable for the 60i gasoline engine, capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 BMW primary source read this run prints an oil approval, grade or capacity. CARRIED CONTEXT (labelled): this catalog\'s live 2025 layer records from the 2025 Owner\'s Manual (pp.368-369) that the book\'s top-up list is Longlife-01 FE and Longlife-22 FE++ AND that <b>the BMW Longlife-22 FE++ oil specification is not suitable for the 60i gasoline engine</b> — the 760i is that 60i car, so its carried fill is <b>Longlife-01 FE only</b>. No viscosity list or capacity is printed in that book (grade on the engine-compartment sign; fill by electronic measurement). <b>Trap:</b> a 0W-12 LL-22 FE++ oil bought for a 740i must never go into the 760i. Confirm in the 2026 book by VIN. Grey rows.'
},
{
partId: 'oil-filter', make: 'BMW', model: '7 Series', engine: '3.0L Turbo (B58)', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 BMW 740i / 750e (B58 Cartridge — Number HELD For 2026, Order By VIN)',
oemBrand: 'BMW spec', oemPart: 'Oil filter cartridge (each, by VIN) — number HELD for 2026, see companion',
rows: [
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN) — number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN) — number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 G70 B58 cartridge number, so none is headlined and none is carried as a headline. This catalog\'s live 2025 7 Series layer HELD this same scope: the pre-LCI B58 cartridge verified elsewhere was never extended to the LCI (375 hp) generation, and the live 2020-2022 7 Series number <b>11427826799</b> belongs to the G11/G12 car and is NOT carried to the G70 — it appears here only as that warning. This entry serves both B58 cars (740i and 750e); order by VIN and match the cartridge removed. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: '7 Series', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 BMW 7 Series (LC-18 / HT-12 Green, 83192468442 CARRIED From The Live 2025 Layer — See Companion)',
oemBrand: 'BMW (OEM)', oemPart: '83192468442 (LC-18 / HT-12 Green concentrate, 1 gal) — CARRIED from the live 2025 layer, see companion',
rows: [
{ brand: 'BMW (OEM)', part: '83192468442 (LC-18 / HT-12 Green concentrate, 1 gal) — CARRIED from the live 2025 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83192468442 (LC-18 / HT-12 Green concentrate, 1 gal) — CARRIED from the live 2025 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 BMW primary source read this run prints a coolant spec or canister number. CARRIED CONTEXT (labelled): this catalog\'s live 2025 7 Series layer records from the 2025 Owner\'s Manual (pp.369-370) — <b>BMW LC-18 specification; do not mix coolant additives of different colors; 50:50 water to coolant additive</b>, level just below the max mark checked cold, with <b>up to two coolant reservoirs depending on drive variant</b> (the 750e is the two-reservoir case — check both) — and the green HT-12 canister <b>83192468442</b> standing on earlier by-name verification in that layer. <b>Rule:</b> blue G48 must NOT be added to an HT-12-filled car. Total capacity was printed in neither layer and stays HELD. Confirm the colour in your reservoir before any fill. Grey rows.'
},
{
partId: 'brake-fluid', make: 'BMW', model: '7 Series', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 BMW 7 Series (DOT 4 LV, 83132405977 CARRIED From The Live 2025 Layer — See Companion)',
oemBrand: 'BMW (OEM)', oemPart: '83132405977 (DOT 4 LV, 1 L) — CARRIED from the live 2025 layer, see companion',
rows: [
{ brand: 'BMW (OEM)', part: '83132405977 (DOT 4 LV, 1 L) — CARRIED from the live 2025 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83132405977 (DOT 4 LV, 1 L) — CARRIED from the live 2025 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 BMW primary source read this run prints a brake-fluid grade or bottle number. CARRIED CONTEXT (labelled): this catalog\'s live 2025 7 Series layer records <b>DOT 4 LV (low-viscosity DOT 4, ISO 4925 Class 6), bottle BMW 83132405977</b>, identified there as BMW\'s 1-litre DOT 4 LV bottle for this DSC generation from BMW AG\'s part table as recorded in the live i5 / X6 / X7 / 5 Series entries; the 2025 book itself prints no grade. <b>Traps:</b> plain non-LV DOT 4 is not the carried spec for this DSC generation, and silicone DOT 5 is never acceptable. Only new fluid from a sealed container. Confirm by VIN before buying. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: '7 Series', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 BMW 7 Series (8-Speed Automatic (S8) Verified For 2026 — Fluid Spec And Capacity HELD)',
oemBrand: 'BMW spec', oemPart: '8-speed automatic (Automatic (S8), EPA-verified for 2026) — ATF specification and capacity HELD, service by VIN',
rows: [
{ brand: 'BMW spec', part: '8-speed automatic (Automatic (S8), EPA-verified for 2026) — ATF specification and capacity HELD, service by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '8-speed automatic (Automatic (S8), EPA-verified for 2026) — ATF specification and capacity HELD, service by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026: every US 2026 7 Series in scope runs an <b>Automatic (S8)</b> — an 8-speed automatic (EPA FuelEconomy.gov 2026 listings, read first-hand this run: Automatic (S8) on all four configurations; on the 750e the electric motor is integrated into this gearbox, per the carried 2025 context). <b>Held honestly:</b> no source read this run prints the 2026 ATF specification, bottle number or capacity, so none is printed — the live 2025 layer held this same scope on the same basis. Fluid, fill quantity and procedure come from BMW service data by VIN; never substitute a generic multi-vehicle ATF on a retailer fitment line. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'BMW', model: '7 Series', y0: 2026, y1: 2026,
title: 'Fuel — 2026 BMW 7 Series (Premium Gasoline — EPA: 740i 28 Combined / 740i xDrive 27 / 760i 20 / 750e 70 MPGe + 24 MPG Gas, 35 Miles Electric)',
oemBrand: 'BMW spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings) — 750e also electricity; octane and tank detail carried in companion',
rows: [
{ brand: 'BMW spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings) — 750e also electricity; octane and tank detail carried in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings) — 750e also electricity; octane and tank detail carried in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 BMW 7 Series listings (read first-hand this run) govern this headline: <b>every 2026 car runs Premium Gasoline</b> — 740i <b>28 MPG combined (25 / 31), 546 miles total range</b>; 740i xDrive <b>27 MPG (24 / 31), 526 miles</b>; 760i xDrive <b>20 MPG (18 / 25), 390 miles</b>; 750e xDrive <b>70 MPGe combined, 24 MPG combined on gasoline, 35 miles Elec + Gas (all-electric 0-34 miles), 460 miles total range</b>. CARRIED CONTEXT (labelled, not 2026 verification): the live 2025 layer records AKI 91 recommended / minimum AKI 87 / E10 max and tanks of approx 19.5 US gal (750e 17.2 gal on a secondary table there) — EPA prints no tank or octane number for 2026 in the pages read, so neither is headlined here. <b>Fence:</b> no i7 electric figure is used in this gasoline entry. Grey rows.'
},
// Batch 1212: BMW 7 Series 2023 GAP layer — built 2026-12-16.
{
partId: 'engine-specs', make: 'BMW', model: '7 Series', y0: 2023, y1: 2023,
title: 'Engine Specifications — 2023 BMW 7 Series (G70, All-New Seventh Generation) — 740i 375 hp 3.0L Turbo Six (B58TU2) And 760i xDrive 536 hp 4.4L Turbo V8 (S68), EPA-Certified For 2023',
oemBrand: 'BMW spec', oemPart: '740i: 3.0L TwinPower Turbo inline-6 (B58TU2), 375 hp @ 5,200-6,250 rpm, 383 lb-ft @ 1,850-5,000 rpm (398 lb-ft brief mild-hybrid boost), 48V mild hybrid, rear-wheel drive; 760i xDrive: 4.4L TwinPower Turbo V8 (S68), 536 hp @ 5,200-6,500 rpm, 553 lb-ft @ 1,800-5,000 rpm, 48V mild hybrid, all-wheel drive — both 8-speed Steptronic Sport, EPA-certified for 2023',
rows: [
{ brand: 'BMW spec', part: '740i: 3.0L TwinPower Turbo inline-6 (B58TU2), 375 hp @ 5,200-6,250 rpm, 383 lb-ft @ 1,850-5,000 rpm (398 lb-ft brief mild-hybrid boost), 48V mild hybrid, rear-wheel drive; 760i xDrive: 4.4L TwinPower Turbo V8 (S68), 536 hp @ 5,200-6,500 rpm, 553 lb-ft @ 1,800-5,000 rpm, 48V mild hybrid, all-wheel drive — both 8-speed Steptronic Sport, EPA-certified for 2023', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '740i: 3.0L TwinPower Turbo inline-6 (B58TU2), 375 hp @ 5,200-6,250 rpm, 383 lb-ft @ 1,850-5,000 rpm (398 lb-ft brief mild-hybrid boost), 48V mild hybrid, rear-wheel drive; 760i xDrive: 4.4L TwinPower Turbo V8 (S68), 536 hp @ 5,200-6,500 rpm, 553 lb-ft @ 1,800-5,000 rpm, 48V mild hybrid, all-wheel drive — both 8-speed Steptronic Sport, EPA-certified for 2023', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2023 from primary sources read first-hand this run. The EPA certifies the US 2023 7 Series in exactly TWO gasoline configurations: <b>740i Sedan — 3.0 L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline</b>, Engine Descriptor <b>SIDI & PFI; Mild Hybrid</b>, rear-wheel drive; and <b>760i xDrive Sedan — 4.4 L, 8 cyl, Automatic (S8), Turbo, Premium Gasoline</b>, Engine Descriptor <b>SIDI; Mild Hybrid</b>, all-wheel drive — see the fuel entry for the per-car figures. BMW of North America\'s own US press release for the car (April 20, 2022, read first-hand in full) confirms this is the <b>all-new seventh-generation (G70)</b> car, US launch Q4 2022, and gives the outputs: the 740i\'s substantially upgraded 3.0-liter TwinPower Turbo six, dubbed <b>B58TU2</b> (Miller cycle, redesigned intake ports and combustion chambers, dual injection, 48V mild hybrid), is rated <b>375 hp</b> with peak torque of <b>383 lb-ft</b>, briefly boostable to <b>398 lb-ft</b> by the mild-hybrid system — 398 is the boost figure, never the base figure; the 760i xDrive\'s new 4.4-liter TwinPower Turbo V8 makes <b>536 hp and 553 lb-ft</b>. The release\'s specifications table names the engine types <b>(B58TU2)</b> and <b>(S68)</b> and prints the rated speeds: <b>375 hp @ 5,200-6,250 rpm, 383 lb-ft @ 1,850-5,000 rpm</b> (740i) and <b>536 hp @ 5,200-6,500 rpm, 553 lb-ft @ 1,800-5,000 rpm</b> (760i xDrive), both with the <b>8-speed Sport Steptronic</b>. <b>Disclosed discrepancy:</b> the release body text estimates 0-60 mph at 5.0 seconds (740i) / 4.2 seconds (760i xDrive) while its own specifications table prints 5.2 / 4.1 — neither is headlined here. Base MSRPs per the release and the EPA listing alike: <b>$93,300 (740i) / $113,600 (760i xDrive)</b>, plus $995 destination per the release. <b>Fences:</b> there is NO 2023 750e plug-in hybrid and NO 2023 740i xDrive on the EPA record (both enter this catalog in later-year layers — do not extend them back); the electric i7 xDrive60 is a SEPARATE picker model in this catalog with its own live entries covering 2023-2025 and is not asserted here; the G11/G12 7 Series (to 2022) is the previous generation and its figures stay in its own layer. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: '7 Series', y0: 2023, y1: 2023,
title: 'Engine Oil — 2023 BMW 7 Series (G70) (BMW Longlife-01 FE / Longlife-22 FE++ CARRIED From The Live 2025 G70 Layer — 760i xDrive: Longlife-01 FE ONLY — Capacity HELD)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-01 FE or Longlife-22 FE++ (740i) / BMW Longlife-01 FE ONLY (760i xDrive — Longlife-22 FE++ expressly NOT suitable for the 60i) — CARRIED from the live 2025 G70 layer, see companion; viscosity grade on the engine-compartment sign, capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'BMW Longlife-01 FE or Longlife-22 FE++ (740i) / BMW Longlife-01 FE ONLY (760i xDrive — Longlife-22 FE++ expressly NOT suitable for the 60i) — CARRIED from the live 2025 G70 layer, see companion; viscosity grade on the engine-compartment sign, capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'BMW Longlife-01 FE or Longlife-22 FE++ (740i) / BMW Longlife-01 FE ONLY (760i xDrive — Longlife-22 FE++ expressly NOT suitable for the 60i) — CARRIED from the live 2025 G70 layer, see companion; viscosity grade on the engine-compartment sign, capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2023 verification. No 2023 BMW primary source read this run prints an oil approval, viscosity grade or capacity, so none is headlined as 2023-verified — the same carry the live 2026 G70 layer made. CARRIED CONTEXT (labelled; SOURCE LAYER: the live 2025 G70 layer of this same generation, which records the 2025 Owner\'s Manual, printed pp.368-369, read first-hand there): for topping up, <b>Gasoline engine: BMW Longlife-01 FE, BMW Longlife-22 FE++</b>; if no oil suitable for continuous use is available, up to 1 US quart of API SL / SM / SN oil may be added; <b>the suitable viscosity grade is indicated on a sign in the engine compartment</b> — that book prints NO viscosity list and NO oil capacity, so both stay off this headline: fill and top up by the electronic oil-level measurement. <b>Engine split carried with it:</b> the same book section states <b>the BMW Longlife-22 FE++ oil specification is not suitable for the 60i gasoline engine</b> — the 760i xDrive is that 60i car, so its carried fill is Longlife-01 FE only; a 0W-12 LL-22 FE++ oil bought for a 740i must never go into the 760i on the strength of the shared book page. <b>Generation fence:</b> no G11/G12-layer oil figure is carried across the redesign, and no earlier-generation figure is printed here. Confirm in the 2023 book for your VIN before buying. Grey rows.'
},
{
partId: 'oil-filter', make: 'BMW', model: '7 Series', y0: 2023, y1: 2023,
title: 'Oil Filter — 2023 BMW 7 Series (G70) (Cartridge — Number HELD For 2023, Order By VIN And Engine)',
oemBrand: 'BMW spec', oemPart: 'Oil filter cartridge (each, by VIN and engine) — number HELD for 2023, see companion',
rows: [
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN and engine) — number HELD for 2023, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN and engine) — number HELD for 2023, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2023:</b> no BMW primary source read this run prints a G70 cartridge number for the 2023 car, so none is headlined — both adjacent G70 layers held their numbers the same way (the live 2025 layer holds the B58 and the S68 cartridge numbers separately, and the live 2026 layer holds the B58 number as well), so there is no same-generation verified number in this catalog to carry. The earlier-generation number is named here only as do-not-carry context: <b>11427826799</b> is the cartridge verified in this catalog for the G11/G12 740i at 2020-2022 — it belongs to the previous-generation car and is NOT asserted for the G70. <b>Engine split:</b> the 3.0L six and the 4.4L V8 are not assumed to share one cartridge — order by VIN and engine and match the cartridge removed. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: '7 Series', y0: 2023, y1: 2023,
title: 'Engine Air Filter — 2023 BMW 7 Series (G70) (Element Number HELD For 2023, Order By VIN And Engine)',
oemBrand: 'BMW spec', oemPart: 'Engine air filter element (each, by VIN and engine) — number HELD for 2023, see companion',
rows: [
{ brand: 'BMW spec', part: 'Engine air filter element (each, by VIN and engine) — number HELD for 2023, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine air filter element (each, by VIN and engine) — number HELD for 2023, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2023:</b> no BMW primary source read this run prints a G70 element number for the 2023 car, so none is headlined — both adjacent G70 layers held their element numbers the same way, so there is no same-generation verified number in this catalog to carry. The earlier-generation number is named here only as do-not-carry context: <b>13718577170</b> is the panel element verified in this catalog for the G11/G12 740i at 2020-2022 — it belongs to the previous generation\'s airbox and is NOT asserted for the G70. <b>Engine split:</b> the six and the V8 do not automatically share one element, and if the V8 car takes a pair the two sides are not assumed identical — order by VIN and engine and match the element removed. (The i7 has no engine air filter at all — it is a separate model in this catalog and nothing here is asserted for it.) Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: '7 Series', y0: 2023, y1: 2023,
title: 'Cabin Air Filter — 2023 BMW 7 Series (G70) (Interior Filter — Number HELD For 2023, Order By VIN)',
oemBrand: 'BMW spec', oemPart: 'Cabin air filter / interior microfilter (each, by VIN) — number HELD for 2023, see companion',
rows: [
{ brand: 'BMW spec', part: 'Cabin air filter / interior microfilter (each, by VIN) — number HELD for 2023, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Cabin air filter / interior microfilter (each, by VIN) — number HELD for 2023, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2023, on this catalog\'s own evidence:</b> no BMW primary source read this run prints a G70 interior-filter number for the 2023 car, so none is headlined — the live 2025 G70 layer held its number the same way. The earlier number is named here only as do-not-carry context: the set BMW <b>64115A1BDB6</b> is verified in this catalog for the G11/G12 7 Series (live 2020-2022 entry) and for the X7, and cross-reference catalogs attach it to every later BMW — but this catalog\'s live i5 entry states expressly that it is <b>NOT verified for the G60</b>, and no source read this run verifies it for the G70 either, so it is not published here for this car. Order by VIN and match the filter removed. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'BMW', model: '7 Series', y0: 2023, y1: 2023,
title: 'Spark Plugs — 2023 BMW 7 Series (G70) (Set Of 6 For The 740i / Set Of 8 For The 760i xDrive — Plug Number HELD For 2023, Order By VIN And Engine)',
oemBrand: 'BMW spec', oemPart: 'Spark plugs (set of 6 for the 3.0L six / set of 8 for the 4.4L V8, by VIN) — number HELD for 2023, see companion',
rows: [
{ brand: 'BMW spec', part: 'Spark plugs (set of 6 for the 3.0L six / set of 8 for the 4.4L V8, by VIN) — number HELD for 2023, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plugs (set of 6 for the 3.0L six / set of 8 for the 4.4L V8, by VIN) — number HELD for 2023, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2023:</b> no BMW primary source read this run prints a G70 plug number or gap for the 2023 car, so neither is headlined — both adjacent G70 layers held their plug numbers the same way. The job quantities are stated with the hold and are engine-verified (EPA/maker cylinder counts read first-hand): <b>set of 6</b> for the 740i six-cylinder and <b>set of 8</b> for the 760i xDrive V8 — a single plug is never the job on either car. <b>Do-not-carry context, disclosed as a catalog conflict:</b> this catalog\'s live 2020-2022 G11/G12 plug entry (NGK SILZKGR8C8S, scoped to that car) names <b>12125A523E0</b> as \'the G70 740i plug\' in passing, but the G70 layers themselves (2025 and 2026) HELD the plug number because no primary source names a plug for the LCI-generation car — that passing mention is not a by-name verification for the 2023 car, so the number stays context here, never a headline. The G11/G12 car\'s own plug belongs to the previous generation and is NOT carried across the redesign. Order by VIN and engine and match a plug removed. Buy the genuine plug when the number is confirmed — counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: '7 Series', y0: 2023, y1: 2023,
title: 'Coolant / Antifreeze — 2023 BMW 7 Series (G70) (LC-18 / HT-12 Green, 83192468442 CARRIED From The Live 2025 G70 Layer — See Companion)',
oemBrand: 'BMW (OEM)', oemPart: '83192468442 (LC-18 / HT-12 Green concentrate, 1 gal) — CARRIED from the live 2025 G70 layer, see companion; total capacity HELD',
rows: [
{ brand: 'BMW (OEM)', part: '83192468442 (LC-18 / HT-12 Green concentrate, 1 gal) — CARRIED from the live 2025 G70 layer, see companion; total capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83192468442 (LC-18 / HT-12 Green concentrate, 1 gal) — CARRIED from the live 2025 G70 layer, see companion; total capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2023 verification. No 2023 BMW primary source read this run prints a coolant specification, canister number or capacity, so none is headlined as 2023-verified — the same carry the live 2026 G70 layer made. CARRIED CONTEXT (labelled; SOURCE LAYER: the live 2025 G70 layer of this same generation, which records the 2025 Owner\'s Manual, printed pp.369-370, read first-hand there): <b>the vehicle manufacturer recommends using coolant with the BMW LC-18 specification; do not mix coolant additives of different colors; use a 50:50 mixing ratio of water to coolant additive</b>, level just below the max mark in the reservoir filler neck checked cold, with up to two coolant reservoirs depending on the drive variant; the LC-18 fill is the green HT-12, and the canister number <b>83192468442</b> stands in that layer on earlier by-name verification (BMW service literature naming this HT-12 canister for the LC-18 spec). <b>Coincidence fence:</b> a G11/G12-layer entry names the same canister number for the previous-generation car — that agreement across the generation fence does NOT verify the 2023 car, and this context is carried from the 2025 G70 layer only. <b>Rule:</b> blue G48 must NOT be added to an HT-12-filled car. Total system capacity was printed in neither layer and stays HELD. Confirm the spec and the colour in your reservoir before any fill, and confirm by VIN before buying. Grey rows.'
},
{
partId: 'brake-fluid', make: 'BMW', model: '7 Series', y0: 2023, y1: 2023,
title: 'Brake Fluid — 2023 BMW 7 Series (G70) (DOT 4 LV, 83132405977 CARRIED From The Live 2025 G70 Layer — See Companion)',
oemBrand: 'BMW (OEM)', oemPart: '83132405977 (DOT 4 LV, 1 L) — CARRIED from the live 2025 G70 layer, see companion',
rows: [
{ brand: 'BMW (OEM)', part: '83132405977 (DOT 4 LV, 1 L) — CARRIED from the live 2025 G70 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83132405977 (DOT 4 LV, 1 L) — CARRIED from the live 2025 G70 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2023 verification. No 2023 BMW primary source read this run prints a brake-fluid grade or bottle number, so neither is headlined as 2023-verified — the same carry the live 2026 G70 layer made. CARRIED CONTEXT (labelled; SOURCE LAYER: the live 2025 G70 layer of this same generation): that layer records <b>DOT 4 LV (low-viscosity DOT 4, ISO 4925 Class 6), bottle BMW 83132405977</b>, identified there as BMW\'s 1-litre DOT 4 LV bottle for this DSC generation from BMW AG\'s own part table as recorded in this catalog\'s live i5, X6, X7 and 5 Series entries; the 2025 book itself prints no brake-fluid grade, and no 2023 book was read this run. <b>Traps:</b> plain non-LV DOT 4 is not the carried spec for this car\'s DSC/ABS hydraulics, and silicone DOT 5 is never acceptable. Use only new fluid from a sealed container, and confirm by VIN before buying. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: '7 Series', y0: 2023, y1: 2023,
title: 'Transmission Fluid — 2023 BMW 7 Series (G70) (8-Speed Steptronic Sport Verified For 2023 — Fluid Spec And Capacity HELD)',
oemBrand: 'BMW spec', oemPart: '8-speed Steptronic Sport automatic (Automatic (S8), EPA- and maker-verified for 2023) — ATF specification and capacity HELD, service by VIN',
rows: [
{ brand: 'BMW spec', part: '8-speed Steptronic Sport automatic (Automatic (S8), EPA- and maker-verified for 2023) — ATF specification and capacity HELD, service by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '8-speed Steptronic Sport automatic (Automatic (S8), EPA- and maker-verified for 2023) — ATF specification and capacity HELD, service by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2023: every US gasoline 7 Series of this year runs an <b>Automatic (S8)</b> — the EPA certifies that descriptor on both 2023 configurations read first-hand this run, and the maker\'s April 2022 US release lists the new <b>8-speed Steptronic Sport transmission</b> as standard in all combustion-engine variants, with the 48V mild-hybrid electric motor integrated into the gearbox. <b>Held honestly:</b> no source read this run prints the ATF specification, bottle number or capacity for the G70, so none is printed — both adjacent G70 layers held theirs the same way. <b>Generation trap, fenced explicitly:</b> the G11/G12 car\'s transmission figures belong to the previous-generation car and are NOT carried into this entry. Fluid, fill quantity and procedure come from BMW service data by VIN; never substitute a generic multi-vehicle ATF on the strength of a retailer fitment line. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'BMW', model: '7 Series', y0: 2023, y1: 2023,
title: 'Fuel — 2023 BMW 7 Series (G70) (Premium Gasoline, EPA — 740i 27 MPG Combined (25 City / 31 Hwy); 760i xDrive 21 MPG Combined (18 / 26); Range And Tank Not Published By The EPA For 2023)',
oemBrand: 'BMW spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2023 listings) — 740i: 27 MPG combined (25 city / 31 hwy), 3.7 gal/100 mi, 324 grams/mile, MSRP $93,300; 760i xDrive: 21 MPG combined (18 city / 26 hwy), 4.8 gal/100 mi, 420 grams/mile, MSRP $113,600; range and tank HELD — the EPA publishes neither for 2023, see companion',
rows: [
{ brand: 'BMW spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2023 listings) — 740i: 27 MPG combined (25 city / 31 hwy), 3.7 gal/100 mi, 324 grams/mile, MSRP $93,300; 760i xDrive: 21 MPG combined (18 city / 26 hwy), 4.8 gal/100 mi, 420 grams/mile, MSRP $113,600; range and tank HELD — the EPA publishes neither for 2023, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2023 listings) — 740i: 27 MPG combined (25 city / 31 hwy), 3.7 gal/100 mi, 324 grams/mile, MSRP $93,300; 760i xDrive: 21 MPG combined (18 city / 26 hwy), 4.8 gal/100 mi, 420 grams/mile, MSRP $113,600; range and tank HELD — the EPA publishes neither for 2023, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2023 from the EPA pages read first-hand this run — <b>every US gasoline 7 Series of this year runs Premium Gasoline</b> (both vehicle pages print Fuel Type: Premium Gasoline Recommended). <b>740i Sedan:</b> <b>27 MPG combined (25 city / 31 hwy)</b>, 3.7 gal/100 mi, <b>324 grams/mile</b>, MSRP <b>$93,300</b> on the EPA listing (the maker\'s release prints the same $93,300 base MSRP plus $995 destination). <b>760i xDrive Sedan:</b> <b>21 MPG combined (18 city / 26 hwy)</b>, 4.8 gal/100 mi, <b>420 grams/mile</b>, MSRP <b>$113,600</b> (release: same base MSRP plus $995 destination). <b>HELD honestly:</b> the EPA publishes NO range and NO tank size for either 2023 car — the PowerSearch prints \'Range not available\' and both vehicle pages leave their Tank Size fields blank — so neither figure is headlined, and no other year\'s range is scoped onto 2023 (the live 2026 layer\'s 546 / 390-mile ranges belong to 2026 only). CARRIED CONTEXT (labelled, not 2023 verification; SOURCE LAYER: the live 2025 G70 layer): that layer records from the 2025 Owner\'s Manual <b>AKI 91 recommended, minimum AKI 87, max E10</b> and a tank of <b>approx 19.5 US gal / 74 L</b> for the G70 sedan — recorded here as same-generation context only; confirm against the 2023 book before relying on either. Annual-cost figures move with EPA fuel-price dates (the crawls read this run print different values) and are not recorded. <b>Fences:</b> there is no 2023 PHEV or electric configuration under this model on the EPA record — the i7 is a separate EPA car and a separate picker model in this catalog, with its own live entries; the G11/G12 cars\' EPA figures are a different generation and never transfer. This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
},
// Batch 1216: BMW 7 Series 2024 GAP layer — built 2026-12-16.
{
partId: 'engine-specs', make: 'BMW', model: '7 Series', y0: 2024, y1: 2024,
title: 'Engine Specifications — 2024 BMW 7 Series (G70) — 740i / 740i xDrive 375 hp 3.0L Turbo Six (B58TU2) And 760i xDrive 536 hp 4.4L Turbo V8 (S68), EPA-Certified For 2024',
oemBrand: 'BMW spec', oemPart: '740i / 740i xDrive: 3.0L TwinPower Turbo inline-6 (B58TU2), 375 hp @ 5,200-6,250 rpm, 383 lb-ft @ 1,850-5,000 rpm (398 lb-ft brief mild-hybrid boost), 48V mild hybrid, rear-wheel drive (740i) / all-wheel drive (740i xDrive); 760i xDrive: 4.4L TwinPower Turbo V8 (S68), 536 hp @ 5,200-6,500 rpm, 553 lb-ft @ 1,800-5,000 rpm, 48V mild hybrid, all-wheel drive — all 8-speed Steptronic Sport, EPA-certified for 2024',
rows: [
{ brand: 'BMW spec', part: '740i / 740i xDrive: 3.0L TwinPower Turbo inline-6 (B58TU2), 375 hp @ 5,200-6,250 rpm, 383 lb-ft @ 1,850-5,000 rpm (398 lb-ft brief mild-hybrid boost), 48V mild hybrid, rear-wheel drive (740i) / all-wheel drive (740i xDrive); 760i xDrive: 4.4L TwinPower Turbo V8 (S68), 536 hp @ 5,200-6,500 rpm, 553 lb-ft @ 1,800-5,000 rpm, 48V mild hybrid, all-wheel drive — all 8-speed Steptronic Sport, EPA-certified for 2024', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '740i / 740i xDrive: 3.0L TwinPower Turbo inline-6 (B58TU2), 375 hp @ 5,200-6,250 rpm, 383 lb-ft @ 1,850-5,000 rpm (398 lb-ft brief mild-hybrid boost), 48V mild hybrid, rear-wheel drive (740i) / all-wheel drive (740i xDrive); 760i xDrive: 4.4L TwinPower Turbo V8 (S68), 536 hp @ 5,200-6,500 rpm, 553 lb-ft @ 1,800-5,000 rpm, 48V mild hybrid, all-wheel drive — all 8-speed Steptronic Sport, EPA-certified for 2024', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from primary sources read first-hand this run. The EPA certifies the US 2024 7 Series in exactly THREE gasoline configurations: <b>740i Sedan — 3.0 L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline</b>, Engine Descriptor <b>SIDI & PFI; Mild Hybrid</b>, rear-wheel drive; <b>740i xDrive Sedan — 3.0 L, 6 cyl, Automatic (S8), Turbo, Premium Gasoline</b>, Engine Descriptor <b>SIDI & PFI; Mild Hybrid</b>, all-wheel drive (NEW for 2024 — no such car was certified for 2023); and <b>760i xDrive Sedan — 4.4 L, 8 cyl, Automatic (S8), Turbo, Premium Gasoline</b>, Engine Descriptor <b>SIDI; Mild Hybrid</b>, all-wheel drive — see the fuel entry for the per-car figures. BMW of North America\'s own US release for model year 2024 (May 22, 2023, read first-hand) calls the six the <b>375-hp BMW 740i</b>, adds xDrive to it from July production at $99,400 plus $995 destination (0-60 in 4.9 seconds with xDrive vs 5.1 rear-drive), and announces NO engine change for either gasoline car for 2024. The BMW-channel 2024 specification tables read first-hand this run print the rated speeds: <b>375 hp @ 5200-6250 rpm</b> (six) and <b>536 hp @ 5200-6500 rpm, 553 lb-ft @ 1800-5000 rpm</b> (760i xDrive), both with the <b>8-speed automatic</b>. <b>Torque discipline, disclosed:</b> those dealer tables print the six\'s torque as 398 lb-ft @ 1850-5000 rpm; the maker\'s G70 launch release splits that same engine\'s torque as <b>383 lb-ft base, briefly boostable to 398 lb-ft</b> by the mild-hybrid system — the launch release\'s split is followed here, as in batch 1212, and 398 is never headlined as the base figure. The engine codes <b>(B58TU2)</b> and <b>(S68)</b> stand on that launch release\'s specifications table for these same, unchanged engines. One dealer table\'s \'Front-Wheel Drive\' line for the 740i is a misprint — the EPA certifies Rear-Wheel Drive and governs. Base MSRPs per the EPA listing: <b>$96,400 (740i) / $99,400 (740i xDrive) / $121,300 (760i xDrive)</b>. <b>Fences:</b> the 2024 750e xDrive plug-in hybrid is a real US model on the maker\'s announcement (483 hp system output, $107,000 plus $995) but is NOT on the EPA\'s 2024 7 Series listing read this run, so no 750e figure is asserted here and the 2025/2026 layers\' certified 750e figures never scope back; the electric i7 is a SEPARATE picker model in this catalog with its own live entries and is not asserted here; the G11/G12 7 Series (to 2022) is the previous generation and its figures stay in its own layer. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: '7 Series', y0: 2024, y1: 2024,
title: 'Engine Oil — 2024 BMW 7 Series (G70) (BMW Longlife-01 FE / Longlife-22 FE++ CARRIED From The Live 2025 G70 Layer — 760i xDrive: Longlife-01 FE ONLY — Capacity HELD)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-01 FE or Longlife-22 FE++ (740i / 740i xDrive) / BMW Longlife-01 FE ONLY (760i xDrive — Longlife-22 FE++ expressly NOT suitable for the 60i) — CARRIED from the live 2025 G70 layer, see companion; viscosity grade on the engine-compartment sign, capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'BMW Longlife-01 FE or Longlife-22 FE++ (740i / 740i xDrive) / BMW Longlife-01 FE ONLY (760i xDrive — Longlife-22 FE++ expressly NOT suitable for the 60i) — CARRIED from the live 2025 G70 layer, see companion; viscosity grade on the engine-compartment sign, capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'BMW Longlife-01 FE or Longlife-22 FE++ (740i / 740i xDrive) / BMW Longlife-01 FE ONLY (760i xDrive — Longlife-22 FE++ expressly NOT suitable for the 60i) — CARRIED from the live 2025 G70 layer, see companion; viscosity grade on the engine-compartment sign, capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2024 verification. No 2024 BMW primary source read this run prints an oil approval, viscosity grade or capacity, so none is headlined as 2024-verified — the same carry the live 2023 and 2026 G70 layers made. CARRIED CONTEXT (labelled; SOURCE LAYER: the live 2025 G70 layer of this same generation, which records the 2025 Owner\'s Manual, printed pp.368-369, read first-hand there): for topping up, <b>Gasoline engine: BMW Longlife-01 FE, BMW Longlife-22 FE++</b>; if no oil suitable for continuous use is available, up to 1 US quart of API SL / SM / SN oil may be added; <b>the suitable viscosity grade is indicated on a sign in the engine compartment</b> — that book prints NO viscosity list and NO oil capacity, so both stay off this headline: fill and top up by the electronic oil-level measurement. <b>Engine split carried with it:</b> the same book section states <b>the BMW Longlife-22 FE++ oil specification is not suitable for the 60i gasoline engine</b> — the 760i xDrive is that 60i car, so its carried fill is Longlife-01 FE only; a 0W-12 LL-22 FE++ oil bought for a 740i must never go into the 760i on the strength of the shared book page. <b>Generation fence:</b> no G11/G12-layer oil figure is carried across the redesign, and no earlier-generation figure is printed here. Confirm in the 2024 book for your VIN before buying. Grey rows.'
},
{
partId: 'oil-filter', make: 'BMW', model: '7 Series', y0: 2024, y1: 2024,
title: 'Oil Filter — 2024 BMW 7 Series (G70) (Cartridge — Number HELD For 2024, Order By VIN And Engine)',
oemBrand: 'BMW spec', oemPart: 'Oil filter cartridge (each, by VIN and engine) — number HELD for 2024, see companion',
rows: [
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN and engine) — number HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Oil filter cartridge (each, by VIN and engine) — number HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2024:</b> no BMW primary source read this run prints a G70 cartridge number for the 2024 car, so none is headlined — every adjacent G70 layer held its numbers the same way (the live 2025 layer holds the B58 and the S68 cartridge numbers separately, and the live 2023 and 2026 layers hold theirs as well), so there is no same-generation verified number in this catalog to carry. The earlier-generation number is named here only as do-not-carry context: <b>11427826799</b> is the cartridge verified in this catalog for the G11/G12 740i at 2020-2022 — it belongs to the previous-generation car and is NOT asserted for the G70. <b>Engine split:</b> the 3.0L six and the 4.4L V8 are not assumed to share one cartridge — order by VIN and engine and match the cartridge removed. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: '7 Series', y0: 2024, y1: 2024,
title: 'Engine Air Filter — 2024 BMW 7 Series (G70) (Element Number HELD For 2024, Order By VIN And Engine)',
oemBrand: 'BMW spec', oemPart: 'Engine air filter element (each, by VIN and engine) — number HELD for 2024, see companion',
rows: [
{ brand: 'BMW spec', part: 'Engine air filter element (each, by VIN and engine) — number HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine air filter element (each, by VIN and engine) — number HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2024:</b> no BMW primary source read this run prints a G70 element number for the 2024 car, so none is headlined — every adjacent G70 layer held its element numbers the same way, so there is no same-generation verified number in this catalog to carry. The earlier-generation number is named here only as do-not-carry context: <b>13718577170</b> is the panel element verified in this catalog for the G11/G12 740i at 2020-2022 — it belongs to the previous generation\'s airbox and is NOT asserted for the G70. <b>Engine split:</b> the six and the V8 do not automatically share one element, and if the V8 car takes a pair the two sides are not assumed identical — order by VIN and engine and match the element removed. (The i7 has no engine air filter at all — it is a separate model in this catalog and nothing here is asserted for it.) Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: '7 Series', y0: 2024, y1: 2024,
title: 'Cabin Air Filter — 2024 BMW 7 Series (G70) (Interior Filter — Number HELD For 2024, Order By VIN)',
oemBrand: 'BMW spec', oemPart: 'Cabin air filter / interior microfilter (each, by VIN) — number HELD for 2024, see companion',
rows: [
{ brand: 'BMW spec', part: 'Cabin air filter / interior microfilter (each, by VIN) — number HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Cabin air filter / interior microfilter (each, by VIN) — number HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2024, on this catalog\'s own evidence:</b> no BMW primary source read this run prints a G70 interior-filter number for the 2024 car, so none is headlined — the live 2023 and 2025 G70 layers held their numbers the same way. The earlier number is named here only as do-not-carry context: the set BMW <b>64115A1BDB6</b> is verified in this catalog for the G11/G12 7 Series (live 2020-2022 entry) and for the X7, and cross-reference catalogs attach it to every later BMW — but this catalog\'s live i5 entry states expressly that it is <b>NOT verified for the G60</b>, and no source read this run verifies it for the G70 either, so it is not published here for this car. Order by VIN and match the filter removed. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'BMW', model: '7 Series', y0: 2024, y1: 2024,
title: 'Spark Plugs — 2024 BMW 7 Series (G70) (Set Of 6 For The 740i / 740i xDrive / Set Of 8 For The 760i xDrive — Plug Number HELD For 2024, Order By VIN And Engine)',
oemBrand: 'BMW spec', oemPart: 'Spark plugs (set of 6 for the 3.0L six / set of 8 for the 4.4L V8, by VIN) — number HELD for 2024, see companion',
rows: [
{ brand: 'BMW spec', part: 'Spark plugs (set of 6 for the 3.0L six / set of 8 for the 4.4L V8, by VIN) — number HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Spark plugs (set of 6 for the 3.0L six / set of 8 for the 4.4L V8, by VIN) — number HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2024:</b> no BMW primary source read this run prints a G70 plug number or gap for the 2024 car, so neither is headlined — every adjacent G70 layer held its plug numbers the same way. The job quantities are stated with the hold and are engine-verified (EPA/maker cylinder counts read first-hand): <b>set of 6</b> for the 740i / 740i xDrive six-cylinder and <b>set of 8</b> for the 760i xDrive V8 — a single plug is never the job on either car. <b>Do-not-carry context, disclosed as a catalog conflict:</b> this catalog\'s live 2020-2022 G11/G12 plug entry (NGK SILZKGR8C8S, scoped to that car) names <b>12125A523E0</b> as \'the G70 740i plug\' in passing, but the G70 layers themselves (2023, 2025 and 2026) HELD the plug number because no primary source names a plug for the LCI-generation car — that passing mention is not a by-name verification for the 2024 car, so the number stays context here, never a headline. The G11/G12 car\'s own plug belongs to the previous generation and is NOT carried across the redesign. Order by VIN and engine and match a plug removed. Buy the genuine plug when the number is confirmed — counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: '7 Series', y0: 2024, y1: 2024,
title: 'Coolant / Antifreeze — 2024 BMW 7 Series (G70) (LC-18 / HT-12 Green, 83192468442 CARRIED From The Live 2025 G70 Layer — See Companion)',
oemBrand: 'BMW (OEM)', oemPart: '83192468442 (LC-18 / HT-12 Green concentrate, 1 gal) — CARRIED from the live 2025 G70 layer, see companion; total capacity HELD',
rows: [
{ brand: 'BMW (OEM)', part: '83192468442 (LC-18 / HT-12 Green concentrate, 1 gal) — CARRIED from the live 2025 G70 layer, see companion; total capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83192468442 (LC-18 / HT-12 Green concentrate, 1 gal) — CARRIED from the live 2025 G70 layer, see companion; total capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2024 verification. No 2024 BMW primary source read this run prints a coolant specification, canister number or capacity, so none is headlined as 2024-verified — the same carry the live 2023 and 2026 G70 layers made. CARRIED CONTEXT (labelled; SOURCE LAYER: the live 2025 G70 layer of this same generation, which records the 2025 Owner\'s Manual, printed pp.369-370, read first-hand there): <b>the vehicle manufacturer recommends using coolant with the BMW LC-18 specification; do not mix coolant additives of different colors; use a 50:50 mixing ratio of water to coolant additive</b>, level just below the max mark in the reservoir filler neck checked cold, with up to two coolant reservoirs depending on the drive variant; the LC-18 fill is the green HT-12, and the canister number <b>83192468442</b> stands in that layer on earlier by-name verification (BMW service literature naming this HT-12 canister for the LC-18 spec). <b>Coincidence fence:</b> a G11/G12-layer entry names the same canister number for the previous-generation car — that agreement across the generation fence does NOT verify the 2024 car, and this context is carried from the 2025 G70 layer only. <b>Rule:</b> blue G48 must NOT be added to an HT-12-filled car. Total system capacity was printed in neither layer and stays HELD. Confirm the spec and the colour in your reservoir before any fill, and confirm by VIN before buying. Grey rows.'
},
{
partId: 'brake-fluid', make: 'BMW', model: '7 Series', y0: 2024, y1: 2024,
title: 'Brake Fluid — 2024 BMW 7 Series (G70) (DOT 4 LV, 83132405977 CARRIED From The Live 2025 G70 Layer — See Companion)',
oemBrand: 'BMW (OEM)', oemPart: '83132405977 (DOT 4 LV, 1 L) — CARRIED from the live 2025 G70 layer, see companion',
rows: [
{ brand: 'BMW (OEM)', part: '83132405977 (DOT 4 LV, 1 L) — CARRIED from the live 2025 G70 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83132405977 (DOT 4 LV, 1 L) — CARRIED from the live 2025 G70 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2024 verification. No 2024 BMW primary source read this run prints a brake-fluid grade or bottle number, so neither is headlined as 2024-verified — the same carry the live 2023 and 2026 G70 layers made. CARRIED CONTEXT (labelled; SOURCE LAYER: the live 2025 G70 layer of this same generation): that layer records <b>DOT 4 LV (low-viscosity DOT 4, ISO 4925 Class 6), bottle BMW 83132405977</b>, identified there as BMW\'s 1-litre DOT 4 LV bottle for this DSC generation from BMW AG\'s own part table as recorded in this catalog\'s live i5, X6, X7 and 5 Series entries; the 2025 book itself prints no brake-fluid grade, and no 2024 book was read this run. <b>Traps:</b> plain non-LV DOT 4 is not the carried spec for this car\'s DSC/ABS hydraulics, and silicone DOT 5 is never acceptable. Use only new fluid from a sealed container, and confirm by VIN before buying. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'BMW', model: '7 Series', y0: 2024, y1: 2024,
title: 'Transmission Fluid — 2024 BMW 7 Series (G70) (8-Speed Steptronic Sport Verified For 2024 — Fluid Spec And Capacity HELD)',
oemBrand: 'BMW spec', oemPart: '8-speed Steptronic Sport automatic (Automatic (S8), EPA-verified for 2024 on all three gasoline configurations) — ATF specification and capacity HELD, service by VIN',
rows: [
{ brand: 'BMW spec', part: '8-speed Steptronic Sport automatic (Automatic (S8), EPA-verified for 2024 on all three gasoline configurations) — ATF specification and capacity HELD, service by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '8-speed Steptronic Sport automatic (Automatic (S8), EPA-verified for 2024 on all three gasoline configurations) — ATF specification and capacity HELD, service by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024: every US gasoline 7 Series of this year runs an <b>Automatic (S8)</b> — the EPA certifies that descriptor on all three 2024 configurations read first-hand this run, and the BMW-channel 2024 specification tables print the <b>8-speed automatic</b> for both engines (the G70\'s 8-speed Steptronic Sport, with the 48V mild-hybrid electric motor integrated into the gearbox, per the maker\'s G70 launch release). <b>Held honestly:</b> no source read this run prints the ATF specification, bottle number or capacity for the G70, so none is printed — every adjacent G70 layer held theirs the same way. <b>Generation trap, fenced explicitly:</b> the G11/G12 car\'s transmission figures belong to the previous-generation car and are NOT carried into this entry. Fluid, fill quantity and procedure come from BMW service data by VIN; never substitute a generic multi-vehicle ATF on the strength of a retailer fitment line. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'BMW', model: '7 Series', y0: 2024, y1: 2024,
title: 'Fuel — 2024 BMW 7 Series (G70) (Premium Gasoline, EPA — 740i 28 MPG Combined (25 City / 31 Hwy); 740i xDrive 27 MPG Combined (24 / 31); 760i xDrive 20 MPG Combined (18 / 25); Range And Tank Not Published By The EPA For 2024)',
oemBrand: 'BMW spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2024 listings) — 740i: 28 MPG combined (25 city / 31 hwy), 3.6 gal/100 mi, 317 grams/mile, MSRP $96,400; 740i xDrive: 27 MPG combined (24 city / 31 hwy), 3.7 gal/100 mi, 326 grams/mile, MSRP $99,400; 760i xDrive: 20 MPG combined (18 city / 25 hwy), 5.0 gal/100 mi, 427 grams/mile, MSRP $121,300; range and tank HELD — the EPA publishes no range for 2024, see companion',
rows: [
{ brand: 'BMW spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2024 listings) — 740i: 28 MPG combined (25 city / 31 hwy), 3.6 gal/100 mi, 317 grams/mile, MSRP $96,400; 740i xDrive: 27 MPG combined (24 city / 31 hwy), 3.7 gal/100 mi, 326 grams/mile, MSRP $99,400; 760i xDrive: 20 MPG combined (18 city / 25 hwy), 5.0 gal/100 mi, 427 grams/mile, MSRP $121,300; range and tank HELD — the EPA publishes no range for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2024 listings) — 740i: 28 MPG combined (25 city / 31 hwy), 3.6 gal/100 mi, 317 grams/mile, MSRP $96,400; 740i xDrive: 27 MPG combined (24 city / 31 hwy), 3.7 gal/100 mi, 326 grams/mile, MSRP $99,400; 760i xDrive: 20 MPG combined (18 city / 25 hwy), 5.0 gal/100 mi, 427 grams/mile, MSRP $121,300; range and tank HELD — the EPA publishes no range for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from the EPA pages read first-hand this run — <b>every US gasoline 7 Series of this year runs Premium Gasoline</b> (all three listings print Premium Gasoline). <b>740i Sedan:</b> <b>28 MPG combined (25 city / 31 hwy)</b>, 3.6 gal/100 mi, <b>317 grams/mile</b>, MSRP <b>$96,400</b> on the EPA listing. <b>740i xDrive Sedan (new for 2024):</b> <b>27 MPG combined (24 city / 31 hwy)</b>, 3.7 gal/100 mi, <b>326 grams/mile</b>, MSRP <b>$99,400</b> (the maker\'s May 2023 release prints the same $99,400 base price plus $995 destination). <b>760i xDrive Sedan:</b> <b>20 MPG combined (18 city / 25 hwy)</b>, 5.0 gal/100 mi, <b>427 grams/mile</b>, MSRP <b>$121,300</b>. <b>Year fence:</b> these figures are 2024\'s own — the 2023 EPA figures (740i 27 combined; 760i xDrive 21 combined, and no 740i xDrive at all) do NOT carry forward, and 2025\'s figures do not scope back. <b>HELD honestly:</b> the EPA publishes NO range for any 2024 car — the PowerSearch prints \'Range not available\' for all three — and no tank size is headlined, so neither figure appears as a 2024 headline and no other year\'s range is scoped onto 2024. CARRIED CONTEXT (labelled, not 2024 verification; SOURCE LAYER: the live 2025 G70 layer): that layer records from the 2025 Owner\'s Manual <b>AKI 91 recommended, minimum AKI 87, max E10</b> and a tank of <b>approx 19.5 US gal / 74 L</b> for the G70 gasoline sedan — recorded here as same-generation context only; confirm against the 2024 book before relying on either. Annual-cost figures move with EPA fuel-price dates (the crawls read this run print different values) and are not recorded. <b>Fences:</b> there is no PHEV or electric configuration under this model on the EPA\'s 2024 record — the 750e xDrive is a real 2024 US model on the maker\'s announcement but carries no EPA 2024 listing, so no 750e fuel figure is asserted here (its 2025 certified figures belong to 2025 only); the i7 is a separate EPA car and a separate picker model in this catalog, with its own live entries; the G11/G12 cars\' EPA figures are a different generation and never transfer. This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
},
// Batch 2843: BMW 7 Series 2025 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-31
{
partId: 'engine-assembly', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 BMW 7 Series',
oemBrand: 'BMW (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2842-2846). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This flagship sedan (G70) takes THREE gasoline powertrains for 2025 that do NOT interchange as complete assemblies: the 740i / 740i xDrive 3.0L turbocharged inline-6 GAS with 48V mild hybrid (375 hp, 398 lb-ft), the 750e xDrive plug-in hybrid built on that same 3.0L inline-6 (483 hp, 516 lb-ft system output), and the 760i xDrive 4.4L twin-turbo V8 GAS with 48V mild hybrid (536 hp, 553 lb-ft). The plug-in hybrid\'s engine is ordered separately from the gas-only six. The pure-electric i7 is a separate model and is NOT this pick. No diesel version of this US pick. Order by the VIN and the powertrain actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'BMW', model: '7 Series', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 BMW 7 Series',
oemBrand: 'BMW (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary BMW source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2842-2846). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this sedan actually takes: an 8-speed Steptronic Sport automatic on every 2025 powertrain; the 750e\'s unit integrates its electric motor and does NOT interchange with the gas-only units. Rear-wheel drive on the base 740i and xDrive all-wheel drive on the rest are ordered separately; the transfer case is a separate assembly. Order by powertrain, drivetrain and the unit actually fitted; use only the specified transmission fluid, and programming and shift adaptation relearn with BMW-level tooling after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [1373,1374,1375,1376,16571,16572,16573,16574,16575,16576,16577,16578,16579,16580,16581,16582,16583,16584,16585,16586,16587,16588,16589,16590,16591,16592,16593,16594,16595,16596,16597,16598,16599,16600,16601,16602,16603,16604,16605,16606,16607,16608,16609,16610,23275,23276,23277,23278,23279,23280,23281,23282,23283,23284,24571,24572,24573,24574,24575,24576,24577,24578,24579,24580,24611,24612,24613,24614,24615,24616,24617,24618,24619,24620,54563,54564]);
