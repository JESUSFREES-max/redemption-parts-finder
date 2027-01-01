RPF_REGISTER("chevrolet|impala", [
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Oil Filter — 2014–2020 Chevrolet Impala (3.6L V6, new body — not Impala Limited)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF63',
rows: [
{ brand: 'ACDelco', part: 'PF63', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20' },
{ brand: 'WIX', part: 'WL10255', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/375522297176?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'ACDelco', part: 'PF63E', price: '—', where: 'eBay', nolisting: true }
],
companion: 'GM part number <b>89017525</b> in the 2014/2015 Impala manuals; the current service version is the <b>PF63E</b> (GM 12690385 in the 2020 manual) — either fits. WIX\'s own application list names the Impala 3.6L for WL10255 (22 psi bypass, meeting GM\'s spec in Bulletin 15-00-90-002). <b>Traps:</b> the engine leaves the factory wearing a PF64, but PF63/PF63E is the SERVICE filter — and PF48 must never be substituted. No FRAM row: the FRAM family\'s bypass rating conflicts with GM\'s bulletin for this engine. This is the new-body Impala, NOT the fleet Impala Limited (different numbers entirely).'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Engine Air Filter — 2014–2020 Chevrolet Impala (3.6L V6, new body — not Impala Limited)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3176C',
rows: [
{ brand: 'ACDelco', part: 'A3176C', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/940167567125?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: 'WA10039', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/257814755466?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Panel filter — GM <b>22753242 / ACDelco A3176C</b>, identical in the 2014, 2015, 2018 and 2020 Impala manual tables, and WIX\'s own list names the Impala 3.6L for WA10039 across the whole run. OEM kept first — no verified option clearly separates on price/shipping. <b>Traps:</b> A3174C is the 2.5L filter, and A2962C is the Impala Limited filter — neither fits this car.'
},
{
partId: 'cabin-air-filter', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2016,
title: 'Cabin Air Filter — 2014–2016 Chevrolet Impala (3.6L V6, new body — not Impala Limited)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'CF185',
rows: [
{ brand: 'ACDelco', part: 'CF185', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00KUL71CE?tag=redemptionm06-20' },
{ brand: 'WIX', part: '24211', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/257815507585?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
qualifier: {
question: 'Which climate control does your Impala have?',
helpText: 'GM\'s manual lists two cabin filters by HVAC RPO code: <b>C67</b> (manual climate control) takes CF185, and <b>CJ2</b> (dual-zone automatic) takes CF184. The RPO codes are on the service-parts label in the glove box. Not sure? Show both — they share one housing size and differ in media type.',
options: [
{ label: 'Manual climate control (RPO C67) — CF185', useEntry: true },
{ label: 'Dual-zone automatic climate control (RPO CJ2) — CF184', oemBrand: 'ACDelco (GM OEM)', oemPart: 'CF184',
rows: [
{ brand: 'ACDelco', part: 'CF184', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/267375778053?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '24211', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/257815507585?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
note: 'CJ2 dual-zone cars take GM <b>13356914 / ACDelco CF184</b> per the 2014/2015 manual tables.' }
]
},
companion: 'Behind the glove box. GM\'s 2014/2015 manual tables split this filter by climate-control RPO — answer the question above, or use Not sure to see both. WIX\'s own list names the 2014–2016 Impala V6 for 24211. All these GM cabin numbers share one housing size; the variants differ in media (particulate vs carbon/odour).'
},
{
partId: 'cabin-air-filter', make: 'Chevrolet', model: 'Impala', y0: 2017, y1: 2020,
title: 'Cabin Air Filter — 2017–2020 Chevrolet Impala (3.6L V6, new body — not Impala Limited)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'CF185',
rows: [
{ brand: 'ACDelco', part: 'CF185', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00KUL71CE?tag=redemptionm06-20' },
{ brand: 'WIX', part: 'WP10192', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/147300936982?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
qualifier: {
question: 'Which trim level is your Impala?',
helpText: 'GM\'s 2020 manual lists <b>Base</b> cars with CF201 and <b>Uplevel</b> cars with CF185. Not sure? Show both — they share one housing size and differ in media type (particulate vs carbon/odour).',
options: [
{ label: 'Uplevel — CF185', useEntry: true },
{ label: 'Base — CF201', oemBrand: 'ACDelco (GM OEM)', oemPart: 'CF201',
rows: [
{ brand: 'ACDelco', part: 'CF201', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/155934941973?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: 'WP10192', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/147300936982?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
note: 'Base cars take GM <b>23393247 / ACDelco CF201</b> per the 2020 manual table.' }
]
},
companion: 'Behind the glove box. GM\'s 2020 manual table splits this filter Base vs Uplevel — answer the question above, or use Not sure to see both. The 2017 start rests on WIX\'s own application split (24211 stops at 2016, WP10192 starts at 2017 for the V6). All these GM cabin numbers share one housing size; the variants differ in media.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Spark Plugs — 2014–2020 Chevrolet Impala (3.6L V6, new body — not Impala Limited)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '41-109',
rows: [
{ brand: 'ACDelco', part: '41-109', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00496LZIW?tag=redemptionm06-20' },
{ brand: 'NGK', part: '90117 (ILTR6E11) (6-pack)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/298316122938?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 6, iridium, gap 0.037–0.043 in. — preset, do not re-gap. GM <b>12622561 / ACDelco 41-109</b> in the 2014, 2015 and 2020 manual tables, unchanged across the run. NGK\'s own cross-reference maps 41-109 to its Laser Iridium <b>90117 / ILTR6E11</b>. ACDelco leads — it is the cheaper, faster-shipping verified option here. <b>Traps:</b> 41-115 is the 2.5L plug. No DENSO row: DENSO\'s own cross conflicts (ITV16 vs ITV20TT claims), so it is held.'
},
// Batch 365: Chevrolet Impala depth — built 2026-12-08.
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Impala', engine: '3.6L V6', y0: 2014, y1: 2020,
title: 'Engine Oil — 2014–2020 Chevrolet Impala (3.6L V6 LFX, new body — not Impala Limited)',
oemBrand: 'ACDelco spec', oemPart: 'SAE 5W-30 dexos1 — 6.0 qt (5.7 L) with filter',
rows: [
{ brand: 'ACDelco', part: 'dexos1 Full Synthetic 5W-30', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'dexos1 Full Synthetic 5W-30', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — verified in the Impala manuals at both ends of the run (2014 GMNA-5772216; 2020 GMNA-13688912): the 3.6L LFX takes <b>SAE 5W-30 oil meeting the dexos1 specification, 6.0 qt (5.7 L) with filter</b>. The 2014 book recommended ACDelco dexos1 Synthetic Blend; the 2020 book recommends <b>ACDelco dexos1 full synthetic</b> — the wording evolved, the spec and capacity did not. Below −29 °C (−20 °F), <b>SAE 0W-30</b> may be used. <b>Traps:</b> the 2.5L four takes 5W-20 at 5.0 qt (separate entry) — never fill a V6 car to the four-cylinder figure or grade — and the fleet Impala Limited is a different car. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Impala', engine: '2.5L 4-cyl', y0: 2014, y1: 2019,
title: 'Engine Oil — 2014–2019 Chevrolet Impala (2.5L 4-Cylinder LKW/LCV, new body — not Impala Limited)',
oemBrand: 'ACDelco spec', oemPart: 'SAE 5W-20 dexos1 — 5.0 qt (4.7 L) with filter',
rows: [
{ brand: 'ACDelco', part: 'dexos1 Full Synthetic 5W-20', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'dexos1 Full Synthetic 5W-20', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2014 manual\'s Engine Oil section states it plainly: <b>\"SAE 5W-20 is the best viscosity grade for the 2.5L L4 engine. SAE 0W-20 may be used as an alternative\"</b>, oil must meet <b>dexos1</b>, and the capacities table gives <b>5.0 qt (4.7 L) with filter</b>; GM\'s launch bulletin PI0915 and Bulletin 13-00-90-002 (0W-20 dexos1 approved for these cars) agree. Scoped 2014–2019 because <b>the 2.5L was dropped for 2020</b> — every 2020 Impala is a 3.6L. <b>Trap:</b> 5W-30 is the V6/eAssist grade, not this engine\'s. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Impala', engine: '2.4L eAssist', y0: 2014, y1: 2014,
title: 'Engine Oil — 2014 Chevrolet Impala Eco (2.4L eAssist LUK, new body — not Impala Limited)',
oemBrand: 'ACDelco spec', oemPart: 'SAE 5W-30 dexos1 — 5.0 qt (4.7 L) with filter',
rows: [
{ brand: 'ACDelco', part: 'dexos1 5W-30', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'dexos1 5W-30', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>2014 Eco cars only</b> — the one-year 2.4L eAssist mild hybrid. The 2014 manual (GMNA-5772216) groups it with the V6 on grade — <b>SAE 5W-30 dexos1</b> — but its capacities table gives the 2.4L its own fill: <b>5.0 qt (4.7 L) with filter</b> (GM bulletin PI0915 confirms the grade split). <b>Traps:</b> do not use the V6\'s 6.0 qt fill on this engine, and do not confuse this car with the Impala Limited — the Eco is the new body with a high-voltage battery that only trained technicians service. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Impala', engine: '3.6L V6', y0: 2014, y1: 2020,
title: 'Engine Coolant — 2014–2020 Chevrolet Impala (3.6L V6, DEX-COOL 50/50 — 9.9 qt)',
oemBrand: 'ACDelco spec', oemPart: 'DEX-COOL 50/50 with clean drinkable water — system capacity 9.9 qt (9.4 L)',
rows: [
{ brand: 'ACDelco', part: 'DEX-COOL coolant (50/50)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'DEX-COOL coolant (50/50)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — both the 2014 and 2020 manuals\' fluids tables specify a <b>50/50 mixture of clean, drinkable water and DEX-COOL coolant only</b>, and both capacities tables give the 3.6L cooling system at <b>9.9 qt (9.4 L)</b>. <b>Traps:</b> never mix green conventional coolant into DEX-COOL, and the 2.5L system is smaller (7.8 qt — separate entry). Capacity is the whole system, not a top-up amount. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Impala', engine: '2.5L 4-cyl', y0: 2014, y1: 2019,
title: 'Engine Coolant — 2014–2019 Chevrolet Impala (2.5L 4-Cylinder, DEX-COOL 50/50 — 7.8 qt)',
oemBrand: 'ACDelco spec', oemPart: 'DEX-COOL 50/50 with clean drinkable water — system capacity 7.8 qt (7.4 L)',
rows: [
{ brand: 'ACDelco', part: 'DEX-COOL coolant (50/50)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'DEX-COOL coolant (50/50)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the fluids tables specify <b>DEX-COOL only, 50/50 with clean drinkable water</b> for every engine in this car, and the 2014 capacities table gives the 2.5L cooling system at <b>7.8 qt (7.4 L)</b> (the figure is carried unchanged in the 2015 book; the 2.5L itself was dropped after 2019). <b>Trap:</b> the 3.6L system holds 9.9 qt and the one-year 2.4L eAssist 10.1 qt — do not carry either figure onto this engine. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Brake Fluid — 2014–2020 Chevrolet Impala (DOT 3)',
oemBrand: 'GM spec', oemPart: 'DOT 3 Hydraulic Brake Fluid (GM 19353126; 2014 book: GM 19299818)',
rows: [
{ brand: 'ACDelco', part: 'DOT 3 Brake Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'DOT 3 Brake Fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>DOT 3 hydraulic brake fluid</b> in both books: the 2014 manual lists it as <b>GM Part No. 19299818</b> and the 2020 manual as <b>GM Part No. 19353126</b> — the GM number was superseded mid-run, the DOT 3 spec never changed. <b>Trap:</b> DOT 5 silicone fluid is never compatible with this system, whatever a generic chart says. The 2014 severe-service schedule replaces brake fluid on its long-interval footnote — old, dark fluid is due regardless of miles. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Transmission Fluid — 2014–2020 Chevrolet Impala (DEXRON-VI ATF; No Capacity Printed)',
oemBrand: 'GM spec', oemPart: 'DEXRON-VI Automatic Transmission Fluid (capacity not printed in manual)',
rows: [
{ brand: 'ACDelco', part: 'DEXRON-VI ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'DEXRON-VI ATF', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Recommended Fluids tables of both the 2014 and 2020 manuals specify <b>DEXRON-VI Automatic Transmission Fluid</b> for this car\'s 6-speed automatic, and nothing else. <b>No ATF capacity is printed in either book\'s capacities table, so none is claimed here</b> — fill is by level procedure, not by a chart figure. <b>Trap:</b> DEXRON-III, CVT fluid and \"multi-vehicle\" ATFs that do not carry the DEXRON-VI license are not substitutes. No verified specific listing yet — grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Power Steering Fluid — 2014–2020 Chevrolet Impala (NONE: Electric EPS)',
oemBrand: 'GM spec', oemPart: 'No power steering fluid — electric power steering (EPS)',
rows: [
{ brand: 'GM spec', part: 'Power steering fluid (none — electric steering)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Power steering fluid (none — electric steering)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'There is <b>no power steering fluid to buy or top up</b> on this car: the 2020 manual states it directly — <b>\"The vehicle has electric power steering. It does not have power steering fluid. Regular maintenance is not required\"</b> — and no steering fluid appears in the 2014 fluids table either. There is no steering reservoir under the hood. <b>Trap:</b> listings selling power steering fluid \"for\" a 2014–2020 Impala are fitting the older hydraulic cars (and the Impala Limited era) — heavy steering on this Impala is an electrical diagnosis, never a fluid top-up. Grey rows are placeholders only — there is nothing to buy.'
},
{
partId: 'washer-fluid', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Windshield Washer Fluid — 2014–2020 Chevrolet Impala (Fill As Required)',
oemBrand: 'GM spec', oemPart: 'Automotive windshield washer fluid meeting regional freeze protection requirements',
rows: [
{ brand: 'GM spec', part: 'Washer fluid (fill as required)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Washer fluid (fill as required)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the fluids tables of both the 2014 and 2020 manuals specify <b>automotive windshield washer fluid that meets regional freeze protection requirements</b>; fill the reservoir until full. <b>No tank capacity is printed in any capacities table checked, so none is claimed.</b> The 2019 manual adds two cautions worth heeding: never put engine coolant in the washer reservoir, and avoid washer fluids with water-repellent coatings, which make the blades chatter. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Key Fob (RKE Transmitter) Battery — 2014–2020 Chevrolet Impala (CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2032 (3V lithium coin) or equivalent',
rows: [
{ brand: 'CR2032', part: 'CR2032 coin cell', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'CR2032', part: 'CR2032 coin cell', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the car\'s own books at both ends of the run: the 2014 and 2020 manuals\' RKE Battery Replacement procedures both specify a <b>CR2032 or equivalent</b>, fitted with the <b>positive side facing up</b> after extending the key blade and prying off the battery cover. The cell is not rechargeable and a swap does not unpair the transmitter. <b>Trap:</b> the fleet Impala Limited\'s transmitter procedure fits its CR2032 positive side DOWN — same cell, different car; follow this car\'s book. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Wheel Nuts — 2014–2020 Chevrolet Impala (Torque 110 lb-ft / 150 N·m)',
oemBrand: 'GM spec', oemPart: 'Wheel nut torque 110 lb-ft (150 N·m)',
rows: [
{ brand: 'GM (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the wheel nut torque is printed identically in the capacities tables of the 2014 and 2020 Impala manuals: <b>110 lb-ft (150 N·m)</b>, and an independent wheel-fitment source for the 2014-on Impala agrees at 150 N·m. <b>Do not confuse this car with the Traverse\'s 140 lb-ft figure.</b> The manuals do not print the nut\'s thread size or hex, so they are not claimed here — match the nuts on the car before ordering replacements. Tighten evenly in a crisscross sequence. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'A/C Refrigerant — 2014–2020 Chevrolet Impala (Type + Charge HELD, Label Governs)',
oemBrand: 'GM spec', oemPart: 'Refrigerant type and charge HELD — see the refrigerant label under the hood',
rows: [
{ brand: 'GM spec', part: 'A/C refrigerant (spec held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'A/C refrigerant (spec held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no refrigerant type or charge is printed for this car yet, on purpose:</b> both the 2014 and 2020 manuals say only <b>\"For the air conditioning system refrigerant type and charge amount, see the refrigerant label under the hood.\"</b> Retail charts name a refrigerant for this generation, but no GM primary source naming it for the Impala was retrieved this pass, and a wrong-refrigerant charge is an expensive mistake. <b>Read the label under YOUR car\'s hood before any A/C service</b> — it, not a chart, governs. A/C charging is weighed, licensed work. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Tires — 2014–2020 Chevrolet Impala (Size + Normal Pressure HELD, Door Label Governs)',
oemBrand: 'GM spec', oemPart: 'Tire size and cold pressure HELD — see the Tire and Loading Information label',
rows: [
{ brand: 'GM spec', part: 'Tire (size held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Tire (size held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no normal tire size or road pressure is printed here, on purpose:</b> the manuals defer both to the <b>Tire and Loading Information label on the driver\'s door frame</b>, and this Impala shipped on several wheel sizes across trims. What the 2020 manual DOES print: the <b>compact spare inflates to 420 kPa (60 psi)</b> cold, and cars on <b>P245/45R19 or P245/40R20</b> tires set <b>270 kPa (39 psi)</b> cold for sustained driving at 160 km/h (100 mph) or higher, returning to label pressure afterwards. <b>Read the size and cold pressure off YOUR car\'s label before ordering</b>, and match all four corners. No verified specific listing yet — grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2014,
title: 'Exterior Light Bulbs — 2014 Chevrolet Impala (Manual Chart, Base Headlamp)',
oemBrand: 'GM spec', oemPart: 'Back-Up 7440 · Deck Lid 194 · Front Park/Turn 7444NA · Sidemarker 194 · Headlamp (Base) HIR-2/9012 · License W5W LL · Stop/Tail/Turn 7443 LL',
rows: [
{ brand: 'GM spec', part: 'Exterior bulb set (see note for chart)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Exterior bulb set (see note for chart)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Chart entry — printed in the 2014 manual\'s Replacement Bulbs table (Vehicle Care p.10-35): <b>Back-Up Lamp 7440; Deck Lid Taillamp 194; Front Parking/Turn Signal Lamp 7444NA PLATINUM; Front Sidemarker Lamp 194; High/Low-Beam Headlamp (Base) HIR-2 (9012); License Plate Lamp W5W LL; Stoplamp/Taillamp/Turn Signal Lamp 7443 LL</b>. Scoped to 2014 only because that is the book the chart was read from — the 2019/2020 books print no chart (see the held entry). <b>Trap:</b> the chart\'s headlamp line is the BASE halogen assembly; uplevel HID cars are dealer-service assemblies, not a bulb swap. No verified specific listing yet — grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Chevrolet', model: 'Impala', y0: 2019, y1: 2020,
title: 'Exterior Light Bulbs — 2019–2020 Chevrolet Impala (No Chart in Manual; Numbers HELD)',
oemBrand: 'GM spec', oemPart: 'Bulb numbers HELD — manual refers to dealer; base halogen / uplevel HID / LED assemblies',
rows: [
{ brand: 'GM spec', part: 'Exterior bulb (numbers held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Exterior bulb (numbers held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — the 2019 and 2020 manuals print <b>no Replacement Bulbs chart</b>: their Bulb Replacement sections say <b>\"For the proper type of replacement bulbs… contact your dealer.\"</b> The 2020 book describes the hardware instead — <b>base cars: halogen high/low-beam assembly; uplevel cars: HID headlamps (dealer service, high voltage) and LED lamps (whole-assembly replacement)</b> — and warns never to swap incandescent bulbs for aftermarket LED replacements. So no trade size from a retail chart is printed here as verified for these years; the verified 2014 chart is its own entry and is NOT stretched forward. Match the bulb coming out, base and wattage, before ordering. Grey rows.'
},
{
partId: 'wiper-blades', make: 'Chevrolet', model: 'Impala', y0: 2019, y1: 2020,
title: 'Wiper Blades — 2019–2020 Chevrolet Impala (Driver 24 in / Passenger 19 in)',
oemBrand: 'GM (OEM)', oemPart: 'Driver 84589112 (60 cm / 24 in) · Passenger 84589113 (47.5 cm / 19 in)',
rows: [
{ brand: 'GM (OEM)', part: 'Wiper blade pair 24 in + 19 in', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Wiper blade pair 24 in + 19 in', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified in the Maintenance Replacement Parts tables of both books: sizes are constant — <b>driver 60 cm, passenger 47.5 cm</b> — but the GM numbers changed between them: the 2019 manual lists <b>Driver 23365874 (23.6 in) / Passenger 23365875 (18.7 in)</b>, and the 2020 manual lists <b>Driver 84589112 (24 in) / Passenger 84589113 (19 in)</b>. Either number pair is this car\'s blade set; the inch labels differ only by rounding. Scoped to 2019–2020, the two books actually read — earlier years are not claimed. The blades release from the J-hook arm ends per the manual procedure. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Car Battery (12V) — 2014–2020 Chevrolet Impala (Replacement Number HELD, Label Governs)',
oemBrand: 'GM spec', oemPart: '12V battery — replacement number HELD, see the original battery label',
rows: [
{ brand: 'GM spec', part: '12V battery (number held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '12V battery (number held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no battery group size or part number is printed here, on purpose:</b> both the 2014 and 2020 manuals defer it the same way — <b>\"Refer to the replacement number on the original battery label when a new standard 12-volt battery is needed.\"</b> Neither book prints a group size, so none is claimed from retail fitment charts. <b>Read the label on YOUR car\'s battery</b> (or match its group, CCA and terminal layout in hand) before ordering. <b>Trap:</b> the 2014 Eco\'s high-voltage eAssist battery is a separate, technician-only component — this entry is the 12V battery only. Grey rows.'
},
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Impala', engine: '2.5L 4-cyl', y0: 2014, y1: 2019,
title: 'Oil Filter — 2014–2019 Chevrolet Impala (2.5L 4-Cylinder, new body — not Impala Limited)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF64',
rows: [
{ brand: 'ACDelco', part: 'PF64', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B094YWQCNT?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'PF64', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on filter — <b>GM 12640445 / ACDelco PF64</b>, identical in the Maintenance Replacement Parts tables of the 2014 and 2019 Impala manuals. Scoped 2014–2019 with the 2.5L itself (dropped for 2020). <b>Traps:</b> PF63/PF63E is the 3.6L V6 filter (see the existing 3.6L entry) — the two engines do not share a filter — and the 2.4L eAssist takes the PF457G cartridge, a third design. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Impala', engine: '2.5L 4-cyl', y0: 2014, y1: 2019,
title: 'Engine Air Filter — 2014–2019 Chevrolet Impala (2.5L 4-Cylinder, new body — not Impala Limited)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3174C',
rows: [
{ brand: 'ACDelco', part: 'A3174C', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'A3174C', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter — <b>GM 20972654 / ACDelco A3174C</b>, identical in the 2014 and 2019 manual tables for the 2.5L. <b>Traps:</b> A3176C is the 3.6L V6 filter (existing entry) and A2962C belongs to the Impala Limited — neither fits this car, and the existing 3.6L entry already warns the same way from the other side. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Impala', engine: '2.5L 4-cyl', y0: 2014, y1: 2019,
title: 'Spark Plugs — 2014–2019 Chevrolet Impala (2.5L 4-Cylinder, new body — not Impala Limited)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '41-115',
rows: [
{ brand: 'ACDelco', part: '41-115', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: '41-115', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 4, iridium — <b>GM 12627160 / ACDelco 41-115</b>, identical in the 2014 and 2019 manual tables, with the 2014 engine-spec table giving the 2.5L gap at <b>0.037–0.043 in</b> (preset — re-gapping is not recommended and can damage the plug, per the manuals). <b>Trap:</b> 41-109 is the 3.6L V6 plug (existing entry) — the two engines do not share plugs. No verified specific listing yet — grey rows.'
},
// Batch 598: Chevrolet Impala 2014-2020 depth — built 2026-12-10.
{
partId: 'front-brake-pads', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Front Brake Pads — 2014–2020 Chevrolet Impala (New Body, FMSI D1421 — Not Impala Limited)',
oemBrand: 'Wagner', oemPart: 'OEX1421 (ceramic, hardware and shims) / QC1421 (ceramic) — FMSI 8536-D1421',
rows: [
{ brand: 'Wagner', part: 'OEX1421', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Wagner', part: 'OEX1421', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV/Wagner manufacturer catalog lists <b>Impala 2014–2019 front, plus 2020 FWD 3.6L front</b>, qty 1 set, for both OEX1421 and QC1421; FMSI steel <b>D1421</b>, lining 8536. OEX includes mounting hardware and shims, so it is listed first; QC includes shims. <b>Impala Limited trap:</b> the 2014–2016 Limited is the old body and is not this application. Photograph pad shape and confirm caliper/RPO before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Front Brake Rotors — 2014–2020 Chevrolet Impala (321.0 mm Vented, New Body)',
oemBrand: 'Wagner', oemPart: 'BD180356E — 321.0 mm OD, 30.0 mm nominal, 27.0 mm discard',
rows: [
{ brand: 'Wagner', part: 'BD180356E', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Wagner', part: 'BD180356E', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV/Wagner lists <b>BD180356E, Impala 2014–2020 front, qty 2</b>: cast iron, vented, rust-resistant coating, <b>321.0 mm / 12.638 in OD, 30.0 mm nominal, 27.0 mm discard</b>, 67.5 mm center hole, 5 studs, 120.0 mm bolt circle. Measure your rotor before ordering and do not use old-body Impala Limited brakes. Replace in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-shock-absorber', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Rear Shock Absorbers — 2014–2020 Chevrolet Impala (Left and Right Differ)',
oemBrand: 'Monroe', oemPart: '15647L rear left / 15647R rear right',
rows: [
{ brand: 'Monroe', part: '15647L / 15647R', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Monroe', part: '15647L / 15647R', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Monroe', part: '15647L (each — rear driver side only)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fshock-absorber%2Fmonroe%2Fts15647l' },
{ brand: 'Monroe', part: '15647R (each — rear passenger side only)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fshock-absorber%2Fmonroe%2Fts15647r' }
],
companion: 'DRiV/Monroe lists <b>15647L rear left and 15647R rear right, Impala 2014–2020</b>, qty 1 each, gas charged, 22.21 in extended, 14.25 in compressed, 7.95 in travel, dust shield. Sides are separate numbers — do not order two of one side. Not the old-body Impala Limited rear strut assembly. Inspect mounts and hardware. No verified specific listing yet — grey rows.'
},
{
partId: 'wheel-hub-assembly', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2017,
title: 'Wheel Hub Assembly — 2014–2017 Chevrolet Impala (Front or Rear, 5x120)',
oemBrand: 'MOOG', oemPart: '513288 — 30 spline, 5 studs, 120.0 mm bolt circle',
rows: [
{ brand: 'MOOG', part: '513288', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MOOG', part: '513288', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MOOG', part: '513288', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fwheel-hub%2Fmoog%2Fmo513288' }
],
companion: 'DRiV/MOOG lists <b>513288 for Impala 2014–2017 front qty 2 and rear qty 2</b>: 30 splines, 156.9 mm flange, 66.8 mm wheel pilot, 5 studs, 120.0 mm bolt circle, ABS sensor not included. <b>Year gap disclosed:</b> the retrieved manufacturer table does not show 2018–2019, so this entry is not stretched. Old-body Limited hubs differ. No verified specific listing yet — grey rows.'
},
{
partId: 'wheel-hub-assembly', make: 'Chevrolet', model: 'Impala', engine: '3.6L V6', y0: 2020, y1: 2020,
title: 'Wheel Hub Assembly — 2020 Chevrolet Impala 3.6L V6 (Front or Rear, 5x120)',
oemBrand: 'MOOG', oemPart: '513288 — 30 spline, 5 studs, 120.0 mm bolt circle',
rows: [
{ brand: 'MOOG', part: '513288', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MOOG', part: '513288', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MOOG', part: '513288', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fwheel-hub%2Fmoog%2Fmo513288' }
],
companion: 'DRiV/MOOG separately lists <b>513288 for 2020 Impala 3.6L front and rear</b>, qty 2 each, ABS sensor not included. This is a separate entry because the manufacturer table retrieved omits 2018–2019; do not assume those years from this line. Confirm spline/pilot and encoder arrangement. No verified specific listing yet — grey rows.'
},
{
partId: 'control-arm', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Rear Right Upper Control Arm — 2014–2020 Chevrolet Impala (New Body)',
oemBrand: 'MOOG', oemPart: 'RK643109 — rear right upper',
rows: [
{ brand: 'MOOG', part: 'RK643109', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MOOG', part: 'RK643109', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MOOG', part: 'RK643109', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fcontrol-arm%2Fmoog%2Fmork643109' }
],
companion: 'DRiV/MOOG lists <b>RK643109, Impala 2014–2020, rear right upper, qty 1</b>. <b>Left side held:</b> a left counterpart was not verified in this pass, so no left number is guessed. Alignment check after replacement; inspect bushings and one-time hardware by service data. Not Impala Limited. No verified specific listing yet — grey rows.'
},
{
partId: 'timing-cover-gasket', make: 'Chevrolet', model: 'Impala', engine: '3.6L V6', y0: 2014, y1: 2020,
title: 'Timing Cover Gasket Set — 2014–2020 Chevrolet Impala 3.6L V6',
oemBrand: 'FEL-PRO', oemPart: 'TCS 46108',
rows: [
{ brand: 'FEL-PRO', part: 'TCS 46108', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FEL-PRO', part: 'TCS 46108', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV/FEL-PRO lists <b>TCS 46108, Impala 2012–2020, 3.6L V6</b>, scoped here to the new-body 2014–2020 car; Impala Limited is listed separately by DRiV because the engine family overlaps, but chassis/body parts do not interchange. Confirm set contents, crank seal/O-rings and one-time hardware before teardown. No verified specific listing yet — grey rows.'
},
{
partId: 'intake-manifold-gasket', make: 'Chevrolet', model: 'Impala', engine: '3.6L V6', y0: 2014, y1: 2020,
title: 'Upper Intake Plenum Gasket Set — 2014–2020 Chevrolet Impala 3.6L V6',
oemBrand: 'FEL-PRO', oemPart: 'MS 97241 — upper plenum',
rows: [
{ brand: 'FEL-PRO', part: 'MS 97241', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FEL-PRO', part: 'MS 97241', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Fel-Pro', part: 'MS 97241 (upper plenum set)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fintake-manifold-gasket%2Ffelpro%2Ffpms97241' }
],
companion: 'DRiV/FEL-PRO lists <b>MS 97241, Impala 2012–2020, fuel injection plenum gasket set, upper, 3.6L V6</b>. This is the <b>upper plenum</b> set; lower intake gaskets are not claimed included. Limited is a separate DRiV line. Inspect PCV and disturbed seals. No verified specific listing yet — grey rows.'
},
{
partId: 'pump-mounting-gasket', make: 'Chevrolet', model: 'Impala', engine: '3.6L V6', y0: 2014, y1: 2020,
title: 'Water Pump Mounting Gasket — 2014–2020 Chevrolet Impala 3.6L V6',
oemBrand: 'FEL-PRO', oemPart: '35859',
rows: [
{ brand: 'FEL-PRO', part: '35859', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FEL-PRO', part: '35859', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Fel-Pro', part: '35859 (each — water pump gasket alone; many pumps include a gasket, check your pump kit first)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fwater-pump-gasket%2Ffelpro%2Ffp35859' }
],
companion: 'DRiV/FEL-PRO lists <b>35859, Impala 2012–2020, engine water pump gasket, 3.6L V6</b>, qty 1. Gasket only — the water pump itself and thermostat/housing material hunt remain held. Use DEX-COOL 50/50 and follow GM fill/bleed procedure. No verified specific listing yet — grey rows.'
},
{
partId: 'valve-cover-gasket', make: 'Chevrolet', model: 'Impala', engine: '2.5L 4-cyl', y0: 2016, y1: 2019,
title: 'Valve Cover Gasket Set — 2016–2019 Chevrolet Impala 2.5L 4-Cylinder',
oemBrand: 'FEL-PRO', oemPart: 'VS 50961 R-1',
rows: [
{ brand: 'FEL-PRO', part: 'VS 50961 R-1', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FEL-PRO', part: 'VS 50961 R-1', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV/FEL-PRO lists <b>VS 50961 R-1, Impala 2016–2019, 2.5L</b>, qty 1. <b>2014–2015 not claimed</b> because the manufacturer line retrieved starts in 2016. Confirm plug-tube seals/grommets included and inspect the cover/PCV system. No verified specific listing yet — grey rows.'
},
{
partId: 'valve-cover-gasket', make: 'Chevrolet', model: 'Impala', engine: '2.4L eAssist', y0: 2014, y1: 2014,
title: 'Valve Cover Gasket Set — 2014 Chevrolet Impala Eco 2.4L eAssist',
oemBrand: 'FEL-PRO', oemPart: 'VS 50778 R',
rows: [
{ brand: 'FEL-PRO', part: 'VS 50778 R', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FEL-PRO', part: 'VS 50778 R', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Fel-Pro', part: 'VS 50778 R (set — 2014 Impala Eco 2.4L eAssist only)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fvalve-cover-gasket%2Ffelpro%2Ffpvs50778r' }
],
companion: 'DRiV/FEL-PRO lists <b>VS 50778 R, Impala 2014 only, 2.4L</b>, one-piece rubber set. This is the one-year new-body Eco/eAssist, not the 2.5L and not the old-body Limited. High-voltage precautions apply around eAssist components. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2015,
title: 'Wiper Blades — 2014–2015 Chevrolet Impala (60 cm Driver / 47.5 cm Passenger)',
oemBrand: 'GM (OEM)', oemPart: 'Driver 92231676 (60 cm / 23.6 in) · Passenger 22846938 (47.5 cm / 18.7 in)',
rows: [
{ brand: 'GM', part: '92231676 / 22846938', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM', part: '92231676 / 22846938', price: '—', where: 'eBay', nolisting: true },
],
companion: 'GM new-body Impala manuals <b>2014 GMNA-5772216 and 2015 GMNA-7576026</b> both print these numbers and lengths. <b>Trap:</b> some manual websites mislabel these books as Impala Limited; the Limited book is GMNA-6885190, a different manual/car. Later GM numbers changed (existing 2019–2020 entry), so scope stays 2014–2015. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Impala', engine: '2.4L eAssist', y0: 2014, y1: 2014,
title: 'Engine Coolant — 2014 Chevrolet Impala Eco 2.4L eAssist (DEX-COOL 50/50, 10.1 qt)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL 50/50 with clean drinkable water — 9.6 L (10.1 qt)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL 50/50', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL 50/50', price: '—', where: 'eBay', nolisting: true },
],
companion: '2014 GM manual GMNA-5772216: <b>2.4L cooling system 9.6 L / 10.1 qt</b> and 50/50 clean drinkable water and DEX-COOL. Distinct from 2.5L 7.8 qt and 3.6L 9.9 qt already in the catalog. Follow the specific fill procedure; never open hot. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-specs', make: 'Chevrolet', model: 'Impala', engine: '3.6L V6', y0: 2014, y1: 2020,
title: 'Engine Specifications — 2014–2020 Chevrolet Impala 3.6L V6 (VIN 3)',
oemBrand: 'GM spec', oemPart: '3.6L V6, VIN code 3, automatic, plug gap 0.037–0.043 in; oil 6.0 qt, coolant 9.9 qt, fuel 18.5 gal',
rows: [
{ brand: 'GM spec', part: 'Engine specifications (3.6L VIN 3)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine specifications (3.6L VIN 3)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2014 GM manual lists <b>3.6L VIN 3, automatic, gap 0.037–0.043 in, oil 5.7 L/6.0 qt, coolant 9.4 L/9.9 qt, tank 70.0 L/18.5 gal</b>; 2020 GM manual GMNA-13688912 names <b>3.6L V6 LFX, VIN 3, gap 0.95–1.10 mm (0.037–0.043 in)</b> with the same capacities. Plug gaps are preset in the 2020 book; re-gapping is not recommended. OCR copies showing 0.09 mm are errors. No verified specific listing — grey rows.'
},
{
partId: 'engine-specs', make: 'Chevrolet', model: 'Impala', engine: '2.5L 4-cyl', y0: 2014, y1: 2014,
title: 'Engine Specifications — 2014 Chevrolet Impala 2.5L 4-Cylinder (VIN L)',
oemBrand: 'GM spec', oemPart: '2.5L L4, VIN code L, automatic, plug gap 0.037–0.043 in; oil 5.0 qt, coolant 7.8 qt, fuel 18.5 gal',
rows: [
{ brand: 'GM spec', part: 'Engine specifications (2.5L VIN L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine specifications (2.5L VIN L)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Scoped to the book read: 2014 GM manual GMNA-5772216 lists <b>2.5L VIN L, automatic, gap 0.037–0.043 in, oil 4.7 L/5.0 qt, coolant 7.4 L/7.8 qt, tank 70.0 L/18.5 gal</b>. Not extended through 2019 without each later engine-code table, because 2.5L designations changed during the run. No verified specific listing — grey rows.'
},
{
partId: 'engine-specs', make: 'Chevrolet', model: 'Impala', engine: '2.4L eAssist', y0: 2014, y1: 2014,
title: 'Engine Specifications — 2014 Chevrolet Impala Eco 2.4L eAssist (VIN R)',
oemBrand: 'GM spec', oemPart: '2.4L L4, VIN code R, automatic, plug gap 0.75–0.90 mm (0.030–0.035 in); oil 5.0 qt, coolant 10.1 qt, fuel 15.8 gal',
rows: [
{ brand: 'GM spec', part: 'Engine specifications (2.4L VIN R)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine specifications (2.4L VIN R)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2014 GM manual GMNA-5772216 lists <b>2.4L VIN R, automatic, gap 0.75–0.90 mm (0.030–0.035 in), oil 4.7 L/5.0 qt, coolant 9.6 L/10.1 qt, smaller 60.0 L/15.8 gal tank</b>. One-year Eco; do not use 2.5L plug gap or tank capacity. High-voltage system service is trained-technician work. No verified specific listing — grey rows.'
},
{
partId: 'fuel', make: 'Chevrolet', model: 'Impala', engine: '3.6L V6', y0: 2020, y1: 2020,
title: 'Fuel — 2020 Chevrolet Impala 3.6L V6 (87 AKI; E85 Only With Yellow Cap/Sticker)',
oemBrand: 'GM spec', oemPart: 'Regular unleaded ASTM D4814, 87 (R+M)/2 or higher; E85 only if yellow cap/sticker; tank 70.0 L (18.5 gal)',
rows: [
{ brand: 'GM spec', part: 'Fuel (87 AKI; E85 by cap)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel (87 AKI; E85 by cap)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2020 GM manual: <b>87 or higher</b>, TOP TIER recommended. <b>FlexFuel trap:</b> E85 may be used only with a <b>yellow fuel cap or yellow sticker</b>; without it, do not exceed 15% ethanol. E85 must meet ASTM D5798/CAN-CGSB-3.512 and is unsuitable below -18 C (0 F). Tank <b>70.0 L/18.5 gal</b>. No verified specific listing — grey rows.'
},
{
partId: 'chassis-lubrication', make: 'Chevrolet', model: 'Impala', y0: 2019, y1: 2019,
title: 'Latch, Hinge and Weatherstrip Lubricants — 2019 Chevrolet Impala',
oemBrand: 'GM spec', oemPart: 'Hood latch GM 89021668 or NLGI #2 LB/GC-LB; hinges/locks GM 12346241; weatherstrip GM 3634770',
rows: [
{ brand: 'GM spec', part: 'GM 89021668 / 12346241 / 3634770', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'GM 89021668 / 12346241 / 3634770', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 GM manual GMNA-12146115, Service and Maintenance 309: <b>Lubriplate aerosol GM 89021668 or NLGI #2 Category LB/GC-LB</b> for hood latch/pivots; <b>Superlube GM 12346241</b> for key locks and hood/door hinges; <b>weatherstrip lubricant GM 3634770</b> or equivalent. This is not suspension/CV grease by assumption. No verified specific listing yet — grey rows.'
},
{
partId: 'spare-tire', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Compact Spare Tire — 2014–2020 Chevrolet Impala, If Equipped (60 psi, Temporary)',
oemBrand: 'GM spec', oemPart: 'Compact spare cold pressure 420 kPa (60 psi); temporary use, 80 km/h (50 mph) recommended limit',
rows: [
{ brand: 'GM spec', part: 'Compact spare (60 psi)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Compact spare (60 psi)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'GM manuals at both ends: 2014 book says compact spare <b>420 kPa (60 psi), temporary only, recommended speed limit 80 km/h (50 mph)</b>; 2020 book repeats <b>420 kPa (60 psi) cold, if equipped</b> and TPMS excludes the spare. Tire size/equipment are not guessed — look in your trunk and read the door label. No verified specific listing yet — grey rows.'
},
{
partId: 'fuses-relays', make: 'Chevrolet', model: 'Impala', y0: 2017, y1: 2017,
title: 'Fuses & Relays — 2017 Chevrolet Impala (Engine + Instrument Panel Blocks)',
oemBrand: 'GM spec', oemPart: 'Replace with identical size and rating; engine block driver side near battery plus instrument panel block',
rows: [
{ brand: 'GM spec', part: 'Fuses (identical size/rating)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuses (identical size/rating)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 GM manual GMNA-9921197 pp.278-281: check the silver band, replace a bad fuse with the <b>identical size and rating</b>; same-amperage borrowing is temporary only. <b>Engine compartment block is on the driver side near the battery</b>, with a separate instrument panel block. Form factor/amperage by your cover and fuse photo — no generic kit claimed. Not the old-body Limited blocks. No verified specific listing yet — grey rows.'
},
// Batch 2964: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'engine-assembly', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Engine Assembly (Complete / Long Block) \u2014 2014-2020 Chevrolet Impala',
oemBrand: 'GM (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GM source read in this build (2027-01-01 engine/transmission assembly stocking, batches 2962-2966). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This pick is the new-body Impala 3.6L V6 LFX - NOT the fleet Impala Limited, a different car with different numbers - per this catalog\'s verified entries: SAE 5W-30 dexos1, 6.0 qt with filter, plugs ACDelco 41-109 set of 6, gap 0.037-0.043 in. Trap carried from the catalog: 41-115 is the 2.5L plug. Order by the VIN and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2964: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'transmission-assembly', make: 'Chevrolet', model: 'Impala', y0: 2014, y1: 2020,
title: 'Transmission Assembly (Complete) \u2014 2014-2020 Chevrolet Impala',
oemBrand: 'GM (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GM source read in this build (2027-01-01 engine/transmission assembly stocking, batches 2962-2966). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this car actually takes, per this catalog\'s verified entries: a 6-speed automatic on DEXRON-VI Automatic Transmission Fluid, with no ATF capacity printed in either manual in scope - fill is by level procedure, not a chart figure. Trap carried from the catalog: DEXRON-III and CVT fluid do not apply. Order by VIN; TCM programming / adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [655,656,657,658,659,4730,4731,4732,4733,4734,4735,4736,4737,4738,4739,4740,4741,4742,4743,4744,4745,4746,4747,4748,4749,9303,9304,9305,9306,9307,9308,9309,9310,9311,9312,9313,9314,9315,9316,9317,9318,9319,9320,9321,9322,54805,54806]);
