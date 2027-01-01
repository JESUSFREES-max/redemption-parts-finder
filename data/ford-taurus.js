RPF_REGISTER("ford|taurus", [
// Batch 378: Ford Taurus depth — built 2026-12-08.
{
partId: 'engine-oil', make: 'Ford', model: 'Taurus', engine: '3.5L V6', y0: 2013, y1: 2019,
title: 'Engine Oil — 2013–2019 Ford Taurus (3.5L V6 Duratec)',
oemBrand: 'Motorcraft spec', oemPart: 'SAE 5W-20 — 6.0 qt (5.7 L) with filter — Ford spec WSS-M2C945-A (2013 book) / WSS-M2C945-B1 (2019 book)',
rows: [
{ brand: 'Motorcraft', part: 'SAE 5W-20 (WSS-M2C945)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'SAE 5W-20 (WSS-M2C945)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, verified at both ends of the run: the 2013 Taurus manual lists <b>Motorcraft SAE 5W-20 meeting WSS-M2C945-A at 6.0 quarts (5.7 L) with filter</b> for the 3.5L V6, and the 2019 manual lists the same <b>5W-20 grade and the same 6.0 qt capacity</b>, with the spec suffix updated to <b>WSS-M2C945-B1</b> — a spec revision, not a grade change; either suffix oil is the right family for these cars. The 2019 book also names the extreme-cold alternative: below −30 °C (−22 °F), <b>SAE 0W-20 meeting WSS-M2C947-B1</b> may be used for cold starting. <b>Traps:</b> the pre-facelift 2010–2012 car took 5.5 qt — do not carry that figure forward; and the SHO and 2.0L EcoBoost in the same years take 5W-30 (see their entries). No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Ford', model: 'Taurus', engine: '3.5L EcoBoost V6 (SHO)', y0: 2013, y1: 2019,
title: 'Engine Oil — 2013–2019 Ford Taurus SHO (3.5L EcoBoost V6)',
oemBrand: 'Motorcraft spec', oemPart: 'SAE 5W-30 — 6.0 qt (5.7 L) with filter — Ford spec WSS-M2C946-A (2013 book)',
rows: [
{ brand: 'Motorcraft', part: 'SAE 5W-30 (WSS-M2C946)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'SAE 5W-30 (WSS-M2C946)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the twin-turbo SHO is a different oil story from the base V6: <b>SAE 5W-30 at 6.0 quarts (5.7 L) with filter</b>. Grade and capacity are verified in BOTH books checked — the 2013 manual (which names the spec <b>WSS-M2C946-A</b>) and the 2019 manual\'s 3.5L EcoBoost capacities page (6.0 qt). The 2019 book\'s EcoBoost materials page, which would confirm the spec suffix for the late cars, was not retrieved this pass, so the spec number itself rests on the 2013 book — disclosed, not hidden. <b>Trap:</b> 5W-20 is the base 3.5L\'s oil, not the SHO\'s — the two 3.5s in this car take different grades. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Ford', model: 'Taurus', engine: '2.0L EcoBoost', y0: 2013, y1: 2017,
title: 'Engine Oil — 2013–2017 Ford Taurus (2.0L EcoBoost)',
oemBrand: 'Motorcraft spec', oemPart: 'SAE 5W-30 — 5.7 qt (5.4 L) with filter — Ford spec WSS-M2C946-A',
rows: [
{ brand: 'Motorcraft', part: 'SAE 5W-30 (WSS-M2C946)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'SAE 5W-30 (WSS-M2C946)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — verified in the 2013 Taurus manual: the 2.0L EcoBoost takes <b>Motorcraft SAE 5W-30 meeting WSS-M2C946-A, 5.7 quarts (5.4 L) with filter</b> — the smallest fill in the car, on the only four-cylinder. <b>Year range:</b> the 2.0L EcoBoost was offered in the Taurus for 2013–2017 only (dropped after 2017), so there is no 2018–2019 version of this entry; the figures themselves are from the 2013 book, the only 2.0L-year manual read this pass, and are stated as such. <b>Trap:</b> do not borrow the SHO\'s 6.0 qt just because both are EcoBoosts and both take 5W-30. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Coolant / Antifreeze — 2013–2019 Ford Taurus (Motorcraft Orange VC-3DIL-B)',
oemBrand: 'Motorcraft spec', oemPart: 'Orange Antifreeze/Coolant Prediluted VC-3DIL-B (WSS-M97B44-D2) — system: 3.5L V6 11.1 qt / SHO 11.4 qt / 2.0L EcoBoost 11.6 qt',
rows: [
{ brand: 'Motorcraft', part: 'Orange Prediluted Coolant VC-3DIL-B', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'Orange Prediluted Coolant VC-3DIL-B', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — one coolant for the whole run: <b>Motorcraft Orange Antifreeze/Coolant Prediluted, VC-3DIL-B (Canada CVC-3DIL-B), meeting WSS-M97B44-D2</b>, printed in the 2013 manual for all three engines and again in the 2019 manual\'s materials table. <b>There is NO Orange-to-Yellow split on the Taurus</b> — Ford\'s Yellow VC-13 coolant arrived as this car ended production, so a 2019 Taurus still takes Orange; do not let a generic Ford chart talk you into Yellow for this car. System capacities (2013 book, with the two V6 figures confirmed again in the 2019 book): <b>3.5L V6 11.1 qt (10.5 L), 3.5L SHO 11.4 qt (10.8 L), 2.0L EcoBoost 11.6 qt (11.0 L)</b>. The manual\'s own rule: add the coolant type originally equipped in the vehicle, and never mix colors. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Brake Fluid — 2013–2019 Ford Taurus (DOT 4 LV, PM-20 — NOT DOT 3)',
oemBrand: 'Motorcraft spec', oemPart: 'DOT 4 LV High Performance Brake Fluid — PM-20 / WSS-M6C65-A2 (ISO 4925 Class 6)',
rows: [
{ brand: 'Motorcraft', part: 'DOT 4 LV Brake Fluid PM-20', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'DOT 4 LV Brake Fluid PM-20', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, verified in both books: the 2013 manual\'s capacities table specifies <b>Motorcraft DOT 4 LV High Performance Motor Vehicle Brake Fluid, PM-20, meeting WSS-M6C65-A2 and ISO 4925 Class 6</b>, with the warning that any other fluid may cause brake system damage; the 2019 manual repeats the same DOT 4 LV / PM-20 / WSS-M6C65-A2 line. <b>The trap on this nameplate:</b> the 2010–2012 Taurus took <b>DOT 3 (PM-1-C)</b> — the facelift car changed brake-fluid spec along with the body, so a chart that covers \'2010–2019 Taurus\' with one fluid is wrong for one end or the other. Use only fresh fluid from a sealed container. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Transmission Fluid — 2013–2019 Ford Taurus (MERCON LV)',
oemBrand: 'Motorcraft spec', oemPart: 'MERCON LV ATF — XT-10-QLV (WSS-M2C938-A in the 2019 book)',
rows: [
{ brand: 'Motorcraft', part: 'MERCON LV ATF XT-10-QLV', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'MERCON LV ATF XT-10-QLV', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — every automatic in this car takes <b>MERCON LV only</b>: the 2013 manual warns that transmissions requiring MERCON LV should only use MERCON LV, and the 2019 manual repeats it (bottle <b>XT-10-QLV</b>, spec <b>WSS-M2C938-A</b>). Approximate DRY-fill capacities from the 2013 book, by gearbox code (4th-from-last VIN / door-label TR code territory — match the unit, not the trim): <b>6F35 9.0 qt (8.5 L), 6F50 10.9 qt (10.3 L), 6F55 11.6 qt (11.0 L)</b>; the 2019 book confirms 10.9 qt for the 3.5L V6 car and 11.6 qt for the EcoBoost car. Dry fill is a build figure, not a drain-and-fill amount — a service refill takes far less. <b>Never substitute MERCON V or a \'multi-vehicle\' ATF.</b> No verified specific listing yet — grey rows.'
},
{
partId: 'rear-differential-fluid', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Rear Differential Fluid (AWD) — 2013–2019 Ford Taurus (SAE 80W-90)',
oemBrand: 'Motorcraft spec', oemPart: 'SAE 80W-90 Premium Rear Axle Lubricant — XY-80W90-QL / WSP-M2C197-A — 2.4 pt (1.15 L)',
rows: [
{ brand: 'Motorcraft', part: 'SAE 80W-90 Rear Axle Lubricant XY-80W90-QL', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'SAE 80W-90 Rear Axle Lubricant XY-80W90-QL', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry for AWD cars only — verified in both books: the rear differential takes <b>Motorcraft SAE 80W-90 Premium Rear Axle Lubricant, XY-80W90-QL, meeting WSP-M2C197-A, at 2.4 pints (1.15 L)</b> (2013 manual capacities table; 2019 manual capacities AND materials pages agree). <b>Traps:</b> this is NOT the PTU fluid — the front power transfer unit takes a different oil entirely (see the transfer-case entry); and FWD cars have no rear differential at all. If the axle has been submerged in water, the manual says to check and change the lubricant. No verified specific listing yet — grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Power Transfer Unit (PTU) Fluid (AWD) — 2013–2019 Ford Taurus (SAE 75W-140 Synthetic)',
oemBrand: 'Motorcraft spec', oemPart: 'SAE 75W-140 Synthetic Rear Axle Lubricant — XY-75W140-QL / WSL-M2C192-A — 18 oz (0.53 L)',
rows: [
{ brand: 'Motorcraft', part: 'SAE 75W-140 Synthetic XY-75W140-QL', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'SAE 75W-140 Synthetic XY-75W140-QL', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry for AWD cars — the PTU is the small, hard-working unit beside the transaxle that sends drive rearward, and it holds very little oil: <b>18 ounces (0.53 L) of Motorcraft SAE 75W-140 Synthetic Rear Axle Lubricant, XY-75W140-QL, meeting WSL-M2C192-A</b> (2013 manual; the 2019 manual prints 17.9 fl oz / 0.53 L and the same XY-75W140-QL / WSL-M2C192-A materials line). <b>Traps:</b> despite the bottle saying \'rear axle lubricant\', this 75W-140 is the PTU oil — the actual rear differential takes 80W-90 (see that entry); swapping the two is the classic mistake on this platform. The car will even tell you when it wants this changed — watch for the \'Change AWD Power Transfer Unit Lube\' message. No verified specific listing yet — grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Power Steering Fluid — 2013–2019 Ford Taurus (NONE: Electric EPAS)',
oemBrand: 'Ford spec', oemPart: 'No power steering fluid — electric power-assisted steering (EPAS)',
rows: [
{ brand: 'Ford spec', part: 'Power steering fluid (none — electric steering)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'Power steering fluid (none — electric steering)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'There is <b>no power steering fluid to buy or top up</b> on the 2013–2019 Taurus: the 2013 manual\'s steering section states it verbatim — <b>\"Your vehicle is equipped with an electric power-assisted steering system. There is no fluid reservoir to check or fill.\"</b> — and neither book\'s capacities or materials tables list any steering fluid, nor does either engine-compartment diagram show a steering reservoir. <b>Trap:</b> the 2010–2012 car before the facelift is the hydraulic one people remember; do not go hunting for a reservoir on the 2013-up car. Heavy steering or a \'Power Steering Assist Fault\' message on this car is an electrical diagnosis (the system even has its own recall history), never a fluid top-up. Grey rows are placeholders only — there is nothing to buy.'
},
{
partId: 'oil-filter', make: 'Ford', model: 'Taurus', engine: '3.5L V6', y0: 2013, y1: 2019,
title: 'Oil Filter — 2013–2019 Ford Taurus (3.5L V6 + SHO: Motorcraft FL-500-S)',
oemBrand: 'Motorcraft', oemPart: 'FL-500-S',
rows: [
{ brand: 'Motorcraft', part: 'FL-500-S', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B001KR1BQE?tag=redemptionm06-20' },
{ brand: 'Motorcraft', part: 'FL-500-S', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the Motorcraft Part Numbers table of the 2013 Taurus manual: <b>FL-500-S</b> is the oil filter for BOTH 3.5L V6 engines — the naturally aspirated Duratec and the SHO\'s EcoBoost. <b>Verification level, stated plainly:</b> that table is from the 2013 book; a 2019 part-number table was not retrieved this pass, so the number is single-book verified for the range and flagged as such — it is also the filter Ford catalogs pair with these engines throughout the run, but the in-manual evidence here is 2013. <b>Trap:</b> the 2.0L EcoBoost in the same car takes a different, smaller filter (FL-910-S — see that entry). No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Ford', model: 'Taurus', engine: '2.0L EcoBoost', y0: 2013, y1: 2017,
title: 'Oil Filter — 2013–2017 Ford Taurus (2.0L EcoBoost: Motorcraft FL-910-S)',
oemBrand: 'Motorcraft', oemPart: 'FL-910-S',
rows: [
{ brand: 'Motorcraft', part: 'FL-910-S', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B004A2BCWY?tag=redemptionm06-20' },
{ brand: 'Motorcraft', part: 'FL-910-S', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the Motorcraft Part Numbers table of the 2013 Taurus manual: the 2.0L EcoBoost takes <b>FL-910-S</b> — NOT the FL-500-S the V6 cars use, even though the engines share the same 5W-30 oil grade. Range note: the 2.0L EcoBoost was a 2013–2017 Taurus engine, and the part number is verified from the 2013 book (single-book, disclosed). <b>Trap:</b> FL-910-S also appears on Focus/Escape charts for other engines — the number is right for this car because THIS car\'s manual prints it, not because of the cross-application. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Engine Air Filter — 2013–2019 Ford Taurus (Motorcraft FA-1884, All Engines)',
oemBrand: 'Motorcraft', oemPart: 'FA-1884',
rows: [
{ brand: 'Motorcraft', part: 'FA-1884', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'FA-1884', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the Motorcraft Part Numbers table of the 2013 Taurus manual: one air filter element serves the whole car — <b>FA-1884</b> for the 3.5L V6, the 3.5L SHO and the 2.0L EcoBoost alike, because all three breathe through the same airbox. Verification level: the table is from the 2013 book and was not re-verified against a 2019 part-number table this pass (single-book, disclosed). <b>Trap:</b> one filter for all engines is the exception, not the rule — the oil filters and spark plugs in this same car DO split by engine. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Cabin Air Filter — 2013–2019 Ford Taurus (Motorcraft FP68)',
oemBrand: 'Motorcraft', oemPart: 'FP68',
rows: [
{ brand: 'Motorcraft', part: 'FP68', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'FP68', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the Motorcraft Part Numbers table of the 2013 Taurus manual: the cabin (pollen) filter is <b>FP68</b> for every engine and trim in the car. Verification level: 2013-book table, not re-verified against a 2019 part-number table this pass (single-book, disclosed). The same table also lists a separate <b>seat air filter FS-104</b> for the climate-controlled seats — a different part in a different place; do not order it expecting the cabin filter. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Ford', model: 'Taurus', engine: '3.5L V6', y0: 2013, y1: 2019,
title: 'Spark Plugs — 2013–2019 Ford Taurus (3.5L V6: Motorcraft SP-520)',
oemBrand: 'Motorcraft', oemPart: 'SP-520 — gap 0.049–0.053 in (1.25–1.35 mm)',
rows: [
{ brand: 'Motorcraft', part: 'SP-520', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'SP-520', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the 2013 Taurus manual — part number from its Motorcraft table, gap from its engine-specifications page: the naturally aspirated 3.5L V6 takes <b>Motorcraft SP-520</b>, gapped <b>0.049–0.053 in (1.25–1.35 mm)</b> — the widest plug gap in the car, because there is no boost. Verification level: 2013 book (single-book for the range, disclosed). <b>Traps:</b> each engine in this car takes a DIFFERENT plug and a different gap (SHO SP-528 at 0.033–0.037, 2.0L SP-527 at 0.027–0.031) — a \'Taurus plug\' sold without an engine qualifier is a guess; and iridium plugs are checked, not re-gapped with force. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Ford', model: 'Taurus', engine: '3.5L EcoBoost V6 (SHO)', y0: 2013, y1: 2019,
title: 'Spark Plugs — 2013–2019 Ford Taurus SHO (3.5L EcoBoost: Motorcraft SP-528)',
oemBrand: 'Motorcraft', oemPart: 'SP-528 — gap 0.033–0.037 in (0.84–0.94 mm)',
rows: [
{ brand: 'Motorcraft', part: 'SP-528', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'SP-528', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the 2013 Taurus manual — part number from its Motorcraft table, gap from its engine-specifications page: the SHO\'s twin-turbo 3.5L takes <b>Motorcraft SP-528</b>, gapped <b>0.033–0.037 in (0.84–0.94 mm)</b> — much tighter than the base V6\'s plug, as boosted engines run. Verification level: 2013 book (single-book for the range, disclosed). <b>Trap:</b> SP-520 (the base 3.5L plug) and SP-528 are NOT interchangeable just because both engines displace 3.5 liters — heat range and gap both differ, and a wide-gapped plug in the SHO is a misfire under boost waiting to happen. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Ford', model: 'Taurus', engine: '2.0L EcoBoost', y0: 2013, y1: 2017,
title: 'Spark Plugs — 2013–2017 Ford Taurus (2.0L EcoBoost: Motorcraft SP-527)',
oemBrand: 'Motorcraft', oemPart: 'SP-527 — gap 0.027–0.031 in (0.70–0.80 mm)',
rows: [
{ brand: 'Motorcraft', part: 'SP-527', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'SP-527', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the 2013 Taurus manual — part number from its Motorcraft table, gap from its engine-specifications page: the 2.0L EcoBoost takes <b>Motorcraft SP-527</b>, gapped <b>0.027–0.031 in (0.70–0.80 mm)</b> — the tightest gap in the car. Range note: the 2.0L was a 2013–2017 Taurus engine, and the figures are from the 2013 book (single-book, disclosed). <b>Trap:</b> three engines, three plugs, three gaps in this one model — SP-520 / SP-528 / SP-527 are a matched set of ways to buy the wrong plug if the listing does not name the engine. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: '12V Battery — 2013–2019 Ford Taurus (BXT-59 on 3.5L V6 / BXT-65-650 on SHO + 2.0L)',
oemBrand: 'Motorcraft', oemPart: 'BXT-59 (3.5L V6) — BXT-65-650 (3.5L SHO + 2.0L EcoBoost)',
rows: [
{ brand: 'Motorcraft', part: 'BXT-59 / BXT-65-650 (by engine — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'BXT-59 / BXT-65-650 (by engine — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the Motorcraft Part Numbers table of the 2013 Taurus manual — and this car splits its battery by engine: <b>BXT-59 for the 3.5L V6, BXT-65-650 for the 3.5L SHO and the 2.0L EcoBoost</b>. The turbo cars get the bigger-case, 650-CCA battery. Verification level: the table is from the 2013 book; a 2019 part-number table was not retrieved this pass, so treat the numbers as 2013-verified for the range (disclosed) and match the case size and CCA against the battery in YOUR car before ordering — a BXT-59 dropped into a SHO tray is the wrong battery even if the cables reach. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Wheel Nuts — 2013–2019 Ford Taurus (Torque 100 lb-ft / 135 N·m, 1/2 x 20)',
oemBrand: 'Ford spec', oemPart: 'Wheel nut torque 100 lb-ft (135 N·m) — stud 1/2 x 20',
rows: [
{ brand: 'Ford (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, cross-checked at both ends of the run: the 2013 manual\'s wheel section prints <b>lug nut torque 100 lb-ft (135 N·m) on a 1/2 x 20 stud</b>, and the 2019 manual prints the same 100 lb-ft (135 N·m) figure. Ford\'s own conditions, from the same page: torque specs are for threads <b>free of dirt and rust</b>, use only Ford-recommended replacement fasteners, and <b>retighten within 100 miles (160 km) after any wheel disturbance</b> — rotation, flat, or removal. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'A/C Refrigerant — 2013–2019 Ford Taurus (R-134a, Motorcraft YN-19)',
oemBrand: 'Motorcraft spec', oemPart: 'R-134a Refrigerant YN-19 (WSH-M17B19-A) — charge: 2.0L 26 oz (0.768 L) / 3.5L 23 oz (0.680 L); PAG oil YN-12-D 5.2 oz',
rows: [
{ brand: 'Motorcraft', part: 'R-134a Refrigerant YN-19', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'R-134a Refrigerant YN-19', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — unlike many cars of its era, this one\'s manuals PRINT the charge: the 2013 book lists <b>Motorcraft R-134a Refrigerant YN-19 (spec WSH-M17B19-A)</b> at <b>26 oz (0.768 L) for the 2.0L GTDI and 23 oz (0.680 L) for the 3.5L Ti-VCT</b>, with <b>Motorcraft PAG compressor oil YN-12-D at 5.2 oz (0.153 L)</b>; the 2019 book confirms the same refrigerant and oil materials lines and prints the 3.5L charge as <b>1.43 lb (0.65 kg)</b> with 5.24 fl oz of compressor oil. <b>No R-1234yf split:</b> the Taurus stayed on R-134a to the end of production in 2019 — do not let a generic \'late Ford = yf\' chart near this car. A/C charging is weighed, licensed work — the underhood label on the individual car still governs. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Wiper Blades — 2013–2019 Ford Taurus (26 in Driver / 20 in Passenger)',
oemBrand: 'Motorcraft', oemPart: 'WW-2601-PF (driver side) / WW-2001-PF (passenger side)',
rows: [
{ brand: 'Motorcraft', part: 'WW-2601-PF + WW-2001-PF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'WW-2601-PF + WW-2001-PF', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the Motorcraft Part Numbers table of the 2013 Taurus manual: <b>WW-2601-PF on the driver side (26-inch class) and WW-2001-PF on the passenger side (20-inch class)</b> — an asymmetric pair, so a \'two of the same\' blade pack is wrong for this car. The table is shared across all three engines. Verification level: 2013 book (single-book for the range, disclosed). No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Key Fob Battery — 2013–2019 Ford Taurus (CR2032, Both Fob Types)',
oemBrand: 'Ford spec', oemPart: 'CR2032 (3V lithium coin) or equivalent — one per fob',
rows: [
{ brand: 'CR2032', part: 'CR2032 coin cell', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'CR2032', part: 'CR2032 coin cell', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the Taurus owner\'s manual\'s Keys and Remote Controls chapter: <b>\"The remote control uses one coin-type three-volt lithium battery CR2032 or equivalent\"</b> — and that line covers BOTH fob types this car uses, the Integrated Keyhead Transmitter and the Intelligent Access (push-button start) transmitter; the Intelligent Access cell installs with the <b>+ facing downward</b> per the same chapter. A swap does not unpair the fob. <b>Trap:</b> other Ford models of the era use two CR2032s, or a CR2450 — those instructions are for other cars; the Taurus fob takes ONE CR2032. No verified specific listing yet — grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Exterior Light Bulbs — 2013–2019 Ford Taurus (Headlamp HIR2 Halogen / D3S HID; Table in Note)',
oemBrand: 'Ford spec', oemPart: 'Low/high beam: HIR2 (low series) or D3S (high series HID) — full bulb chart in note',
rows: [
{ brand: 'Ford spec', part: 'Exterior bulb set (see note for numbers)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'Exterior bulb set (see note for numbers)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the Bulb Specification Chart of the 2013 Taurus manual (p.316): <b>Low/high beam headlamp — low series HIR2 (the 9012 bulb), high series HID D3S; Front park/turn lamp 3457AK (amber); Front sidemarker 194NA; Backup lamp 921; License plate lamp C5W; Map and dome/reading lamps W5WL</b>. The chart marks the <b>rear sidemarker, tail/brake, rear turn, high-mount brake and supplemental park lamps as LED</b> — sealed units, dealer items, not bulbs you buy. <b>The headlamp trap:</b> ONE bulb does low AND high beam in this car, and which one your car takes depends on the lamp series fitted — check the housing before ordering, because an HIR2 bought for a D3S car (or the reverse) fits nothing. Chart is from the 2013 book; lamp equipment varies by trim and year, so the housing in front of you governs. No verified specific listing yet — grey rows.'
},
// Batch 602: Ford Taurus 2013-2019 depth — built 2026-12-10.
{
partId: 'wheel-hub-assembly', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Wheel Hub Assembly — 2013–2019 Ford Taurus (Front or Rear, 5x114.3)',
oemBrand: 'MOOG', oemPart: '513275 — 38 spline, 5 studs, 114.3 mm bolt circle',
rows: [
{ brand: 'MOOG', part: '513275', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MOOG', part: '513275', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MOOG', part: '513275', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fwheel-hub%2Fmoog%2Fmo513275' }
],
companion: 'DRiV/MOOG lists <b>513275, Taurus 2010–2019 front qty 2 and rear qty 2</b>, scoped here to 2013–2019: 38 splines, 145.7 mm flange, 63.3 mm wheel pilot, 5 studs, 114.3 mm (4.500 in) bolt circle, ABS sensor not included. <b>Traps:</b> FWD rear corners and AWD/Police cars must still be matched by spline, pilot and encoder in hand; the Police Interceptor Sedan is a separate catalog model, not assumed identical. No verified specific listing yet — grey rows.'
},
{
partId: 'valve-cover-gasket', make: 'Ford', model: 'Taurus', engine: '3.5L V6', y0: 2013, y1: 2019,
title: 'Valve Cover Gasket Set — 2013–2019 Ford Taurus 3.5L V6 (VIN 8)',
oemBrand: 'FEL-PRO', oemPart: 'VS 50814 R',
rows: [
{ brand: 'FEL-PRO', part: 'VS 50814 R', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FEL-PRO', part: 'VS 50814 R', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV/FEL-PRO lists <b>VS 50814 R, Taurus 2013–2019, 3.5L V6 VIN 8</b>, qty 1. <b>Traps:</b> the SHO EcoBoost (VIN T) takes a different set, and 2011–2012 VIN W cars are a different line again — read the VIN engine code. Police Interceptor Sedan appears as its own DRiV line. Confirm plug-tube seals and VVT seals included before teardown. No verified specific listing yet — grey rows.'
},
{
partId: 'valve-cover-gasket', make: 'Ford', model: 'Taurus', engine: '3.5L EcoBoost V6 (SHO)', y0: 2013, y1: 2019,
title: 'Valve Cover Gasket Set — 2013–2019 Ford Taurus SHO 3.5L EcoBoost (VIN T)',
oemBrand: 'FEL-PRO', oemPart: 'VS 50884 R — PermaDry molded rubber',
rows: [
{ brand: 'FEL-PRO', part: 'VS 50884 R', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FEL-PRO', part: 'VS 50884 R', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV/FEL-PRO lists <b>VS 50884 R, Taurus 2010–2019, 3.5L V6 VIN T</b>, scoped to 2013–2019 SHO; PermaDry molded rubber, premium. Not the VIN 8 naturally aspirated set. Inspect covers, PCV and turbo oil/coolant seals disturbed by the job; confirm set contents. No verified specific listing yet — grey rows.'
},
{
partId: 'valve-cover-gasket', make: 'Ford', model: 'Taurus', engine: '2.0L EcoBoost', y0: 2013, y1: 2017,
title: 'Valve Cover Gasket Set — 2013–2017 Ford Taurus 2.0L EcoBoost',
oemBrand: 'FEL-PRO', oemPart: 'VS 50878 R',
rows: [
{ brand: 'FEL-PRO', part: 'VS 50878 R', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FEL-PRO', part: 'VS 50878 R', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV/FEL-PRO lists <b>VS 50878 R, Taurus 2013–2017, 2.0L</b>, qty 1 — exactly the 2.0L Taurus run; Special Service Police Sedan is listed separately. No 2018–2019 2.0L Taurus entry is invented. Confirm plug-tube and VVT seals included. No verified specific listing yet — grey rows.'
},
{
partId: 'head-gasket-set', make: 'Ford', model: 'Taurus', engine: '3.5L V6', y0: 2013, y1: 2019,
title: 'Cylinder Head Gasket Set — 2013–2019 Ford Taurus 3.5L V6 (VIN 8)',
oemBrand: 'FEL-PRO', oemPart: 'HS 26487 PT-2 — steel with coating',
rows: [
{ brand: 'FEL-PRO', part: 'HS 26487 PT-2', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FEL-PRO', part: 'HS 26487 PT-2', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV/FEL-PRO lists <b>HS 26487 PT-2, Taurus 2013–2019, 3.5L V6 VIN 8</b>: steel with coating, 94.4 mm bore. <b>Internal water pump trap:</b> this transverse 3.5L family carries its chain-driven water pump inside the timing cover, so a head/timing teardown must audit pump, chains, guides, tensioners and one-time hardware — but the pump number itself is held this pass (single/double-row and supersession conflicts), never guessed. SHO set not claimed. No verified specific listing yet — grey rows.'
},
{
partId: 'head-gasket-set', make: 'Ford', model: 'Taurus', engine: '2.0L EcoBoost', y0: 2013, y1: 2017,
title: 'Cylinder Head Gasket Set — 2013–2017 Ford Taurus 2.0L EcoBoost',
oemBrand: 'FEL-PRO', oemPart: 'HS 26592 PT — stainless steel with coating',
rows: [
{ brand: 'FEL-PRO', part: 'HS 26592 PT', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FEL-PRO', part: 'HS 26592 PT', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV/FEL-PRO lists <b>HS 26592 PT, Taurus 2013–2017, 2.0L</b>: stainless steel with coating, 89.158 mm bore. Confirm head bolts, timing and turbo seals separately; set contents govern. Not stretched past 2017. No verified specific listing yet — grey rows.'
},
{
partId: 'intake-manifold-gasket', make: 'Ford', model: 'Taurus', engine: '2.0L EcoBoost', y0: 2013, y1: 2017,
title: 'Lower Intake Manifold Gasket Set — 2013–2017 Ford Taurus 2.0L EcoBoost',
oemBrand: 'FEL-PRO', oemPart: 'MS 97428 — lower',
rows: [
{ brand: 'FEL-PRO', part: 'MS 97428', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FEL-PRO', part: 'MS 97428', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV/FEL-PRO lists <b>MS 97428, Taurus 2013–2017, lower intake manifold gasket set, 2.0L</b>, qty 1. Lower only — upper/throttle seals are not claimed included. Inspect PCV and charge-air seals disturbed. No verified specific listing yet — grey rows.'
},
{
partId: 'front-control-arm', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Front Right Lower Control Arm — 2013–2019 Ford Taurus (Ball Joint Included)',
oemBrand: 'MOOG', oemPart: 'RK622917 — front right lower, forged steel',
rows: [
{ brand: 'MOOG', part: 'RK622917', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MOOG', part: 'RK622917', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MOOG', part: 'RK622917 (each — front right, ball joint included)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fcontrol-arm%2Fmoog%2Fmork622917' }
],
companion: 'DRiV/MOOG lists <b>RK622917, Taurus 2013–2019, front right lower</b>, qty 1: forged steel, press-in threaded ball joint included, rubber bushings included. <b>Left side held</b> — no left number guessed. Police Interceptor Sedan is a separate DRiV line for this part; alignment and one-time hardware check after replacement. No verified specific listing yet — grey rows.'
},
{
partId: 'control-arm', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Rear Upper Control Arms — 2013–2019 Ford Taurus (Left and Right Differ)',
oemBrand: 'MOOG', oemPart: 'RK643337 rear left upper / RK643338 rear right upper',
rows: [
{ brand: 'MOOG', part: 'RK643337 / RK643338', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MOOG', part: 'RK643337 / RK643338', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV/MOOG lists <b>RK643337 Taurus 2010–2019 rear left upper and RK643338 rear right upper</b>, qty 1 each, scoped to 2013–2019. Sides differ — do not order two of one side. FWD/AWD and Police equipment: match the arm in hand, then align. No verified specific listing yet — grey rows.'
},
{
partId: 'sway-bar-link', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Rear Left Sway Bar Link — 2013–2019 Ford Taurus',
oemBrand: 'MOOG', oemPart: 'K750393 — rear left, greaseable, 125.2 mm',
rows: [
{ brand: 'MOOG', part: 'K750393', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MOOG', part: 'K750393', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MOOG', part: 'K750393', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fsway-bar-link%2Fmoog%2Fmok750393' }
],
companion: 'DRiV/MOOG lists <b>K750393, Taurus 2010–2019, rear left</b>, qty 1, greaseable, 125.2 mm / 4.930 in bolt length, scoped to 2013–2019. <b>Rear right and front links held</b> — not verified this pass, no mirror-number guess. No verified specific listing yet — grey rows.'
},
{
partId: 'strut-mount', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Front Strut Mount — 2013–2019 Ford Taurus',
oemBrand: 'Monroe', oemPart: '909916 — front, qty 2',
rows: [
{ brand: 'Monroe', part: '909916', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Monroe', part: '909916', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Monroe', part: '909916', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fstrut-mount%2Fmonroe%2Fts909916' }
],
companion: 'DRiV/Monroe lists <b>909916, Taurus 2013–2019, front strut mount, qty 2</b>. Mount only — struts/springs split by engine, drive and performance/police equipment and remain held until those qualifiers verify. Inspect bearing, bellows and hardware. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-main-seal', make: 'Ford', model: 'Taurus', engine: '3.5L V6', y0: 2013, y1: 2019,
title: 'Rear Crankshaft Seal — 2013–2019 Ford Taurus 3.5L V6',
oemBrand: 'DRiV', oemPart: '710896 — rear crankshaft seal',
rows: [
{ brand: 'DRiV', part: '710896', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'DRiV', part: '710896', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV lists <b>710896 rear crankshaft seal for Taurus 3.5L in 2008–2015 and 2016–2019 lines</b>, scoped to 2013–2019 3.5L V6. <b>Disclosure:</b> the retrieved table does not show VIN codes, so SHO fitment is not separately claimed and the seal must be matched by size/VIN before a transmission-out job. Police Interceptor Sedan is its own line. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-specs', make: 'Ford', model: 'Taurus', engine: '3.5L V6', y0: 2016, y1: 2016,
title: 'Engine Specifications — 2016 Ford Taurus 3.5L V6 Duratec (Capacities)',
oemBrand: 'Ford spec', oemPart: 'Oil 6.0 qt; coolant 11.1 qt; ATF 10.9 qt dry; PTU 17.9 fl oz AWD; rear diff 2.4 pt AWD; fuel 19.0 gal; R-134a 1.43 lb',
rows: [
{ brand: 'Ford spec', part: 'Engine specifications (2016 3.5L Duratec)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'Engine specifications (2016 3.5L Duratec)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2016 Ford manual (Taurus CPH, 04/2016 Second Printing, p.305): <b>oil 6.0 qt (5.7 L), coolant 11.1 qt (10.5 L), ATF 10.9 qt approximate dry fill, AWD PTU 17.9 fl oz (0.53 L), AWD rear differential 2.4 pt (1.15 L), fuel tank 19.0 gal (71.9 L), A/C refrigerant 1.43 lb (0.65 kg), compressor oil 5.24 fl oz (155 ml)</b>. Scoped to the book read. Dry fill is not a drain-and-fill amount. No verified specific listing — grey rows.'
},
{
partId: 'engine-specs', make: 'Ford', model: 'Taurus', engine: '3.5L EcoBoost V6 (SHO)', y0: 2016, y1: 2016,
title: 'Engine Specifications — 2016 Ford Taurus SHO 3.5L EcoBoost (Capacities)',
oemBrand: 'Ford spec', oemPart: 'Oil 6.0 qt; coolant 11.4 qt; ATF 11.6 qt dry; PTU 17.9 fl oz; rear axle 2.4 pt; fuel 19.0 gal; R-134a 1.63 lb',
rows: [
{ brand: 'Ford spec', part: 'Engine specifications (2016 SHO)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'Engine specifications (2016 SHO)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2016 Ford manual, 3.5L EcoBoost capacities: <b>oil 6.0 qt, coolant 11.4 qt (10.8 L), rear axle 2.4 pt, ATF 11.6 qt approximate dry fill, PTU 17.9 fl oz, fuel 19.0 gal, A/C refrigerant 1.63 lb (0.74 kg), compressor oil 5.24 fl oz</b>. <b>Trap:</b> SHO refrigerant and ATF figures differ from the Duratec page — do not mix engine tables. A/C is qualified, weighed work; underhood label governs. No verified specific listing — grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Ford', model: 'Taurus', engine: '2.0L EcoBoost', y0: 2016, y1: 2016,
title: 'A/C Compressor Oil — 2016 Ford Taurus 2.0L EcoBoost (Motorcraft PAG YN-12-D)',
oemBrand: 'Motorcraft', oemPart: 'PAG Refrigerant Compressor Oil YN-12-D — WSH-M1C231-B',
rows: [
{ brand: 'Motorcraft', part: 'YN-12-D', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'YN-12-D', price: '—', where: 'eBay', nolisting: true },
],
companion: '2016 Ford manual specifications page (p.303, 2.0L section): <b>Motorcraft PAG Refrigerant Compressor Oil YN-12-D, WSH-M1C231-B</b>, with R-134a YN-19. Scoped to that book/engine section; oil amount depends on component replaced and service procedure — never dump in a full system charge by guess. No verified specific listing yet — grey rows.'
},
{
partId: 'washer-fluid', make: 'Ford', model: 'Taurus', y0: 2018, y1: 2018,
title: 'Windshield Washer Fluid — 2018 Ford Taurus (Motorcraft ZC-32-B2)',
oemBrand: 'Motorcraft', oemPart: 'Premium Windshield Wash Concentrate with Bitterant ZC-32-B2 — WSS-M14P19-A',
rows: [
{ brand: 'Motorcraft', part: 'ZC-32-B2', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Motorcraft', part: 'ZC-32-B2', price: '—', where: 'eBay', nolisting: true },
],
companion: '2018 Ford manual (Taurus CPH, p.306): U.S. washer fluid <b>Motorcraft Premium Windshield Wash Concentrate with Bitterant ZC-32-B2, WSS-M14P19-A</b>; Canada CXC-37-(A, B, D, F). Fill as required; use antifreeze protection in cold weather per the manual. Scoped to the book read. No verified specific listing yet — grey rows.'
},
{
partId: 'fuses-relays', make: 'Ford', model: 'Taurus', y0: 2019, y1: 2019,
title: 'Fuses & Relays — 2019 Ford Taurus (J-Case + Mini; Two Panels)',
oemBrand: 'Ford spec', oemPart: 'Power distribution box (engine compartment) + passenger panel left of steering wheel; specified amperage only',
rows: [
{ brand: 'Ford spec', part: 'Fuses (J-case / mini by position)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'Fuses (J-case / mini by position)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 Ford manual pp.223–231: <b>power distribution box in the engine compartment</b> with high-current fuses (chart footnotes J-case and mini fuses), and <b>passenger compartment panel under the instrument panel, left of the steering wheel</b>. Disconnect battery before high-current fuses; replace with the specified amperage — never upsize. Police upfit circuits are not this chart. No verified specific listing yet — grey rows.'
},
{
partId: 'spare-tire', make: 'Ford', model: 'Taurus', y0: 2019, y1: 2019,
title: 'Dissimilar Spare Tire — 2019 Ford Taurus, If Equipped (50 mph Temporary)',
oemBrand: 'Ford spec', oemPart: 'T-type mini-spare or labeled full-size dissimilar: temporary only, do not exceed 50 mph (80 km/h)',
rows: [
{ brand: 'Ford spec', part: 'Dissimilar spare (temporary)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'Dissimilar spare (temporary)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 Ford manual pp.287–288: a dissimilar spare is <b>temporary only</b>; with a T-type mini-spare or labeled full-size dissimilar, <b>do not exceed 50 mph (80 km/h)</b>, do not tow, use chains on that end, or run more than one. Unlabeled full-size dissimilar limit is 70 mph. Size/pressure are not guessed — read your door tire label and sidewall; some cars carry a mobility kit instead. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'Ford', model: 'Taurus', engine: '3.5L V6', y0: 2019, y1: 2019,
title: 'Fuel — 2019 Ford Taurus 3.5L V6 (87 AKI; E85 Only With Yellow FFV Identifier)',
oemBrand: 'Ford spec', oemPart: 'Regular unleaded 87 (R+M)/2 minimum; E85 only if yellow cap/bezel/housing/label; otherwise max 15% ethanol',
rows: [
{ brand: 'Ford spec', part: 'Fuel (87 AKI; E85 by yellow identifier)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'Fuel (87 AKI; E85 by yellow identifier)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 Ford manual pp.136–138, read as separate sections: <b>Flex Fuel (p.136)</b> — FFV identifiers are a yellow fuel filler cap, yellow bezel, yellow housing or yellow E85 label; those cars may use 87 AKI or up to 85% ethanol, switching with at least half a tank and 5 mi adaptation. <b>Gasoline (p.138)</b> — 87 minimum, 91+ recommended for best performance, and <b>no fuel over 15% ethanol or E85</b>. The yellow identifier on YOUR car decides; a summary page that merges both sections must not be used. No verified specific listing — grey rows.'
},
{
partId: 'fuel', make: 'Ford', model: 'Taurus', engine: '3.5L EcoBoost V6 (SHO)', y0: 2019, y1: 2019,
title: 'Fuel — 2019 Ford Taurus SHO (87 Minimum, 91+ Recommended, No E85)',
oemBrand: 'Ford spec', oemPart: 'Regular unleaded 87 (R+M)/2 minimum; premium 91+ recommended; max 15% ethanol — no E85',
rows: [
{ brand: 'Ford spec', part: 'Fuel (87 min / 91+ recommended)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'Fuel (87 min / 91+ recommended)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 Ford manual gasoline section (p.138): <b>87 (R+M)/2 minimum, premium 91 or higher recommended for best overall performance, no diesel, methanol, MMT, leaded fuel, or fuel containing more than 15% ethanol or E85</b>. The E85 section (pp.136–137) is for yellow-identifier Flex Fuel cars only and does not make the SHO an E85 car. No verified specific listing — grey rows.'
},
// Batch 2923: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'engine-assembly', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Engine Assembly (Complete / Long Block) \u2014 2013-2019 Ford Taurus',
oemBrand: 'Ford (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Ford (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Ford source read in this build (2027-01-01 engine/transmission assembly stocking, batches 2922-2926). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This pick spans engines verified at both ends of the run in this catalog: the 3.5L V6 (SAE 5W-20, 6.0 qt with filter, WSS-M2C945-A in the 2013 book / WSS-M2C945-B1 in the 2019 book) and the twin-turbo 3.5L EcoBoost SHO (SAE 5W-30, 6.0 qt with filter, WSS-M2C946-A in the 2013 book) - same capacity, different grade and a turbocharged assembly that shares nothing with the naturally aspirated V6; neither substitutes for the other. Order by the VIN and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2923: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'transmission-assembly', make: 'Ford', model: 'Taurus', y0: 2013, y1: 2019,
title: 'Transmission Assembly (Complete) \u2014 2013-2019 Ford Taurus',
oemBrand: 'Ford (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Ford (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Ford source read in this build (2027-01-01 engine/transmission assembly stocking, batches 2922-2926). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this car actually takes, per this catalog\'s verified manual entries at both ends of the run: an automatic only on MERCON LV ATF XT-10-QLV only (WSS-M2C938-A in the 2019 book) - the manuals warn that transmissions requiring MERCON LV should only use MERCON LV, and dry-fill capacity splits by gearbox code, so unit variants behind this pick are never assumed interchangeable. FWD and AWD units differ; order by the VIN and drivetrain actually fitted, and TCM programming / shift adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [4990,4991,4992,4993,4994,4995,4996,4997,4998,4999,5000,5001,5002,5003,5004,5005,5006,5007,5008,5009,5010,5011,9383,9384,9385,9386,9387,9388,9389,9390,9391,9392,9393,9394,9395,9396,9397,9398,9399,9400,9401,9402,54723,54724]);
