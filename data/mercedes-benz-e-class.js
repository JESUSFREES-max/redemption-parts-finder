RPF_REGISTER("mercedes-benz|e-class", [
// Batch 120 (BMW X5 G05 xDrive40i standard four 2019-2023 — 2024 LCI held, no primary source names the LCI plug or confirms filter carryover by name; Mercedes-Benz E-Class W213 — shared oil + two-element cabin 2017-2023, engine-split air + plugs E300 M274 2017-19 / E350 M264 2020-23; every number verified for the X5 / E-Class BY NAME in maker catalog and dealer-catalog-grade data (research batch120-research-x5.md / batch120-research-eclass.md) — NOT carried over from the X3 / C-Class / GLC entries unverified; NO verified Amazon ASIN and NO verified eBay item for any part in this batch — every row honestly grey under the verified-listing-only rule, logged in demand-gaps.md) merged 2026-12-04, DEPLOY PENDING.
{
partId: 'oil-filter', make: 'Mercedes-Benz', model: 'E-Class', y0: 2017, y1: 2023,
title: 'Oil Filter — 2017–2023 Mercedes-Benz E-Class (E300 + E350, 2.0L)',
oemBrand: 'Mercedes-Benz (OEM)', oemPart: 'A2701800109',
rows: [
{ brand: 'Mercedes-Benz (OEM)', part: 'A2701800109', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz (OEM)', part: 'A2701800109', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'HU 711/6 z', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 982D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CH11473', price: '—', where: 'eBay', nolisting: true },
{ brand: 'WIX', part: 'WL7515', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE element — Mercedes <b>A2701800109</b> (superseding A2701800009), shared by BOTH E-Class 2.0L engines: the maker application card for this element names the E-Class with the M274.920 (E300) AND the M264.920 (E350) against this number — verified for the E-Class, not assumed from the C-Class. Maker-verified crosses: <b>MANN HU 711/6 z</b>, <b>MAHLE OX 982D</b>, <b>FRAM CH11473</b>, <b>WIX WL7515</b>. <b>Trap:</b> A2761800009 is the V6 filter.'
},
{
partId: 'engine-air-filter', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M274)', y0: 2017, y1: 2019,
title: 'Engine Air Filter — 2017–2019 Mercedes-Benz E300 (2.0L (M274))',
oemBrand: 'Mercedes-Benz (OEM)', oemPart: 'A2740940104',
rows: [
{ brand: 'Mercedes-Benz (OEM)', part: 'A2740940104', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz (OEM)', part: 'A2740940104', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 28 004', price: '—', where: 'eBay', nolisting: true }
],
companion: 'FLAT panel filter, 276 x 177 mm — Mercedes <b>A2740940104</b> for the W213 E300 with the M274.920, verified in maker cross blocks naming the W213 + M274.920 (the E-Class shares this flat element with the C300 sedan). Maker-verified cross: <b>MANN C 28 004</b>. <b>Trap:</b> A2740940004 is the OVAL GLC element — same engine family, wrong airbox; it does NOT fit the W213.'
},
{
partId: 'engine-air-filter', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M264)', y0: 2020, y1: 2023,
title: 'Engine Air Filter — 2020–2023 Mercedes-Benz E350 (2.0L (M264))',
oemBrand: 'Mercedes-Benz (OEM)', oemPart: 'A2640940100',
rows: [
{ brand: 'Mercedes-Benz (OEM)', part: 'A2640940100', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz (OEM)', part: 'A2640940100', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 36 016', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LX 4872', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter — Mercedes <b>A2640940100</b> (also seen as A2640940200) for the W213 E350 with the M264.920, verified by name for the 2020–2023 E350 in maker interchange data. Maker-verified crosses: <b>MANN C 36 016</b>, <b>MAHLE LX 4872</b>. Do NOT use the 2017–2019 E300 M274 filter in an M264 car — the two engines take different elements.'
},
{
partId: 'cabin-air-filter', make: 'Mercedes-Benz', model: 'E-Class', y0: 2017, y1: 2023,
title: 'Cabin Air Filter — 2017–2023 Mercedes-Benz E-Class (E300 + E350, 2.0L)',
oemBrand: 'Mercedes-Benz (OEM)', oemPart: 'A2058350147',
rows: [
{ brand: 'Mercedes-Benz (OEM)', part: 'A2058350147', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz (OEM)', part: 'A2058350147', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 26 023', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Mercedes-Benz (OEM)', part: 'A1668300218', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CU 25 002', price: '—', where: 'eBay', nolisting: true }
],
companion: 'TWO-ELEMENT system, both verified for the W213 by name in maker data: (1) the INTERIOR combination filter below the glove compartment — Mercedes <b>A2058350147</b>, maker cross <b>MANN CUK 26 023</b> (charcoal), with MANN data naming the E300 2017–2019 and E350 2020–2023 against this number; (2) the ENGINE-COMPARTMENT prefilter — Mercedes <b>A1668300218</b> (earlier A1668300018), maker cross <b>MANN CU 25 002</b>, from a maker catalog sheet naming the E-Class (S/W213). <b>Note:</b> some databases mislabel A1668300218 as the interior filter — it is the prefilter; the two elements are different sizes and are not interchangeable.'
},
{
partId: 'spark-plugs', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M274)', y0: 2017, y1: 2019,
title: 'Spark Plugs — 2017–2019 Mercedes-Benz E300 (2.0L (M274))',
oemBrand: 'Mercedes-Benz (OEM)', oemPart: 'A2701590700',
rows: [
{ brand: 'NGK', part: 'SILZKFR8H7S (92725)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKFR8H7S (92725)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Mercedes-Benz (OEM)', part: 'A2701590700', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Iridium plugs, set of 4, gap <b>0.7 mm</b> — Mercedes <b>A2701590700</b> = NGK <b>SILZKFR8H7S</b> (stock <b>92725</b>) for the M274 E300, the same plug verified for the M274 in the C-Class and GLC entries. <b>Conflict noted:</b> NGK catalog data also names the E300 M274.920 against the predecessor type SILZKFR8E7S (stock 90654), and NGK cross data ties 90654 to this same OE family — if you already hold 90654s, check against your VIN before assuming they are wrong; the current service plug is the H7S / 92725 above.'
},
{
partId: 'spark-plugs', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M264)', y0: 2020, y1: 2023,
title: 'Spark Plugs — 2020–2023 Mercedes-Benz E350 (2.0L (M264))',
oemBrand: 'NGK', oemPart: 'SILZKFR8F7S (97566)',
rows: [
{ brand: 'NGK', part: 'SILZKFR8F7S (97566)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKFR8F7S (97566)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Iridium plugs, set of 4 — the verified plug for the M264 E350 is the NGK <b>SILZKFR8F7S</b> (stock <b>97566</b>), verified in NGK catalog data naming the E350 M264.920. <b>The Mercedes OE number for this plug is held:</b> the only candidate found rests on a retailer reference list, not a maker or dealer catalog, so no OE number is printed rather than guessed — confirm the OE number by VIN at a Mercedes dealer if you need it. Do NOT use the 2017–2019 M274 plug in an M264 car — the two engines take different plugs.'
},
// Batch 400: Mercedes-Benz E-Class (W213) depth — built 2026-12-08.
{
partId: 'engine-oil', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M264)', y0: 2020, y1: 2023,
title: 'Engine Oil — 2020–2023 Mercedes-Benz E 350 (2.0L M264 — MB 229.51/229.52/229.61/229.71/229.72; 7.0 US qt RWD / 6.3 US qt 4MATIC)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'MB-Approval 229.51, 229.52, 229.61, 229.71 or 229.72',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Engine oil to MB 229.51 / 229.52 / 229.61 / 229.71 / 229.72', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Engine oil to MB 229.51 / 229.52 / 229.61 / 229.71 / 229.72', price: '—', where: 'eBay', nolisting: true }
],
companion: 'From the 2023 E-Class Operator\'s Manual technical-data table: <b>all models</b> take oil to <b>MB-Approval 229.51, 229.52, 229.61, 229.71 or 229.72</b> (229.72 noted for lowest fuel consumption). Filling capacity with filter: <b>E 350 = 7.0 US qt (6.6 L); E 350 4MATIC = 6.3 US qt (6.0 L)</b> — the 4MATIC car genuinely takes less, so do not pour the RWD figure into an AWD car. The 2.0L oil filter (A2701800109) is a separate entry in this catalog. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L I6 (M256)', y0: 2019, y1: 2023,
title: 'Engine Oil — 2019–2023 Mercedes-AMG E 53 / 2021–2023 E 450 (3.0L I6 M256 — 9.0 US qt)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'MB-Approval 229.51, 229.52, 229.61, 229.71 or 229.72 (2023 all-models list — see note)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Engine oil to MB 229.51 / 229.52 / 229.61 / 229.71 / 229.72', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Engine oil to MB 229.51 / 229.52 / 229.61 / 229.71 / 229.72', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Capacity is the verified figure: the 2021 and 2023 E-Class manuals both give the <b>E 450 4MATIC (M256) 9.0 US qt (8.5 L)</b> with filter — far more than the 2.0L cars, and the M256 AMG E 53 shares this engine family. <b>Disclosure:</b> the approval list printed here is the <b>2023 manual\'s all-models list (229.51/229.52/229.61/229.71/229.72)</b>; the 2019–2020 E 53 manuals were not re-read this pass, so confirm the approval in your own manual before buying for an early E 53. The M256 oil filter (A2561840000) is its own entry below. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L V6 (M276)', y0: 2017, y1: 2020,
title: 'Oil Filter — 2017–2018 E 400 / AMG E 43, 2019–2020 E 450 (3.0L V6 M276 — A2761800009)',
oemBrand: 'Mercedes-Benz (OEM)', oemPart: 'A2761800009',
rows: [
{ brand: 'Mercedes-Benz (OEM)', part: 'A2761800009', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz (OEM)', part: 'A2761800009', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The M276 V6 cars take <b>A2761800009</b> — the same element already verified in this catalog for the S 450 (M276) and GLC 43 (M276), and crossed by MANN as HU 7025 z (OE A2761800009 / A2761840025) for E-Class applications. <b>Trap:</b> the 2.0L cars take A2701800109 and the 2021+ M256 six takes A2561840000 — three different filters across one model badge; order by engine, not by "E-Class". No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L I6 (M256)', y0: 2019, y1: 2023,
title: 'Oil Filter — 2019–2023 Mercedes-AMG E 53 / 2021–2023 E 450 (3.0L I6 M256 — A2561840000)',
oemBrand: 'Mercedes-Benz (OEM)', oemPart: 'A2561840000',
rows: [
{ brand: 'Mercedes-Benz (OEM)', part: 'A2561840000', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz (OEM)', part: 'A2561840000', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The M256 inline-six takes <b>A2561840000</b> — already verified in this catalog for the GLS 450 and GLE 53 (same M256), with independent cross data listing OE 256 184 00 00 for E-Class fitments. <b>Year trap:</b> a 2019–2020 E 450 is the M276 V6 and takes A2761800009 (entry above); only the 2021+ E 450 is this M256 car. The AMG E 53 was M256 from its 2019 launch. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L V6 (M276)', y0: 2017, y1: 2020,
title: 'Engine Air Filters — 2017–2018 E 400 / AMG E 43, 2019–2020 E 450 (3.0L V6 M276 — A2760940504, 2 Required)',
oemBrand: 'Mercedes-Benz (OEM)', oemPart: 'A2760940504 (2 required)',
rows: [
{ brand: 'Mercedes-Benz (OEM)', part: 'A2760940504', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz (OEM)', part: 'A2760940504', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Maker fitment (BMC FB833/20) names the W213 <b>AMG E 43, E 400 4MATIC and E 450</b> on the M276 with OEM cross <b>A2760940504</b> and marks every one <b>"2 filters required"</b> — the V6 breathes through two airboxes and each box takes one element (MANN cross: C 21 020). K&N\'s 33-5032 application list independently names the E 450/E 43 on the same OE cross. A listing selling a single element as a "complete set" leaves one bank breathing through an old filter. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L I6 (M256)', y0: 2019, y1: 2023,
title: 'Engine Air Filter — 2019–2023 Mercedes-AMG E 53 / 2021–2023 E 450 (3.0L I6 M256 — Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Engine air filter element number HELD — see note',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Engine air filter M256 (number held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Engine air filter M256 (number held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no primary catalog or maker application naming the M256 car\'s air-filter element number was verified this pass, so no number is printed — the M276 pair (A2760940504) above is a <b>different engine</b> and must not be ordered for an M256 car on a guess. Read the number off the old element or confirm by VIN in the Mercedes EPC before ordering. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L V6 (M276)', y0: 2017, y1: 2020,
title: 'Spark Plugs — 2017–2018 E 400 / AMG E 43, 2019–2020 E 450 (3.0L V6 M276 — NGK SILZKFR8D7S, Set of 6)',
oemBrand: 'NGK', oemPart: 'SILZKFR8D7S (95875) — set of 6',
rows: [
{ brand: 'NGK', part: 'SILZKFR8D7S (95875)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKFR8D7S (95875)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The M276 V6 takes <b>NGK SILZKFR8D7S (stock 95875)</b>, six plugs — the same plug already verified in this catalog for the GLC 43 on this engine. <b>Disclosure:</b> NGK cross data ties this plug family to OE A0041597503, while this catalog\'s S 450 (M276) entry carries OE A0041598103 — the Mercedes OE number has evidently superseded at least once, so <b>order by the NGK number</b>, which is stable. Do not confuse with the 2.0L cars\' SILZKFR8F7S. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L I6 (M256)', y0: 2019, y1: 2023,
title: 'Spark Plugs — 2019–2023 Mercedes-AMG E 53 / 2021–2023 E 450 (3.0L I6 M256 — Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Spark plug number HELD — see note',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs M256 (number held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs M256 (number held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> a lead exists — NGK SILZKFR8E7S (90654) is documented as replacing OE 004 159 70 03 — but no NGK primary application naming the <b>W213 M256</b> was verified this pass, and a plug cross is not an application. Six plugs are required. Until a maker catalog names this car, <b>match the number printed on the old plugs and confirm by VIN</b>; do not substitute the M276\'s SILZKFR8D7S or the 2.0L\'s SILZKFR8F7S on family resemblance. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L (M276 + M256)', y0: 2017, y1: 2023,
title: 'Cabin Air Filter — 2017–2023 Mercedes-Benz E-Class Six-Cylinder Cars (E 400 / E 450 / AMG E 43 / AMG E 53 — A2058350147)',
oemBrand: 'Mercedes-Benz (OEM)', oemPart: 'A2058350147 (MANN CUK 26 023)',
rows: [
{ brand: 'Mercedes-Benz (OEM)', part: 'A2058350147', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz (OEM)', part: 'A2058350147', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Six-cylinder companion to the existing 2.0L cabin entry (same element, wider car): MANN\'s own application list for <b>CUK 26 023</b> explicitly names the <b>E 43 AMG 2017–2018, E 400 2018, E 450 2019–2023 and E 53 AMG 2019–2023</b>, with OE cross <b>A2058350147</b>. One element serves the whole W213 range — the split in this catalog is by engine scope, not by part. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Mercedes-Benz', model: 'E-Class', y0: 2017, y1: 2023,
title: 'Coolant / Antifreeze — 2017–2023 Mercedes-Benz E-Class (W213 — Premixed per MB Spec 320.1; E 450 13.0 L / All Others 14.0 L)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Premixed coolant per MB Specifications for Operating Fluids 320.1 (50–55%)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Premixed coolant to MB spec 320.1', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Premixed coolant to MB spec 320.1', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The W213 manual is explicit: <b>only use coolant premixed with the required antifreeze protection, approved per MB Specification for Operating Fluids 320.1</b>, at <b>50% minimum / 55% maximum</b> concentrate proportion. Capacity (2021 sedan manual): <b>E 450 4MATIC 13.7 US qt (13.0 L); all other models 14.8 US qt (14.0 L)</b>. <b>Note:</b> other Mercedes models in this catalog carry the older 325.6/326.6 coolant numbers — the W213 manual itself names spec 320.1 premix, so that is what is printed here. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Mercedes-Benz', model: 'E-Class', y0: 2017, y1: 2023,
title: 'Brake Fluid — 2017–2023 Mercedes-Benz E-Class (W213 — DOT 4 Plus, MB-Approval 331.0, A0009890807)',
oemBrand: 'Mercedes-Benz (OEM)', oemPart: 'A0009890807 (MB-Approval 331.0, DOT 4 Plus)',
rows: [
{ brand: 'Mercedes-Benz (OEM)', part: 'A0009890807', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz (OEM)', part: 'A0009890807', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Whole-range W213 entry: brake fluid to <b>MB-Approval 331.0 (DOT 4 Plus)</b>, OE bottle <b>A0009890807</b> — the same fluid verified across this catalog\'s Mercedes entries. Ordinary DOT 3/DOT 4 off the parts-store shelf is not the approval this car calls for. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Mercedes-Benz', model: 'E-Class', y0: 2017, y1: 2023,
title: 'Transmission Fluid — 2017–2023 Mercedes-Benz E-Class (W213 — 9G-Tronic 725.0, MB 236.17)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'ATF to MB-Approval 236.17 (9G-Tronic 725.0)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'ATF to MB 236.17', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'ATF to MB 236.17', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Every US W213 runs the <b>725.0 9G-Tronic</b>, whose fluid spec is <b>MB 236.17</b> — a specific low-viscosity FE fluid. <b>Do not substitute</b> the 236.14/236.15 fluids of the older 722.9 7G-Tronic. <b>Conflict disclosed:</b> secondary sources disagree on this fluid\'s dye colour (gold vs blue) and one guide prints a superseded-format bottle number, so neither colour nor bottle number is printed here — <b>the 236.17 approval on the label is the ordering key</b>. Level is set by overflow at a scanner-read fluid temperature; there is no dipstick. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-filter', make: 'Mercedes-Benz', model: 'E-Class', y0: 2017, y1: 2023,
title: 'Transmission Filter / Pan Kit — 2017–2023 Mercedes-Benz E-Class (W213 — 9G-Tronic 725.0, Kit Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: '9G-Tronic pan/filter kit number HELD — see note',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Transmission filter kit 725.0 (number held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Transmission filter kit 725.0 (number held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> on the 725.0 the filter service is a pan/filter kit job, and a kit lead exists in secondary service literature — but it rests on a <b>single non-primary source</b>, so no kit number is printed. Confirm the kit number by VIN in the Mercedes EPC before ordering, and pair the service with MB 236.17 fluid (entry above). Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M274 + M264)', y0: 2017, y1: 2023,
title: 'Front Brake Pads — 2017–2019 E 300 / 2020–2023 E 350 (2.0L — Brembo P50136N, D1936)',
oemBrand: 'Brembo', oemPart: 'P50136N (FMSI D1936; OE cross 000 420 61 00 / 000 420 98 00)',
rows: [
{ brand: 'Brembo', part: 'P50136N', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P50136N', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Brembo\'s PRIME Ceramic application for the 2.0L cars is <b>P50136N</b>, fitting <b>2017–2019 E 300 and 2020–2023 E 350</b>, cross-referenced to OE <b>000 420 61 00 / 000 420 98 00</b> and FMSI <b>D1936</b>. <b>Warning:</b> the W213 was built with more than one front brake system (a second Brembo shape, D1796, serves other W213 variants) — <b>match the old pad\'s shape and confirm by VIN</b> before ordering, especially on AMG-Line cars. Six-cylinder and AMG cars are not covered by this entry. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Mercedes-Benz', model: 'E-Class', y0: 2017, y1: 2023,
title: 'Rear Brake Pads — 2017–2023 Mercedes-Benz E-Class (W213 — Pad Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Rear pad set (number held — see note)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Rear brake pads (number held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Rear brake pads (number held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no maker-catalog rear-pad application for the W213 was verified this pass, so no pad shape or OE number is printed — rear fitment varies with the car\'s brake system and parking-brake equipment. <b>Match against your old pads and confirm by VIN.</b> The verified front entry (2.0L cars, Brembo P50136N) is separate above. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Mercedes-Benz', model: 'E-Class', y0: 2017, y1: 2023,
title: '12V Battery — 2017–2023 Mercedes-Benz E-Class (W213 — AGM, Size/OE Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: '12V AGM starter battery (size / OE number HELD — see note)',
rows: [
{ brand: 'Mercedes-Benz spec', part: '12V AGM battery (size held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: '12V AGM battery (size held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>What is verified:</b> the W213 starter battery is an <b>AGM</b> battery (start-stop car — a conventional flooded battery is wrong), and capacity is <b>equipment-dependent</b>: battery-maker catalogue data for the W213 shows both ~60 Ah and 80 Ah AGM fitments, and location varies too (engine bay on 4-cylinder cars, trunk on many 6-cylinder cars). <b>What is held:</b> a single OE number — a documented 80 Ah battery (A0019828108, superseding A0019822108) rests on non-primary evidence, so it is a lead, not a verified spec. <b>Match the Ah and size on your fitted battery\'s label</b>, and have the replacement registered to the car. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'Mercedes-Benz', model: 'E-Class', y0: 2017, y1: 2023,
title: 'Key Fob Battery — 2017–2023 Mercedes-Benz E-Class (W213 — CR 2032, 3 V)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'CR 2032 (3 V cell)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'CR 2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'CR 2032', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Straight from the W213 Operator\'s Manual SmartKey section: <b>"You require a CR 2032 3 V cell"</b> — one cell in the flat black W213 key. <b>Trap:</b> older Mercedes chrome keys take CR2025 cells; the CR2032 is 0.7 mm thicker and the two are not interchangeable — fit the cell the manual names. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Mercedes-Benz', model: 'E-Class', y0: 2017, y1: 2023,
title: 'Tires — 2017–2023 Mercedes-Benz E-Class Sedan (W213 — Base 245/45R18 Front and Rear)',
oemBrand: 'Mercedes-Benz spec', oemPart: '245/45R18 (base sedan, front and rear)',
rows: [
{ brand: 'Mercedes-Benz spec', part: '245/45R18', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: '245/45R18', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The base W213 sedan fitment is <b>245/45R18 on 18×8 wheels, front and rear</b> (2023 E 350 / E 450 factory specification). <b>Disclosure:</b> AMG-Line and AMG cars run larger and often staggered fitments (the E 53 on 20 in wheels takes 245/35R20 front / 275/30R20 rear) — <b>the tire placard on your driver\'s door jamb governs your car</b>, and Mercedes specifies MO-marked tires. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Mercedes-Benz', model: 'E-Class', y0: 2017, y1: 2023,
title: 'Wheel Bolts / Lug Torque — 2017–2023 Mercedes-Benz E-Class (W213 — 150 Nm / 111 lb-ft, 80 Nm First Pass)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Wheel bolt torque 150 Nm (111 lb-ft)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Wheel bolt torque 150 Nm (111 lb-ft)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Wheel bolt torque 150 Nm (111 lb-ft)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'From the W213 Owner\'s Manual wheel-change procedure: tighten the wheel bolts crosswise to a <b>maximum of 80 Nm first, then to the specified 150 Nm (111 lb-ft)</b>. <b>Conflict disclosed:</b> 130 Nm (96 lb-ft) appears in <b>W212</b> E-Class manuals and in secondary W213 articles repeating it — that is the previous generation\'s figure and is <b>not</b> the W213 manual\'s spec. Under-torquing to 130 Nm leaves 20 Nm on the table; use 150 Nm and re-check after fitting. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'Mercedes-Benz', model: 'E-Class', y0: 2017, y1: 2023,
title: 'A/C Refrigerant & Compressor Oil — 2017–2023 Mercedes-Benz E-Class (W213 — Type/Charge HELD, See Hood Label)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Refrigerant type / charge HELD — see note',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'A/C refrigerant (type/charge held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'A/C refrigerant (type/charge held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the W213 manual prints <b>no refrigerant type or charge figure</b> in its technical data — it directs you to the <b>information label on the inside of the hood</b>, which states the refrigerant type and the PAG compressor oil for your exact car, and reserves climate-system work to a qualified specialist workshop under SAE J639. No type or gram figure is printed here rather than guessed from another model. Grey rows are placeholders only.'
},
// Batch 834: Mercedes-Benz E-Class 2025 — built 2026-12-12.
{
partId: 'engine-specs', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M264)', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Mercedes-Benz E 350 / E 350 4MATIC (2.0L Turbo Four With 48V Mild Hybrid, 255 hp, 295 lb-ft)',
oemBrand: 'Mercedes-Benz spec', oemPart: '2.0L turbocharged inline-four with mild hybrid drive, 255 hp, 295 lb-ft, 9-speed automatic',
rows: [
{ brand: 'Mercedes-Benz spec', part: '2.0L turbo four engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: '2.0L turbo four engine (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Mercedes-Benz USA\'s own E-Class sedan page, read first-hand this run: the <b>E 350 and E 350 4MATIC run a 2.0L turbocharged inline-four with mild hybrid drive rated 255 hp at 5,800 rpm and 295 lb-ft at 2,000-3,200 rpm</b>, 0-60 mph in 6.1 seconds, through the <b>9-speed automatic</b> (EPA listing: Automatic 9-spd); the base car is rear-wheel drive, the 4MATIC is all-wheel drive. This is the W214 car (new for 2024, carried into 2025) — the engine is the M264 family in this catalog\'s live E-Class convention. The mild-hybrid system adds short electric boost on top of the rated figures; the rated output is the gasoline engine figure Mercedes publishes. Grey rows.'
},
{
partId: 'engine-specs', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L I6 (M256)', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Mercedes-Benz E 450 4MATIC (3.0L Turbo Inline-Six With Mild Hybrid, 375 hp, 369 lb-ft)',
oemBrand: 'Mercedes-Benz spec', oemPart: '3.0L turbocharged inline-six with mild hybrid drive, 375 hp, 369 lb-ft, 9-speed automatic, 4MATIC',
rows: [
{ brand: 'Mercedes-Benz spec', part: '3.0L turbo inline-six engine (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: '3.0L turbo inline-six engine (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Mercedes-Benz USA\'s own E-Class sedan page, read first-hand this run: the <b>E 450 4MATIC runs a 3.0L turbocharged inline-six with mild hybrid drive rated 375 hp at 5,800-6,100 rpm and 369 lb-ft at 1,800-5,000 rpm</b>, 0-60 mph in 4.4 seconds, 9-speed automatic, 4MATIC all-wheel drive standard. The same powertrain powers the E 450 4MATIC All-Terrain wagon, which the EPA lists as a separate configuration with identical fuel figures. <b>Trap:</b> the EPA describes this engine as Turbo, Supercharger — that is the EPA\'s label for the electrically assisted compressor on this M256; it does not make the W213-era supercharged or V6 parts fit. Grey rows.'
},
{
partId: 'engine-specs', make: 'Mercedes-Benz', model: 'E-Class', engine: 'AMG E 53 Hybrid 3.0L I6 (M256)', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Mercedes-AMG E 53 HYBRID 4MATIC+ (3.0L Turbo Inline-Six Plug-In Hybrid, 577 hp Combined, 553 lb-ft)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'AMG-enhanced 3.0L inline-six turbo with P2 plug-in hybrid system, 577 hp combined (604 hp with Race Start), 553 lb-ft combined',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'AMG 3.0L inline-six plug-in hybrid powertrain (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'AMG 3.0L inline-six plug-in hybrid powertrain (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'NEW for 2025 in the US and verified two ways this run: Mercedes-Benz USA\'s own page lists the <b>AMG E 53 HYBRID at 577 hp combined and 553 lb-ft combined, 0-60 mph in 3.9 seconds</b>, and the 2025 E-Class Sedan order guide (Mercedes dealer order document read this run) gives the same car as an <b>AMG-enhanced 3.0L inline-six turbo with P2 hybrid system, 577 hp combined (604 hp with RACE START), 553 lb-ft combined, AMG SPEEDSHIFT TCT 9G 9-speed, fuel tank 17.4 gal, battery 28.6 kWh (21.2 kWh usable), 9.6 kW AC / 60 kW DC charging, displacement 2,999 cc</b>. The EPA rates it 43 miles of electric range. This is a plug-in hybrid with a high-voltage battery — it is NOT the mild-hybrid E 450 with a badge, and its service figures split accordingly below. Grey rows.'
},
{
partId: 'engine-oil', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M264)', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Mercedes-Benz E 350 (MB 229.71 / 229.72, SAE 0W-20 Only, 6.3 US qt With Filter)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Engine oil (MB 229.71 / 229.72, SAE 0W-20) — bottle number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Engine oil (MB 229.71 / 229.72, SAE 0W-20) — bottle number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Engine oil (MB 229.71 / 229.72, SAE 0W-20) — bottle number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Oil standard for the W214 E 350 as reported from the genuine E-Class manual in the maintenance compilation read this run, and matching the pattern of the 2025 GLC book read first-hand in batch 802: <b>MB-Approval 229.71 or 229.72 only, SAE 0W-20 only, filling quantity 6.3 US qt (6.0 liters) with filter</b>. Emergency rule from the same reporting: if no approved oil is available, a <b>one-time top-up of at most 1.1 US qt (1.0 liter)</b> of an MB 229.51, 229.52, 229.61 or ACEA C5 oil is allowed — an emergency allowance, not the fill spec. <b>Trap:</b> do NOT carry the W213 E 350 answer forward — the 2023 book\'s wider approval list (229.51 through 229.72) and its RWD/4MATIC capacity split are the old car\'s figures. Service is by the ASSYST PLUS display, Service A/B alternating. Grey rows.'
},
{
partId: 'engine-oil', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L I6 (M256)', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Mercedes-Benz E 450 4MATIC (MB 229.71 / 229.72, 10.5 US qt / 9.9 L With Filter — Viscosity HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Engine oil (MB 229.71 / 229.72) — bottle number HELD, viscosity grade HELD for this engine',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Engine oil (MB 229.71 / 229.72) — bottle number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Engine oil (MB 229.71 / 229.72) — bottle number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Capacity is the verified figure: the W214-family manual table reported in two independent places read this run gives the <b>E 450 4MATIC 9.9 litres (10.5 US qt) with filter</b> — over half again the four-cylinder car\'s 6.0 litres, so a 2.0L oil order leaves this car badly short. The approval list reported for the 2024-2026 E-Class is <b>MB 229.71 / 229.72</b>. <b>Held sub-item:</b> the SAE viscosity grade for THIS engine — the sources read this run state 0W-20 for the E 350 only, so no grade is headlined for the six; read the grade printed for your car before buying. <b>Trap:</b> the W213 M256 entry in this catalog (9.0 US qt, 2023 approval list) is the old car — neither figure is carried here. Grey rows.'
},
{
partId: 'engine-oil', make: 'Mercedes-Benz', model: 'E-Class', engine: 'AMG E 53 Hybrid 3.0L I6 (M256)', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Mercedes-AMG E 53 HYBRID (Spec, Grade And Capacity HELD — Do Not Use The E 450 Figures)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Engine oil (by VIN) — spec, grade and capacity HELD for the AMG E 53 Hybrid',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Engine oil (by VIN) — spec/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Engine oil (by VIN) — spec/number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> the AMG E 53 HYBRID is a plug-in hybrid on a different AMG-tuned engine, and Mercedes\' own books split plug-in hybrid oil hard — in the 2025 GLC book read first-hand in batch 802 the plug-in hybrid took a different approval, a different viscosity AND a different quantity from every sibling. No source read this run prints the E 53\'s oil approval, grade or capacity from the W214 book itself, so <b>none of the E 450\'s figures is extended to this car</b> and no number is headlined. Oil and filter are replaced at both Service A and Service B on this car per Mercedes-Benz USA\'s AMG E 53 schedule as reported this run. Order by VIN. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M264)', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Mercedes-Benz E 350 (Cartridge — Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Oil filter cartridge (each, by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Oil filter cartridge (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Oil filter cartridge (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> no Mercedes source read this run prints an oil filter number for the W214, and the number this catalog verified for the W213 2.0L cars (A2701800109 family) was verified for those engines in that car only — it is <b>NOT carried forward to 2025</b> on the shared M264 name, because the W214 installation was not verified by name this run. The filter is replaced with the oil at every Service A and B. Match the number on the cartridge removed and order by VIN. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L I6 (M256)', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Mercedes-Benz E 450 / AMG E 53 HYBRID (Cartridge — Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Oil filter cartridge (each, by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Oil filter cartridge (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Oil filter cartridge (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly, for both six-cylinder cars:</b> the M256 cartridge this catalog verified for the W213 (A2561840000) stands on W213-era verification; no source read this run names a filter for the W214 E 450 or the AMG E 53 HYBRID, so that number is <b>not carried across the generation change</b>. Whether the E 450 and the AMG E 53 share one cartridge is likewise <b>NEEDS CONFIRMATION</b> by VIN — AMG hybrid hardware splits elsewhere on this car. Match the cartridge removed. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 Mercedes-Benz E-Class (By Engine/VIN) — HELD',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Engine air filter (each, by engine/VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Engine air filter (each, by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Engine air filter (each, by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> no primary source read this run prints an engine air filter number for the W214, and the W213 elements in this catalog (A2740940104 for the M274 car, the M264 element, the M256 element) were each verified for the W213 airboxes only — the W214 is a new body with new intake packaging, so <b>none is carried forward</b>. Whether the four and the six share an element on this car is <b>NEEDS CONFIRMATION</b> by VIN. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 Mercedes-Benz E-Class (Replaced At Service B — Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Cabin dust/combination filter (by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Cabin dust/combination filter (by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Cabin dust/combination filter (by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Service fact verified this run from Mercedes-Benz USA\'s schedule as reported for this car: the <b>cabin dust/combination filter is replaced at Service B</b> (the visit that alternates with Service A, roughly every 20,000 miles or 2 years) — it is not an every-visit item. <b>Held:</b> the filter number — the W213 two-element system in this catalog (interior A2058350147 plus engine-compartment prefilter A1668300218) was verified for the W213 only, and no source read this run confirms the W214 keeps that two-element layout, so neither number and neither layout claim is carried forward. Order by VIN. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M264)', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Mercedes-Benz E 350 (Set of 4 — Plug Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Spark plugs (set of 4, by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs (set of 4, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs (set of 4, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> no primary source read this run names a plug for the W214 four, and the plugs verified in this catalog for the W213 2.0L cars were verified for those cars only — <b>not carried forward</b>. Set of 4. No plug interval is headlined either: Mercedes-Benz USA\'s service pages and the manual reporting read this run list no spark plug interval for this car (the schedule lives in the separate Maintenance Booklet). Order by VIN and match the number on a plug removed. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L I6 (M256)', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Mercedes-Benz E 450 4MATIC (Set of 6 — Plug Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Spark plugs (set of 6, by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs (set of 6, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs (set of 6, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> the M256 plug verified in this catalog for the W213 six stands on that car\'s verification; no source read this run names a plug for the W214 E 450, so <b>no number is carried across the generation</b>. Set of 6. Order by VIN and match a plug removed from the car. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Mercedes-Benz', model: 'E-Class', engine: 'AMG E 53 Hybrid 3.0L I6 (M256)', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Mercedes-AMG E 53 HYBRID (Set of 6 — Plug Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Spark plugs (set of 6, by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs (set of 6, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs (set of 6, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> the AMG E 53 runs an AMG-enhanced version of the six with a plug-in hybrid system; an AMG tune does not inherit the standard car\'s plug by assumption, and no source read this run names its plug — so <b>no number is published for this car</b>, and the E 450\'s (already held) plug is not borrowed either. Set of 6. Order by VIN. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Coolant / Antifreeze — 2025 Mercedes-Benz E-Class (Spec And Capacity HELD — Do Not Use W213 Figures)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Coolant (premixed, MB-approved) — spec sheet number and capacity HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Coolant (premixed, MB-approved) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Coolant (premixed, MB-approved) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> the pages of the W214 book read this run do not include its operating-fluids coolant table, so neither a Specification sheet number nor a filling quantity is headlined for 2025. The pattern in the Mercedes books that WERE read first-hand for sibling cars (Spec 320.1 premix, 50 to 55 percent concentrate, in the 2025 GLC book) is a pattern, not a verification for this car, and the W213 E-Class capacities in this catalog (13.0 / 14.0 L) are the old car\'s — <b>neither is carried forward</b>. The AMG E 53 HYBRID additionally has high-voltage cooling circuits whose quantities are not guessed here. Read the coolant spec for your VIN before any fill. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 Mercedes-Benz E-Class (MB 331.0 — Exchanged At Service B)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Brake fluid (MB-Freigabe / MB-Approval 331.0) — bottle number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Brake fluid (MB-Freigabe / MB-Approval 331.0) — bottle number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Brake fluid (MB-Freigabe / MB-Approval 331.0) — bottle number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified for this car in the Mercedes schedule reporting read this run, and the same approval the 2025 GLC book prints first-hand: <b>only use a brake fluid approved by Mercedes-Benz in accordance with MB-Freigabe or MB-Approval 331.0</b>, renewed at the specified intervals because brake fluid absorbs moisture and its boiling point falls. On this car the exchange is part of <b>Service B</b> (roughly every 20,000 miles or 2 years, alternating with Service A). The W213 bottle number in this catalog (A0009890807) is not re-verified for 2025 here, so the bottle number is HELD while the 331.0 approval is the headline. Plain DOT 4 without the 331.0 approval is not the spec. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Transmission Fluid — 2025 Mercedes-Benz E-Class (9-Speed Automatic — Fluid Spec HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Transmission fluid (by VIN) — spec/number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Transmission fluid (by VIN) — spec/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Transmission fluid (by VIN) — spec/number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Every US 2025 E-Class runs a <b>9-speed automatic</b> (EPA listings read this run: Automatic 9-spd on all five configurations; the AMG E 53\'s is the AMG SPEEDSHIFT TCT 9G per the order guide). <b>Held honestly:</b> no source read this run prints the W214 fluid approval or capacity, and the W213 entry\'s MB 236.17 figure for the 725.0 box is <b>not carried across the generation</b> on a shared gearbox name — the W214 box designation and its fluid were not verified by name this run. Fluid service is by VIN-specified fluid only. Grey rows are placeholders only.'
},
{
partId: 'transmission-filter', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Transmission Filter / Pan Kit — 2025 Mercedes-Benz E-Class (9-Speed — Kit Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Transmission filter / pan kit (by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Transmission filter / pan kit (by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Transmission filter / pan kit (by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly, the same hold this catalog already keeps on the W213:</b> on the Mercedes 9-speed the filter service is a pan/filter kit job, and no primary source read this run verifies a kit number for the W214. Confirm the kit by VIN in the Mercedes parts catalog before ordering, and pair any service with the VIN-specified fluid (transmission-fluid entry). Grey rows are placeholders only.'
},
{
partId: 'differential-fluid', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Differential / 4MATIC Fluid — 2025 Mercedes-Benz E-Class (Numbers HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Front / rear final drive oils (4MATIC cars) — numbers HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Final drive oil (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Final drive oil (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> the E 350 is rear-wheel drive while the E 350 4MATIC, E 450 4MATIC and AMG E 53 HYBRID are all-wheel drive with a front final drive the RWD car does not have — so driveline fluids split by drivetrain on this model line before they split by anything else. No source read this run prints a final-drive fluid number or quantity for the W214, so <b>none is published</b>. Identify the fitted units and order by VIN before draining anything. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M264)', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Mercedes-Benz E 350 (Premium Gasoline — EPA 25 City / 33 Hwy / 28 Combined RWD; 24 / 33 / 27 4MATIC)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2025 listings)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Premium gasoline', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Premium gasoline', price: '—', where: 'eBay', nolisting: true }
],
companion: 'EPA FuelEconomy.gov 2025 listings, read first-hand this run: the <b>E 350 (2.0L, Automatic 9-spd, Premium Gasoline) rates 25 city / 33 highway / 28 combined mpg</b> with a 487-mile total range, and the <b>E 350 4MATIC rates 24 / 33 / 27</b> with a 470-mile range — the AWD car costs exactly one city and one combined mpg. Premium gasoline is the listed fuel for both. The exact octane wording lives on the filler flap of the car; the W213 book\'s premium minimum is not re-printed here as a W214 verification. Grey rows.'
},
{
partId: 'fuel', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L I6 (M256)', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Mercedes-Benz E 450 4MATIC (Premium Gasoline — EPA 22 City / 31 Hwy / 25 Combined)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2025 listing)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Premium gasoline', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Premium gasoline', price: '—', where: 'eBay', nolisting: true }
],
companion: 'EPA FuelEconomy.gov 2025 listing, read first-hand this run: the <b>E 450 4MATIC (3.0L, Automatic 9-spd, Premium Gasoline) rates 22 city / 31 highway / 25 combined mpg</b> with a 435-mile total range; the E 450 4MATIC All-Terrain wagon carries the identical 22 / 31 / 25 rating. The EPA fuel-type line for this engine reads Turbo, Supercharger (its label for the electrically assisted compressor) — the fuel is premium gasoline either way. Grey rows.'
},
{
partId: 'fuel', make: 'Mercedes-Benz', model: 'E-Class', engine: 'AMG E 53 Hybrid 3.0L I6 (M256)', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Mercedes-AMG E 53 HYBRID (Premium Gasoline And Electricity — EPA 59 MPGe Combined, 43 Miles Electric Range)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Premium gasoline and electricity (EPA FuelEconomy.gov 2025 listing) — 91 octane per order guide',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Premium gasoline', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Premium gasoline', price: '—', where: 'eBay', nolisting: true }
],
companion: 'EPA FuelEconomy.gov 2025 listing, read first-hand this run: the <b>AMG E53 Hybrid 4matic Plus rates 59 MPGe combined on gas and electric, 23 mpg combined on gasoline alone, with 43 miles of all-electric range and a 410-mile total range</b>. The 2025 order guide read this run gives its fuel requirement as <b>91 octane</b> and its battery as 28.6 kWh (21.2 kWh usable) with 9.6 kW AC and 60 kW DC charging. A plug-in hybrid that is never plugged in runs as a heavy gasoline car at the 23 mpg figure — quote both numbers, not just the MPGe. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 Mercedes-Benz E-Class (17.4 gal On Every US Variant — Tank Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Fuel tank (each, by VIN) — number HELD; capacity 17.4 gal',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Fuel tank (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Fuel tank (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Capacity verified three ways this run: the <b>EPA-derived tank size is 17.4 gallons</b> (the All-Terrain detail page read this run prints Tank Size 17.4 gallons, and every sedan range figure divides by it), KBB\'s 2025 specs print <b>fuel capacity 17.4 gallons</b> for the E 350, E 350 4MATIC and E 450 4MATIC, and the 2025 order guide prints <b>fuel tank size 17.4 gallons for the AMG E 53 HYBRID</b> — one tank size across the whole US line, unlike the GLC book\'s three-way split. <b>Trap:</b> do not import the W213 sedan tank figure from older books without checking — the figure verified here is 17.4 gal for the W214. Tank, pump module and sender numbers are HELD by VIN. Grey rows.'
},
{
partId: 'tire', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Tires — 2025 Mercedes-Benz E-Class (Sizes And Pressures On The Vehicle Labels — HELD; MOExtended Cars Carry No Spare)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Tire (each, by placard size) — size/number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Tire (each, by placard size) — size/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Tire (each, by placard size) — size/number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Following the discipline of the Mercedes books read first-hand for this generation: tire sizes and pressures for the factory tires live on the <b>Tire and Loading Information placard and the tire pressure table</b> (the W214 book\'s wheels chapter points to both, read this run), so no size or psi figure is headlined here — read the labels on the exact car. Equipment fact from the same book: cars on <b>MOExtended run-flat tires</b> are the flat-tire plan — the book\'s display messages cover driving on a flat MOExtended tire within its distance and speed limits, and such cars are not assumed to carry a spare. Wheel/rim part numbers are HELD by VIN. Grey rows are placeholders only.'
},
{
partId: 'lug-nuts', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Wheel Bolts — 2025 Mercedes-Benz E-Class (Bolts, Not Lug Nuts — 80 Nm First Pass, Then 111 lb-ft / 150 Nm)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Wheel bolts — 59 lb-ft (80 Nm) first pass, then 111 lb-ft (150 Nm)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Wheel bolts (set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Wheel bolts (set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'First-hand W214 confirmation: the <b>E-Class Sedan Operator\'s Manual (F214 0201 13), wheel-change pages read this run</b> — tighten the wheel bolts evenly in a diagonal pattern in the order 1 to 5 first to a maximum of <b>59 lb-ft (80 Nm)</b>, then to the <b>specified tightening torque of 111 lb-ft (150 Nm)</b>, and check the tire pressure of the newly installed wheel. That matches this catalog\'s W213 figure exactly — the torque carried across the generation because the W214 book itself prints it, not by assumption. <b>Trap:</b> the 130 Nm figure in older-generation material is not this car\'s spec. Bolt part number is HELD by VIN. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'TPMS — 2025 Mercedes-Benz E-Class (Direct System With In-Wheel Sensors — Sensor Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'TPMS sensor (each, by VIN) — number/frequency HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'TPMS sensor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'TPMS sensor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'System type verified from the W214 book itself, read this run: its radio-equipment tables name <b>tire pressure sensors</b> from two suppliers (Huf Baolong TSSRE4A and Schrader units including AG5SP4 / AG3PF4 / BG3FP4 / GG4T families) plus tire pressure monitor control units — this is a <b>direct TPMS with in-wheel sensors</b>, and the wheel-change pages require restarting the tire pressure monitoring system after a wheel change. <b>Held:</b> which supplier\'s sensor a given car carries and any Mercedes sensor part number — the book names radio approvals, not orderable part numbers, so <b>no sensor number is published</b>; confirm by VIN or by the sensor fitted. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: '12V Battery — 2025 Mercedes-Benz E-Class (Plus Separate 48V And, On The E 53, High-Voltage Systems — Size/Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: '12 V battery (by VIN) — group size/capacity/number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: '12V battery (by label on the battery fitted) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: '12V battery (by label on the battery fitted) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The W214 book\'s own index, read this run, separates THREE battery topics on this car: the <b>12 V battery</b> (notes, charging, replacing), the <b>48 V battery</b> of the mild-hybrid system, and on the plug-in hybrid the <b>high-voltage battery</b> — do not quote one battery\'s facts for another, and the 48V and high-voltage units are not service parts in this entry. <b>Held:</b> the 12V battery\'s group size, capacity and part number — no source read this run prints them for the W214, and the W213 battery entry in this catalog held its size and number too. Match the label on the battery fitted and have a replacement registered to the car as Mercedes practice requires. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Key Fob Battery — 2025 Mercedes-Benz E-Class (Cell Type HELD — Do Not Borrow The W213/GLC CR 2032)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Key battery cell (each, by VIN/key) — cell type HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Key battery cell (each) — type HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Key battery cell (each) — type HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly, against the tempting borrow:</b> the W214 book\'s display messages (read this run) confirm the key battery is a replaceable item with its own low-battery message and a Replace the key battery procedure, but the pages read this run do not print the cell type. The CR 2032 verified first-hand for the 2025 GLC key and carried for the W213 key in this catalog is <b>NOT asserted for the W214 key</b> — Mercedes keys have split between CR 2032 and the thinner CR 2025 across generations, and the two are not interchangeable. Read the cell coming out of the key. Grey rows are placeholders only.'
},
{
partId: 'key-fob', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Vehicle Key — 2025 Mercedes-Benz E-Class (By VIN) — HELD',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Vehicle key (each, by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Vehicle key (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Vehicle key (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'No key part number is printed in any source read this run — HELD by VIN. Book-verified key facts for this car: a flat key battery produces its own display message and is the first check when the key is not detected (the book\'s messages also cover placing the key in the marked space to start when it is undetected), and a Digital Vehicle Key on a phone is supported alongside the physical key. A replacement key is a workshop/VIN item. Grey rows.'
},
{
partId: 'front-brake-pads', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Front Brake Pads — 2025 Mercedes-Benz E-Class (By Variant/VIN) — HELD',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Front brake pads (axle set, by variant/VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Front brake pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Front brake pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> no primary source read this run prints a front pad number, disc size or wear limit for the W214, and the AMG E 53 HYBRID\'s brake hardware is not stated to match the standard cars in any source read — so cross-variant pad interchange is <b>NEEDS CONFIRMATION</b> by VIN and no W213 pad figure is carried forward. Brake work on this car finishes with MB 331.0 fluid (live 2025 brake-fluid entry). Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 Mercedes-Benz E-Class (By Variant/VIN) — HELD',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Rear brake pads (axle set, by variant/VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Rear brake pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Rear brake pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> no rear pad number or service procedure is printed in the sources read this run — HELD by VIN and variant, exactly as the front axle. Do not assume the W213 rear pad numbers or its parking-brake service procedure carry to the W214; the rear service procedure is HELD to Mercedes service information by VIN. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Front Brake Rotors — 2025 Mercedes-Benz E-Class (Disc Size/Number HELD — Measure, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Front brake rotors (pair, by variant/VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Front brake rotors (by VIN / measured size) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Front brake rotors (by VIN / measured size) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> unlike the Audi sheets in recent batches, no Mercedes source read this run prints front disc diameters by trim for the W214, so <b>no size and no number is headlined</b>. The range spans standard cars and the AMG E 53 HYBRID, whose braking hardware is performance equipment — measure the disc fitted (diameter and thickness) and order by VIN. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 Mercedes-Benz E-Class (Disc Size/Number HELD — Measure, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Rear brake rotors (pair, by variant/VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Rear brake rotors (by VIN / measured size) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Rear brake rotors (by VIN / measured size) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly:</b> no source read this run prints a rear disc size or number for the W214 — HELD, with the same instruction as the front: measure the disc fitted and order by VIN or brake code. No W213 rotor figure is carried across the generation. Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Windshield Washer Fluid — 2025 Mercedes-Benz E-Class (MB Washer Concentrate By Season — Bottle Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Washer fluid concentrate (by season) — bottle number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Washer fluid concentrate (by season) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Washer fluid concentrate (by season) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held in governing part:</b> the washer-fluid pages of the W214 book were not among the pages read this run, so no fluid name, mixing rule or reservoir capacity is headlined for this car. The Mercedes pattern verified first-hand in the sibling 2025 GLC book (MB SummerFit above freezing / MB WinterFit below, never mix the two with other fluids, no distilled or de-ionized water) is recorded in the research file as a pattern to confirm against this car\'s book — it is <b>not asserted here as a W214 verification</b>. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 Mercedes-Benz E-Class (Type And Charge On The Hood Label — HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'A/C refrigerant (by hood label) — type/charge HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'A/C refrigerant (by underhood label) — type/charge HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'A/C refrigerant (by underhood label) — type/charge HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly, the same hold this catalog keeps on the W213:</b> Mercedes states this era\'s refrigerant type and charge on the <b>information label inside the hood</b>, and no source read this run prints the W214 label\'s figures — so neither a refrigerant type nor a gram charge is headlined, and the 2025 GLC book\'s printed R-1234yf charges are <b>not borrowed</b> for this car. Read your hood label before any A/C work; this is a recover-and-charge-by-weight job. The AMG E 53 HYBRID\'s system additionally serves its hybrid cooling needs — its label governs that car. Grey rows are placeholders only.'
},
{
partId: 'ac-compressor', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'A/C Compressor — 2025 Mercedes-Benz E-Class (By Variant/VIN) — HELD',
oemBrand: 'Mercedes-Benz spec', oemPart: 'A/C compressor (each, by variant/VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'A/C compressor (each, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'A/C compressor (each, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'No compressor part number is printed in any source read this run — HELD by VIN and variant. What governs any compressor job on this car: the refrigerant type and charge on the hood label of the exact car (live ac-refrigerant entry, held), and on the AMG E 53 HYBRID the system is part of a plug-in hybrid\'s thermal management — do not price its compressor off a standard car\'s listing. Grey rows.'
},
{
partId: 'headlight-bulb', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Headlights — 2025 Mercedes-Benz E-Class (LED — No Replaceable Bulb, Assembly by VIN, Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'LED headlights — no bulb number, assembly by VIN (HELD)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Headlight assembly (by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Headlight assembly (by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The W214\'s lighting is LED (Mercedes-Benz USA lists LED headlamps across the sedan range, with DIGITAL LIGHT among its technology offerings) — there is <b>no replaceable headlight bulb to order</b> and no bulb type is headlined. A failed unit is an assembly, ordered by VIN (assembly number HELD — no primary source read this run pins it, and lamp specification differs by equipment). Wiper blade sizes are likewise not headlined this run — no primary source read printed them; measure the blades coming off. Grey rows are placeholders only.'
},
{
partId: 'serpentine-belt', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Drive Belt / Timing — 2025 Mercedes-Benz E-Class (Timing Chain Engines — Belt Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Accessory drive belt (each, by engine/VIN) — number HELD; timing chain, no scheduled belt change',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Drive belt (by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Drive belt (by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Both W214 gasoline engines are chain-timed designs in their engine families — there is <b>no timing belt and no scheduled timing-chain replacement item</b> to sell on this car; chain work is diagnosis-led. <b>Held:</b> every accessory/serpentine belt number and any belt interval — no source read this run names a belt for the W214 four, the six, or the AMG hybrid (whose belt routing serves its hybrid system), so no belt figure is carried from the W213 entries. Order by VIN and engine. Grey rows are placeholders only.'
},
// Batch 1013: Mercedes-Benz E-Class 2026 first layer — built 2026-12-14.
{
partId: 'engine-specs', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M264)', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Mercedes-Benz E 350 / E 350 4MATIC (2.0L Turbo Four With 48V Mild Hybrid, 255 hp, 295 lb-ft)',
oemBrand: 'Mercedes-Benz spec', oemPart: '2.0L turbocharged inline-four with mild hybrid drive, 255 hp, 295 lb-ft, 9-speed automatic',
rows: [
{ brand: 'Mercedes-Benz spec', part: '2.0L turbocharged inline-four with mild hybrid drive, 255 hp, 295 lb-ft, 9-speed automatic', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: '2.0L turbocharged inline-four with mild hybrid drive, 255 hp, 295 lb-ft, 9-speed automatic', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Mercedes-Benz USA\'s own 2026 E-Class sedan page (mbusa.com, read first-hand this run): the <b>E 350 and E 350 4MATIC run 255 hp at 5,800 rpm and 295 lb-ft at 2,000-3,200 rpm, 0-60 mph in 6.1 seconds</b>; the RWD car and the 4MATIC share the rating. EPA FuelEconomy.gov 2026 Mercedes-Benz E-Class listings (fueleconomy.gov, read first-hand this run): <b>2.0 L, 4 cyl, Automatic 9-spd, Turbo, Premium Gasoline</b> on both drivetrains. This is the W214 car — the engine is the M264 family in this catalog\'s live E-Class convention (engine-family label carried from the 2025 layer, not a 2026 MBUSA print). <b>Trap:</b> the W213 E 350 is a different generation — no W213 figure or part is borrowed here. Grey rows.'
},
{
partId: 'engine-specs', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L I6 (M256)', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Mercedes-Benz E 450 4MATIC (3.0L Turbo Inline-Six With Mild Hybrid, 375 hp, 369 lb-ft)',
oemBrand: 'Mercedes-Benz spec', oemPart: '3.0L turbocharged inline-six with mild hybrid drive, 375 hp, 369 lb-ft, 9-speed automatic, 4MATIC',
rows: [
{ brand: 'Mercedes-Benz spec', part: '3.0L turbocharged inline-six with mild hybrid drive, 375 hp, 369 lb-ft, 9-speed automatic, 4MATIC', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: '3.0L turbocharged inline-six with mild hybrid drive, 375 hp, 369 lb-ft, 9-speed automatic, 4MATIC', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Mercedes-Benz USA\'s own 2026 E-Class sedan page (mbusa.com, read first-hand this run): the <b>E 450 4MATIC runs 375 hp at 5,800-6,100 rpm and 369 lb-ft at 1,800-5,000 rpm, 0-60 mph in 4.4 seconds</b>, 4MATIC standard. EPA FuelEconomy.gov 2026 Mercedes-Benz E-Class listings (fueleconomy.gov, read first-hand this run): <b>3.0 L, 6 cyl, Automatic 9-spd, Turbo, Supercharger, Premium Gasoline</b> — the EPA\'s Turbo, Supercharger label is its wording for the electrically assisted compressor on this M256; it does not make W213-era parts fit (trap carried from the 2025 layer\'s wording, engine-family label likewise carried). Grey rows.'
},
{
partId: 'engine-specs', make: 'Mercedes-Benz', model: 'E-Class', engine: 'AMG E 53 Hybrid 3.0L I6 (M256)', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Mercedes-AMG E 53 HYBRID 4MATIC+ (3.0L Turbo Inline-Six Plug-In Hybrid, 577 hp Combined, 553 lb-ft)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'AMG-enhanced 3.0L inline-six turbo with P2 plug-in hybrid system, 577 hp combined, 553 lb-ft combined',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'AMG-enhanced 3.0L inline-six turbo with P2 plug-in hybrid system, 577 hp combined, 553 lb-ft combined', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'AMG-enhanced 3.0L inline-six turbo with P2 plug-in hybrid system, 577 hp combined, 553 lb-ft combined', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Mercedes-Benz USA\'s own 2026 E-Class sedan page (mbusa.com, read first-hand this run): the <b>AMG E 53 HYBRID runs 577 hp combined at 5,800-6,100 rpm and 553 lb-ft combined at 2,200-5,000 rpm, 0-60 mph in 3.9 seconds</b>. EPA FuelEconomy.gov 2026 Mercedes-Benz E-Class listings (fueleconomy.gov, read first-hand this run): <b>3.0 L, 6 cyl, Automatic 9-spd, Turbo, Premium and Electricity — 60 MPGe combined, 24 MPG combined on gasoline</b> for the sedan. This is a plug-in hybrid with a high-voltage battery — NOT the mild-hybrid E 450 with a badge, and its service figures split accordingly below. The 604 hp RACE START figure and the battery capacity printed in the 2025 layer are <b>carried W214 context, not re-verified for 2026 this run</b>, so they are not headlined here. Grey rows.'
},
{
partId: 'engine-oil', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M264)', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Mercedes-Benz E 350 (2026 Approval And Capacity HELD — See Companion)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Engine oil (by VIN) — MB-Approval, grade and filling quantity HELD for 2026',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Engine oil (by VIN) — MB-Approval, grade and filling quantity HELD for 2026', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Engine oil (by VIN) — MB-Approval, grade and filling quantity HELD for 2026', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> the MBUSA 2026 E-Class (W214) Operator\'s Manual exists online (mbusa.com owners/manuals, e-class-sedan-2026-12-w214-mbux; its sitemap was read first-hand this run) but its technical subpages returned network errors to the text fetcher this run, and the Mercedes-Benz UK 2026-12 W214 manual pages returned error 500 — so no 2026 manual figure is quoted as read first-hand here, so no approval, grade or capacity is printed as 2026-verified. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2025 W214 layer (batch 834) reports the W214 E 350 book as <b>MB-Approval 229.71 or 229.72 only, SAE 0W-20 only, 6.3 US qt (6.0 L) with filter</b>, with a one-time emergency top-up of at most 1.1 US qt (1.0 L) of MB 229.51 / 229.52 / 229.61 or ACEA C5 oil — that is the 2025 W214 figure, labelled carried; confirm it in the 2026 book for your VIN before buying. <b>Trap:</b> do NOT carry the W213 E 350 answer forward — its wider approval list and RWD/4MATIC capacity split are the old car\'s figures. Service is by the ASSYST PLUS display, Service A/B alternating (carried W214 context). Grey rows.'
},
{
partId: 'engine-oil', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L I6 (M256)', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Mercedes-Benz E 450 4MATIC (2026 Approval And Capacity HELD — See Companion)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Engine oil (by VIN) — MB-Approval, grade and filling quantity HELD for 2026',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Engine oil (by VIN) — MB-Approval, grade and filling quantity HELD for 2026', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Engine oil (by VIN) — MB-Approval, grade and filling quantity HELD for 2026', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> the MBUSA 2026 E-Class (W214) Operator\'s Manual exists online (mbusa.com owners/manuals, e-class-sedan-2026-12-w214-mbux; its sitemap was read first-hand this run) but its technical subpages returned network errors to the text fetcher this run, and the Mercedes-Benz UK 2026-12 W214 manual pages returned error 500 — so no 2026 manual figure is quoted as read first-hand here. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2025 W214 layer (batch 834) reports the W214 E 450 4MATIC at <b>9.9 litres (10.5 US qt) with filter</b> under <b>MB 229.71 / 229.72</b>, with the viscosity grade held even there — over half again the four-cylinder car\'s 6.0 litres, so a 2.0L oil order leaves this car badly short. Those are 2025 W214 figures, labelled carried, not 2026 verification: read the approval, grade and quantity printed for your VIN before buying. <b>Trap:</b> the W213 M256 entry in this catalog (9.0 US qt, wider approval list) is the old car — neither figure is carried here. Grey rows.'
},
{
partId: 'engine-oil', make: 'Mercedes-Benz', model: 'E-Class', engine: 'AMG E 53 Hybrid 3.0L I6 (M256)', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Mercedes-AMG E 53 HYBRID (Spec, Grade And Capacity HELD — Do Not Use The E 450 Figures)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Engine oil (by VIN) — spec, grade and capacity HELD for the AMG E 53 Hybrid',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Engine oil (by VIN) — spec, grade and capacity HELD for the AMG E 53 Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Engine oil (by VIN) — spec, grade and capacity HELD for the AMG E 53 Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> as in the 2025 layer, no source read this run prints the AMG E 53 HYBRID\'s own oil approval, grade or capacity for 2026, and the MBUSA 2026 E-Class (W214) Operator\'s Manual exists online (mbusa.com owners/manuals, e-class-sedan-2026-12-w214-mbux; its sitemap was read first-hand this run) but its technical subpages returned network errors to the text fetcher this run, and the Mercedes-Benz UK 2026-12 W214 manual pages returned error 500 — so no 2026 manual figure is quoted as read first-hand here. The plug-in hybrid\'s gasoline engine is AMG-enhanced and its oil figures are its own — do NOT fill it on the E 450 numbers, carried or otherwise. Confirm by VIN in the 2026 book / EPC before buying. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M264)', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Mercedes-Benz E 350 (Cartridge — Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Oil filter cartridge (each, by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Oil filter cartridge (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Oil filter cartridge (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints a 2026 oil-filter number for the E 350, so none is printed. The 2025 layer held the number the same way, and the W213 2.0L element verified in this catalog at the 2017-2023 scope is the old car\'s part — pointed at, never stretched across the generation. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L I6 (M256)', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Mercedes-Benz E 450 / AMG E 53 HYBRID (Cartridge — Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Oil filter cartridge (each, by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Oil filter cartridge (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Oil filter cartridge (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints a 2026 oil-filter number for the M256 cars, so none is printed — the same hold as the 2025 layer. The W213 M256 element verified in this catalog at the 2019-2023 scope belongs to the old generation and is not carried. Confirm by VIN, and do not assume the E 450 and AMG E 53 share an element on a shared engine family alone. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Mercedes-Benz E-Class (By Engine/VIN) — HELD',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Engine air filter (each, by engine/VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Engine air filter (each, by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Engine air filter (each, by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints a 2026 element number for any W214 engine, so none is printed — the same hold as the 2025 layer. Match the element removed (the four and the six do not share an airbox on engine-family logic alone) or confirm by VIN and engine before ordering. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Mercedes-Benz E-Class (Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Cabin dust/combination filter (by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Cabin dust/combination filter (by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Cabin dust/combination filter (by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints a 2026 cabin filter number, so none is printed — the same hold as the 2025 layer, which also recorded the filter as replaced at Service B (carried W214 service context, not a 2026 print read this run). Confirm the element count and number by VIN before ordering; the W213 two-location system (interior filter plus engine-compartment prefilter) is the old car\'s layout and is not assumed here. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M264)', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Mercedes-Benz E 350 (Set of 4 — Plug Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Spark plugs (set of 4, by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs (set of 4, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs (set of 4, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints a 2026 plug number or gap for the E 350, so neither is printed — the same hold as the 2025 layer. Job quantity <b>set of 4</b>, never a single headline. Confirm by VIN. Counterfeit iridium plugs are judged on seller and listing evidence, never price alone. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L I6 (M256)', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Mercedes-Benz E 450 4MATIC (Set of 6 — Plug Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Spark plugs (set of 6, by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs (set of 6, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs (set of 6, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 plug number or gap was primary-verified this run, so none is printed — the same hold as the 2025 layer. Job quantity <b>set of 6</b>. Do not copy any four-cylinder plug figure across engines. Confirm by VIN. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Mercedes-Benz', model: 'E-Class', engine: 'AMG E 53 Hybrid 3.0L I6 (M256)', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Mercedes-AMG E 53 HYBRID (Set of 6 — Plug Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Spark plugs (set of 6, by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs (set of 6, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs (set of 6, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> the AMG E 53 HYBRID\'s plug number and gap are held for 2026, as they were for 2025 — the AMG-enhanced engine does not automatically share the E 450 plug on a shared engine family. Job quantity <b>set of 6</b>. Confirm by VIN. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Mercedes-Benz E-Class (Spec And Capacity HELD — Do Not Use W213 Figures)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Coolant (premixed, MB-approved) — spec sheet number and capacity HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Coolant (premixed, MB-approved) — spec sheet number and capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Coolant (premixed, MB-approved) — spec sheet number and capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> the MBUSA 2026 E-Class (W214) Operator\'s Manual exists online (mbusa.com owners/manuals, e-class-sedan-2026-12-w214-mbux; its sitemap was read first-hand this run) but its technical subpages returned network errors to the text fetcher this run, and the Mercedes-Benz UK 2026-12 W214 manual pages returned error 500 — so no 2026 manual figure is quoted as read first-hand here, so neither a Specification sheet number nor a filling quantity is headlined for 2026 — the same hold as the 2025 layer. The pattern in Mercedes books read first-hand for sibling cars (Spec 320.1 premix, 50 to 55 percent concentrate) is a pattern, not a verification for this car, and the W213 capacities in this catalog (13.0 / 14.0 L) are the old car\'s — <b>neither is carried forward</b>. The AMG E 53 HYBRID additionally has high-voltage cooling circuits whose quantities are not guessed here. Read the coolant spec for your VIN before any fill. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Mercedes-Benz E-Class (2026 Approval HELD — See Companion)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Brake fluid (by VIN) — MB-Approval HELD for 2026; bottle number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Brake fluid (by VIN) — MB-Approval HELD for 2026; bottle number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Brake fluid (by VIN) — MB-Approval HELD for 2026; bottle number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> the MBUSA 2026 E-Class (W214) Operator\'s Manual exists online (mbusa.com owners/manuals, e-class-sedan-2026-12-w214-mbux; its sitemap was read first-hand this run) but its technical subpages returned network errors to the text fetcher this run, and the Mercedes-Benz UK 2026-12 W214 manual pages returned error 500 — so no 2026 manual figure is quoted as read first-hand here. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2025 W214 layer (batch 834) prints <b>MB-Freigabe / MB-Approval 331.0</b> for the W214, exchanged at Service B — that is the 2025 W214 figure, labelled carried; confirm the approval in the 2026 book for your VIN before buying, and never substitute a generic DOT grade on the strength of the carried figure alone. Only new fluid from a sealed container. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Mercedes-Benz E-Class (9-Speed Automatic Verified — Fluid Spec HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Transmission fluid (by VIN) — spec/number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Transmission fluid (by VIN) — spec/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Transmission fluid (by VIN) — spec/number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026: every US 2026 E-Class runs a <b>9-speed automatic</b> (EPA FuelEconomy.gov 2026 Mercedes-Benz E-Class listings (fueleconomy.gov, read first-hand this run): Automatic 9-spd on every 2026 configuration; the AMG E 53\'s box is the AMG SPEEDSHIFT unit in carried W214 context). <b>Held honestly:</b> no source read this run prints the W214 fluid approval or capacity for 2026, and the W213 entry\'s MB 236.17 figure for the 725.0 box is <b>not carried across the generation</b> on a shared gearbox name. Fluid service is by VIN-specified fluid only. Grey rows are placeholders only.'
},
{
partId: 'transmission-filter', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Transmission Filter / Pan Kit — 2026 Mercedes-Benz E-Class (9-Speed — Kit Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Transmission filter / pan kit (by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Transmission filter / pan kit (by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Transmission filter / pan kit (by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints a 2026 pan/filter kit number, so none is printed — the same hold as the 2025 layer and as this catalog\'s other 9-speed entries. Confirm the kit number by VIN in the Mercedes EPC before ordering, and pair the service with the VIN-specified fluid (entry above). Grey rows are placeholders only.'
},
{
partId: 'differential-fluid', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Differential / 4MATIC Fluid — 2026 Mercedes-Benz E-Class (Numbers HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Front / rear final drive oils (4MATIC cars) — numbers HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Front / rear final drive oils (4MATIC cars) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Front / rear final drive oils (4MATIC cars) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints 2026 final-drive oil grades or capacities, so none are printed — the same hold as the 2025 layer. Verified drivetrain context for 2026 (Mercedes-Benz USA\'s own 2026 E-Class sedan page (mbusa.com, read first-hand this run)): the E 350 is rear-wheel drive with 4MATIC available, while the E 450 and AMG E 53 are 4MATIC cars — a RWD E 350 has no front final drive to service. Confirm grades and capacities by VIN. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Mercedes-Benz', model: 'E-Class', engine: '2.0L (M264)', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Mercedes-Benz E 350 (Premium Gasoline — EPA 25 City / 33 Hwy / 28 Combined RWD; 24 / 33 / 27 4MATIC)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 Mercedes-Benz E-Class listings (fueleconomy.gov, read first-hand this run): the <b>2026 E350 runs Premium Gasoline, 2.0 L 4 cyl, Automatic 9-spd, Turbo — 28 MPG combined (25 city / 33 hwy) RWD and 27 MPG combined (24 / 33) as the E350 4matic</b>. Premium is the EPA\'s fuel label for this car — do not fill it on a regular-gasoline assumption carried from other models. Grey rows.'
},
{
partId: 'fuel', make: 'Mercedes-Benz', model: 'E-Class', engine: '3.0L I6 (M256)', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Mercedes-Benz E 450 4MATIC (Premium Gasoline — EPA 22 City / 31 Hwy / 25 Combined)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2026 listing)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listing)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listing)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 Mercedes-Benz E-Class listings (fueleconomy.gov, read first-hand this run): the <b>2026 E450 4matic runs Premium Gasoline, 3.0 L 6 cyl, Automatic 9-spd, Turbo, Supercharger — 25 MPG combined (22 city / 31 hwy)</b>. The EPA\'s Supercharger wording is its label for the electrically assisted compressor, not a second fuel or a different engine. Grey rows.'
},
{
partId: 'fuel', make: 'Mercedes-Benz', model: 'E-Class', engine: 'AMG E 53 Hybrid 3.0L I6 (M256)', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Mercedes-AMG E 53 HYBRID (Premium Gasoline And Electricity — EPA 60 MPGe Combined, 24 MPG On Gasoline)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Premium gasoline and electricity (EPA FuelEconomy.gov 2026 listing)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Premium gasoline and electricity (EPA FuelEconomy.gov 2026 listing)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Premium gasoline and electricity (EPA FuelEconomy.gov 2026 listing)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 Mercedes-Benz E-Class listings (fueleconomy.gov, read first-hand this run): the <b>2026 AMG E53 Hybrid 4matic Plus runs Premium and Electricity — 60 MPGe combined gas-and-electric, 24 MPG combined on premium gasoline alone</b> (sedan configuration; the EPA lists the new-for-2026 wagon separately at 56 MPGe / 22 MPG — do not mix the two cars\' figures). No minimum-octane figure is headlined here: the 91-octane line in the 2025 layer rested on that year\'s order guide, which was not re-read for 2026. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Fuel Tank — 2026 Mercedes-Benz E-Class (2026 Capacity HELD — See Companion; Tank Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Fuel tank (each, by VIN) — number HELD; 2026 capacity HELD, see companion',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Fuel tank (each, by VIN) — number HELD; 2026 capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Fuel tank (each, by VIN) — number HELD; 2026 capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no Mercedes-Benz primary source read this run prints the 2026 tank capacity, so it is not headlined. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2025 W214 layer (batch 834) verified <b>17.4 gal on every US variant</b> from that year\'s order-guide material — labelled carried W214 context, not 2026 verification; confirm by VIN before ordering a tank or quoting a range. Tank part number HELD by VIN. Grey rows.'
},
{
partId: 'tire', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Tires — 2026 Mercedes-Benz E-Class (Sizes And Pressures On The Vehicle Labels — HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Tire (each, by placard size) — size/number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Tire (each, by placard size) — size/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Tire (each, by placard size) — size/number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints 2026 tire sizes, so none are printed — the same hold as the 2025 layer. Verified equipment context (Mercedes-Benz USA\'s own 2026 E-Class sedan page (mbusa.com, read first-hand this run)): <b>wheel options range from standard 18s to 21-inch AMG alloys</b> for 2026, so wheel diameter alone does not pin a tire size. Read the size and pressures on the actual car\'s placard and fuel-filler label. Carried W214 context from the 2025 layer: MOExtended cars carry no spare. Grey rows are placeholders only.'
},
{
partId: 'lug-nuts', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Wheel Bolts — 2026 Mercedes-Benz E-Class (Bolts, Not Lug Nuts — 2026 Torque HELD, See Companion)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Wheel bolts (by VIN) — bolt number HELD; 2026 torque HELD, see companion',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Wheel bolts (by VIN) — bolt number HELD; 2026 torque HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Wheel bolts (by VIN) — bolt number HELD; 2026 torque HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> the MBUSA 2026 E-Class (W214) Operator\'s Manual exists online (mbusa.com owners/manuals, e-class-sedan-2026-12-w214-mbux; its sitemap was read first-hand this run) but its technical subpages returned network errors to the text fetcher this run, and the Mercedes-Benz UK 2026-12 W214 manual pages returned error 500 — so no 2026 manual figure is quoted as read first-hand here, so no torque is printed as 2026-verified. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2025 W214 layer (batch 834) verified from the W214 book itself: <b>wheel bolts (not lug nuts), tightened diagonally first to a maximum of 59 lb-ft (80 Nm), then to the specified 111 lb-ft (150 Nm)</b> — labelled carried; confirm in the 2026 book before relying on it. <b>Trap:</b> the 130 Nm figure in older-generation (W212/W213 secondary) material is not this car\'s spec. Bolt part number HELD by VIN. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'TPMS — 2026 Mercedes-Benz E-Class (Sensor Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'TPMS sensor (each, by VIN) — number/frequency HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'TPMS sensor (each, by VIN) — number/frequency HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'TPMS sensor (each, by VIN) — number/frequency HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints a 2026 TPMS sensor number or frequency, so neither is printed — the same hold as the 2025 layer, which recorded a direct system with in-wheel sensors (carried W214 context). Confirm the sensor by VIN and relearn after fitting. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: '12V Battery — 2026 Mercedes-Benz E-Class (Plus Separate 48V And, On The E 53, High-Voltage Systems — Size/Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: '12 V battery (by VIN) — group size/capacity/number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: '12 V battery (by VIN) — group size/capacity/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: '12 V battery (by VIN) — group size/capacity/number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints the 2026 12 V battery group, capacity or number, so all are HELD — the same hold as the 2025 layer. This car also carries a separate 48 V mild-hybrid system (and, on the AMG E 53, a high-voltage plug-in battery): none of those is the 12 V battery, and none is serviced with a 12 V part. Match the fitted battery label and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Mercedes-Benz E-Class (Cell Type HELD — Do Not Borrow The W213/GLC CR 2032)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Key battery cell (each, by VIN/key) — cell type HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Key battery cell (each, by VIN/key) — cell type HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Key battery cell (each, by VIN/key) — cell type HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints the 2026 key cell type, so none is printed — the same hold as the 2025 layer. <b>Trap (carried warning):</b> do not borrow the W213/GLC CR 2032 answer — the older chrome keys take CR2025 cells and the two are not interchangeable; read the cell coming out of the actual key. Grey rows are placeholders only.'
},
{
partId: 'key-fob', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Vehicle Key — 2026 Mercedes-Benz E-Class (By VIN) — HELD',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Vehicle key (each, by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Vehicle key (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Vehicle key (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints a 2026 key or transmitter number, so none is printed — the same hold as the 2025 layer. A replacement key is a programming/provisioning job, not just a part sale — confirm by VIN and budget the procedure. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 Mercedes-Benz E-Class (By Variant/VIN) — HELD',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Front brake pads (axle set, by variant/VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Front brake pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Front brake pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints a 2026 front pad number, so none is printed rather than borrowed from the W213 car or a retailer fitment badge — the same hold as the 2025 layer. Pad shape splits by variant and brake equipment, so identify the caliper on the actual car and confirm by VIN. Pads are replaced as an <b>axle set</b> with their wear hardware. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 Mercedes-Benz E-Class (By Variant/VIN) — HELD',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Rear brake pads (axle set, by variant/VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Rear brake pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Rear brake pads (axle set, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 rear pad number was primary-verified this run, so none is printed — the same hold as the 2025 layer. Rear service on this generation involves the electric parking brake in carried W214 context — use the service procedure before pushing pistons back, never force them. Job label <b>axle set</b>. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 Mercedes-Benz E-Class (Disc Size/Number HELD — Measure, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Front brake rotors (pair, by variant/VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Front brake rotors (pair, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Front brake rotors (pair, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints a 2026 front disc diameter or rotor number, so neither is printed — the same hold as the 2025 layer. Measure the disc on the actual car (diameter and thickness) and confirm by VIN before ordering; rotors are replaced in <b>pairs</b>. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Mercedes-Benz E-Class (Disc Size/Number HELD — Measure, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Rear brake rotors (pair, by variant/VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Rear brake rotors (pair, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Rear brake rotors (pair, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 rear disc diameter or rotor number was primary-verified this run, so neither is printed — the same hold as the 2025 layer. Measure the disc on the actual car and confirm by VIN; rotors are replaced in <b>pairs</b>. Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Windshield Washer Fluid — 2026 Mercedes-Benz E-Class (Bottle Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Washer fluid concentrate (by season) — bottle number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Washer fluid concentrate (by season) — bottle number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Washer fluid concentrate (by season) — bottle number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints a 2026 washer concentrate bottle number, so none is printed — the same hold as the 2025 layer, which recorded MB washer concentrate by season (carried W214 context). Use a concentrate mixed for the season/climate; plain water freezes and can damage the system. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 Mercedes-Benz E-Class (Type And Charge On The Hood Label — HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'A/C refrigerant (by hood label) — type/charge HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'A/C refrigerant (by hood label) — type/charge HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'A/C refrigerant (by hood label) — type/charge HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints the 2026 refrigerant type or charge, so neither is asserted — the same hold as the 2025 layer and as this catalog\'s W213 entry, where Mercedes states the type and PAG oil on the <b>information label on the inside of the hood</b>. Read the label on the actual car and charge by weight, never by pressure alone. Pressurised system — certified technicians only. Grey rows are placeholders only.'
},
{
partId: 'ac-compressor', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'A/C Compressor — 2026 Mercedes-Benz E-Class (By Variant/VIN) — HELD',
oemBrand: 'Mercedes-Benz spec', oemPart: 'A/C compressor (each, by variant/VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'A/C compressor (each, by variant/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'A/C compressor (each, by variant/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints a 2026 compressor number, so none is printed — the same hold as the 2025 layer. The AMG E 53 HYBRID\'s high-voltage system makes its A/C drive arrangement its own question — do not order a belt-driven assumption for it. Confirm by VIN and variant. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Headlights — 2026 Mercedes-Benz E-Class (LED Verified For 2026 — No Replaceable Bulb, Assembly by VIN, Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'LED headlights — no bulb number, assembly by VIN (HELD)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'LED headlights — no bulb number, assembly by VIN (HELD)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'LED headlights — no bulb number, assembly by VIN (HELD)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 (Mercedes-Benz USA\'s own 2026 E-Class sedan page (mbusa.com, read first-hand this run)): <b>LED headlamps and LED taillamps are this car\'s lighting, with DIGITAL LIGHT technology available</b> — service is at the lamp-unit level, by side and equipment, confirmed by VIN. <b>Held:</b> the assembly number — no source read this run prints one. <b>Trap:</b> there is no replaceable halogen or HID bulb to buy for an LED lamp. Grey rows are placeholders only.'
},
{
partId: 'headlight-assembly', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Headlamp Assembly — 2026 Mercedes-Benz E-Class (LED Unit, Each Side By VIN — Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'LED headlamp assembly (each side, by VIN) — number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'LED headlamp assembly (each side, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'LED headlamp assembly (each side, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD on the number:</b> no Mercedes-Benz primary source read this run prints a 2026 lamp assembly number, so none is printed. Verified equipment (Mercedes-Benz USA\'s own 2026 E-Class sedan page (mbusa.com, read first-hand this run)): LED headlamps, available with DIGITAL LIGHT — the assembly splits by side and by lighting equipment, so confirm by VIN before ordering. This scope is new in the 2026 layer (the 2025 layer carried the lighting entry under headlight-bulb only). Grey rows are placeholders only.'
},
{
partId: 'serpentine-belt', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Drive Belt / Timing — 2026 Mercedes-Benz E-Class (Timing Chain Engines — Belt Number HELD, Order by VIN)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Accessory drive belt (each, by engine/VIN) — number HELD; timing chain, no scheduled belt change',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Accessory drive belt (each, by engine/VIN) — number HELD; timing chain, no scheduled belt change', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Accessory drive belt (each, by engine/VIN) — number HELD; timing chain, no scheduled belt change', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Carried W214 context from the 2025 layer, labelled as such: both W214 gasoline engines are chain-timed designs in their engine families — there is <b>no timing belt and no scheduled timing-chain replacement item</b> to sell on this car; chain work is diagnosis-led. <b>Held for 2026:</b> every accessory/serpentine belt number and any belt interval — no source read this run names a belt for the W214 four, the six, or the AMG hybrid. Order by VIN and engine. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades-front', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Front Wiper Blades — 2026 Mercedes-Benz E-Class (2026 Sizes And Numbers HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Wiper blades (front pair, by VIN) — 2026 sizes and numbers HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Wiper blades (front pair, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Wiper blades (front pair, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Mercedes-Benz primary source read this run prints 2026 front blade sizes or numbers, so neither is printed rather than carried from the W213 car or a size aggregator. Match the blades coming off the car (length per side and connector type) or confirm by VIN. Blades are a <b>pair</b> — the two sides are not assumed to be the same length. This scope is new in the 2026 layer. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades-rear', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Rear Wiper Blade — 2026 Mercedes-Benz E-Class (Wagon Only — 2026 Size And Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Rear wiper blade (each, by VIN) — 2026 size and number HELD',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Rear wiper blade (each, by VIN) — 2026 size and number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Rear wiper blade (each, by VIN) — 2026 size and number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no 2026 rear blade size or number was primary-verified this run. <b>Body-style trap:</b> the E-Class sedan has no rear wiper — a rear blade belongs to the wagon cars (the E 450 4MATIC All-Terrain and, new for 2026 in EPA listings, the AMG E 53 wagon) only; a sedan listing for a rear blade is wrong. Match the blade coming off the car or confirm by VIN. This scope is new in the 2026 layer. Grey rows are placeholders only.'
},
// Batch 1202 entries — 2024 Mercedes-Benz E-Class GAP layer for this picker model: EXACTLY 10 entries scoped 2024 ONLY (y0:2024, y1:2024), make 'Mercedes-Benz', model 'E-Class' (the EXACT live picker strings — index.html picker line: 'Mercedes-Benz': ['EQS SUV', 'EQE SUV', 'G-Class', 'EQB', 'A-Class', 'C-Class', 'E-Class', 'S-Class', 'GLC', 'GLA', 'GLB', 'GLE', 'GLS', 'CLA', 'CLA 35 AMG', 'A 35 AMG', 'GLB 35 AMG', 'GLA 35 AMG', 'GLC 43 AMG', 'GLC 63 AMG', 'GLE 63 AMG', 'GLS 63 AMG', 'C 43 AMG', 'GLE 53 AMG', 'EQS', 'EQE']), following the live E-Class W214 layers' conventions: oemBrand is 'Mercedes-Benz spec' throughout, and NO motor field anywhere.
// FENCING: there is NO separate AMG picker model for the E-Class in the live picker (no 'E 53 AMG' model string exists) — the AMG E 53 HYBRID lives INSIDE model 'E-Class' in the live 2025/2026 layers as engine-split entries. It is fenced here on the YEAR instead: the AMG E 53 HYBRID is NEW for 2025 in the US (the live 2025 layer's own companion says so) and the EPA certifies NO AMG E-Class for 2024, so no AMG figure is built in this 2024 layer and no 2025/2026 AMG figure is extended backwards. The 'GLE 53 AMG' and 'GLE 63 AMG' picker models are different cars (SUVs) and are fenced completely.
// PARTID SET — THE 10 CORE PARTIDS SHARED BY THE LIVE 2025 AND 2026 E-CLASS (W214) LAYERS, MIRRORED AT THIS BATCH'S 10-ENTRY SCALE: engine-specs, engine-oil, oil-filter, engine-air-filter, cabin-air-filter, spark-plugs, coolant-antifreeze, brake-fluid, transmission-fluid, fuel. DISCLOSED SUBSTITUTION / COLLAPSE: the live W214 layers SPLIT five of these partIds by engine (2025 layer: engine-specs x3, engine-oil x3, oil-filter x2, spark-plugs x3, fuel x3 — the third split being the 2025-only AMG E 53 HYBRID). A 10-entry GAP layer cannot carry 19 split entries, so each of those five partIds is built here as ONE shared entry covering BOTH 2024 engines with the variant split written inside the title, oemPart and companion, and carrying NO engine field — the same treatment the live layers give the genuinely shared partIds (engine-air-filter, cabin-air-filter, coolant-antifreeze, brake-fluid, transmission-fluid, which carry no engine field in the live layers either). Engine strings reused verbatim from the live layers where a variant is named in prose: '2.0L (M264)' and '3.0L I6 (M256)'. The engine-split expansion of this layer (separate E 350 / E 450 entries per partId, matching the live layers) is OWED a later pass, disclosed here, not silently dropped. DISCLOSED OMISSIONS: the remaining live W214 partIds (transmission-filter, differential-fluid, fuel-tank, tire, lug-nuts, tpms-sensor, car-battery-12v, key-fob-battery, key-fob, front/rear brake pads, front/rear brake rotors, washer-fluid, ac-refrigerant, ac-compressor, headlight-bulb, serpentine-belt, and at 2026 also headlight-assembly and wiper-blades-front/rear) are NOT built in this batch and are owed a later 2024 pass.
// COVERAGE AUDIT FIRST-HAND THIS RUN: parsed site/index.html via node/jsdom in ~/workspace/parts-finder/qa (VERIFIED array evaluated, NOT regex grep — field order varies). Total catalog: 24,484 entries. Exactly 103 entries carry make 'Mercedes-Benz' with model 'E-Class': 21 cover each of 2021, 2022 and 2023 (all at W213 scopes 2017-2023 / 2019-2023 / 2020-2023), 37 are scoped 2025-2025 and 40 are scoped 2026-2026. ZERO entries with model 'E-Class' cover 2024 (y0<=2024<=y1 count: 0). 2024 IS A REAL GAP — the W214 launch year itself, sitting between the W213 layers ending 2023 and the W214 layers starting 2025. Nearest live layers mirrored: 2025 (37 entries) and 2026 (40 entries), both W214, both oemBrand 'Mercedes-Benz spec' throughout.
// SOURCES READ FIRST-HAND THIS RUN (primary only): (1) EPA FuelEconomy.gov PowerSearch page for the 2024 Mercedes-Benz E-Class, read in full: exactly 3 vehicles, all 4MATIC, all Automatic 9-spd, Premium Gasoline — E350 4matic, 2.0 L, 4 cyl, Turbo, 27 MPG combined (24 city / 33 hwy), 470 miles total range, $2,500 annual fuel cost, MSRP $62,300, 327 g/mi; E450 4matic, 3.0 L, 6 cyl, Turbo, Supercharger (the EPA's label for the electrically assisted compressor), 25 combined (22 / 31), 528 miles, $2,700/yr, MSRP $68,100, 355 g/mi; E450 4matic All-Terrain (wagon), 3.0 L, 6 cyl, same 25 combined (22 / 31), 435 miles, $2,700/yr, MSRP $74,700, 351 g/mi. 'Showing 1 to 3 of 3 vehicles' — NO rear-wheel-drive E 350 and NO AMG E-Class is EPA-certified for US 2024. (2) EPA FuelEconomy.gov vehicle page for the 2024 E350 4matic (read first-hand): 27 MPG combined (24/33), 470 miles range, tank 17.4 gallons, MSRP $62,300, annual fuel cost $2,600 on the current crawl (the PowerSearch crawl prints $2,500 — annual-cost figures move with fuel-price dates; only MPG / range / tank are treated as stable). (3) EPA FuelEconomy.gov vehicle page for the 2024 E450 4matic (read first-hand): 25 MPG combined (22/31), 528 miles range, tank 21.1 gallons, annual fuel cost $2,700, Fuel Type: Premium Gasoline Required, Engine Descriptor: SIDI; Mild Hybrid, Drive: All-Wheel Drive (the EPA page footnotes that MSRP and tank size data are provided by Edmunds.com, Inc. — recorded as such in the fuel companion). (4) Mercedes-Benz USA Media, '2024 E-Class Sedan' Quick Reference Guide (the maker's own media document, read first-hand): models E 350 4MATIC Sedan $62,300 and E 450 4MATIC Sedan $68,100 (excluding $1,150 destination); E 350 4MATIC — 2.0L Inline-4 Turbo with 48-Volt Mild-Hybrid System, 1,999 cc, 255 hp at 5,800 rpm, 295 lb-ft at 2,000-3,200 rpm, 0-60 mph 6.1 sec (est.); E 450 4MATIC — 3.0L Inline-6 Turbo with 48-Volt Mild-Hybrid System, 2,999 cc, 375 hp at 5,500-6,100 rpm, 369 lb-ft at 1,600-4,500 rpm, 0-60 mph 4.4 sec (est.); both 4MATIC All-Wheel Drive, both 9G-TRONIC 9-Speed Automatic, top speed 130 mph (electronically limited); the 48-volt ISG assists with up to 23 hp and up to 151 lb-ft at lower engine speeds. No 2024 E-Class owner's manual was read first-hand this run. Dealer, magazine and aggregator pages were NOT used as verification.
// DISCLOSURE RULE: VERIFIED-2024 = 3 entries whose headline rests on a 2024 primary source read first-hand above (engine-specs on the maker's first-hand output figures and the EPA powertrain certification, fuel on the EPA figures, transmission-fluid on the verified 9G-TRONIC 9-speed assignment for 2024 — its fluid spec and capacity are HELD, as in the live W214 layers). CARRIED = 2 entries whose headline spec is carried from this catalog's live W214 E-Class layers (the 2025 layer, whose own sourcing is recorded in its companions) and labelled CARRIED in title, oemPart and companion, NEVER as 2024 verification (engine-oil, brake-fluid). HELD = 5 entries whose oemPart itself is HELD for 2024 and which headline no part number or unverified figure (oil-filter, engine-air-filter, cabin-air-filter, spark-plugs, coolant-antifreeze — the same holds the live 2025/2026 W214 layers carry for these partIds).
// KEY TRAPS: (a) NO REAR-WHEEL-DRIVE E 350 FOR US 2024 — the EPA certifies exactly three 2024 cars and every one is 4MATIC; the live 2025 layer's RWD E 350 figures (28 MPG combined / 487 miles) are 2025 figures and must never be printed for a 2024 car. (b) NO AMG E-CLASS FOR US 2024 — the AMG E 53 HYBRID is new for 2025 (the live 2025 layer's own companion verifies it two ways for 2025); its 577 hp / MPGe / plug-in figures belong to 2025 and later only. (c) THE E 450 SEDAN'S TANK IS NOT THE WAGON'S RANGE STORY — the EPA prints 528 miles for the E 450 sedan against 435 miles for the E 450 All-Terrain wagon at the same 25 MPG combined, and the sedan's EPA vehicle page prints a 21.1-gallon tank; do not quote one body's range for the other. (d) 2024 OUTPUT WINDOWS DIFFER FROM THE LIVE 2025 LAYER'S PROSE — the maker's 2024 guide prints 375 hp at 5,500-6,100 rpm and 369 lb-ft at 1,600-4,500 rpm for the E 450; the live 2025 companions print different rpm windows for the same ratings. The 2024 figures below are the 2024 guide's, verbatim. (e) W213 NUMBERS NEVER CROSS THE GENERATION BREAK — the W213 layers ending 2023 carry their own verified numbers (oil filter A2701800109 family and A2561840000, cabin filter A2058350147, coolant Spec 320.1 practice with 13.0 / 14.0 L capacities, transmission fluid MB 236.17, brake-fluid bottle A0009890807); the live W214 layers deliberately do NOT carry them forward, and neither does this layer — they appear below only as labelled do-not-carry context. (f) EPA ANNUAL-COST FIGURES MOVE WITH FUEL PRICES — the E350 4matic reads $2,500/yr on one EPA crawl and $2,600/yr on another read this run; only MPG / range / tank are treated as stable, and MSRPs are recorded in the fuel companion only, where the EPA and the maker both printed them first-hand. Grey nolisting Amazon+eBay only, rows identical to oemBrand/oemPart, no urls/prices anywhere, hunts owed with dated value records before any live row.

{
partId: 'engine-specs', make: 'Mercedes-Benz', model: 'E-Class', y0: 2024, y1: 2024,
title: 'Engine Specifications — 2024 Mercedes-Benz E-Class (W214 Launch Year — E 350 4MATIC 2.0L Turbo Four, 255 hp / 295 lb-ft; E 450 4MATIC 3.0L Turbo Inline-Six, 375 hp / 369 lb-ft; 4MATIC And 9-Speed Automatic Only — No RWD Car And No AMG For US 2024)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'E 350 4MATIC: 2.0 L, 4-cylinder turbo with 48V mild hybrid (ISG), 255 hp, 295 lb-ft, 9G-TRONIC 9-speed automatic, 4MATIC — E 450 4MATIC: 3.0 L, 6-cylinder turbo with 48V mild hybrid (ISG), 375 hp, 369 lb-ft, 9G-TRONIC 9-speed automatic, 4MATIC — the only powertrains EPA-certified and maker-listed for the 2024 US E-Class',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'E 350 4MATIC: 2.0 L, 4-cylinder turbo with 48V mild hybrid (ISG), 255 hp, 295 lb-ft, 9G-TRONIC 9-speed automatic, 4MATIC — E 450 4MATIC: 3.0 L, 6-cylinder turbo with 48V mild hybrid (ISG), 375 hp, 369 lb-ft, 9G-TRONIC 9-speed automatic, 4MATIC — the only powertrains EPA-certified and maker-listed for the 2024 US E-Class', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'E 350 4MATIC: 2.0 L, 4-cylinder turbo with 48V mild hybrid (ISG), 255 hp, 295 lb-ft, 9G-TRONIC 9-speed automatic, 4MATIC — E 450 4MATIC: 3.0 L, 6-cylinder turbo with 48V mild hybrid (ISG), 375 hp, 369 lb-ft, 9G-TRONIC 9-speed automatic, 4MATIC — the only powertrains EPA-certified and maker-listed for the 2024 US E-Class', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from primary sources read first-hand this run. Mercedes-Benz USA\'s own 2024 E-Class Sedan Quick Reference Guide lists exactly two sedans — the <b>E 350 4MATIC: 2.0L inline-4 turbo with 48-volt mild-hybrid system, 1,999 cc, 255 hp at 5,800 rpm, 295 lb-ft at 2,000-3,200 rpm</b>, 0-60 mph 6.1 sec (est.) — and the <b>E 450 4MATIC: 3.0L inline-6 turbo with 48-volt mild-hybrid system, 2,999 cc, 375 hp at 5,500-6,100 rpm, 369 lb-ft at 1,600-4,500 rpm</b>, 0-60 mph 4.4 sec (est.) — both <b>4MATIC all-wheel drive</b> through the <b>9G-TRONIC 9-speed automatic</b>, top speed 130 mph (electronically limited), the 48-volt integrated starter generator assisting with <b>up to 23 hp and up to 151 lb-ft</b> at lower engine speeds. The EPA certifies the same two powertrains (plus the E 450 All-Terrain wagon on the six) as <b>Automatic 9-spd, Turbo, Premium Gasoline</b> — see the fuel entry. The engine-family labels (the four is the M264 family, the six the M256 family) are this catalog\'s live W214 E-Class convention, carried from the live 2025/2026 layers and labelled as such. <b>The RWD trap:</b> there is NO rear-wheel-drive E 350 on the US 2024 record — every 2024 car is 4MATIC; the RWD E 350 in the live 2025 layer is a 2025 addition. <b>The AMG trap:</b> there is NO AMG E-Class for US 2024 — the AMG E 53 HYBRID is new for 2025 per the live 2025 layer\'s own verification, and the EPA certifies no AMG car for 2024; do not use its figures for a 2024 car. <b>The rpm-window note:</b> the 2024 guide\'s E 450 windows (5,500-6,100 rpm / 1,600-4,500 rpm) differ from the windows printed in the live 2025 companions for the same ratings — the figures above are the 2024 guide\'s, verbatim. This entry is shared across both 2024 engines (no engine field) — see the header collapse disclosure. Grey rows.'
},
{
partId: 'engine-oil', make: 'Mercedes-Benz', model: 'E-Class', y0: 2024, y1: 2024,
title: 'Engine Oil — 2024 Mercedes-Benz E-Class (MB 229.71 / 229.72 — E 350: SAE 0W-20, 6.3 US qt With Filter; E 450: 10.5 US qt / 9.9 L With Filter, Viscosity HELD — CARRIED From The Live W214 E-Class Layers; Bottle Numbers HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Engine oil (MB 229.71 / 229.72 — E 350: SAE 0W-20, 6.3 US qt with filter; E 450: 10.5 US qt / 9.9 L with filter, viscosity grade HELD for this engine) — bottle numbers HELD — CARRIED from the live W214 E-Class layers, see companion',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Engine oil (MB 229.71 / 229.72 — E 350: SAE 0W-20, 6.3 US qt with filter; E 450: 10.5 US qt / 9.9 L with filter, viscosity grade HELD for this engine) — bottle numbers HELD — CARRIED from the live W214 E-Class layers, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Engine oil (MB 229.71 / 229.72 — E 350: SAE 0W-20, 6.3 US qt with filter; E 450: 10.5 US qt / 9.9 L with filter, viscosity grade HELD for this engine) — bottle numbers HELD — CARRIED from the live W214 E-Class layers, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2024 verification. SOURCE LAYERS: carried from the E-Class\'s OWN live W214 layers (the 2025 layer, whose companions record the W214-family manual reporting behind these figures; the live 2026 layer holds its own year\'s approval and capacity instead — a reminder that these figures are year-sensitive). No 2024 Mercedes-Benz primary source read this run prints an oil approval or quantity. CARRIED CONTEXT (labelled): the W214 <b>E 350 takes MB-Approval 229.71 or 229.72 only, SAE 0W-20 only, filling quantity 6.3 US qt (6.0 liters) with filter</b>; the <b>E 450 4MATIC takes MB 229.71 / 229.72 with a filling quantity of 10.5 US qt (9.9 L) with filter — over half again the four-cylinder car\'s quantity, so a 2.0L oil order leaves the six badly short — and its SAE viscosity grade is HELD</b> (the live layer\'s sources state 0W-20 for the E 350 only, so no grade is headlined for the six). <b>Traps:</b> do NOT carry the W213 E 350 answer forward — the 2023 book\'s wider approval list (229.51 through 229.72) and its RWD/4MATIC capacity split are the old car\'s figures, and there is no RWD 2024 car in any case (see the engine-specs entry). The bottle part numbers are not printed in the live layers and stay HELD. Confirm in the 2024 book for your VIN before buying. This entry is shared across both 2024 engines (no engine field) — see the header collapse disclosure. Grey rows.'
},
{
partId: 'oil-filter', make: 'Mercedes-Benz', model: 'E-Class', y0: 2024, y1: 2024,
title: 'Oil Filter — 2024 Mercedes-Benz E-Class (Cartridge, Each, By Engine/VIN) — HELD',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Oil filter cartridge (each, by engine/VIN) — number HELD for 2024, see companion',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Oil filter cartridge (each, by engine/VIN) — number HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Oil filter cartridge (each, by engine/VIN) — number HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2024: no primary source read this run prints a 2024 W214 oil-filter number, so none is headlined — the same hold the live 2025 and 2026 W214 layers carry for this partId (split there by engine; collapsed here — see the header disclosure). <b>Do-not-carry:</b> the numbers this catalog verified for the W213 cars (the 2.0L cartridge A2701800109 family and the M256 cartridge A2561840000) were verified for those engines in that car only and must not be carried across the generation change on a shared engine name — the live W214 layers refuse the same carry, and so does this entry. Whether the 2024 four and six share one cartridge is not stated in any source read — interchange <b>NEEDS CONFIRMATION</b> by VIN. <b>Practice:</b> the filter is a cartridge (each) replaced with the oil; match the number on the cartridge removed and order by VIN at a Mercedes-Benz parts counter. Counterfeit filters are judged on seller and listing evidence at hunt time, never on price alone. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Mercedes-Benz', model: 'E-Class', y0: 2024, y1: 2024,
title: 'Engine Air Filter — 2024 Mercedes-Benz E-Class (Each, By Engine/VIN) — HELD',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Engine air filter (each, by engine/VIN) — number HELD for 2024, see companion',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Engine air filter (each, by engine/VIN) — number HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Engine air filter (each, by engine/VIN) — number HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2024: no primary source read this run prints a 2024 W214 engine air filter number, so none is headlined — the same hold the live 2025 and 2026 W214 layers carry for this partId. <b>Do-not-carry:</b> the W213 elements in this catalog were each verified for the W213 airboxes only — the W214 is a new body with new intake packaging, so none is carried forward (the live W214 layers refuse the same carry). Whether the four and the six share an element on this car is <b>NEEDS CONFIRMATION</b> by VIN. Quantity is stated with the hold: one element (each) per the by-engine/VIN ordering rule — do not assume a pair. Confirm by VIN before buying. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Mercedes-Benz', model: 'E-Class', y0: 2024, y1: 2024,
title: 'Cabin Air Filter — 2024 Mercedes-Benz E-Class (By VIN) — HELD',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Cabin dust/combination filter (each, by VIN) — number HELD for 2024, see companion',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Cabin dust/combination filter (each, by VIN) — number HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Cabin dust/combination filter (each, by VIN) — number HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2024: no primary source read this run prints a 2024 W214 cabin filter number or layout, so neither is headlined — the same hold the live 2025 and 2026 W214 layers carry for this partId. CARRIED CONTEXT (labelled, from the live 2025 layer): on the W214 the cabin dust/combination filter is replaced at Service B (the visit alternating with Service A) — carried W214 context, not 2024 verification. <b>Do-not-carry:</b> the W213 two-element system in this catalog (interior A2058350147 plus engine-compartment prefilter A1668300218) was verified for the W213 only, and no source read confirms the W214 keeps that two-element layout, so neither number and neither layout claim is carried forward. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Mercedes-Benz', model: 'E-Class', y0: 2024, y1: 2024,
title: 'Spark Plugs — 2024 Mercedes-Benz E-Class (Set Of 4 For The E 350 Four / Set Of 6 For The E 450 Six, By Engine/VIN) — HELD',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Spark plugs (set of 4 for the 2.0L four / set of 6 for the 3.0L six, by engine/VIN) — number HELD for 2024, see companion',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs (set of 4 for the 2.0L four / set of 6 for the 3.0L six, by engine/VIN) — number HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Spark plugs (set of 4 for the 2.0L four / set of 6 for the 3.0L six, by engine/VIN) — number HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2024: no primary source read this run prints a 2024 W214 plug number, gap or interval, so none is headlined — the same hold the live 2025 and 2026 W214 layers carry for this partId (split there by engine; collapsed here — see the header disclosure). The job quantities are stated with the hold: a <b>set of 4</b> for the E 350 four-cylinder car and a <b>set of 6</b> for the E 450 six-cylinder car — a single plug is never the job, and the two sets are not interchangeable. <b>Do-not-carry:</b> the plugs verified in this catalog for the W213 cars were verified for those cars only and are not carried across the generation change. Confirm by VIN and engine, and match the number on a plug removed. Counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Mercedes-Benz', model: 'E-Class', y0: 2024, y1: 2024,
title: 'Coolant / Antifreeze — 2024 Mercedes-Benz E-Class (Spec Sheet Number And Capacity HELD — Do Not Use W213 Figures)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Coolant (premixed, MB-approved) — spec sheet number and capacity HELD for 2024, see companion',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Coolant (premixed, MB-approved) — spec sheet number and capacity HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Coolant (premixed, MB-approved) — spec sheet number and capacity HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2024: no 2024 Mercedes-Benz primary source read this run prints a coolant specification sheet number or filling quantity, so neither is headlined — the same hold the live 2025 and 2026 W214 layers carry for this partId (their builders read W214 book pages that do not include the operating-fluids coolant table). <b>Do-not-carry:</b> the W213 E-Class coolant practice in this catalog (Spec 320.1 premix with 13.0 / 14.0 L capacities by variant) is the old car\'s record and is NOT carried forward — the live W214 layers refuse the same carry. The Spec 320.1 premix pattern printed in sibling Mercedes books is a pattern, not a verification for this car. Read the coolant spec for your VIN in the 2024 book before any fill. The bottle part number stays HELD. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Mercedes-Benz', model: 'E-Class', y0: 2024, y1: 2024,
title: 'Brake Fluid — 2024 Mercedes-Benz E-Class (MB 331.0 — CARRIED From The Live W214 E-Class Layers; Bottle Number HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Brake fluid (MB-Freigabe / MB-Approval 331.0) — bottle number HELD — CARRIED from the live W214 E-Class layers, see companion',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Brake fluid (MB-Freigabe / MB-Approval 331.0) — bottle number HELD — CARRIED from the live W214 E-Class layers, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Brake fluid (MB-Freigabe / MB-Approval 331.0) — bottle number HELD — CARRIED from the live W214 E-Class layers, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2024 verification. SOURCE LAYERS: carried from the E-Class\'s OWN live W214 layers (the 2025 layer, which records the approval as verified for that car in Mercedes schedule reporting and as the same approval the 2025 GLC book prints first-hand; the live 2026 layer holds its own year\'s approval instead). No 2024 Mercedes-Benz primary source read this run prints a brake-fluid approval. CARRIED CONTEXT (labelled): the W214 E-Class takes <b>only a brake fluid approved by Mercedes-Benz in accordance with MB-Freigabe or MB-Approval 331.0</b>, renewed at the specified intervals because brake fluid absorbs moisture and its boiling point falls — on the W214 the exchange is part of Service B per the live layer\'s reporting; plain DOT 4 without the 331.0 approval is not the spec. <b>Note:</b> the W213 bottle number in this catalog (A0009890807) is NOT carried — the live W214 layers hold the bottle number, and so does this entry. Confirm in the 2024 book before buying. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Mercedes-Benz', model: 'E-Class', y0: 2024, y1: 2024,
title: 'Transmission Fluid — 2024 Mercedes-Benz E-Class (9G-TRONIC 9-Speed Automatic Verified For 2024 — Fluid Spec And Capacity HELD)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Transmission fluid (by VIN) — spec/number HELD for 2024; gearbox verified for 2024, see companion',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Transmission fluid (by VIN) — spec/number HELD for 2024; gearbox verified for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Transmission fluid (by VIN) — spec/number HELD for 2024; gearbox verified for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024: the gearbox itself — Mercedes-Benz USA\'s 2024 guide names the <b>9G-TRONIC 9-speed automatic</b> on both 2024 sedans and the EPA certifies every 2024 E-Class configuration as <b>Automatic 9-spd</b>. <b>HELD honestly:</b> no source read this run prints the W214 fluid approval or capacity for 2024, so neither is printed — the same hold the live 2025 and 2026 W214 layers carry for this partId. <b>Do-not-carry:</b> the W213 transmission-fluid entry (9G-Tronic 725.0 practice, MB 236.17) must not be carried forward to 2024 on a shared gearbox name — the live W214 layers refuse the same carry. Fluid service is by VIN-specified fluid only. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Mercedes-Benz', model: 'E-Class', y0: 2024, y1: 2024,
title: 'Fuel — 2024 Mercedes-Benz E-Class (Premium Gasoline, EPA — E 350 4MATIC: 27 MPG Combined, 470 Miles, Tank 17.4 gal; E 450 4MATIC Sedan: 25 MPG Combined, 528 Miles, Tank 21.1 gal — Verified For 2024)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2024 listings) — E 350 4MATIC: 27 MPG combined (24 city / 33 hwy), 470 miles range, tank 17.4 gal, MSRP $62,300; E 450 4MATIC sedan: 25 MPG combined (22 city / 31 hwy), 528 miles range, tank 21.1 gal, MSRP $68,100; E 450 4MATIC All-Terrain wagon: 25 MPG combined (22 / 31), 435 miles range, MSRP $74,700 — the full 2024 EPA list is split in companion',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2024 listings) — E 350 4MATIC: 27 MPG combined (24 city / 33 hwy), 470 miles range, tank 17.4 gal, MSRP $62,300; E 450 4MATIC sedan: 25 MPG combined (22 city / 31 hwy), 528 miles range, tank 21.1 gal, MSRP $68,100; E 450 4MATIC All-Terrain wagon: 25 MPG combined (22 / 31), 435 miles range, MSRP $74,700 — the full 2024 EPA list is split in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2024 listings) — E 350 4MATIC: 27 MPG combined (24 city / 33 hwy), 470 miles range, tank 17.4 gal, MSRP $62,300; E 450 4MATIC sedan: 25 MPG combined (22 city / 31 hwy), 528 miles range, tank 21.1 gal, MSRP $68,100; E 450 4MATIC All-Terrain wagon: 25 MPG combined (22 / 31), 435 miles range, MSRP $74,700 — the full 2024 EPA list is split in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from primary sources read first-hand this run. EPA FuelEconomy.gov certifies the 2024 E-Class in exactly three configurations, all <b>4MATIC, Automatic 9-spd, Premium Gasoline</b>: <b>E350 4matic, 2.0 L, 4 cyl, Turbo — 27 MPG combined (24 city / 33 hwy), 470 miles total range, $2,500 annual fuel cost, MSRP $62,300</b> (its EPA vehicle page adds <b>tank 17.4 gallons</b> and Fuel Type: Premium Gasoline Required); <b>E450 4matic sedan, 3.0 L, 6 cyl, Turbo, Supercharger (the EPA\'s label for the electrically assisted compressor) — 25 MPG combined (22 / 31), 528 miles range, $2,700/yr, MSRP $68,100</b> (its EPA vehicle page adds <b>tank 21.1 gallons</b>, Engine Descriptor: SIDI; Mild Hybrid — the EPA footnotes that MSRP and tank size data are provided by Edmunds.com, Inc.); <b>E450 4matic All-Terrain (wagon), 3.0 L, 6 cyl — the identical 25 MPG combined (22 / 31) but 435 miles range, $2,700/yr, MSRP $74,700</b>. <b>There is NO rear-wheel-drive E 350 and NO AMG E-Class on the EPA 2024 record</b> — the RWD E 350 (28 MPG / 487 miles) and the AMG E 53 HYBRID in the live 2025 layer are 2025 cars, and none of their figures is a 2024 figure. <b>The sedan/wagon range split is real on the EPA record:</b> same engine, same MPG, 528 miles (sedan) against 435 miles (wagon) — never quote one body\'s range for the other. Annual-cost figures move with EPA fuel-price dates (the E350 4matic reads $2,500/yr on the PowerSearch crawl and $2,600/yr on its vehicle-page crawl, both read this run), so the MPG / range / tank figures are the stable record. The exact octane wording lives on the filler flap of the car. This entry is shared across both 2024 engines (no engine field) — see the header collapse disclosure. This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
},
// Batch 2852: Mercedes-Benz E-Class 2026 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-31
{
partId: 'engine-assembly', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 Mercedes-Benz E-Class',
oemBrand: 'Mercedes-Benz (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Mercedes-Benz (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Mercedes-Benz source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2852-2856). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This sedan takes THREE powertrains for 2026 that do NOT interchange as complete assemblies, per Mercedes-Benz USA\'s own 2026 E-Class data already carried in this catalog: the E 350 / E 350 4MATIC 2.0L inline-4 turbo GAS with mild hybrid drive (255 hp, 295 lb-ft), the E 450 4MATIC 3.0L inline-6 turbo GAS with mild hybrid drive (375 hp, 369 lb-ft), and the AMG E 53 HYBRID 3.0L inline-6 turbo plug-in hybrid GAS (577 hp combined, 553 lb-ft combined) - the plug-in hybrid engine is ordered separately from the mild-hybrid engines. No diesel or electric version of this US pick. Order by the VIN and the powertrain actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Mercedes-Benz', model: 'E-Class', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 Mercedes-Benz E-Class',
oemBrand: 'Mercedes-Benz (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Mercedes-Benz (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Mercedes-Benz source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2852-2856). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission types this sedan actually takes, by powertrain: the 9G-TRONIC nine-speed automatic behind the E 350 and E 450, and the AMG SPEEDSHIFT TCT nine-speed multi-clutch automatic behind the AMG E 53 HYBRID - these units do NOT interchange. Rear-wheel drive on the base E 350; 4MATIC all-wheel drive on the E 350 4MATIC, standard on the E 450 and the AMG E 53. Order by powertrain, drivetrain and the unit actually fitted; use only the specified transmission fluid, and TCM programming and shift adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2892: Mercedes-Benz E-Class 2025 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-31
{
partId: 'engine-assembly', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 Mercedes-Benz E-Class',
oemBrand: 'Mercedes-Benz (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Mercedes-Benz (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Mercedes-Benz source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2892-2896). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This single-year pick (W214) takes THREE powertrains, per this catalog\'s verified engine-specifications entries read from Mercedes-Benz USA: the E 350 / E 350 4MATIC 2.0L turbo inline-four with 48V mild hybrid (255 hp / 295 lb-ft, MB 229.71/229.72 SAE 0W-20, 6.3 US qt), the E 450 4MATIC 3.0L turbo inline-six with mild hybrid (375 hp / 369 lb-ft, 10.5 US qt), and the AMG E 53 HYBRID 4MATIC+ 3.0L turbo inline-six plug-in hybrid (577 hp combined / 553 lb-ft, 604 hp with Race Start; its oil spec, grade and capacity are separately HELD in this catalog and are NOT the E 450 figures). The three engines do NOT interchange. Order by the VIN and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2892: Mercedes-Benz E-Class 2025 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-31
{
partId: 'transmission-assembly', make: 'Mercedes-Benz', model: 'E-Class', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 Mercedes-Benz E-Class',
oemBrand: 'Mercedes-Benz (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Mercedes-Benz (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Mercedes-Benz source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2892-2896). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type every version of this pick actually takes, per this catalog\'s verified entries: a 9-speed automatic (the AMG E 53\'s is the AMG SPEEDSHIFT TCT 9G). This catalog\'s transmission-fluid entry for this pick is HELD - no source read for it prints the W214 fluid approval or capacity, and the W213 MB 236.17 figure is not carried across the generation - so fluid is by VIN-specified fluid only. No manual is offered. The transfer case on 4MATIC cars is separate from this entry. Order by the powertrain and drivetrain actually fitted, and TCM programming and shift adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [1247,1248,1249,1250,1251,1252,5366,5367,5368,5369,5370,5371,5372,5373,5374,5375,5376,5377,5378,5379,5380,5381,5382,5383,5384,5385,15850,15851,15852,15853,15854,15855,15856,15857,15858,15859,15860,15861,15862,15863,15864,15865,15866,15867,15868,15869,15870,15871,15872,15873,15874,15875,15876,15877,15878,15879,15880,15881,15882,15883,15884,15885,15886,22967,22968,22969,22970,22971,22972,22973,22974,22975,22976,22977,22978,22979,22980,22981,22982,22983,22984,22985,22986,22987,22988,22989,22990,22991,22992,22993,22994,22995,22996,22997,22998,22999,23000,23001,23002,23003,23004,23005,23006,24501,24502,24503,24504,24505,24506,24507,24508,24509,24510,54581,54582,54661,54662]);
