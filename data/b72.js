RPF_REGISTER("g|38", [
{
partId: 'cabin-air-filter', make: 'Ford', model: 'Escape', y0: 2013, y1: 2019,
title: 'Cabin Air Filter — 2013–2019 Ford Escape',
oemBrand: 'Motorcraft (Ford OEM)', oemPart: 'FP-70',
rows: [
{ brand: 'Motorcraft', part: 'FP-70', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/156534985299?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Motorcraft', part: 'FP-70', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B008PJDOSS?tag=redemptionm06-20' }
],
companion: 'One cabin filter covers every 2013–2019 Escape, all engines. It sits behind the glove box area on the passenger side.'
},
{
partId: 'cabin-air-filter', make: 'Ford', model: 'Focus', engine: '2.0L', y0: 2012, y1: 2018,
title: 'Cabin Air Filter — 2012–2018 Ford Focus (2.0L)',
oemBrand: 'Motorcraft', oemPart: 'FP-70',
rows: [
{ brand: 'Motorcraft', part: 'FP-70', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/304200827622?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'CF11920', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=FRAM+CF11920+Cabin+Air+Filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '24419', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/353792698615?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Passenger-footwell filter — Motorcraft <b>FP-70</b> (Ford CV6Z-19N619-A) from the Focus owner\'s-manual tables, with FRAM CF11920 and WIX 24419 as the US maker crosses. <b>Trap:</b> FRAM CF11661 / WIX WP2096 are European-market numbers for this housing — do not order them as US listings.'
}
], [66,689]);
RPF_REGISTER("g|55", [
{
partId: 'oil-filter', make: 'Toyota', model: '4Runner', y0: 2010, y1: 2024,
title: 'Oil Filter — 2010–2024 Toyota 4Runner (4.0L V6)',
oemBrand: 'Toyota (OEM)', oemPart: '04152-YZZA5',
rows: [
{ brand: 'Toyota (OEM)', part: '04152-YZZA5 (5-Pack)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B007OW6LGO?tag=redemptionm06-20' },
{ brand: 'Toyota (OEM)', part: '04152-YZZA5', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/157160683470?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '57173', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/336638918805?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Cartridge element in a reusable housing — NOT the YZZA1 element the Tacoma/Highlander take. One element, <b>04152-YZZA5</b>, serves the whole 2010–2024 4.0L run.'
},
// Batch 129 (Lexus LS 460 2007-2017 standard parts — the picker model 'LS' had ZERO entries; research batch129-research-ls460.md: LS 460 owner's manuals 2007 + 2013 read via manua.ls (DENSO FK20HBR11 + gap 1.1 mm, coolant 11.7 qt SLLC, oil 0W-20 9.1 qt 2WD / 9.5 qt AWD with filter), Lexus FMPC plug line 90919-01249 = DENSO FK20HBR11 via the in-catalog Batch 72 IS/GS FSE verification, WIX maker fitment naming LS460 2007-2017 for 57173, MANN-FILTER/FEBI maker OE data for cabin 87139-50060 + the CF10285 family, JAPANPARTS maker data for air element 17801-38011 / 17801-38010; live rows REUSE ONLY previously verified listings for the exact part numbers: YZZA5 Amazon B007OW6LGO + eBay itm 157160683470 and WIX 57173 eBay itm 336638918805 from the in-catalog 4Runner YZZA5 entry, FRAM CF10285 Amazon B001CEG90I + eBay itm 277787237133 and WIX 24483 eBay itm 168044034239 from the Batch 128 RX 450h cabin entry, coolant eBay items from the verified TX 350 pattern; every other row grey nolisting; ZERO new eBay search links; HELD and NOT built: NGK plug cross for the 1UR-FSE (the IS/GS NGK 1501 line was NOT carried to the V8 without an LS-by-name source), WIX engine-air number (49310 vs WA9900 ambiguous in the maker cross list), K&N air upgrade number, LS 600h (different car, 2UR-FSE — out of scope), LS 500 2018+ (different car — out of scope) — all logged in demand-gaps.md) merged 2026-12-04, DEPLOY PENDING.
// Batch 131 (Audi A5 (B9/F5) 2018-2024 2.0T standard parts — NEW picker model 'A5'; research batch131-research-a5.md: every number verified FOR THE A5 BY NAME — oil 06L115562B/HU 6013 z via MAHLE fitment naming A5 Quattro + A5 Sportback and MANN distributor data naming A5 (F5); air 8W0133843C/C 17 013 via MANN fitment naming A5 + A5 Sportback and Pelican's A5 catalog; cabin 4M0819439 family via MANN CUK 31 003 data naming A5 B9 Sportback (F5A); plugs from NGK Catalogue 2024 A5 (2016->) rows read directly — Gen-3 PLFER7A8EG 94833 (CVKB/CYRB/DDWA/DEMA + DLVA rows) vs Gen-4 SILFER8C7ES 94712 (DMSB 08/20-> row, OE 06K905601M/06Q905601A); the 91898 middle family HELD for US cars; coolant G12evo TL 774 L from the 2020 + 2022 A5 owner's manuals; brake fluid VW 501 14 / DOT 4 Class 6 from the 2021 A5 owner's manual; live rows REUSE ONLY previously verified listings for the exact part numbers — MANN HU 6013 z Amazon B07P9DZS9K and the G12evo premix G12E0501GRTU Amazon B0GZ4XNX32 + eBay itm/406192844454; every other row grey nolisting; ZERO new eBay search links; S5/RS5 out of scope) merged 2026-12-04, DEPLOY PENDING.
// Batch 130 (Audi A3 (8V) 2015-2020 standard four — NEW picker model 'A3'; research batch130-research-a3.md: Audi of America 2015 A3/S3 Executive Service chart read directly (oil 06L115562 + air 5Q0129620B for BOTH the 1.8T CNSB and the 2.0T CNTC, pollen numbers 5Q0819644A + 5Q0819653 by PR code), MANN-FILTER's own A3 application lines (A3 1.8 CJSA/CJSB: C 30 005 / HU 6013 z / CU 26 009; A3 (8VA/8VS/8V7) CUK 26 009 + FP 26 009), MAHLE LX 3502 maker compatibility naming the A3 8V 1.8 + 2.0, NGK plug data for PLFER7A8EG/94833 naming the A3 1.8 2015-16 + A3 Quattro 2015-18 + A3 2.0 2017-18; plugs scoped 2015-2018 ONLY — 2019-2020 plugs HELD, no primary A3-by-name source pinned the late cars; S3/RS3/e-tron/TDI out of scope; live rows REUSE ONLY the previously verified MANN HU 6013 z Amazon ASIN B07P9DZS9K for the identical part number (Golf GTI/Golf entries); every other row grey nolisting; ZERO new eBay search links) merged 2026-12-04, DEPLOY PENDING.
{
partId: 'oil-filter', make: 'Lexus', model: 'LS', y0: 2007, y1: 2017,
title: 'Oil Filter (Cartridge) — 2007–2017 Lexus LS 460 (4.6L V8)',
oemBrand: 'Lexus (OEM)', oemPart: '04152-YZZA5',
rows: [
{ brand: 'Lexus (OEM)', part: '04152-YZZA5 (5-Pack)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B007OW6LGO?tag=redemptionm06-20' },
{ brand: 'Lexus (OEM)', part: '04152-YZZA5', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/157160683470?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '57173', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/336638918805?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '57173', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FRAM', part: 'CH10158', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FRAM', part: 'CH10158', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 7009 z', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 7009 z', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE element in a reusable housing — there is no spin-on can on this car. The element the LS 460 left the factory with is <b>04152-38010</b>; the Lexus service element for it is <b>04152-YZZA5</b> (the long cartridge — WIX\'s own catalog names its <b>57173</b> cross for the LS460 2007–2017 by name, and FRAM CH10158 / MANN HU 7009 z cross the same OE family in maker data). Oil: SAE <b>0W-20</b>, <b>9.1 qt with filter (2WD) / 9.5 qt (AWD)</b> per the owner\'s manual. The Amazon and eBay rows above are the verified live listings for this exact YZZA5 element (the same listings this catalog carries for the 4Runner\'s identical cartridge). <b>Traps:</b> 04152-YZZA1 does NOT fit — it is the SHORTER cartridge for the V6 cars and can bypass unfiltered oil in this housing; 04152-YZZA3 is the GX 460\'s service number for its own listing — order the LS by YZZA5; and the LS 600h hybrid is a different car (not covered here).'
}
], [117,1299]);
RPF_REGISTER("g|219", [
{
partId: 'oil-filter', make: 'Ford', model: 'F-250 Super Duty', y0: 2020, y1: 2022,
title: 'Oil Filter — 2020–2022 Ford F-250/F-350 Super Duty (6.2L & 7.3L V8 Gas)',
oemBrand: 'Motorcraft (Ford OEM)', oemPart: 'FL-820-S',
rows: [
{ brand: "Motorcraft", part: "FL-820-S", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/358793422350?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "WIX", part: "51372", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/406487077256?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "FRAM", part: "PH2", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/287655071991?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter. Every Super Duty owner\'s manual Motorcraft table read (2020, 2021, 2022) lists <b>FL-820-S</b> for BOTH gas V8s (6.2L and 7.3L); WIX 51372 and FRAM PH2 are the maker crosses from WIX\'s interchange catalog. <b>Traps:</b> the F-150\'s FL-500-S does NOT fit, and the 6.7L diesel\'s FL-2051-S is a different filter.'
},
{
partId: 'oil-filter', make: 'Ford', model: 'F-250 Super Duty', y0: 2023, y1: 2025,
title: 'Oil Filter — 2023–2025 Ford F-250/F-350 Super Duty (6.8L & 7.3L V8 Gas)',
oemBrand: 'Motorcraft (Ford OEM)', oemPart: 'FL-820-S',
rows: [
{ brand: "Motorcraft", part: "FL-820-S", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/358793422350?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "WIX", part: "51372", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/406487077256?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "FRAM", part: "PH2", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/287655071991?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter. The 2023, 2024 and 2025 Super Duty manuals list <b>FL-820-S</b> for BOTH gas V8s (the new 6.8L and the 7.3L) — unchanged from 2020–2022; WIX 51372 and FRAM PH2 are the maker crosses. <b>Traps:</b> the F-150\'s FL-500-S does NOT fit, and the 6.7L diesel takes FL-2124-S — see the diesel entry.'
},
{
partId: 'oil-filter', make: 'Ford', model: 'F-350 Super Duty', y0: 2023, y1: 2025,
title: 'Oil Filter — 2023–2025 Ford F-350 Super Duty (6.8L & 7.3L V8 Gas)',
oemBrand: 'Motorcraft (Ford OEM)', oemPart: 'FL-820-S',
rows: [
{ brand: "Motorcraft", part: "FL-820-S", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/358793422350?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "WIX", part: "51372", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/406487077256?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "FRAM", part: "PH2", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/287655071991?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter. The 2023, 2024 and 2025 Super Duty manuals list <b>FL-820-S</b> for BOTH gas V8s (the new 6.8L and the 7.3L) — unchanged from 2020–2022; WIX 51372 and FRAM PH2 are the maker crosses. <b>Traps:</b> the F-150\'s FL-500-S does NOT fit, and the 6.7L diesel takes FL-2124-S — see the diesel entry.'
},
{
partId: 'oil-filter', make: 'Ford', model: 'F-350 Super Duty', y0: 2020, y1: 2022,
title: 'Oil Filter — 2020–2022 Ford F-250/F-350 Super Duty (6.2L & 7.3L V8 Gas)',
oemBrand: 'Motorcraft (Ford OEM)', oemPart: 'FL-820-S',
rows: [
{ brand: "Motorcraft", part: "FL-820-S", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/358793422350?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "WIX", part: "51372", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/406487077256?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "FRAM", part: "PH2", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/287655071991?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter. Every Super Duty owner\'s manual Motorcraft table read (2020, 2021, 2022) lists <b>FL-820-S</b> for BOTH gas V8s (6.2L and 7.3L); WIX 51372 and FRAM PH2 are the maker crosses from WIX\'s interchange catalog. <b>Traps:</b> the F-150\'s FL-500-S does NOT fit, and the 6.7L diesel\'s FL-2051-S is a different filter.'
},
{
partId: 'oil-filter', make: 'Ford', model: 'F-450 Super Duty', motor: 'Gas', engine: '7.3L V8', y0: 2023, y1: 2025,
title: 'Oil Filter — 2023–2025 Ford F-450 Super Duty (7.3L V8 Gas, Chassis Cab)',
oemBrand: 'Motorcraft (Ford OEM)', oemPart: 'FL-820-S',
rows: [
{ brand: "Motorcraft", part: "FL-820-S", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/358793422350?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "WIX", part: "51372", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/406487077256?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "FRAM", part: "PH2", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/287655071991?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter. Ford publishes ONE Super Duty owner\'s manual for the whole line — it names the F-450 in its own pages and its Motorcraft tables are keyed by engine with no F-450 exception, so these are the F-450\'s factory numbers, verified in the 2023, 2024 and 2025 manuals. <b>CHASSIS CAB ONLY:</b> the F-450 PICKUP is diesel-only from the factory (Ford\'s Super Duty Pickup Order Guide) — a gas F-450 is a chassis cab with the 7.3L. The 6.8L was never offered on any F-450. <b>Trap:</b> the 6.7L diesel takes FL-2124-S — see the diesel entry.'
},
{
partId: 'oil-filter', make: 'Ford', model: 'F-550 Super Duty', motor: 'Gas', engine: '7.3L V8', y0: 2023, y1: 2025,
title: 'Oil Filter — 2023–2025 Ford F-550 Super Duty (7.3L V8 Gas, Chassis Cab)',
oemBrand: 'Motorcraft (Ford OEM)', oemPart: 'FL-820-S',
rows: [
{ brand: "Motorcraft", part: "FL-820-S", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/358793422350?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "WIX", part: "51372", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/406487077256?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: "FRAM", part: "PH2", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/287655071991?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter. Ford publishes ONE Super Duty owner\'s manual for the whole line — it names the F-550 in its own pages and its Motorcraft tables are keyed by engine with no F-550 exception, so these are the F-550\'s factory numbers, verified in the 2023, 2024 and 2025 manuals. <b>CHASSIS CAB ONLY:</b> the F-550 is sold ONLY as a chassis cab — no pickup version exists — with the 7.3L gas V8 standard or the 6.7L diesel (chassis-cab rating, not the pickup High Output). The 6.8L was never offered on any F-550. <b>Trap:</b> the 6.7L diesel takes FL-2124-S — see the diesel entry.'
},
{
partId: 'oil-filter', make: 'Ford', model: 'F-250 Super Duty', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Ford F-250 Super Duty Gas V8 (Motorcraft FL-820-S, Verified for 2026 in the 2026 Owner\'s Manual Motorcraft Tables)',
oemBrand: 'Motorcraft', oemPart: 'FL-820-S',
rows: [
{ brand: 'Motorcraft', part: 'FL-820-S', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'FL-820-S', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Number <b>verified for 2026</b>: <b>Motorcraft FL-820-S</b> is printed in BOTH gasoline Motorcraft Parts tables of the genuine 2026 owner\'s manual (6.8L p.492 and 7.3L p.493), with the book footnote to use a filter meeting SAE/USCAR-36 Filter Type D if a Motorcraft filter is not available. One gas filter serves both gas V8s. The diesel takes FL-2124-S instead (own entry) — do not cross them. Unscoped following the live catalog\'s 2023-2025 gas convention. Grey rows.'
},
{
partId: 'oil-filter', make: 'Ford', model: 'F-350 Super Duty', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Ford F-350 Super Duty Gas V8 (Motorcraft FL-820-S, Verified for 2026 in the 2026 Owner\'s Manual Motorcraft Tables)',
oemBrand: 'Motorcraft', oemPart: 'FL-820-S',
rows: [
{ brand: 'Motorcraft', part: 'FL-820-S', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'FL-820-S', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Number <b>verified for 2026</b>: <b>Motorcraft FL-820-S</b> is printed in BOTH gasoline Motorcraft Parts tables of the genuine 2026 owner\'s manual (6.8L p.492 and 7.3L p.493), with the book footnote to use a filter meeting SAE/USCAR-36 Filter Type D if a Motorcraft filter is not available. One gas filter serves both gas V8s. The diesel takes FL-2124-S instead (own entry) — do not cross them. Unscoped following the live catalog\'s 2023-2025 gas convention. Grey rows.'
}
], [907,946,987,1001,1010,1019,19704,19746]);
RPF_REGISTER("g|223", [
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2020, y1: 2022,
title: 'Engine Air Filter — 2020–2022 Chevrolet Silverado 2500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: "ACDelco", part: "A3244C (GM 84121219)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/860135047928?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
qualifier: {
question: 'Does your truck have the high-capacity air cleaner?',
helpText: 'GM\'s 2020–2022 HD tables split this filter by air-cleaner option: WITH the high-capacity air cleaner the filter is ACDelco A3244C (GM 84121219); WITHOUT it, A3246C (GM 84121217). Check the option label / RPO list or compare the old element\'s number before ordering — the two are not interchangeable. Not sure? Both are shown below.',
options: [
{ label: 'With high-capacity air cleaner — A3244C', useEntry: true },
{ label: 'Without high-capacity air cleaner — A3246C', oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3246C',
rows: [
{ brand: "ACDelco", part: "A3246C (GM 84121217)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/236894282993?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
] }
]
},
companion: 'Panel filter in the engine airbox. GM\'s Chevrolet HD tables for 2020–2022 list TWO filters by air-cleaner option — <b>A3244C</b> (high-capacity) and <b>A3246C</b> (standard) — so this entry asks which your truck has. <b>2023–2024 trucks list A3244C only</b> (see that entry); do not carry A3246C forward. No aftermarket cross was verified from a maker catalog yet, so only genuine rows are shown.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2023, y1: 2024,
title: 'Engine Air Filter — 2023–2024 Chevrolet Silverado 2500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: "ACDelco", part: "A3244C (GM 84121219)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/860135047928?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Panel filter in the engine airbox. The 2023–2024 Chevrolet HD tables list ONLY <b>A3244C</b> (GM 84121219) for the 6.6L gas V8 — the standard-cleaner A3246C from the 2020–2022 tables is gone and must not be carried forward. No aftermarket cross was verified from a maker catalog yet, so only the genuine row is shown.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 2500HD', y0: 2020, y1: 2022,
title: 'Engine Air Filter — 2020–2022 GMC Sierra 2500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: "ACDelco", part: "A3244C (GM 84121219)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/860135047928?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
qualifier: {
question: 'Does your truck have the high-capacity air cleaner?',
helpText: 'GM\'s 2020–2022 HD tables split this filter by air-cleaner option: WITH the high-capacity air cleaner the filter is ACDelco A3244C (GM 84121219); WITHOUT it, A3246C (GM 84121217). Check the option label / RPO list or compare the old element\'s number before ordering — the two are not interchangeable. Not sure? Both are shown below.',
options: [
{ label: 'With high-capacity air cleaner — A3244C', useEntry: true },
{ label: 'Without high-capacity air cleaner — A3246C', oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3246C',
rows: [
{ brand: "ACDelco", part: "A3246C (GM 84121217)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/236894282993?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
] }
]
},
companion: 'Panel filter in the engine airbox. GM\'s GMC HD tables for 2020–2022 list TWO filters by air-cleaner option — <b>A3244C</b> (high-capacity) and <b>A3246C</b> (standard) — so this entry asks which your truck has. <b>2023–2024 trucks list A3244C only</b> (see that entry); do not carry A3246C forward. No aftermarket cross was verified from a maker catalog yet, so only genuine rows are shown.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 2500HD', y0: 2023, y1: 2024,
title: 'Engine Air Filter — 2023–2024 GMC Sierra 2500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: "ACDelco", part: "A3244C (GM 84121219)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/860135047928?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Panel filter in the engine airbox. The 2023–2024 GMC HD tables list ONLY <b>A3244C</b> (GM 84121219) for the 6.6L gas V8 — the standard-cleaner A3246C from the 2020–2022 tables is gone and must not be carried forward. No aftermarket cross was verified from a maker catalog yet, so only the genuine row is shown.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2020, y1: 2022,
title: 'Engine Air Filter — 2020–2022 Chevrolet Silverado 3500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: "ACDelco", part: "A3244C (GM 84121219)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/860135047928?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
qualifier: {
question: 'Does your truck have the high-capacity air cleaner?',
helpText: 'GM\'s 2020–2022 HD tables (combined 2500 HD/3500 HD manual) split this filter by air-cleaner option: WITH the high-capacity air cleaner the filter is ACDelco A3244C (GM 84121219); WITHOUT it, A3246C (GM 84121217). Check the option label / RPO list or compare the old element\'s number before ordering — the two are not interchangeable. Not sure? Both are shown below.',
options: [
{ label: 'With high-capacity air cleaner — A3244C', useEntry: true },
{ label: 'Without high-capacity air cleaner — A3246C', oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3246C',
rows: [
{ brand: "ACDelco", part: "A3246C (GM 84121217)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/236894282993?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
] }
]
},
companion: 'Panel filter in the engine airbox. GM\'s Chevrolet HD tables for 2020–2022 list TWO filters by air-cleaner option — <b>A3244C</b> (high-capacity) and <b>A3246C</b> (standard) — so this entry asks which your truck has. <b>2023–2024 trucks list A3244C only</b> (see that entry); do not carry A3246C forward. No aftermarket cross was verified from a maker catalog yet, so only genuine rows are shown.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2023, y1: 2024,
title: 'Engine Air Filter — 2023–2024 Chevrolet Silverado 3500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: "ACDelco", part: "A3244C (GM 84121219)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/860135047928?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Panel filter in the engine airbox. The 2023–2024 Chevrolet HD tables list ONLY <b>A3244C</b> (GM 84121219) for the 6.6L gas V8 — the standard-cleaner A3246C from the 2020–2022 tables is gone and must not be carried forward. No aftermarket cross was verified from a maker catalog yet, so only the genuine row is shown.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 3500HD', y0: 2020, y1: 2022,
title: 'Engine Air Filter — 2020–2022 GMC Sierra 3500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: "ACDelco", part: "A3244C (GM 84121219)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/860135047928?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
qualifier: {
question: 'Does your truck have the high-capacity air cleaner?',
helpText: 'GM\'s 2020–2022 HD tables (combined 2500 HD/3500 HD manual) split this filter by air-cleaner option: WITH the high-capacity air cleaner the filter is ACDelco A3244C (GM 84121219); WITHOUT it, A3246C (GM 84121217). Check the option label / RPO list or compare the old element\'s number before ordering — the two are not interchangeable. Not sure? Both are shown below.',
options: [
{ label: 'With high-capacity air cleaner — A3244C', useEntry: true },
{ label: 'Without high-capacity air cleaner — A3246C', oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3246C',
rows: [
{ brand: "ACDelco", part: "A3246C (GM 84121217)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/236894282993?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
] }
]
},
companion: 'Panel filter in the engine airbox. GM\'s GMC HD tables for 2020–2022 list TWO filters by air-cleaner option — <b>A3244C</b> (high-capacity) and <b>A3246C</b> (standard) — so this entry asks which your truck has. <b>2023–2024 trucks list A3244C only</b> (see that entry); do not carry A3246C forward. No aftermarket cross was verified from a maker catalog yet, so only genuine rows are shown.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 3500HD', y0: 2023, y1: 2024,
title: 'Engine Air Filter — 2023–2024 GMC Sierra 3500HD (6.6L V8 Gas)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: "ACDelco", part: "A3244C (GM 84121219)", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/860135047928?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Panel filter in the engine airbox. The 2023–2024 GMC HD tables list ONLY <b>A3244C</b> (GM 84121219) for the 6.6L gas V8 — the standard-cleaner A3246C from the 2020–2022 tables is gone and must not be carried forward. No aftermarket cross was verified from a maker catalog yet, so only the genuine row is shown.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 1500', y0: 2019, y1: 2024,
title: 'Engine Air Filter — 2019–2024 Chevrolet Silverado 1500 (All Gas Engines)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07J5LR4XV?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Does your truck have the high-capacity air cleaner?',
helpText: 'GM\'s Silverado tables split this filter by air-cleaner option for the whole 2019–2024 run: WITH the high-capacity air cleaner the filter is ACDelco A3244C (GM 84121219); WITHOUT it, A3246C (GM 84121217). Compare the old element\'s number before ordering — the two are not interchangeable. Not sure? Both are shown below.',
options: [
{ label: 'With high-capacity air cleaner — A3244C', useEntry: true },
{ label: 'Without high-capacity air cleaner — A3246C', oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3246C',
rows: [
{ brand: 'ACDelco', part: 'A3246C (GM 84121217)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07JBBDFSV?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'A3246C (GM 84121217)', price: '—', where: 'eBay', nolisting: true }
] }
]
},
companion: 'Panel filter in the engine airbox. GM\'s Silverado 1500 tables list TWO filters by air-cleaner option — <b>A3244C</b> (high-capacity) and <b>A3246C</b> (standard) — so this entry asks which your truck has. This filter pair is shared by ALL the gas engines (2.7L Turbo, 5.3L V8 and 6.2L V8) — the qualifier is by air-cleaner option, NOT by engine. The old truck\'s A3181C does NOT fit this generation, and the 6.6L HD Duramax\'s A3248C does not fit this truck (the 3.0L diesel in this 1500 takes A3244C — see the diesel entry).'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 1500', y0: 2019, y1: 2024,
title: 'Engine Air Filter — 2019–2024 GMC Sierra 1500 (All Gas Engines)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07J5LR4XV?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Does your truck have the high-capacity air cleaner?',
helpText: 'GM\'s Sierra tables split this filter by air-cleaner option for the whole 2019–2024 run: WITH the high-capacity air cleaner the filter is ACDelco A3244C (GM 84121219); WITHOUT it, A3246C (GM 84121217). Compare the old element\'s number before ordering — the two are not interchangeable. Not sure? Both are shown below.',
options: [
{ label: 'With high-capacity air cleaner — A3244C', useEntry: true },
{ label: 'Without high-capacity air cleaner — A3246C', oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3246C',
rows: [
{ brand: 'ACDelco', part: 'A3246C (GM 84121217)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07JBBDFSV?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'A3246C (GM 84121217)', price: '—', where: 'eBay', nolisting: true }
] }
]
},
companion: 'Panel filter in the engine airbox. GM\'s Sierra 1500 tables list TWO filters by air-cleaner option — <b>A3244C</b> (high-capacity) and <b>A3246C</b> (standard) — so this entry asks which your truck has. This filter pair is shared by ALL the gas engines (2.7L Turbo, 5.3L V8 and 6.2L V8) — the qualifier is by air-cleaner option, NOT by engine. The old truck\'s A3181C does NOT fit this generation, and the 6.6L HD Duramax\'s A3248C does not fit this truck (the 3.0L diesel in this 1500 takes A3244C — see the diesel entry).'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Silverado 1500', motor: 'Diesel', engine: '3.0L Diesel', y0: 2020, y1: 2024,
title: 'Engine Air Filter — 2020–2024 Chevrolet Silverado 1500 (3.0L Diesel)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07J5LR4XV?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter in the engine airbox — ACDelco <b>A3244C</b> (GM 84121219) in EVERY 3.0L Duramax diesel supplement, 2020–2024 (the Chevrolet/GMC 3.0L Duramax diesel supplements (GMNA 13336148 for 2020 / 13811215 for 2021 / 15664254 for 2022 / 16417414 for 2023 / 17382976 for 2024)). The diesel takes ONLY this element: there is no air-cleaner qualifier question on the diesel — the gas trucks\' standard-cleaner <b>A3246C does NOT fit the diesel</b>, and the 6.6L HD Duramax\'s A3248C belongs to the heavy-duty trucks, not this 1500. LM2 (2020–2022) and LZ0 (2023–2024) use the same filter.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Sierra 1500', motor: 'Diesel', engine: '3.0L Diesel', y0: 2020, y1: 2024,
title: 'Engine Air Filter — 2020–2024 GMC Sierra 1500 (3.0L Diesel)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C',
rows: [
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07J5LR4XV?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter in the engine airbox — ACDelco <b>A3244C</b> (GM 84121219) in EVERY 3.0L Duramax diesel supplement, 2020–2024 (the Chevrolet/GMC 3.0L Duramax diesel supplements (GMNA 13336148 for 2020 / 13811215 for 2021 / 15664254 for 2022 / 16417414 for 2023 / 17382976 for 2024)). The diesel takes ONLY this element: there is no air-cleaner qualifier question on the diesel — the gas trucks\' standard-cleaner <b>A3246C does NOT fit the diesel</b>, and the 6.6L HD Duramax\'s A3248C belongs to the heavy-duty trucks, not this 1500. LM2 (2020–2022) and LZ0 (2023–2024) use the same filter.'
}
], [920,921,926,927,936,937,942,943,1178,1188,1197,1200]);
RPF_REGISTER("g|343", [
{
partId: 'brake-fluid', make: 'Volvo', model: 'XC60', y0: 2018, y1: 2026,
title: 'Brake Fluid — 2018–2026 Volvo XC60',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo Original Brake Fluid (DOT 4 / DOT 5.1 / ISO 4925 Class 6)',
rows: [
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the XC60 owner\'s manual specifies <b>Volvo Original brake fluid, or an equivalent meeting DOT 4, DOT 5.1 and ISO 4925 Class 6 combined</b> (a low-viscosity fluid — plain DOT 4 off the shelf is not automatically the same thing). <b>Never DOT 5 silicone</b>, and never mix types. Volvo treats brake-fluid work as workshop work because the car\'s brake-by-wire assistance depends on it. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Brake Fluid — 2016–2024 Volvo XC90',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo Original Brake Fluid (DOT 4 / DOT 5.1 / ISO 4925 Class 6)',
rows: [
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Volvo\'s XC90 support pages and the XC90 owner\'s manual specify <b>Volvo Original brake fluid, or an equivalent meeting DOT 4, DOT 5.1 and ISO 4925 Class 6 combined</b> (a low-viscosity fluid — plain DOT 4 off the shelf is not automatically the same thing). <b>Never DOT 5 silicone</b>, and never mix types. Volvo treats brake-fluid work as workshop work. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Volvo', model: 'S60', y0: 2019, y1: 2024,
title: 'Brake Fluid — 2019–2024 Volvo S60',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo Original Brake Fluid (DOT 4 / DOT 5.1 / ISO 4925 Class 6)',
rows: [
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the S60 owner\'s manual specifies <b>Volvo Original brake fluid, or an equivalent meeting DOT 4, DOT 5.1 and ISO 4925 Class 6 combined</b> (a low-viscosity fluid — plain DOT 4 off the shelf is not automatically the same thing). <b>Never DOT 5 silicone</b>, and never mix types. Volvo treats brake-fluid work as workshop work because the car\'s brake assistance depends on it. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2024,
title: 'Brake Fluid — 2019–2024 Volvo XC40',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo Original Brake Fluid (DOT 4 / DOT 5.1 / ISO 4925 Class 6)',
rows: [
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Volvo\'s XC40 support pages specify <b>Volvo Original brake fluid, or an equivalent meeting DOT 4, DOT 5.1 and ISO 4925 Class 6 combined</b> (a low-viscosity fluid — plain DOT 4 off the shelf is not automatically the same thing). <b>Never DOT 5 silicone</b>, and never mix types. Volvo recommends brake-fluid work be entrusted to a workshop. No verified specific listing yet — grey rows.'
}
], [2021,2059,2081,2103]);
RPF_REGISTER("g|477", [
// Batch 268: Nissan Titan/Armada depth (20) — built 2026-12-08.
{
partId: 'engine-oil', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2017, y1: 2024,
title: 'Engine Oil — 2017–2024 Nissan Titan (5.6L V8, 0W-20, 6-7/8 qt)',
oemBrand: 'Nissan spec', oemPart: 'SAE 0W-20 SN / SP (GF-6)',
rows: [
{ brand: 'Nissan spec', part: '0W-20 engine oil', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: '0W-20 engine oil', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Titan Owner\'s Manual (Technical Information, capacities table) specifies <b>Genuine NISSAN Motor Oil 0W-20</b> or equivalent for the 5.6L VK56VD. <b>Capacity: 6.5 L / 6-7/8 qt with filter</b> (6.2 L / 6-1/2 qt without), identical in the 2020 and 2023 manuals. <b>Grade note:</b> the 2020 manual prints API SN, the 2023 manual prints SP — the viscosity never changed, so any 0W-20 meeting SN/SP is the manual fill. Do NOT use the old first-gen Titan\'s 5W-30 habit on this engine. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Nissan', model: 'Armada', engine: '5.6L V8', y0: 2017, y1: 2024,
title: 'Engine Oil — 2017–2024 Nissan Armada (5.6L V8, 0W-20, 6-7/8 qt)',
oemBrand: 'Nissan spec', oemPart: 'SAE 0W-20 SN / SP (GF-6)',
rows: [
{ brand: 'Nissan spec', part: '0W-20 engine oil', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: '0W-20 engine oil', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Armada Owner\'s Manual (§10-2) specifies <b>Genuine NISSAN Motor Oil 0W-20</b> or equivalent for the 5.6L VK56VD. <b>Capacity: 6.5 L / 6-7/8 qt with filter</b> (6.2 L / 6-1/2 qt without) — identical in the 2020 and 2023 manuals. <b>Grade note:</b> the 2020 manual prints API SN, the 2023 manual prints SP; the viscosity never changed. Same engine and same fill as the Titan — and NOT the old 2005–2015 Armada\'s 5W-30 spec. No verified specific listing yet — grey rows.'
}
], [2845,2857]);
RPF_REGISTER("g|595", [
{
partId: 'coolant-antifreeze', make: 'Jeep', model: 'Gladiator', y0: 2020, y1: 2024,
title: 'Coolant / Antifreeze — 2020–2024 Jeep Gladiator JT (3.6L & 3.0L EcoDiesel)',
oemBrand: 'Mopar (OEM)', oemPart: '68163848AB concentrate (MS.90032) / 68163849AB 50/50 prediluted (MS-12106)',
rows: [
{ brand: 'Mopar (OEM)', part: '68163848AB (concentrate, 1 gal)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: '68163848AB (concentrate, 1 gal)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Mopar (OEM)', part: '68163849AB (50/50 prediluted, 1 gal)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Gladiator owner\'s manual prescribes <b>Mopar 10 Year / 150,000 Mile OAT</b> coolant conforming to <b>MS.90032</b> — never mix coolant types. Per the Mopar Lubricant & Chemical Catalog: <b>68163848AB</b> is the concentrate (mix 50/50 with distilled water), <b>68163849AB</b> is the ready-to-use 50/50 (spec MS-12106). System capacity: 3.6L 11.2 qt (2020\u20132021) / 13.0 qt (2022\u20132024) \u2014 CORRECTED 2026-12-10; this entry previously printed 11.2 qt for the whole run, which underfills a 2022+ 3.6L truck (the year-split manuals govern; see the engine-scoped coolant entries), 3.0L diesel 12 qt, including the recovery bottle. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Dodge', model: 'Durango', y0: 2016, y1: 2024,
title: 'Coolant / Antifreeze — 2016–2024 Dodge Durango (3.6L & 5.7L)',
oemBrand: 'Mopar (OEM)', oemPart: '68163848AB concentrate (MS.90032) / 68163849AB 50/50 prediluted (MS-12106)',
rows: [
{ brand: 'Mopar (OEM)', part: '68163848AB (concentrate, 1 gal)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: '68163848AB (concentrate, 1 gal)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Mopar (OEM)', part: '68163849AB (50/50 prediluted, 1 gal)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Durango owner\'s manual prescribes <b>Mopar 10 Year / 150,000 Mile OAT</b> coolant meeting <b>MS.90032</b> — never mix coolant types. Per the Mopar Lubricant & Chemical Catalog: <b>68163848AB</b> concentrate (mix 50/50 with distilled water), <b>68163849AB</b> ready-to-use 50/50 (spec MS-12106). Capacities (2022 manual): 3.6L 10.4 qt (11 qt with Trailer Tow); 5.7L 15.4 qt (16 qt with Trailer Tow). No verified specific listing yet — grey rows.'
}
], [3618,3630]);
RPF_REGISTER("g|641", [
{
partId: 'pcv-valve', make: 'Subaru', model: 'WRX', y0: 2022, y1: 2024,
title: 'PCV Valve — 2022–2024 Subaru WRX (OEM number HELD — see note)',
oemBrand: 'Subaru (OEM)', oemPart: 'OEM PCV valve number HELD (see note)',
rows: [
{ brand: 'Subaru (OEM)', part: 'PCV valve (number held — confirm by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru (OEM)', part: 'PCV valve (number held — confirm by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no PCV valve number is printed for this car yet, on purpose:</b> no Subaru primary source this pass names a PCV valve number for the VB WRX. <b>Warning:</b> do NOT borrow 11810AA210 — Subaru Bulletin 11-196-20 assigns that valve to the 2019 Ascent only. One PCV-system part IS verified for this car: Subaru Service Program Bulletin <b>WRB-22R</b> (2022MY WRX built Jan 21–May 12, 2022; PCV vacuum hose clamp lock failure) names the hose clamp <b>805919150</b> — if your 2022 car falls in that production window, ask a dealer about WRB-22R. The valve number itself waits for a dealer catalog check by VIN. No verified specific listing yet — grey rows.'
},
{
partId: 'pcv-valve', make: 'Nissan', model: 'Rogue', engine: '1.5L VC-Turbo', y0: 2022, y1: 2025,
title: 'PCV Valve — 2022–2025 Nissan Rogue (1.5L VC-Turbo KR15DDT, OEM PCV number HELD — see note)',
oemBrand: 'Nissan (OEM)', oemPart: 'OEM PCV valve number HELD (see note)',
rows: [
{ brand: 'Nissan (OEM)', part: 'PCV valve (number held — confirm by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'PCV valve (number held — confirm by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Number held on purpose.</b> The only 1.5L Rogue PCV number found (11810-6RC0A) rests on a <b>single AliExpress buying guide</b> with no dealer or maker corroboration — not good enough to print. Verified Nissan PCV numbers from older engines (for example 11810-1KC0A) belong to the QR25DE era and are <b>not</b> carried over to the KR15DDT. Order by VIN from a Nissan parts counter. No verified specific listing yet — grey rows.'
}
], [3932,5558]);
RPF_REGISTER("g|751", [
{
partId: 'lug-nuts', make: 'Ford', model: 'Fusion', engine: '2.7L EcoBoost', y0: 2017, y1: 2020,
title: 'Wheel Nuts — 2017–2020 Ford Fusion Sport (2.7L EcoBoost) (Torque 150 lb-ft / 204 N·m, M14 x 1.5)',
oemBrand: 'Ford spec', oemPart: 'Wheel nut torque 150 lb-ft (204 N·m) — bolt size M14 x 1.5',
rows: [
{ brand: 'Ford (OEM)', part: 'Wheel nut M14 x 1.5 (torque spec — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM)', part: 'Wheel nut M14 x 1.5 (torque spec — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry for the Fusion Sport only — verified in the 2019 Fusion manual\'s <b>Technical Specifications - 2.7L EcoBoost</b>: the Sport runs bigger <b>M14 x 1.5</b> studs torqued to <b>150 lb-ft (204 N·m)</b> — half again the standard Fusion figure. Retighten within 100 miles (160 km) after any wheel disturbance, threads clean and dry, Ford-recommended fasteners only. <b>Trap:</b> this is the most dangerous torque mix-up in the Fusion lineup — 100 lb-ft under-torques a Sport wheel, and standard M12 nuts do not fit its M14 studs. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Ford', model: 'Expedition', y0: 2018, y1: 2025,
title: 'Wheel Nuts / Lug Torque — 2018–2025 Ford Expedition (150 lb-ft / 204 Nm, M14 x 1.5)',
oemBrand: 'Ford spec', oemPart: 'Wheel nut torque 150 lb-ft (204 Nm), bolt size M14 x 1.5',
rows: [
{ brand: 'Ford spec', part: 'Wheel nut torque 150 lb-ft (204 Nm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'Wheel nut torque 150 lb-ft (204 Nm)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Expedition manuals\' wheel-nut specification is <b>M14 x 1.5 — 150 lb-ft (204 Nm)</b>, cross-checked across the manual family (the same figure is printed for 2018–2025, including the 2025 manual). Tighten in a star pattern on clean, dry threads and <b>re-torque within 100 miles</b> of any wheel disturbance. <b>Trap:</b> pre-2015 Expeditions used M14 x 2.0 studs — nuts are not interchangeable across that thread change even though the torque figure reads the same. Grey rows are placeholders only.'
},
{
partId: 'lug-nuts', make: 'Ford', model: 'F-150', engine: '3.5L EcoBoost', y0: 2021, y1: 2024,
title: 'Lug Nuts / Wheel Nuts — 2021–2024 Ford F-150 (3.5L EcoBoost, 150 lb·ft, M14 x 1.5)',
oemBrand: 'Ford spec', oemPart: 'Wheel nut torque 150 lb·ft (204 N·m) — bolt size M14 x 1.5',
rows: [
{ brand: 'Ford spec', part: 'Wheel nuts (torque 150 lb·ft)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'Wheel nuts (torque 150 lb·ft)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2023 manual\'s Wheel Nuts table (Changing a Road Wheel, p.576) prints one figure for this truck: <b>150 lb·ft (204 N·m)</b> on <b>M14 x 1.5</b> wheel nuts, with the footnote that torque specifications are for nut and bolt threads free of dirt and rust and that only Ford\'s recommended replacement wheel nuts should be used. Tighten evenly in a crisscross sequence with a torque wrench after any wheel refit. <b>Traps:</b> the half-ton figure from the previous generation and the 140 lb·ft figures quoted for other trucks are not this book\'s number; and the manual warns never to use impact or power tools over 200 RPM on the spare-tire carrier winch. The wheel nut\'s own Ford part number is not published in the owner manual, so none is printed — match thread (M14 x 1.5) and seat style to the nut and wheel coming off. No verified specific listing — grey rows.'
},
{
partId: 'lug-nuts', make: 'Ford', model: 'F-150', engine: '5.0L V8', y0: 2021, y1: 2024,
title: 'Lug Nuts / Wheel Nuts — 2021–2024 Ford F-150 (5.0L V8, 150 lb·ft, M14 x 1.5)',
oemBrand: 'Ford spec', oemPart: 'Wheel nut torque 150 lb·ft (204 N·m) — bolt size M14 x 1.5',
rows: [
{ brand: 'Ford spec', part: 'Wheel nuts (torque 150 lb·ft)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'Wheel nuts (torque 150 lb·ft)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2023 manual\'s Wheel Nuts table (Changing a Road Wheel, p.576, verified for this catalog in Batch 506; the table is model-wide, not engine-split) prints one figure for this truck: <b>150 lb·ft (204 N·m)</b> on <b>M14 x 1.5</b> wheel nuts, with the footnote that torque specifications are for nut and bolt threads free of dirt and rust and that only Ford\'s recommended replacement wheel nuts should be used. Tighten evenly in a crisscross sequence with a torque wrench after any wheel refit. <b>Traps:</b> the half-ton figure from the previous generation and the 140 lb·ft figures quoted for other trucks are not this book\'s number; and the manual warns never to use impact or power tools over 200 RPM on the spare-tire carrier winch. The wheel nut\'s own Ford part number is not published in the owner manual, so none is printed — match thread (M14 x 1.5) and seat style to the nut and wheel coming off. No verified specific listing — grey rows.'
},
{
partId: 'lug-nuts', make: 'Ford', model: 'F-150', engine: '2.7L EcoBoost', y0: 2021, y1: 2024,
title: 'Lug Nuts / Wheel Nuts — 2021–2024 Ford F-150 (2.7L EcoBoost, 150 lb·ft, M14 x 1.5)',
oemBrand: 'Ford spec', oemPart: 'Wheel nut torque 150 lb·ft (204 N·m) — bolt size M14 x 1.5',
rows: [
{ brand: 'Ford spec', part: 'Wheel nuts (torque 150 lb·ft)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'Wheel nuts (torque 150 lb·ft)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2023 manual\'s Wheel Nuts table (Changing a Road Wheel, p.576, model-wide section, carried from this catalog\'s Batch 506 direct read of the same book) prints one figure for this truck: <b>150 lb·ft (204 N·m)</b> on <b>M14 x 1.5</b> wheel nuts, with the footnote that torque specifications are for nut and bolt threads free of dirt and rust and that only Ford\'s recommended replacement wheel nuts should be used. Tighten evenly in a crisscross sequence with a torque wrench after any wheel refit. <b>Traps:</b> the half-ton figure from the previous generation and the 140 lb·ft figures quoted for other trucks are not this book\'s number; and the manual warns never to use impact or power tools over 200 RPM on the spare-tire carrier winch. The wheel nut\'s own Ford part number is not published in the owner manual, so none is printed — match thread (M14 x 1.5) and seat style to the nut and wheel coming off. No verified specific listing — grey rows.'
}
], [4853,5479,7478,7928,8281]);
RPF_REGISTER("g|775", [
// Batch 404: Volkswagen Atlas depth — built 2026-12-08.
{
partId: 'engine-oil', make: 'Volkswagen', model: 'Atlas', engine: '2.0L Turbo', y0: 2018, y1: 2023,
title: 'Engine Oil — 2018–2023 Volkswagen Atlas (2.0L Turbo — VW 504 00, SAE 0W-30, 5.7 L / 6.0 US qt)',
oemBrand: 'Volkswagen spec', oemPart: 'VW 504 00, SAE 0W-30',
rows: [
{ brand: 'Volkswagen spec', part: 'Engine oil to VW 504 00, SAE 0W-30', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volkswagen spec', part: 'Engine oil to VW 504 00, SAE 0W-30', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volkswagen\'s own Fluid Capacity Chart for the Atlas (VW Group of America, via NHTSA) lists the 2.0L Turbo (DCGA) on <b>VW 504 00, SAE 0W-30, 5.7 L (6.0 US qt)</b> with filter. <b>Conflict disclosed:</b> the earliest 2019 Owner\'s Manual printing names <b>VW 502 00</b> (with VW 504 00 as the acceptable substitute), and VW service information in 2018 updated the car to VW 504 00 0W-30 — <b>the underhood sticker and the 504 00 chart figure govern</b>; do not fill a 2018–2023 Atlas 2.0T with a 508 00 0W-20 oil on Tiguan habit, and do not carry the 2024 car\'s 508 spec backwards. The oil filter (06K-115-562 for 2018–2021) is a separate entry in this catalog. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Volkswagen', model: 'Atlas', engine: '3.6L VR6', y0: 2018, y1: 2023,
title: 'Engine Oil — 2018–2023 Volkswagen Atlas (3.6L VR6 — VW 504 00, SAE 0W-30, 5.5 L / 5.8 US qt)',
oemBrand: 'Volkswagen spec', oemPart: 'VW 504 00, SAE 0W-30',
rows: [
{ brand: 'Volkswagen spec', part: 'Engine oil to VW 504 00, SAE 0W-30', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volkswagen spec', part: 'Engine oil to VW 504 00, SAE 0W-30', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Same VW Fluid Capacity Chart: the 3.6L VR6 (CDVC) takes <b>VW 504 00, SAE 0W-30, 5.5 L (5.8 US qt)</b> with filter — <b>0.2 L less than the 2.0T car on the same oil spec</b>, so the shared viscosity does not identify the quantity; measure by engine. <b>Conflict disclosed:</b> as on the 2.0T, early manual printings name VW 502 00 first — the chart\'s 504 00 figure is the updated VW position. The VR6 was dropped after 2023; there is no 2024+ VR6 Atlas. Its oil filter is 03H-115-562 (separate entry). No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Volkswagen', model: 'Atlas Cross Sport', y0: 2020, y1: 2023,
title: 'Engine Oil — 2020–2023 Volkswagen Atlas Cross Sport (VW 504 00, SAE 0W-30 — 2.0L Turbo 5.7 L / 3.6L VR6 5.5 L)',
oemBrand: 'Volkswagen spec', oemPart: 'VW 504 00, SAE 0W-30',
rows: [
{ brand: 'Volkswagen spec', part: 'Engine oil to VW 504 00, SAE 0W-30', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volkswagen spec', part: 'Engine oil to VW 504 00, SAE 0W-30', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — verified FOR THE CROSS SPORT BY NAME: the VW Atlas oil application guide (Blauparts, summarising VW\'s own tables) lists <b>\'2020–2023 VW Atlas Cross Sport 3.6L VR6 — VW 504 00, SAE 0W-30\'</b> and <b>\'2020–2023 VW Atlas Cross Sport 2.0T — VW 504 00, SAE 0W-30\'</b> verbatim. Capacities with filter, from VW\'s Fluid Capacity Chart for these engines: <b>2.0L Turbo 5.7 L (6.0 US qt); 3.6L VR6 5.5 L (5.8 US qt)</b> — the shared spec does not identify the quantity; measure by engine. <b>Conflicts disclosed:</b> early manual printings name VW 502 00 first (VW\'s 2018 service update moved these cars to 504 00 — the underhood sticker governs), and a dealer blog claiming ~2021+ 2.0T cars take VW 508 00 0W-20 contradicts VW\'s tables for 2020–2023 and was NOT followed — 508 00 belongs to the 2024+ car only (next entry). No verified specific listing yet — grey rows.'
}
], [5438,5439,5827]);
RPF_REGISTER("g|969", [
{
partId: 'washer-fluid', make: 'Lexus', model: 'RZ', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Washer Fluid — 2025 Lexus RZ (Washer Fluid Only, Dilute Per Freeze Label)',
oemBrand: 'Lexus spec', oemPart: 'Washer fluid — capacity HELD',
rows: [
{ brand: 'Lexus spec', part: 'Washer fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: 'Washer fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'OM46103U p.578: add when washers do not spray or Windshield Washer Fluid Low displays; <b>do not use soapy water or engine antifreeze</b> (paint streaking, pump damage); dilute with water as necessary per the <b>freezing temperatures on the bottle label</b>; do not add when EV system hot/operating (alcohol fire risk). Capacity not printed — HELD. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Toyota', model: 'Grand Highlander Hybrid', motor: 'Hybrid', y0: 2024, y1: 2024,
title: 'Washer Fluid — 2024 Grand Highlander Hybrid (Washer Fluid Only, Never Antifreeze)',
oemBrand: 'Toyota spec', oemPart: 'Washer fluid — capacity HELD',
rows: [
{ brand: 'Toyota spec', part: 'Windshield washer fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota spec', part: 'Windshield washer fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.470 bay: washer fluid tank (p.476); p.477 notices: <b>do not use soapy water or engine antifreeze</b> instead of washer fluid (streaking, pump damage), dilute per bottle freezing temperatures, do not add when hybrid system is hot or operating — alcohol content can catch fire if spilled. P.257: do not run pump continuously empty, do not clear nozzles with a pin. Capacity HELD. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Lexus', model: 'TX 500h', motor: 'Hybrid', y0: 2025, y1: 2025,
title: 'Windshield Washer Fluid \u2014 2025 Lexus TX 500h (Washer Fluid Only, Dilute Per Label)',
oemBrand: 'Lexus spec', oemPart: 'Washer fluid \u2014 capacity HELD',
rows: [
{ brand: 'Lexus spec', part: 'Windshield washer fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: 'Windshield washer fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.452: if a washer does not work or the warning appears the tank may be empty. <b>Do not use soapy water or engine antifreeze</b> \u2014 streaking and pump damage; dilute with water as necessary per freezing temperatures on the bottle label. Do not add when hybrid system is hot/operating (alcohol, fire risk if spilled). Capacity and pump/reservoir numbers HELD. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Toyota', model: 'GR Corolla', engine: '1.6L', y0: 2026, y1: 2026,
title: 'Windshield Washer Fluid — 2026 Toyota GR Corolla (Washer Fluid Only)',
oemBrand: 'Toyota spec', oemPart: 'Washer fluid — capacity HELD',
rows: [
{ brand: 'Toyota spec', part: 'Windshield washer fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota spec', part: 'Windshield washer fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.323-324: check the gauge holes, refill below second hole from bottom (LOW) on US cars; Canada cars add when a washer does not work or warning appears. <b>No soapy water or engine antifreeze</b> — streaking and pump damage; dilute per freezing temperatures on the bottle label, and do not add with engine hot/running because washer fluid contains alcohol. No intercooler-spray reservoir or procedure was found in manual pages read, so none is claimed. Capacity/pump HELD. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Lexus', model: 'NX 350h', motor: 'Hybrid', y0: 2025, y1: 2025,
title: 'Washer Fluid \u2014 2025 Lexus NX 350h (Washer Fluid Only)',
oemBrand: 'Lexus spec', oemPart: 'Washer fluid \u2014 capacity HELD',
rows: [
{ brand: 'Lexus spec', part: 'Windshield washer fluid', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: 'Windshield washer fluid', price: '\u2014', where: 'eBay', nolisting: true },
],
companion: 'Manual p.574: <b>no soapy water or engine antifreeze</b> (streaking/pump damage); dilute per label freezing temps; do not add when hybrid hot/operating (alcohol fire risk). Capacity/pump HELD. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Lexus', model: 'RX 350h', motor: 'Hybrid', y0: 2025, y1: 2025,
title: 'Washer Fluid — 2025 Lexus RX 350h (Washer Fluid Only)',
oemBrand: 'Lexus spec', oemPart: 'Washer fluid — capacity HELD',
rows: [
{ brand: 'Lexus spec', part: 'Windshield washer fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: 'Windshield washer fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.476: <b>no soapy water or engine antifreeze</b> (streaking/pump damage); dilute per bottle freezing temperatures; do not add when hybrid hot/operating (alcohol fire risk). Pp.236,239: empty-tank continuous switch may overheat pump, blocked nozzle is dealer — no pin. Capacity/pump HELD. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Lexus', model: 'IS 500', y0: 2025, y1: 2025,
title: 'Washer Fluid — 2025 Lexus IS 500 (Washer Fluid Only)',
oemBrand: 'Lexus spec', oemPart: 'Washer fluid — capacity HELD',
rows: [
{ brand: 'Lexus spec', part: 'Windshield washer fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: 'Windshield washer fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.301: <b>do not use soapy water or engine antifreeze</b> instead of washer fluid — streaking, paint and pump damage; dilute per the freezing temperatures on the bottle label. P.321 note: the washer filler opening comes out for the left front turn bulb, and fluid may spill if the tank is full. Capacity, pump and reservoir numbers HELD. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Lexus', model: 'LC 500', y0: 2025, y1: 2025,
title: 'Washer Fluid — 2025 Lexus LC 500 (Washer Fluid Only)',
oemBrand: 'Lexus spec', oemPart: 'Washer fluid — capacity HELD',
rows: [
{ brand: 'Lexus spec', part: 'Windshield washer fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: 'Windshield washer fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.346-347: <b>do not use soapy water or engine antifreeze</b> — streaking, paint and pump damage; dilute per bottle freezing temperatures; do not add when hot/running, the alcohol can catch fire if spilled. Capacity, pump, reservoir numbers HELD. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Toyota', model: 'Tundra', y0: 2025, y1: 2025,
title: 'Washer Fluid — 2025 Toyota Tundra Gas (Washer Fluid Only)',
oemBrand: 'Toyota spec', oemPart: 'Washer fluid — capacity HELD',
rows: [
{ brand: 'Toyota spec', part: 'Windshield washer fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota spec', part: 'Windshield washer fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.485: <b>do not use soapy water or antifreeze</b> — streaking and pump damage; dilute per bottle freezing temperatures; do not add hot or running, the alcohol can catch fire if spilled. P.229: a blocked nozzle is a dealer item, do not clear it with a pin. Capacity, pump, reservoir HELD. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Subaru', model: 'Forester', engine: '2.5L', y0: 2025, y1: 2025,
title: 'Windshield Washer Fluid — 2025 Subaru Forester 2.5L (Tank p.514; Capacity HELD)',
oemBrand: 'Subaru spec', oemPart: 'Washer fluid — capacity HELD',
rows: [
{ brand: 'Subaru spec', part: 'Windshield washer fluid (each jug)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'Windshield washer fluid (each jug)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.495 locates washer fluid tank, section <b>p.514</b>. Capacity and any Subaru fluid specification were not in pages obtained — HELD rather than borrowed. Tank/pump numbers HELD. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Lexus', model: 'RZ', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Washer Fluid — 2026 Lexus RZ (Washer Fluid Only, Verified for 2026 in OM46161U p.597; Capacity HELD)',
oemBrand: 'Lexus spec', oemPart: 'Washer fluid — capacity HELD',
rows: [
{ brand: 'Lexus spec', part: 'Washer fluid — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: 'Washer fluid — capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: OM46161U p.597 — add washer fluid when the washers do not spray or <b>Windshield Washer Fluid Low</b> displays. The book\'s two prohibitions are part of the spec: <b>do not use soapy water or engine antifreeze</b> instead of washer fluid (streaking on painted surfaces and pump damage), and <b>do not add washer fluid when the EV system is hot or operating</b> (the fluid contains alcohol and may catch fire if spilled on the motor). Dilute with water as necessary per the <b>freezing temperatures on the bottle label</b>. No capacity is printed in the 2026 book sections read this run, so capacity stays HELD and no bottle number is printed. Grey rows are placeholders only.'
}
], [10967,11427,11445,11521,11572,11598,11619,11857,11884,12087,21641]);
RPF_REGISTER("g|996", [
{
partId: 'electric-parking-brake-actuator', make: 'Acura', model: 'Integra Type S', y0: 2024, y1: 2024,
title: 'Electric Parking Brake — 2024 Integra Type S (Release With Brake Pedal; Actuator HELD)',
oemBrand: 'Acura spec', oemPart: 'EPB — actuator/caliper numbers HELD',
rows: [
{ brand: 'Acura spec', part: 'EPB actuator (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Acura spec', part: 'EPB actuator (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Brake System section: the <b>electric parking brake can be applied any time the vehicle has battery</b>, any power mode; release requires the brake pedal depressed (Q and A). Repeated operation in a short period stops it to prevent heating, indicator blinks, returns in about 1 minute; red blinking alone means an EPB problem — avoid using it and get checked immediately. Rear pad service mode and actuator numbers HELD — do not wind back calipers on assumption. Grey rows.'
},
{
partId: 'electric-parking-brake-actuator', make: 'Lexus', model: 'RX 500h', motor: 'Hybrid', y0: 2025, y1: 2025,
title: 'Electric Parking Brake / Brake Specs \u2014 2025 Lexus RX 500h (Pad Limit 1.0 mm)',
oemBrand: 'Lexus spec', oemPart: 'EPB \u2014 actuator/caliper numbers HELD',
rows: [
{ brand: 'Lexus spec', part: 'Electric parking brake parts (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: 'Electric parking brake parts (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.571: pedal clearance <b>4.8 in (122 mm) minimum</b> at 67.5 lbf, free play <b>0.04-0.24 in (1-6 mm)</b>, pad wear limit <b>0.04 in (1.0 mm)</b>; parking brake indicator off after push 1-2 sec, on after pull 1-2 sec. Brake fluid DOT 3/DOT 4 same page but already cataloged, not duplicated. Actuator, caliper, pad and rotor numbers/sizes HELD. Grey rows.'
},
{
partId: 'electric-parking-brake-actuator', make: 'GMC', model: 'Acadia', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Electric Parking Brake — 2025 GMC Acadia (EPB, No Cable Lever; Actuator HELD)',
oemBrand: 'GM spec', oemPart: 'EPB actuator/caliper — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'EPB actuator (each side, by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'EPB actuator (each side, by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.195-196: EPB switch, red status + amber service lights, applies even off if power sufficient, insufficient power means it cannot apply or release, auto-apply in some situations and auto-release on drive-away. P.320 dead battery: EPB cannot be released, tire skates/dollies, do not drag. Whether actuator is separate or caliper-integrated <b>NEEDS CONFIRMATION</b> in GM catalog; numbers HELD. Grey rows.'
}
], [11402,11544,12140]);
RPF_REGISTER("g|1022", [
// Batch 702: Lexus IS 500 2025 depth — built 2026-12-11.
{
partId: 'engine-specs', make: 'Lexus', model: 'IS 500', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Lexus IS 500 (2UR-GSE 5.0L V8, 4969 cm3)',
oemBrand: 'Lexus spec', oemPart: '2UR-GSE 4969 cm3 — output HELD',
rows: [
{ brand: 'Lexus spec', part: '2UR-GSE engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: '2UR-GSE engine (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Lexus IS manual OM53J02U pp.374-375, IS500 by name: <b>5.0 L 8-cylinder (2UR-GSE)</b>, 8-cylinder V type 4-cycle gasoline, bore x stroke <b>94.0 x 89.5 mm</b>, <b>4969 cm3</b>, drive belt tension automatic. P.372: IS500 length <b>187.3 in. (4758 mm)</b> — longer than the other IS models in this book — width 72.4 in., wheelbase 110.2 in., 5 seats, capacity weight 825 lb. Horsepower/torque HELD — not printed in the pages read; do not borrow RC F or LC figures. Grey rows.'
},
// Batch 712: Lexus LC 500 2025 — built 2026-12-11.
{
partId: 'engine-specs', make: 'Lexus', model: 'LC 500', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Lexus LC 500 (2UR-GSE 5.0L V8, 4969 cm3; Not the Hybrid)',
oemBrand: 'Lexus spec', oemPart: '2UR-GSE 4969 cm3 — output HELD',
rows: [
{ brand: 'Lexus spec', part: '2UR-GSE engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: '2UR-GSE engine (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Lexus LC500/LC500h manual OM11709U pp.439-440, LC500 by name: <b>5.0 L 8-cylinder (2UR-GSE)</b>, V type 4-cycle gasoline, bore x stroke <b>94.0 x 89.5 mm</b>, <b>4969 cm3</b>, drive belt tension automatic. P.438: 187.4 in. long, 75.6 in. wide, wheelbase 113.0 in., height 53.0 in. coupe / 53.1 in. Convertible, 4 seats, capacity weight 720 lb. <b>Design split:</b> the LC500h in this same book is a 3.5 L 8GR-FXS hybrid — nothing hybrid applies here, and nothing is borrowed from the IS 500. Horsepower/torque HELD from this book. Grey rows.'
}
], [11601,11838]);
RPF_REGISTER("g|1148", [
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Blazer', engine: '3.6L V6', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Chevrolet Blazer 3.6L V6 (Set of 6, 97,500 mi)',
oemBrand: 'GM spec', oemPart: 'Spark plugs, set of 6 — number HELD',
rows: [
{ brand: 'GM spec', part: 'Spark plugs, set of 6 — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Spark plugs, set of 6 — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.331: gap <b>0.80-0.90 mm (0.031-0.035 in)</b>, preset, do not re-gap. P.323: <b>replace every 97,500 mi, 3.6L V6 only</b>, inspect wires and/or boots; extreme conditions (pp.323-324) may shorten it. Job quantity <b>set of 6</b>. Number HELD, not carried from earlier LGX entries — <b>NEEDS CONFIRMATION</b> by VIN. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'CT5', engine: '3.0L Twin-Turbo V6', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Cadillac CT5 3.0L LGY (Set of 6, Gap 0.65-0.75 mm, 60,000 mi)',
oemBrand: 'GM spec', oemPart: 'Spark plugs, set of 6 — number HELD',
rows: [
{ brand: 'GM spec', part: 'Spark plugs, set of 6 — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Spark plugs, set of 6 — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.378: LGY gap <b>0.65-0.75 mm (0.026-0.030 in)</b>, preset, do not re-gap; p.367, <b>every 60,000 mi</b> with wires/boots inspected. Job quantity is a <b>set of 6</b>, never a single or a four-pack headline. Same printed gap as the LSY does not make it the same plug, and the LT4 gap is different again — numbers HELD by VIN, interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'CT4', engine: '3.6L V6 LF4 (V-Series Blackwing)', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Cadillac CT4-V Blackwing LF4 (Set of 6, Gap 0.75-0.90 mm)',
oemBrand: 'GM spec', oemPart: 'Spark plugs, set of 6 — number HELD',
rows: [
{ brand: 'GM spec', part: 'Spark plugs, set of 6 — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Spark plugs, set of 6 — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.381: LF4 gap <b>0.75-0.90 mm (0.030-0.035 in)</b> — wider than both fours, preset. P.371 schedule <b>60,000 mi</b> with no engine exception read; track shortening HELD. <b>Set of 6</b>. Number HELD, not borrowed from 2024 entry or CT5 — <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Cadillac XT5 3.6L V6 (Set of 6, 97,500 mi)',
oemBrand: 'GM spec', oemPart: 'Spark plugs, set of 6 — number HELD',
rows: [
{ brand: 'GM spec', part: 'Spark plugs, set of 6 — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Spark plugs, set of 6 — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.340: gap <b>0.80-0.90 mm (0.031-0.035 in)</b>, preset. P.332: <b>every 97,500 mi, 3.6L only</b>, inspect wires and/or boots; extreme conditions pp.332-333 may shorten it. <b>Set of 6</b>. Number HELD, not carried from earlier LGX entries — <b>NEEDS CONFIRMATION</b> by VIN. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'XT6', engine: '3.6L V6', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Cadillac XT6 3.6L V6 (Set of 6, 97,500 mi)',
oemBrand: 'GM spec', oemPart: 'Spark plugs, set of 6 — number HELD',
rows: [
{ brand: 'GM spec', part: 'Spark plugs, set of 6 — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Spark plugs, set of 6 — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.366: gap <b>0.80-0.90 mm (0.031-0.035 in)</b>, preset, re-gapping not recommended. P.357: <b>3.6L replace every 97,500 mi</b> — not the 2.0L 60,000 mi interval — inspect wires and/or boots. Job quantity <b>set of 6</b>. Number HELD, <b>NEEDS CONFIRMATION</b> by VIN. Grey rows.'
}
], [12372,12433,12584,12646,12868]);
RPF_REGISTER("g|1472", [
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
partId: 'wiper-blades', make: 'BMW', model: 'X6', y0: 2025, y1: 2025,
title: 'Wiper Blades — 2025 BMW X6 (Front Pair + Rear, Book Procedure p.375 — Sizes and Number HELD)',
oemBrand: 'BMW spec', oemPart: 'Front and rear wiper blades — blade sizes and part number HELD, match the blades fitted',
rows: [
{ brand: 'BMW spec', part: 'Wiper blades (match the blades fitted)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Wiper blades (match the blades fitted)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, read first-hand this run (mirror — see batch header): p.375 gives the front-blade procedure (fold-out position, press the button, turn the blade slightly clockwise and pull it forward and out; the new blade must snap in audibly). <b>Held honestly:</b> the book prints NO blade lengths and NO part number, and no maker source read this run ties a blade set to the 2025 X6 by name — so no size is published rather than borrowed from the G05 X5 or an earlier G06 listing. Measure the blades fitted before ordering. Grey rows.'
}
], [15496,15717]);
RPF_REGISTER("g|1733", [
{
partId: 'exhaust-manifold', make: 'Toyota', model: 'Sequoia', engine: '3.4L V6 Twin-Turbo Hybrid', y0: 2026, y1: 2026,
title: 'Exhaust Manifolds — 2026 Toyota Sequoia — HELD (No Numbers Verified for 2026)',
oemBrand: 'Toyota Genuine Parts', oemPart: 'Exhaust manifold (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Toyota Genuine Parts', part: 'Exhaust manifold (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota Genuine Parts', part: 'Exhaust manifold (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no exhaust manifold or manifold-gasket number for the 2026 Sequoia was verified this run. On this twin-turbo V6 the manifolds feed the turbochargers — order by side and VIN and plan gaskets and one-time-use hardware with the job. Grey rows are placeholders only.'
},
{
partId: 'exhaust-manifold', make: 'Ford', model: 'Expedition', y0: 2026, y1: 2026,
title: 'Exhaust Manifolds — 2026 Ford Expedition — HELD (No Numbers Verified for 2026)',
oemBrand: 'Motorcraft', oemPart: 'Exhaust manifold (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Motorcraft', part: 'Exhaust manifold (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'Exhaust manifold (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no exhaust manifold or manifold-gasket number for the 2026 Expedition was verified this run. On this twin-turbo V6 the manifolds feed the turbochargers — order by side and VIN and plan gaskets and one-time-use hardware with the job. Grey rows are placeholders only.'
}
], [20879,20918]);
RPF_REGISTER("g|1879", [
{
partId: 'cabin-air-filter', make: 'Mitsubishi', model: 'Outlander', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Mitsubishi Outlander (7803A112 — CARRIED From The Live 2022-2025 Layer)',
oemBrand: 'Mitsubishi (OEM)', oemPart: '7803A112 — CARRIED from the live 2022-2025 layer, see companion',
rows: [
{ brand: 'Mitsubishi (OEM)', part: '7803A112 — CARRIED from the live 2022-2025 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mitsubishi (OEM)', part: '7803A112 — CARRIED from the live 2022-2025 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 primary source read this run prints a cabin filter number, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled): this catalog\'s live 2022-2025 Outlander layer records the element behind the glove box (Mitsubishi calls it the air purifier filter) as <b>7803A112</b> — the head of the <b>7803A004 / 7803A005 / 7803A043 / 7803A109 / 7803A112</b> supersession chain in the FRAM CF10140 maker-catalog family, fitment-listed for the 2022-2024 Outlander 2.5L in the cross data and run to the 2022-2025 car by US catalog fitments (Pronto PC5530); the element also crosses to the Nissan 27277-4M400 family. The carry is on the cabin, not the engine: the MMNA 2026 press information states the 2025 interior updates carry over into 2026, and the 2026 change is the powertrain — this is one of the few genuine carryovers on this car, carried and labelled as such. <b>Check before ordering:</b> match the number printed on the old element\'s frame — if it is not in the 7803A chain, do not force the cross. Note the airflow arrow on the old filter before it comes out. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Mitsubishi', model: 'Eclipse Cross', engine: '1.5L Turbo', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Mitsubishi Eclipse Cross (1.5L Turbo) (Mitsubishi 7803A112 — CARRIED From The Live 2022–2025 Layer)',
oemBrand: 'Mitsubishi (OEM)', oemPart: '7803A112 — CARRIED from the live 2022–2025 layer, see companion',
rows: [
{ brand: 'Mitsubishi (OEM)', part: '7803A112 — CARRIED from the live 2022–2025 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mitsubishi (OEM)', part: '7803A112 — CARRIED from the live 2022–2025 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 Mitsubishi primary source read this run prints a cabin-filter number; the carry rests on MMNA\'s statement that the 2026 car carries over unchanged. CARRIED CONTEXT (labelled): this catalog\'s live Eclipse Cross layer carries <b>7803A112</b> behind the glove box (head of the FRAM CF10140 / WIX 49363 family; supersession chain 7803A004 → 7803A109 → 7803A112, the same chain as the Outlander entry); the owner manuals do not print its number, so none is sourced from them. Note the airflow arrow on the old filter before it comes out and match it on the new one. Confirm by VIN before buying. Grey rows.'
}
], [23423,23493]);
RPF_REGISTER("g|1885", [
{
partId: 'cabin-air-filter', make: 'MINI', model: 'Countryman', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 MINI Countryman Gas (Number HELD For 2026, Order By VIN)',
oemBrand: 'MINI spec', oemPart: 'Cabin air filter / microfilter — number HELD for 2026, see companion',
rows: [
{ brand: 'MINI spec', part: 'Cabin air filter / microfilter — number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'Cabin air filter / microfilter — number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 U25 cabin filter number, so none is headlined, and there is no live 2025 U25 gas cabin entry to carry from. The earlier-year number is named here only as do-not-carry context: <b>64116835404</b> (sold as a pair; MANN CUK 23 015-2 / MAHLE LA 1156/S crosses) is verified in this catalog for the 2017-2024 F60 Countryman ONLY — this catalog\'s live 2025 Countryman SE entry expressly did NOT copy that F-series number onto the U25, because the U25 is a new body with a new HVAC case, and the same fence applies to the gas U25. Match the element removed or confirm by VIN at a MINI parts counter. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'MINI', model: 'Cooper Hardtop', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 MINI Cooper Hardtop (Number HELD For 2026, Order By VIN — Live F56 Filter Is A Pair)',
oemBrand: 'MINI spec', oemPart: 'Cabin air filter / microfilter — number HELD for 2026, see companion',
rows: [
{ brand: 'MINI spec', part: 'Cabin air filter / microfilter — number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'Cabin air filter / microfilter — number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 cabin filter number, so none is headlined — and the quantity is not headlined either, because the new-generation HVAC case is unverified this run. The earlier-year number is named here only as do-not-carry context: <b>64116835404</b> is verified in this catalog for the 2014-2024 F56 Cooper Hardtop, where it is <b>sold as a PAIR</b> (MANN CUK 23 015-2 carbon pair / MAHLE LA 1156/S crosses; a single-element listing is the wrong product for that car). The F66/F65 is a new body with a new HVAC case, so neither the number nor the pair quantity is asserted for 2026. Match the element removed or confirm by VIN at a MINI parts counter. Grey rows are placeholders only.'
}
], [23603,24296]);
RPF_REGISTER("g|1931", [
{
partId: 'power-steering-pump', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2025, y1: 2025,
title: 'Power Steering Pump — 2025 Chevrolet Silverado 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'Chevrolet', oemPart: 'Power steering pump (each, by VIN) — number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Power steering pump (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Power steering pump (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no power steering pump part number naming the 2025 Silverado 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Carried, labelled:</b> the live 2025 layer\'s power-steering-fluid entry records the system as <b>hydraulic power steering, GM Power Steering Fluid, 2.1 qt (2.0 L)</b>, with pump, gear and hose numbers HELD there too, and the live 2026 layer records the same fluid and the same 2.1 qt capacity for both engines with the pump number held — carried as system context only, never as a 2025 pump source. Use the named GM fluid, not ATF by assumption; confirm the pump by VIN and engine (L8T gas vs L5P diesel) before ordering. Grey rows are placeholders only.'
},
{
partId: 'power-steering-pump', make: 'GMC', model: 'Sierra 3500HD', y0: 2025, y1: 2025,
title: 'Power Steering Pump — 2025 GMC Sierra 3500HD (HELD — No Number Verified for 2025 in a Primary Source Read This Run)',
oemBrand: 'GMC', oemPart: 'Power steering pump (each, by VIN) — number HELD',
rows: [
{ brand: 'GMC', part: 'Power steering pump (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC', part: 'Power steering pump (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no power steering pump part number naming the 2025 Sierra 3500HD was verified in a primary GM source read first-hand this run, so none is printed. <b>Verified for 2025 this run (system data, not a number):</b> MotorTrend\'s 2025 specs page lists <b>Steering, Recirculating Ball with smart flow power steering system</b> for this truck — a hydraulic system, not electric-only. <b>Carried, labelled:</b> the live 2025 layer\'s power-steering-fluid entry records <b>GM Power Steering Fluid, 2.0 L / 2.1 qt system capacity</b> from the 2025 manual, and the live 2026 layer repeats that same fluid and capacity in both its books, for the diesel as well as the gas truck — both carried as system context only, never as a 2025 pump source. Pump fitment follows steering and brake-assist configuration; confirm by VIN, and do not assume an electric-steering part by car habit. Grey rows are placeholders only.'
}
], [25787,25805]);
RPF_REGISTER("g|2026", [
{
partId: 'washer-pump', make: 'Ford', model: 'F-250 Super Duty', y0: 2000, y1: 2000,
title: 'Windshield Washer Pump — 2000 Ford F-250 Super Duty 7.3L Power Stroke Diesel (HELD)',
oemBrand: 'Ford', oemPart: 'Windshield Washer Pump — number HELD',
rows: [
{ brand: 'Ford', part: 'Windshield Washer Pump — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford', part: 'Windshield Washer Pump — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the washer concentrate is verified (C9AZ-19550-AC, batches 1328-1331), but no washer pump number was verified in a primary Ford source read in this build, so none is printed. Held honestly: no number for this part was verified in a primary Ford source read in the whole-car build (Ford 7.3L Diesel Supplement (c)2000 and 2000 Super Duty Owner Guide, read first-hand in batches 1328-1339) — no Ford catalog page tying a number to the 2000 F-250 7.3L was read, so no number is printed rather than guessed. Grey rows are placeholders only — live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Hyundai', model: 'Elantra', y0: 2013, y1: 2013,
title: 'Windshield Washer Pump — 2013 Hyundai Elantra Sedan 1.8L Nu MPI (HELD)',
oemBrand: 'Hyundai', oemPart: 'Windshield Washer Pump — number HELD',
rows: [
{ brand: 'Hyundai', part: 'Windshield Washer Pump — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Windshield Washer Pump — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted, mounted at the washer reservoir (batch 1364), feeding the front windshield washers only (no rear washer on the sedan). The sources read in this build print no part number for the pump, so none is printed. A silent pump with a full reservoir is checked for power at the pump connector before replacement. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (sources read in the 2026-12-17 whole-car research for these batches: the 2013 Elantra sedan Owner’s Manual (US edition, Hyundai Motor America) and the 2013 Elantra (MD) Hyundai service manual Body Specifications, as cited on the face of each entry) — no Hyundai catalog page tying a number to the 2013 Elantra 1.8L was read, so no number is printed rather than guessed. Grey rows are placeholders only — live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Lexus', model: 'RX 450h', y0: 2011, y1: 2011,
title: 'Windshield Washer Pump - 2011 Lexus RX 450h 3.5L V6 2GR-FXE Hybrid (HELD)',
oemBrand: 'Lexus', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Lexus', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted in the washer reservoir (see the washer reservoir entry, batch 1409), serving front and rear washers; its number was not verified in this build - a silent washer is checked for power and ground at the pump before the pump is condemned. Held honestly: no number for this part was verified in a primary Lexus/Toyota source read in this build (the 2026-12-18 whole-car research for batches 1408-1412: Lexus USA Newsroom 2011 RX 450h release via pressroom.lexus.com, re-read this run, the Lexus 2011 RX brochure specifications, the RX 450h owner\'s-manual specification pages, and Lexus dealer catalog searches via parts.lexus.com, which returned no number tied to this car for this part type). Numbers circulating in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Subaru', model: 'Forester', y0: 2017, y1: 2017,
title: 'Windshield Washer Pump - 2017 Subaru Forester 2.5L FB25 (HELD)',
oemBrand: 'Subaru', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Subaru', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a washer pump IS fitted in the reservoir; its number was not verified in this build - a pump fault is proven by power/ground and a hose-off flow test before ordering. Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-18 whole-car research for batches 1413-1432: the 2017 Forester Owner\'s Manual A8220BE-A specification pages and the Subaru 2017 Forester media specifications, and Subaru dealer catalog searches via parts.subaru.com, which returned no number tied to this car for this part type). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Subaru', model: 'Forester', y0: 2015, y1: 2015,
title: 'Windshield Washer Pump - 2015 Subaru Forester 2.5L FB25 (HELD)',
oemBrand: 'Subaru', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Subaru', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted in the reservoir (rear washer supplied as catalogued); its number was not verified in this build - a pump fault is proven by power/ground testing at the pump and by ruling out a blocked jet/hose first. Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-18 whole-car research for batches 1448-1452, and Subaru dealer catalog searches via parts.subaru.com, which returned no number tied to this car for this part type). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Honda', model: 'Accord', y0: 2013, y1: 2013,
title: 'Windshield Washer Pump - 2013 Honda Accord 2.4L (HELD)',
oemBrand: 'Honda', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Honda', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted; its number was not verified in this build - a pump fault is proven by power/ground testing at the pump and by ruling out a blocked jet or empty reservoir first. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-18 whole-car research for batches 1471-1475). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Honda', model: 'Accord', y0: 2017, y1: 2017,
title: 'Windshield Washer Pump - 2017 Honda Accord 2.4L (HELD)',
oemBrand: 'Honda', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Honda', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted; its number was not verified in this build - a pump fault is proven by power/ground testing at the pump and by ruling out a blocked jet or empty reservoir first. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-18 whole-car research for batches 1491-1495). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Kia', model: 'Sorento', y0: 2018, y1: 2018,
title: 'Windshield Washer Pump - 2018 Kia Sorento 2.4L GDI (HELD)',
oemBrand: 'Kia', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Kia', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted in the washer reservoir; its number was not verified in this build - a pump fault is proven by power/ground testing and by ruling out a clogged nozzle or split hose first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-19 whole-car research for batches 1516-1519). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Kia', model: 'Sorento', y0: 2020, y1: 2020,
title: 'Windshield Washer Pump - 2020 Kia Sorento 3.3L V6 (HELD)',
oemBrand: 'Kia', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Kia', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted; its number was not verified in this build - a pump fault is proven by electrical and flow testing and ruling out a blocked nozzle or split hose first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-19 whole-car research for batches 1539-1543). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Toyota', model: 'Corolla', y0: 1998, y1: 1998,
title: 'Windshield Washer Pump - 1998 Toyota Corolla 1.8L (HELD)',
oemBrand: 'Toyota', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Toyota', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted; its number was not verified in this build - a pump fault is proven by power, ground and hose testing before the pump is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-19 whole-car research for batches 1559-1563). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Chevrolet', model: 'Monte Carlo', y0: 1998, y1: 1998,
title: 'Windshield Washer Pump - 1998 Chevrolet Monte Carlo 3.1L (HELD)',
oemBrand: 'Chevrolet', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted; its number was not verified in this build - a pump fault is proven by power, ground and hose testing before the pump is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Chevrolet source read in this build (the 2026-12-19 whole-car research for batches 1584-1587, Monte Carlo wipers/batteries/heating/wheels). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Lexus', model: 'TX 350', engine: '2.4L Turbo', y0: 2024, y1: 2026,
title: 'Windshield Washer Pump - 2024-2026 Lexus TX 350 2.4L Turbo (T24A-FTS) (HELD)',
oemBrand: 'Lexus', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Lexus', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted; its number was not verified in this build - a pump fault is proven by power and ground testing at the pump and by checking for blocked jets and split hose before the pump is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Lexus/Toyota source read in this build (the 2026-12-19 whole-car research for batches 1604-1608, TX 350 brakes/electrical/ignition/belts/lighting/wipers/batteries/wheels). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Dodge', model: 'Grand Caravan', engine: '3.6L V6', y0: 2011, y1: 2020,
title: 'Windshield Washer Pump - 2011-2020 Dodge Grand Caravan 3.6L V6 (Pentastar) (HELD)',
oemBrand: 'Dodge', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Dodge', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Dodge', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted; its number was not verified in this build - a pump fault is proven by power/ground testing and a hose/nozzle check before the pump is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Mopar/FCA source read in this build (the 2026-12-20 whole-car research for batches 1624-1628, Grand Caravan fuel/HVAC/lighting/wipers/batteries/wheels + year-scoped brakes/electrical). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Windshield Washer Pump - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted; its number was not verified in this build - a pump fault is proven by power, ground and fluid-delivery testing before a pump is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Lexus', model: 'CT 200h', motor: 'Hybrid', y0: 2011, y1: 2017,
title: 'Windshield Washer Pump — 2011–2017 Lexus CT 200h (1.8L Hybrid) (HELD)',
oemBrand: 'Lexus (OEM)', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Lexus (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted; its number was not verified in this build - a pump fault is proven by power, ground and flow testing after a blocked nozzle or hose is ruled out first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Toyota/Lexus source read in this build (the 2026-12-20 whole-car research for batches 1664-1668, CT 200h 2ZR-FXE belts/hoses, wipers/glass, batteries, HVAC, filters, lighting and wheels). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Windshield Washer Pump - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted (front/rear switching arrangement by trim not verified); its number was not verified in this build - a pump is condemned on proven power/ground with no spray after the reservoir and nozzles are proven clear. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Audi', model: 'A4', y0: 2009, y1: 2016,
title: 'Windshield Washer Pump - 2009-2016 Audi A4 (2.0T) (HELD)',
oemBrand: 'Genuine VW/Audi', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Genuine VW/Audi', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted in the washer reservoir (cars with headlamp washers carry a second pump); its number was not verified in this build - a pump is condemned on proven power/ground testing and a clear hose/jet check first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary VW/Audi source read in this build (the 2026-12-21 whole-car research for batches 1701-1705). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Toyota', model: 'Camry', y0: 2018, y1: 2024,
title: 'Windshield Washer Pump - 2018-2024 Toyota Camry (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted at the reservoir; its number was not verified in this build - a pump is condemned on proven power and ground testing with the hose off, never on a no-spray complaint alone, because a clogged nozzle imitates a dead pump. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-21 whole-car research for batches 1721-1725). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Honda', model: 'Civic', y0: 2016, y1: 2021,
title: 'Windshield Washer Pump - 2016-2021 Honda Civic (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted in the reservoir (the hatchback rear washer shares the system by form); its number was not verified in this build - a pump is condemned on proven command-versus-spray testing after its hoses and nozzles are proven clear, and a clogged nozzle imitates a dead pump. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-21 whole-car research for batches 1741-1746). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Toyota', model: 'RAV4', y0: 2019, y1: 2025,
title: 'Windshield Washer Pump - 2019-2025 Toyota RAV4 (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a washer pump IS fitted in the reservoir (forms with a rear washer carry the dual-outlet arrangement); its number was not verified in this build - a pump is condemned on proven command-versus-flow testing after its fuse, wiring and hoses are proven. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-21 whole-car research for batches 1762-1766). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Ford', model: 'F-150', y0: 2021, y1: 2024,
title: 'Windshield Washer Pump - 2021-2024 Ford F-150 (HELD)',
oemBrand: 'Ford (OEM)', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Ford (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted on every form in this range (mounted in the washer reservoir); no pump number was verified in this build - a pump is condemned on proven power / ground testing at the pump plus a clear nozzle and hose check, never on a no-spray complaint alone. When assembling any electrical connection, add dielectric grease to prevent corrosion. (engines differ - 3.3L V6, 2.7L / 3.5L EcoBoost V6, 5.0L V8, 3.5L PowerBoost hybrid, Raptor and Lightning forms - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary Ford source read in this build (the 2026-12-22 whole-car research for batches 1789-1791). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Chevrolet', model: 'Silverado 1500', y0: 2019, y1: 2024,
title: 'Windshield Washer Pump - 2019-2024 Chevrolet Silverado 1500 (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted on every form in this range; no pump number was verified in this build, so none is printed - a pump is condemned on proven power and ground at the pump with a confirmed-full reservoir and clear nozzles first. When assembling any electrical connection, add dielectric grease to prevent corrosion. (engines differ - 2.7L Turbo L3B, 4.3L V6 LV3, 5.3L V8 L82/L84, 6.2L V8 L87, 3.0L Duramax diesel LM2/LZ0 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-22 whole-car research for batches 1807-1809). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Ram', model: '1500', y0: 2019, y1: 2024,
title: 'Windshield Washer Pump - 2019-2024 Ram 1500 (HELD)',
oemBrand: 'Mopar (OEM)', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Mopar (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted on every form in this range; no number was verified in this build, so none is printed - proven by no-spray evidence at the pump with fuse / hose / nozzle causes ruled out first. When assembling any electrical connection, add dielectric grease to prevent corrosion. (engines differ - 3.6L V6 Pentastar eTorque, 5.7L V8 HEMI / eTorque, 6.2L supercharged V8 TRX 2021-2024, 3.0L EcoDiesel V6 2020-2023 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary Mopar source read in this build (the 2026-12-22 whole-car research for batches 1825-1827). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'GMC', model: 'Sierra 1500', y0: 2019, y1: 2024,
title: 'Windshield Washer Pump - 2019-2024 GMC Sierra 1500 (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted on every form in this range (it mounts in the washer reservoir); no pump number was verified in this build, so none is printed - a pump is condemned on proven power and ground evidence with the hose off, because a blocked nozzle or a split hose impersonates a dead pump. When assembling any electrical connection, add dielectric grease to prevent corrosion. (engines differ - 2.7L Turbo L3B, 4.3L V6 LV3, 5.3L V8 L82/L84, 6.2L V8 L87, 3.0L Duramax diesel LM2/LZ0 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-22 whole-car research for batches 1838-1842). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Nissan', model: 'Rogue', y0: 2021, y1: 2025,
title: 'Windshield Washer Pump - 2021-2025 Nissan Rogue (HELD)',
oemBrand: 'Nissan (OEM)', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Nissan (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted on every form in this range (a rear washer feed is fitted where a rear wiper is); no pump number was verified in this build, so none is printed - a pump is condemned on proven power, ground and command evidence at the pump with a known-good fluid supply, after clogged nozzles and split hoses are ruled out. When assembling any electrical connection, add dielectric grease to prevent corrosion. (engines differ - 2.5L PR25DD for 2021, and 1.5L VC-Turbo KR15DDT for 2022-2025 in the US range catalogued here; AWD/FWD and trim differ - the engine and driveline fitted to the actual vehicle are the referee) Held honestly: no number for this part was verified in a primary Nissan source read in this build (the 2026-12-22 whole-car research for batches 1849-1851). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [26028,26231,26690,26882,27099,27321,27531,27767,27966,28172,28375,28591,28789,28992,29174,29366,29527,29725,29933,30148,30369,30568,30765,30951,31010]);
