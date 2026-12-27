RPF_REGISTER("g|319", [
{
partId: 'spark-plugs', make: 'Toyota', model: 'Prius', submodel: 'Prius', motor: 'Hybrid', y0: 2016, y1: 2022,
title: 'Spark Plugs — 2016–2022 Toyota Prius (1.8L Hybrid)',
oemBrand: 'Toyota (OEM)', oemPart: '90919-01298',
rows: [
{ brand: 'DENSO', part: 'FC16HR-C9', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'DENSO', part: 'FC16HR-C9', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Toyota (OEM)', part: '90919-01298', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which model years?',
helpText: 'One Toyota number (<b>90919-01298</b>) covers the whole run, but Toyota\'s FMPC spark-plug chart changes the DENSO type mid-run: <b>FC16HR-C9</b> for 2016–2018, <b>FC16HR-CY9</b> from 2018. Either DENSO type is the same Toyota plug in a DENSO box.',
options: [
{ label: '2016–2018', useEntry: true },
{ label: '2019–2022 (and late 2018)', oemBrand: 'Toyota (OEM)', oemPart: '90919-01298',
rows: [
{ brand: 'DENSO', part: 'FC16HR-CY9', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'DENSO', part: 'FC16HR-CY9', price: '—', where: 'eBay', nolisting: true }
],
note: 'Later cars take <b>DENSO FC16HR-CY9</b> under the same Toyota number 90919-01298. No verified listing yet — grey rows.' }
]
},
companion: 'Set of 4, iridium, gap 0.8–0.9 mm — do not re-gap. <b>Trap:</b> 90919-01289 / FC16HR-Q8 is the 2023+ Prius (2.0L) plug, not this car. No verified listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Toyota', model: 'Prius', submodel: 'Prius Prime', motor: 'Plug-In Hybrid', y0: 2017, y1: 2022,
title: 'Spark Plugs — 2017–2022 Toyota Prius Prime (1.8L Plug-In Hybrid)',
oemBrand: 'Toyota (OEM)', oemPart: '90919-01298',
rows: [
{ brand: 'DENSO', part: 'FC16HR-C9', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'DENSO', part: 'FC16HR-C9', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Toyota (OEM)', part: '90919-01298', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which model year is your Prius Prime?',
helpText: 'The Prime\'s own owner\'s manuals split the plug by year: the <b>2017</b> manual names <b>DENSO FC16HR-C9</b>, the <b>2018 and 2019</b> manuals name <b>DENSO FC16HR-CY9</b>. Both are the same Toyota number (90919-01298) in a DENSO box.',
options: [
{ label: '2017', useEntry: true },
{ label: '2018–2022', oemBrand: 'Toyota (OEM)', oemPart: '90919-01298',
rows: [
{ brand: 'DENSO', part: 'FC16HR-CY9', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'DENSO', part: 'FC16HR-CY9', price: '—', where: 'eBay', nolisting: true }
],
note: '2018–2022 cars take <b>DENSO FC16HR-CY9</b> under the same Toyota number 90919-01298, per the Prime owner\'s manuals. No verified listing yet — grey rows.' }
]
},
companion: 'Set of 4, iridium, gap 0.035 in (0.9 mm) per the Prime manuals — do not re-gap. Because the Prime\'s engine runs less than a liftback\'s, plugs often outlast the schedule — check condition before replacing on time alone. No verified listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Toyota', model: 'Corolla', motor: 'Hybrid', engine: '1.8L Hybrid', y0: 2020, y1: 2025,
title: 'Spark Plugs — 2020–2025 Toyota Corolla Hybrid (1.8L Hybrid)',
oemBrand: 'Toyota (OEM)', oemPart: '90919-01298',
rows: [
{ brand: 'DENSO', part: 'FC16HR-CY9', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'DENSO', part: 'FC16HR-CY9', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Toyota (OEM)', part: '90919-01298', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 4, iridium — the Corolla Hybrid owner\'s manual (OM12K81U) specifies <b>DENSO FC16HR-CY9</b> by name for the 2ZR-FXE, gap <b>0.035 in. (0.9 mm)</b>, do not adjust; Toyota\'s parts catalog pairs it with <b>90919-01298</b> for this car — the same Toyota number as the Gen4 Prius in this catalog, whose later cars take this same CY9 type. Replace at 120,000 miles. <b>Traps:</b> the gas 1.8L\'s FC16HR-Q8 / 90919-01289 and the 2.0L\'s FC20HR-Q8 / 90919-01297 are different plugs. No verified listing yet — grey rows.'
}
], [1835,1851,1888]);
RPF_REGISTER("g|380", [
{
partId: 'oil-filter', make: 'Mazda', model: 'CX-50', engine: '2.5L', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Mazda CX-50 (2.5L Non-Turbo)',
oemBrand: 'Mazda (OEM)', oemPart: 'PE01-14-302B',
rows: [
{ brand: 'Mazda (OEM)', part: 'PE01-14-302B', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mazda (OEM)', part: 'PE01-14-302B', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on filter — WIX manufacturer catalog data for the 2025 CX-50 2.5L (VIN M) lists OE number <b>PE01-14-302B</b>, the current step of the PE01-14-302 chain; PE01-14-302A / 1WPE-14-302 (the 2023–2024 entry) are its superseded predecessors. <b>Traps:</b> the 2025 Hybrid takes CWA1-14-302, and the 2.5T filter number is held unverified — neither is this filter. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Mazda', model: 'CX-5', engine: '2.5L', y0: 2023, y1: 2025,
title: 'Oil Filter — 2023–2025 Mazda CX-5 (2.5L Non-Turbo)',
oemBrand: 'Mazda (OEM)', oemPart: 'PE01-14-302B',
rows: [
{ brand: 'Mazda (OEM)', part: 'PE01-14-302B', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mazda (OEM)', part: 'PE01-14-302B', price: '—', where: 'eBay', nolisting: true },
{ brand: 'WIX', part: '57002', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'W 6018', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on filter — the current step of the PE01-14-302 chain is <b>PE01-14-302B</b> (WIX maker-catalog data names PE01-14-302B as the OE number for this 2.5L engine family\'s current cars; the 2017–2022 entry above carries its predecessor PE01-14-302A, which it supersedes). WIX 57002 is the SkyActiv-spec cross. <b>Trap:</b> the 2.5T takes PY8W-14-302 — different filter. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Mazda', model: 'CX-50', motor: 'Gas', engine: '2.5L', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Mazda CX-50 2.5L (PE01-14-302B — Carried From the Verified 2025 WIX Catalog Line, Disclosed)',
oemBrand: 'Mazda (OEM)', oemPart: 'PE01-14-302B',
rows: [
{ brand: 'Mazda (OEM)', part: 'PE01-14-302B', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mazda (OEM)', part: 'PE01-14-302B', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spin-on filter — <b>WIX manufacturer catalog data lists OE number PE01-14-302B for the CX-50 2.5L</b>, the current step of the PE01-14-302 chain (PE01-14-302A / 1WPE-14-302 are its superseded predecessors on the 2023-2024 cars), verified for the 2025 car in this catalog and carried to 2026 with the carry disclosed: the 2.5L powertrain is unchanged for 2026 in Mazda\'s own release, and the owner book prints no filter number for any year. Confirm by VIN before ordering. <b>Traps:</b> the Hybrid takes CWA1-14-302 (Toyota-pattern — see its entry) and the 2.5 Turbo filter number is held unverified — neither is this filter. No verified specific listing yet — grey rows.'
}
], [2222,2811,16694]);
RPF_REGISTER("g|519", [
{
partId: 'coolant-antifreeze', make: 'Nissan', model: 'Ariya', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Coolant — 2023–2025 Nissan Ariya (Nissan Long Life Blue, pre-diluted — TWO circuits: powertrain 3.8 L 2WD / 5.8 L AWD + battery 2.9 L)',
oemBrand: 'Nissan spec', oemPart: 'Genuine Nissan Long Life Antifreeze/Coolant (blue), pre-diluted',
rows: [
{ brand: 'Nissan spec', part: 'Nissan Long Life Coolant (blue), pre-diluted', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Nissan Long Life Coolant (blue), pre-diluted', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Owner\'s Manual\'s Recommended fluids table names \' <b>Pre-diluted Genuine NISSAN Long Life Antifreeze/Coolant (blue) or equivalent</b>\' — it comes pre-mixed 50/50 (freeze protection to -34°F / -37°C), so do NOT add water and do NOT buy a concentrate expecting to dilute it. This car has <b>TWO coolant circuits</b>: the electric-powertrain loop holds <b>3.8 L (4 qt) on 2WD cars and 5.8 L (6-1/8 qt) on e-4ORCE AWD cars</b>, and the separate Li-ion battery loop holds <b>2.9 L (3-1/8 qt)</b> — both fill from the same blue jug. Nissan\'s stated reason for insisting on the genuine coolant: avoiding aluminium corrosion inside the cooling system from non-genuine coolant. <b>Traps:</b> the older Nissan GREEN long-life coolant is a different product — color-match to BLUE only; and a single-circuit top-up mindset underfills an AWD car by two litres. No bottle part number is printed — none was verified from a Nissan source for this car this pass. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Nissan', model: 'Leaf', motor: 'Electric', y0: 2018, y1: 2025,
title: 'Coolant — 2018–2025 Nissan Leaf (ZE1) (Nissan Long Life Blue, pre-diluted — 5.3 L with reservoir)',
oemBrand: 'Nissan spec', oemPart: 'Genuine Nissan Long Life Antifreeze/Coolant (blue), pre-diluted',
rows: [
{ brand: 'Nissan spec', part: 'Nissan Long Life Coolant (blue), pre-diluted', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Nissan Long Life Coolant (blue), pre-diluted', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the ZE1 Owner\'s Manual\'s Recommended fluids table: cooling system coolant, with reservoir, <b>5.3 L (5-5/8 qt)</b> — \' <b>Pre-diluted Genuine NISSAN Long Life Antifreeze/Coolant (blue) or equivalent</b>\' (the reservoir alone accounts for 0.5 L of that). It comes pre-mixed, so do NOT add water and do NOT substitute a concentrate without diluting it to the same 50/50. On this car the coolant loop serves the motor, inverter/charger and cabin heater — there is no engine, but there IS a real cooling system with a real service life, and the ZE1\'s air-cooled traction battery is NOT part of it (no battery coolant circuit on the Leaf, unlike the Ariya in this catalog). <b>Traps:</b> the older Nissan GREEN long-life coolant is a different product — match BLUE; and do not borrow the ZE0 (2011–2017) Leaf\'s coolant capacity — this 5.3 L figure is from the ZE1\'s own manual. No bottle part number is printed — none was verified from a Nissan primary source this pass. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Nissan', model: 'Sentra', engine: '1.8L', y0: 2019, y1: 2019,
title: 'Coolant / Antifreeze — 2019 Nissan Sentra 1.8L (Nissan Long Life BLUE, 6.6 L)',
oemBrand: 'Nissan (OEM)', oemPart: 'Genuine NISSAN Long Life Antifreeze/Coolant (blue), pre-diluted',
rows: [
{ brand: 'Nissan (OEM)', part: 'Long Life Antifreeze/Coolant BLUE (pre-diluted)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Long Life Antifreeze/Coolant BLUE (pre-diluted)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry scoped to <b>2019</b> — the 2019 Sentra manual specifies <b>pre-diluted Genuine Nissan Long Life Antifreeze/Coolant (blue) or equivalent</b>, capacity with reservoir <b>6.6 L (1-3/4 gal)</b> for the 1.8L MRA8DE. <b>Trap:</b> the 1.6L turbo in the same table takes 8.5–8.7 L — do not use the turbo figure on a 1.8L car, and never mix the blue coolant with Nissan green. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Coolant / Antifreeze — Infiniti Q50 (Nissan Long Life Blue — 2.0t EXCEPTION inside)',
oemBrand: 'Nissan (OEM)', oemPart: 'Genuine Nissan Long Life Antifreeze/Coolant (blue, pre-diluted)',
rows: [
{ brand: 'Nissan (OEM)', part: 'Long Life Coolant (blue)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Long Life Coolant (blue)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which engine does your Q50 have?',
helpText: 'The 2.0t is the exception — its manual specifies a different coolant entirely. Capacities also split by engine and, on the VR30, by grade.',
options: [
{ label: '3.7L / 3.5L Hybrid — Nissan Blue, 11-1/2 qt (hybrid inverter +2-1/2 qt)', useEntry: true },
{ label: '3.0t VR30 — Nissan Blue, 9-1/4 qt (Sport 10-7/8 qt) + intercooler 3-3/8 qt', oemBrand: 'Nissan (OEM)', oemPart: 'Genuine Nissan Long Life Coolant (blue) — VR30',
rows: [
{ brand: 'Nissan (OEM)', part: 'Long Life Coolant (blue)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Long Life Coolant (blue)', price: '—', where: 'eBay', nolisting: true }
],
note: 'VR30 per the 2017 manual: engine <b>9-1/4 qt standard/premium, 10-7/8 qt Sport grade</b>, plus a separate <b>intercooler circuit 3-3/8 qt</b> — same Nissan Blue coolant.' },
{ label: '2.0t ONLY — BASF Glysantin G48, 9-1/2 qt (NOT Nissan Blue)', oemBrand: 'Nissan (OEM)', oemPart: 'BASF Glysantin G48 or equivalent (2.0t only)',
rows: [
{ brand: 'Nissan (OEM)', part: 'Glysantin G48 (2.0t)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Glysantin G48 (2.0t)', price: '—', where: 'eBay', nolisting: true }
],
note: '<b>Exception:</b> the 2017 manual specifies <b>BASF Glysantin G48</b> for the Mercedes-sourced 2.0t — do not fill this engine with Nissan Blue on assumption.' }
]
},
companion: 'The Q50 manuals specify <b>pre-diluted Genuine Nissan Long Life Antifreeze/Coolant (blue)</b> for every engine except the 2.0t (see options). The Nissan bottle number 999MP-L25500P is <b>HELD</b> — it was not seen on a primary page in this pass, so it is not printed as verified. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Infiniti', model: 'Q60', engine: '3.0L V6 (VR30DDTT)', y0: 2017, y1: 2022,
title: 'Coolant / Antifreeze — 2017–2022 Infiniti Q60 (3.0L V6 VR30DDTT — Nissan Long Life Blue)',
oemBrand: 'Nissan (OEM)', oemPart: 'Genuine Nissan Long Life Antifreeze/Coolant (blue, pre-diluted)',
rows: [
{ brand: 'Nissan (OEM)', part: 'Long Life Coolant (blue)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Long Life Coolant (blue)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Q60 Owner\'s Manual (p.10-2) specifies <b>pre-diluted Genuine Nissan Long Life Antifreeze/Coolant (blue)</b> for the VR30DDTT. Capacities, total with reservoir: engine circuit <b>9-1/4 qt (8.8 L)</b> standard/premium grade, <b>10-7/8 qt (10.3 L)</b> Sport grade, plus a <b>separate intercooler circuit, 3-3/8 qt (3.2 L)</b>, same coolant — do not forget the second circuit on a full change. First replacement at <b>120,000 miles / 120 months</b> per the maintenance schedule. <b>Held:</b> the Nissan bottle number 999MP-L25500P was not seen on a primary page in this pass, so it is not printed as verified (same hold as the Q50 entry). <b>Trap:</b> BASF Glysantin G48 is the 2.0L turbo car\'s coolant only — never fill a VR30 with it on assumption. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Nissan', model: 'Ariya', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Coolant — 2026 Nissan Ariya (Nissan Long Life Blue, Pre-Diluted — TWO Circuits: Powertrain 3.8 L 2WD / 5.8 L AWD + Battery 2.9 L — CARRIED From The Live 2023–2025 Layer)',
oemBrand: 'Nissan spec', oemPart: 'Genuine Nissan Long Life Antifreeze/Coolant (blue), pre-diluted',
rows: [
{ brand: 'Nissan spec', part: 'Genuine Nissan Long Life Antifreeze/Coolant (blue), pre-diluted', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Genuine Nissan Long Life Antifreeze/Coolant (blue), pre-diluted', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Nissan Ariya manual was read this run, so this spec is carried from the live 2023–2025 Nissan Ariya layer, where the Owner\'s Manual\'s Recommended fluids table names \'<b>Pre-diluted Genuine NISSAN Long Life Antifreeze/Coolant (blue) or equivalent</b>\' — pre-mixed 50/50 (freeze protection to -34°F / -37°C), so do NOT add water and do NOT buy a concentrate expecting to dilute it. This car has <b>TWO coolant circuits</b>: the electric-powertrain loop holds <b>3.8 L (4 qt) on 2WD cars and 5.8 L (6-1/8 qt) on e-4ORCE AWD cars</b>, and the separate Li-ion battery loop holds <b>2.9 L (3-1/8 qt)</b> — both fill from the same blue jug. <b>Traps:</b> the older Nissan GREEN long-life coolant is a different product — color-match to BLUE only; and a single-circuit top-up mindset underfills an AWD car by two litres. No bottle part number is printed in the live layer, so none is printed here. Grey rows.'
}
], [3137,3146,3839,4200,5754,24074]);
RPF_REGISTER("g|563", [
{
partId: 'lug-nuts', make: 'Mercedes-Benz', model: 'EQS SUV', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Wheel Bolts / Lug Torque — 2023–2025 Mercedes-Benz EQS SUV (111 lb-ft / 150 Nm)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Wheel bolt torque 111 lb-ft (150 Nm)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Wheel bolts (torque 150 Nm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Wheel bolts (torque 150 Nm)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — this SUV uses wheel BOLTS, not lug nuts. The EQS SUV Operator\'s Manual\'s wheel-change procedure gives the full sequence: slide the wheel onto the centering pin, tighten the bolts evenly in a <b>diagonal pattern until hand-tight</b>, then with the vehicle still raised tighten in the order 1 to 5 with an <b>initial maximum force of 59 lb-ft (80 Nm)</b>, lower the vehicle, and finish \' <b>with the specified tightening torque of 111 lb-ft (150 Nm)</b>\' in the same 1-to-5 order. The manual\'s rules around it: <b>never oil or grease the threads</b> (oiled or damaged threads can let bolts come loose — damaged threads mean a workshop, and do not continue driving), only tighten fully with the vehicle on the ground, use only wheel bolts approved by Mercedes-Benz for the wheel in question, and check the tire pressure of the newly installed wheel afterwards. The bolt\'s own Mercedes-Benz part number is not published in the owner\'s literature retrieved this pass, so none is printed. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Mercedes-Benz', model: 'EQE SUV', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Wheel Bolts / Lug Torque — 2023–2025 Mercedes-Benz EQE SUV (111 lb-ft / 150 Nm)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Wheel bolt torque 111 lb-ft (150 Nm)',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Wheel bolts (torque 150 Nm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Wheel bolts (torque 150 Nm)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — this SUV uses wheel BOLTS, not lug nuts. The EQE SUV Operator\'s Manual\'s wheel-change procedure: slide the wheel onto the centering pin, tighten the bolts evenly in a <b>diagonal pattern in the order 1 to 5 until hand-tight</b>, then with an <b>initial maximum force of 59 lb-ft (80 Nm)</b>, lower the vehicle and finish \' <b>with the specified tightening torque of 111 lb-ft (150 Nm)</b>\' in the same order. The manual\'s rules around it: <b>never oil or grease the threads</b>, tighten fully only with the vehicle on the ground (a jack can tip if bolts are torqued while raised), use only wheel bolts approved by Mercedes-Benz for the wheel in question, and check the newly installed wheel\'s tire pressure afterwards. <b>Trap:</b> 150 Nm was verified in the EQE SUV\'s own manual — it was not assumed from the EQS SUV, even though the bigger SUV\'s book prints the same figure. The bolt\'s own Mercedes-Benz part number is not published in the owner\'s literature retrieved this pass, so none is printed. No verified specific listing yet — grey rows.'
}
], [3376,3385]);
RPF_REGISTER("g|659", [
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
partId: 'front-brake-pads', make: 'Mercedes-Benz', model: 'GLB', y0: 2020, y1: 2024,
title: 'Front Brake Pads — 2020–2024 Mercedes-Benz GLB 250 (OEM number HELD — brake variants, see note)',
oemBrand: 'Mercedes-Benz', oemPart: 'OEM front pad number HELD (see note)',
rows: [
{ brand: 'Mercedes-Benz', part: 'Front pad set (number held — confirm by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz', part: 'Front pad set (number held — confirm by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no front pad A-number is printed for this car yet, on purpose:</b> no Mercedes EPC page and no Brembo-own-catalog OE entry for the X247 was retrievable this pass, and the retailer cross data proves why guessing would be wrong — a single aftermarket pad set cross-references eleven different Mercedes A000420xxxx numbers across the A/B/CLA/GLA/GLB family with the note "product must be determined on the vehicle," and at least two front brake systems exist on the X247. <b>Confirm the pad set by VIN/brake code and match the shape against your old pads before ordering.</b> No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Mercedes-Benz', model: 'GLA', y0: 2021, y1: 2023,
title: 'Front Brake Pads — 2021–2023 Mercedes-Benz GLA 250 (HELD — TWO brake systems, see note)',
oemBrand: 'Mercedes-Benz', oemPart: 'OEM front pad number HELD (see note)',
rows: [
{ brand: 'Mercedes-Benz', part: 'Front pad set (number held — confirm by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz', part: 'Front pad set (number held — confirm by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no single front pad number is printed for this car, on purpose, because the H247 has TWO front brake systems:</b> ATE\'s own technical bulletin documents a standard system (pad about 133.8 mm wide; OE family A0004205103 / A0004206902 / A0004207000) and a Brembo-system car (pad about 154.6 mm wide; a different OE family) — and no Mercedes EPC page or Brembo-own-catalog page retrieved this pass settles which system the US GLA 250 carries. <b>How to tell:</b> measure your front disc (maker data shows 330 mm and 350 mm front discs on this platform) and match the pad shape against your old pads, or confirm by VIN at a Mercedes dealer, before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Nissan', model: 'Rogue', y0: 2021, y1: 2025,
title: 'Front Brake Pads — 2021–2025 Nissan Rogue (T33, OEM pad number HELD — see note)',
oemBrand: 'Nissan (OEM)', oemPart: 'OEM front pad number HELD (see note)',
rows: [
{ brand: 'Nissan (OEM)', part: 'Front pads (number held — confirm by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Front pads (number held — confirm by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no front pad number is printed for this car yet, on purpose:</b> no Nissan dealer-catalog page and no Akebono/Brembo maker-catalog page tying a front pad number to the T33 Rogue was retrieved this pass, and retailer pad listings are not primary-verified. <b>Traps:</b> the pads that surface for "Rogue" searches are usually the Rogue SPORT\'s or the 2014–2020 T32\'s (D1060-4BA0A family) — different cars, different brakes; do not order them for a T33. <b>Confirm the pad number by VIN at a Nissan dealer and match the pad shape against your old pads before ordering.</b> No verified specific listing yet — grey rows.'
}
], [4085,4095,4117,4400]);
RPF_REGISTER("g|688", [
{
partId: 'thermostat', make: 'Honda', model: 'CR-V', y0: 2023, y1: 2025,
title: 'Thermostat — 2023–2025 Honda CR-V (1.5L Turbo — thermostat number HELD, see note)',
oemBrand: 'Honda (OEM)', oemPart: 'Thermostat number HELD (see note)',
rows: [
{ brand: 'Honda (OEM)', part: 'Thermostat (number held — confirm by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Thermostat (number held — confirm by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no thermostat number or opening temperature is printed yet:</b> no Honda catalog page for the 2023–2025 CR-V thermostat was retrieved this pass, and the 1.5T thermostat/housing arrangements differ across Honda models that share this engine family, so no Civic/Accord number is borrowed. <b>Confirm the thermostat (and whether it is serviced with its housing) by VIN at a Honda dealer</b> before ordering. Coolant for the refill is Honda Type 2 — see the Coolant entry. No verified specific listing yet — grey rows.'
},
{
partId: 'thermostat', make: 'Kia', model: 'Telluride', engine: '3.8L V6', y0: 2020, y1: 2025,
title: 'Thermostat — 2020–2025 Kia Telluride (3.8L V6 — OEM Number HELD, See Note)',
oemBrand: 'Kia (OEM)', oemPart: 'Thermostat number HELD (see note)',
rows: [
{ brand: 'Kia (OEM)', part: 'Thermostat (number held — confirm by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM)', part: 'Thermostat (number held — confirm by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no thermostat number is printed for this car yet, on purpose:</b> the 3.8L\'s thermostat is an electronically controlled (heated) unit, and the candidates circulating in secondary and retailer data conflict — a thermostat-unit candidate (25500-3L300), a kit candidate (25600-3L380) and several housing numbers (25620-3L300 / -3L350 / -3L380) are all in circulation, and <b>no Kia parts-catalog page tying one of them to the Telluride was retrieved this pass</b>, so none is published as verified. <b>Caution:</b> the widely repeated claim of a Kia "SA463" Telluride thermostat action traces to a Seltos 2.0L engine-computer software action — it is not evidence for this car\'s thermostat. <b>Confirm the number by VIN at a Kia parts counter before ordering</b>, and expect the job to need coolant (see the coolant entry) and a bleed afterwards. No verified specific listing yet — grey rows.'
},
{
"partId": "thermostat",
"make": "Honda",
"model": "Civic Si",
"y0": 2022,
"y1": 2025,
"title": "Thermostat — 2022–2025 Honda Civic Si (1.5L Turbo — OEM Number HELD, See Note)",
"oemBrand": "Honda (OEM)",
"oemPart": "Thermostat number HELD (see note)",
"rows": [
{
"brand": "Honda (OEM)",
"part": "Thermostat (number held — confirm by VIN)",
"price": "—",
"where": "Amazon",
"nolisting": true
},
{
"brand": "Honda (OEM)",
"part": "Thermostat (number held — confirm by VIN)",
"price": "—",
"where": "eBay",
"nolisting": true
}
],
"companion": "Held-spec entry — <b>no thermostat number is printed for this car yet, on purpose:</b> Honda's own 2022 Civic emissions parts list confirms the Si has a covered thermostat as its own Si-listed part, but <b>no Honda parts-catalog page tying a 19301-series number to the FE1 Si was retrieved this pass</b>, and older Civic thermostat numbers in circulation belong to other generations. <b>Confirm the number by VIN at a Honda parts counter before ordering</b>, and expect the job to need coolant (see the coolant entry) and a bleed afterwards. No verified specific listing yet — grey rows."
}
], [4355,4431,4568]);
RPF_REGISTER("g|791", [
{
partId: 'fuel-filter', make: 'Toyota', model: 'Crown Signia', motor: 'Hybrid', y0: 2025, y1: 2026,
title: 'Fuel Filter — 2025–2026 Toyota Crown Signia (2.5L Hybrid — In-Tank, No Service Filter)',
oemBrand: 'Toyota spec', oemPart: 'In-tank filter (part of the fuel pump module) — no scheduled replacement',
rows: [
{ brand: 'Toyota spec', part: 'In-tank — no service filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota spec', part: 'In-tank — no service filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The fuel filter lives <b>inside the tank as part of the fuel pump module</b> and Toyota\'s Crown Signia maintenance chart lists <b>no fuel-filter replacement at any interval</b> — there is no inline service filter to buy for this car. It is serviced only as part of a pump-module replacement, by VIN, if the pump itself fails. Listings selling a standalone inline fuel filter for the Crown Signia are selling a part this car does not use. Grey rows by design.'
},
{
partId: 'fuel-filter', make: 'Toyota', model: 'Sienna', y0: 2021, y1: 2025,
title: 'Fuel Filter — 2021–2025 Toyota Sienna (Hybrid — In-Tank, No Service Filter)',
oemBrand: 'Toyota spec', oemPart: 'In-tank filter (part of the fuel pump module) — no scheduled replacement',
rows: [
{ brand: 'Toyota spec', part: 'In-tank fuel filter (no service part)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota spec', part: 'In-tank fuel filter (no service part)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'There is <b>no serviceable inline fuel filter</b> on this van: the filter lives <b>inside the fuel tank as part of the fuel pump module</b>, and the owner\'s manual\'s maintenance schedule lists <b>no fuel-filter replacement interval</b> for the XL40 — the same in-tank arrangement this catalog already records for the Crown Signia\'s 2.5L hybrid system. A fuel-delivery problem here is diagnosed at the pump module, not cured with a filter swap. <b>Trap:</b> universal inline filters and the old van\'s service parts do not belong on this hybrid\'s fuel system. Grey rows are placeholders only.'
}
], [5713,6946]);
RPF_REGISTER("g|890", [
{
partId: 'chassis-lubrication', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Chassis Lubrication — 2020–2024 Nissan Titan 5.6L (Multi-Purpose Grease NLGI No. 2, Lithium Soap Base)',
oemBrand: 'Nissan spec', oemPart: 'Multi-purpose grease — NLGI No. 2 (Lithium Soap base) or equivalent',
rows: [
{ brand: 'Nissan spec', part: 'Chassis grease (NLGI No. 2 lithium)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Chassis grease (NLGI No. 2 lithium)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the fluids table in the Titan manuals lists <b>multi-purpose grease NLGI No. 2 (Lithium Soap base) or equivalent</b> as this truck\'s chassis-lubrication spec, with no quantity printed. Apply only at the fittings the service procedure names; most joints on this generation are sealed — do not invent grease points that are not there. No verified specific listing yet — grey rows.'
},
{
partId: 'chassis-lubrication', make: 'Nissan', model: 'Armada', y0: 2025, y1: 2025,
title: 'Chassis Lubrication — 2025 Nissan Armada (Multi-Purpose Grease NLGI No. 2, Lithium Soap Base)',
oemBrand: 'Nissan spec', oemPart: 'Multi-purpose grease NLGI No. 2 (Lithium soap base) or equivalent',
rows: [
{ brand: 'Nissan spec', part: 'Multi-purpose grease NLGI No. 2 (Lithium soap base) or equivalent', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Multi-purpose grease NLGI No. 2 (Lithium soap base) or equivalent', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — 2025 Armada Owner Manual p.590, read first-hand, lists this truck\'s chassis-lubrication spec as <b>multi-purpose grease NLGI No. 2 (lithium soap base)</b>, with no quantity printed. Apply only at the fittings the service procedure names; most joints on this generation are sealed — do not invent grease points that are not there. Batch 449 verified this line but left it without an entry as too minor; it is entered here so the fluids set for the Y63 is complete. No verified specific listing yet — grey rows.'
},
{
partId: 'chassis-lubrication', make: 'Nissan', model: 'Armada', y0: 2026, y1: 2026,
title: 'Chassis Lubrication — 2026 Nissan Armada (Multi-Purpose Grease NLGI No. 2, Lithium Soap Base, Verified for 2026)',
oemBrand: 'Nissan spec', oemPart: 'Multi-purpose grease NLGI No. 2 (Lithium soap base) or equivalent',
rows: [
{ brand: 'Nissan spec', part: 'Multi-purpose grease NLGI No. 2 (Lithium soap base) or equivalent', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Multi-purpose grease NLGI No. 2 (Lithium soap base) or equivalent', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 manual (p.602) specifies <b>multi-purpose grease NLGI No. 2 (lithium soap base)</b>. The 2026 schedule includes lubricating the propeller shaft. Grey rows.'
}
], [8673,14791,19494]);
RPF_REGISTER("g|909", [
{
partId: 'tie-rod-inner', make: 'Dodge', model: 'Charger', y0: 2015, y1: 2023,
title: 'Front Inner Tie Rod Ends — 2015–2023 Dodge Charger RWD (3.6L; 5.7L Lines Noted)',
oemBrand: 'MOOG', oemPart: 'EV801301 — front inner, qty 2, 18 mm / 16 mm male ends',
rows: [
{ brand: 'MOOG', part: 'EV801301', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MOOG', part: 'EV801301', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MOOG', part: 'EV801301', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Ftie-rod-end%2Fmoog%2Fmoev801301' }
],
companion: 'DRiV/MOOG lists <b>EV801301 front inner qty 2: Charger 2015–2023 RWD 3.6L, plus 5.7L 2015–2017 RWD and 2018–2023</b>; 18 mm and 16 mm male thread ends, premium. Confirm RWD and rack/boot condition before ordering; AWD inner rods are not claimed. Alignment required, and inspect the electric rack for play first. No verified specific listing yet — grey rows.'
},
{
partId: 'tie-rod-inner', make: 'Dodge', model: 'Challenger', y0: 2015, y1: 2023,
title: 'Front Inner Tie Rod Ends — 2015–2023 Dodge Challenger (RWD; Read the Engine Seams)',
oemBrand: 'MOOG', oemPart: 'EV801301 — front inner, qty 2, 18 mm / 16 mm male ends',
rows: [
{ brand: 'MOOG', part: 'EV801301', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MOOG', part: 'EV801301', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MOOG', part: 'EV801301', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Ftie-rod-end%2Fmoog%2Fmoev801301' }
],
companion: 'DRiV/MOOG Challenger lines, qty 2: <b>3.6L 2015–2016 and 2017–2019 RWD, 5.7L and 6.4L 2015–2019, 6.2L 2018–2019 only, 2020–2021 drive/engine blank, 2022–2023 RWD engine blank</b>; 18 mm and 16 mm male ends. <b>2015–2017 6.2L Hellcat and AWD fitment were NOT read</b> — verify those cars by VIN/catalog before ordering; this is not a smoothed all-engines claim. Inspect rack and boots, alignment required. No verified specific listing yet — grey rows.'
}
], [9326,9486]);
RPF_REGISTER("g|918", [
{
partId: 'lug-nuts', make: 'Dodge', model: 'Charger', y0: 2020, y1: 2020,
title: 'Lug Nuts & Torque — 2020 Dodge Charger (M14 x 1.50, 22 mm; Base 130 ft-lb, SRT 111)',
oemBrand: 'Dodge spec', oemPart: 'M14 x 1.50, 22 mm socket — base 130 ft-lb (176 N·m) · SRT 111 ft-lb (150 N·m)',
rows: [
{ brand: 'Dodge spec', part: 'M14 x 1.50 lug nuts (22 mm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Dodge spec', part: 'M14 x 1.50 lug nuts (22 mm)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2020 manual pp.308-309: <b>base model 130 ft-lb (176 N·m), M14 x 1.50, 22 mm socket; SRT model 111 ft-lb (150 N·m)</b>, same thread and socket. <b>Torque trap:</b> the SRT spec is LOWER than base, and later Charger books change again — use your own year and trim, clean dirt/oil off threads, star pattern, each nut twice, calibrated wrench. Seat style must match your wheels. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Dodge', model: 'Challenger', y0: 2020, y1: 2020,
title: 'Lug Nuts & Torque — 2020 Dodge Challenger (M14 x 1.50, 22 mm; Base 130 ft-lb, SRT 111)',
oemBrand: 'Dodge spec', oemPart: 'M14 x 1.50, 22 mm socket — base 130 ft-lb (176 N·m) · SRT 111 ft-lb (150 N·m)',
rows: [
{ brand: 'Dodge spec', part: 'M14 x 1.50 lug nuts (22 mm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Dodge spec', part: 'M14 x 1.50 lug nuts (22 mm)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2020 manual p.292: <b>base 130 ft-lb (176 N·m), SRT 111 ft-lb (150 N·m)</b>, both M14 x 1.50, 22 mm socket. <b>SRT torque is LOWER</b> — do not use one all-Challenger number. Clean dirt/oil off fasteners, star pattern, each nut twice, calibrated wrench, recheck after 25 miles. Scoped to 2020; seat style must match your wheels. No verified specific listing yet — grey rows.'
}
], [9342,9501]);
RPF_REGISTER("g|1448", [
{
partId: 'headlight-bulb', make: 'Porsche', model: 'Macan', y0: 2025, y1: 2025,
title: 'Headlights — 2025 Porsche Macan (LED — No Replaceable Bulb, Assembly by VIN)',
oemBrand: 'Porsche spec', oemPart: 'LED headlights — no replaceable bulb, assembly by VIN',
rows: [
{ brand: 'Porsche spec', part: 'LED headlight assembly (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Porsche spec', part: 'LED headlight assembly (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The 2025 Macan\'s headlights are <b>LED units</b> (LED headlights appear in the Porsche equipment lists for this car read this run) — there is <b>no replaceable bulb</b> to order: a failed unit is a complete assembly, ordered by VIN, and aim/leveling is set with Porsche test equipment. Do not order a halogen or HID capsule for this car on the strength of a generic bulb guide — none fits. Grey rows.'
},
{
partId: 'headlight-bulb', make: 'Porsche', model: 'Cayenne', y0: 2025, y1: 2025,
title: 'Headlights — 2025 Porsche Cayenne (LED — No Replaceable Bulb, Assembly by VIN)',
oemBrand: 'Porsche spec', oemPart: 'LED headlights — no replaceable bulb, assembly by VIN',
rows: [
{ brand: 'Porsche spec', part: 'LED headlight assembly (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Porsche spec', part: 'LED headlight assembly (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The 2025 Cayenne\'s headlights are <b>LED units</b> (full-LED headlights appear in the 2025 trim data read this run) — there is <b>no replaceable bulb</b> to order: a failed unit is a complete assembly, ordered by VIN, and aim/leveling is set with Porsche test equipment. Do not order a halogen or HID capsule for this car on the strength of a generic bulb guide — none fits. Grey rows.'
}
], [15465,15541]);
RPF_REGISTER("g|1474", [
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
partId: 'fuses-relays', make: 'BMW', model: 'X6', y0: 2025, y1: 2025,
title: 'Fuses — 2025 BMW X6 (No Table in the Book — Layout at fusecard.bmw.com, Book p.378)',
oemBrand: 'BMW spec', oemPart: 'Fuse layout online only (fusecard.bmw.com) — never substitute a different color or amperage',
rows: [
{ brand: 'BMW spec', part: 'Fuse (rating per fusecard.bmw.com layout)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Fuse (rating per fusecard.bmw.com layout)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.378, read first-hand this run (mirror — see batch header): <b>the fuses are located at different places in the vehicle, and information on the fuse layout and the positions of the fuse boxes is available on the Internet: fusecard.bmw.com</b> — the book prints NO fuse table, so no fuse assignment or rating is published here. The book\'s warning governs every replacement: <b>never attempt to repair a blown fuse, and do not replace a nonworking fuse with a substitute of another color or amperage rating</b> — incorrect or repaired fuses can overload electrical lines and cause a fire. Pull the layout for your VIN before pulling a fuse. Grey rows.'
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
partId: 'fuses-relays', make: 'BMW', model: 'X7', y0: 2024, y1: 2024,
title: 'Fuses — 2024 BMW X7 (No Table in the Book — Layout at fusecard.bmw.com, Book p.383)',
oemBrand: 'BMW spec', oemPart: 'Fuse layout online only (fusecard.bmw.com) — never substitute a different color or amperage',
rows: [
{ brand: 'BMW spec', part: 'Fuse layout online only (fusecard.bmw.com) — never substitute a different color or amperage', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Fuse layout online only (fusecard.bmw.com) — never substitute a different color or amperage', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from the car\'s own book, read first-hand this run: the <b>2024 X7 Owner\'s Manual (part no. 01405A7B198 - II/23), Fuses, p.383</b> — <b>the fuses are located at different positions in the vehicle, and information on fuse assignment, as well as the positions of the fuse boxes, is available on the Internet: fusecard.bmw.com</b> — the book prints NO fuse table, so no fuse assignment or rating is published here. The book\'s warning governs every replacement: <b>incorrect or repaired fuses can overload electrical cables and components — there is a risk of fire; do not repair blown fuses or replace them with fuses with a different colour or amp rating</b>, and the manufacturer recommends having fuses changed by an authorized or qualified service partner or a specialist workshop. Pull the layout for your VIN before pulling a fuse. Grey rows are placeholders only.'
}
], [15509,15730,16608,25126]);
RPF_REGISTER("g|1667", [
{
partId: 'key-fob-battery', make: 'Ford', model: 'F-250 Super Duty', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Ford F-250 Super Duty (Flip Key One CR2032 / Push-Button Start One CR2450, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'Ford spec', oemPart: 'CR2032 (flip key) / CR2450 (push-button start) — one 3-volt lithium coin each',
rows: [
{ brand: 'Ford spec', part: 'CR2032 (flip key) / CR2450 (push-button start) — one 3-volt lithium coin each', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'CR2032 (flip key) / CR2450 (push-button start) — one 3-volt lithium coin each', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>verified for 2026</b> in the genuine 2026 owner\'s manual\'s Keys and Remote Controls chapter (Changing the Remote Control Battery, printed pp.76-77): the <b>flip key uses one coin-type 3-volt lithium battery CR2032</b> and the <b>push-button-start remote uses one CR2450</b>, fitted with the + side up. Same year, key type decides — open YOUR fob before buying. Changing the cell does not erase the programmed key. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Ford', model: 'F-350 Super Duty', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Ford F-350 Super Duty (Flip Key One CR2032 / Push-Button Start One CR2450, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'Ford spec', oemPart: 'CR2032 (flip key) / CR2450 (push-button start) — one 3-volt lithium coin each',
rows: [
{ brand: 'Ford spec', part: 'CR2032 (flip key) / CR2450 (push-button start) — one 3-volt lithium coin each', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'CR2032 (flip key) / CR2450 (push-button start) — one 3-volt lithium coin each', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>verified for 2026</b> in the genuine 2026 owner\'s manual\'s Keys and Remote Controls chapter (Changing the Remote Control Battery, printed pp.76-77): the <b>flip key uses one coin-type 3-volt lithium battery CR2032</b> and the <b>push-button-start remote uses one CR2450</b>, fitted with the + side up. Same year, key type decides — open YOUR fob before buying. Changing the cell does not erase the programmed key. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Ford', model: 'F-450 Super Duty', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Ford F-450 Super Duty (Flip Key One CR2032 / Push-Button Start One CR2450, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'Ford spec', oemPart: 'CR2032 (flip key) / CR2450 (push-button start) — one 3-volt lithium coin each',
rows: [
{ brand: 'Ford spec', part: 'CR2032 (flip key) / CR2450 (push-button start) — one 3-volt lithium coin each', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'CR2032 (flip key) / CR2450 (push-button start) — one 3-volt lithium coin each', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>verified for 2026</b> in the genuine 2026 owner\'s manual\'s Keys and Remote Controls chapter (Changing the Remote Control Battery, printed pp.76-77): the <b>flip key uses one coin-type 3-volt lithium battery CR2032</b> and the <b>push-button-start remote uses one CR2450</b>, fitted with the + side up. Same year, key type decides — open YOUR fob before buying. Changing the cell does not erase the programmed key. Grey rows.'
}
], [19709,19751,19919]);
RPF_REGISTER("g|1701", [
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Trailblazer', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Chevrolet Trailblazer (1.2L Turbo, DEX-COOL 50/50, 6.7 qt, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL 50/50 — system 6.7 qt (6.3 L)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL 50/50 — system 6.7 qt (6.3 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL 50/50 — system 6.7 qt (6.3 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec <b>verified for 2026</b>: the 2026 manual\'s Recommended Fluids (p.280) specify a <b>50/50 mixture of clean, drinkable water and DEX-COOL coolant only</b>, and Capacities (p.283) print the <b>1.2L cooling system at 6.7 qt (6.3 L)</b>; the schedule drains and fills at <b>150,000 mi or six years</b>. The GMW3420 standard named in the 2025 layer\'s cooling section is <b>CARRIED</b> as the DEX-COOL standard on that basis — the 2026 fluids table read this run names DEX-COOL without re-printing the standard number. Never mix green conventional coolant into DEX-COOL. Check level cold, on a level surface. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Buick', model: 'Encore GX', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Buick Encore GX 1.2L (DEX-COOL 50/50, 6.7 qt, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL 50/50 — system 6.7 qt (6.3 L)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL 50/50 — system 6.7 qt (6.3 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL 50/50 — system 6.7 qt (6.3 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec <b>verified for 2026</b>: the 2026 manual\'s Recommended Fluids (p.293) specify a <b>50/50 mixture of clean, drinkable water and DEX-COOL coolant only</b>, and Capacities (p.296) print the <b>1.2L cooling system at 6.7 qt (6.3 L)</b>; the schedule drains and fills at <b>150,000 mi or six years</b> (p.289). The GMW3420 standard named in this catalog\'s live 2020-2025 Encore GX coolant verification is <b>CARRIED</b> on that basis — the 2026 fluids table read this run names DEX-COOL without re-printing the standard number. Never mix green conventional coolant into DEX-COOL. Check level cold, on a level surface. Grey rows.'
}
], [20538,20622]);
RPF_REGISTER("g|1720", [
{
partId: 'ignition-coils', make: 'Acura', model: 'MDX', engine: '3.5L V6', y0: 2026, y1: 2026,
title: 'Ignition Coils — 2026 Acura MDX 3.5L — HELD (No Number Verified for 2026)',
oemBrand: 'Acura spec', oemPart: 'Ignition coils (set of 6 / each, by VIN) — numbers HELD',
rows: [
{ brand: 'Acura spec', part: 'Ignition coils (set of 6 / each, by VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Acura spec', part: 'Ignition coils (set of 6 / each, by VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> V6 — the job quantity is a set of 6 where coils are replaced as a set; a single coil is never the headline for a full set job. No coil number was verified for 2026 this run. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'Acura', model: 'MDX', engine: '3.0L Turbo V6 (Type S)', y0: 2026, y1: 2026,
title: 'Ignition Coils — 2026 Acura MDX Type S — HELD (No Number Verified for 2026)',
oemBrand: 'Acura spec', oemPart: 'Ignition coils (set of 6 / each, by VIN) — numbers HELD',
rows: [
{ brand: 'Acura spec', part: 'Ignition coils (set of 6 / each, by VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Acura spec', part: 'Ignition coils (set of 6 / each, by VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> V6 — the job quantity is a set of 6 where coils are replaced as a set; a single coil is never the headline for a full set job. No coil number was verified for 2026 this run. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'Toyota', model: 'Sequoia', engine: '3.4L V6 Twin-Turbo Hybrid', y0: 2026, y1: 2026,
title: 'Ignition Coils — 2026 Toyota Sequoia — HELD (No Number Verified for 2026)',
oemBrand: 'Toyota Genuine Parts', oemPart: 'Ignition coils (set of 6 / each, by VIN) — numbers HELD',
rows: [
{ brand: 'Toyota Genuine Parts', part: 'Ignition coils (set of 6 / each, by VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota Genuine Parts', part: 'Ignition coils (set of 6 / each, by VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no coil number was verified for 2026 in a primary source this run. Verified context only: the manual (p.698) specifies <b>DENSO EC22HPR-D7 iridium-tipped plugs, gap 0.027 in. (0.7 mm), do not adjust the gap</b> (live spark-plugs entry) — the V6 job quantity is a <b>set of 6</b> where coils are replaced as a set. Confirm by VIN. Grey rows are placeholders only.'
}
], [20810,20811,20877]);
RPF_REGISTER("g|1856", [
{
partId: 'oil-filter', make: 'Mercedes-Benz', model: 'GLE', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Mercedes-Benz GLE (Number HELD For 2026, See Companion)',
oemBrand: 'Mercedes-Benz', oemPart: 'Oil filter cartridge (each, by engine/VIN) — number HELD for 2026, see companion',
rows: [
{ brand: 'Mercedes-Benz', part: 'Oil filter cartridge (each, by engine/VIN) — number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz', part: 'Oil filter cartridge (each, by engine/VIN) — number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD for 2026: no 2026 primary source read this run prints a filter number. CARRIED (labelled, not 2026 verification) from this catalog\'s live GLE layer, BY ENGINE: <b>GLE 350 (M264) A2701800109; GLE 450 (M256) A2561840000 — the live layer warns facelift M256 cars may take A2541840600, verify by VIN or the old element; GLE 580 (M176) A1761800800</b>. <b>Trap:</b> never order by \'GLE\' alone — the three engines take three different cartridges. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Genesis', model: 'G80', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Genesis G80 (Cartridge — Number HELD For 2026, Order By VIN)',
oemBrand: 'Genesis spec', oemPart: 'Oil filter cartridge (each, by engine/VIN) — number HELD for 2026, see companion',
rows: [
{ brand: 'Genesis spec', part: 'Oil filter cartridge (each, by engine/VIN) — number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Oil filter cartridge (each, by engine/VIN) — number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 RG3 G80 cartridge number, so none is headlined and none is carried as a headline. Audit note: this catalog\'s live 2025 G80 layer carries NO oil-filter entry (its engine-oil entry records \'Filter number HELD\'), so there is no same-generation figure to carry. <b>Do-not-carry warnings:</b> the live 2017-2020 DH numbers <b>26320-3CKB0</b> (3.8) and <b>26320-3LTA0</b> (3.3T) belong to the previous-generation car and are NOT carried to the RG3; the GV70/GV80 Smartstream-FR cartridge numbers in this catalog are NOT borrowed across models. Order by VIN and match the cartridge removed. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Mercedes-Benz', model: 'S-Class', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Mercedes-Benz S-Class (Number HELD For 2026, Order By VIN — See Companion)',
oemBrand: 'Mercedes-Benz spec', oemPart: 'Oil filter cartridge (each, by engine/VIN) — number HELD for 2026, see companion',
rows: [
{ brand: 'Mercedes-Benz spec', part: 'Oil filter cartridge (each, by engine/VIN) — number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mercedes-Benz spec', part: 'Oil filter cartridge (each, by engine/VIN) — number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 filter number, so none is headlined and none is carried as a headline. This catalog\'s live 2025 S-Class layer HELD this same scope for both engines: no Mercedes source read there prints a W223 oil filter number. The W222 numbers in this catalog (A2761800009 for the M276 V6 car; A1761800800 for the W222 V8 car) appear here ONLY as a do-not-carry warning — both were verified for W222 installations only and are not carried across the generation change or forward a year on habit. Whether the \'3.0L I6 (M256)\' and \'4.0L V8 (M176)\' share one cartridge on this car is NEEDS CONFIRMATION by VIN. The filter is replaced with the oil at every Service A and B. Match the number on the cartridge removed. Grey rows are placeholders only.'
}
], [23247,23297,23347]);
RPF_REGISTER("g|1862", [
{
partId: 'engine-air-filter', make: 'Cadillac', model: 'CT5', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Cadillac CT5 (Numbers HELD For 2026 — Life System And Housing Split Carried In Companion)',
oemBrand: 'GM spec', oemPart: 'Engine air filter (each, by engine/VIN) — numbers HELD for 2026, see companion',
rows: [
{ brand: 'GM spec', part: 'Engine air filter (each, by engine/VIN) — numbers HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine air filter (each, by engine/VIN) — numbers HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 element number, so none is headlined. CARRIED CONTEXT (labelled): this catalog\'s live 2025 CT5 layer records the 2025 book — <b>engine air filter life system (replace per the DIC message at the next oil change or at the earliest convenience, then reset); the cleaner/filter housing sits on the passenger side for the 2.0L and in the center of the engine compartment for the 3.0L; never clean with water or compressed air and never run with it off</b> — and held the numbers there by VIN. The 2020-2024 layer numbers (A3245C 2.0L; A3235C x2 3.0L) are NOT carried forward as 2026 headlines; two housing locations do not prove one element. Order by VIN and match the element removed. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Corvette', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Chevrolet Corvette (Numbers HELD For 2026 — Manual Conflict And Two-Filter Z06 Split In Companion)',
oemBrand: 'GM spec', oemPart: 'Engine air filter (each, by engine/VIN) — numbers HELD for 2026, see companion',
rows: [
{ brand: 'GM spec', part: 'Engine air filter (each, by engine/VIN) — numbers HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine air filter (each, by engine/VIN) — numbers HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 element number, so none is headlined. Earlier-layer context, named ONLY as a do-not-carry warning: this catalog\'s live layers record an unresolved manual conflict — <b>the 2020 manual assigns GM 84378662 / ACDelco A3249C to the LT2, while the 2023 and 2024 engine-labeled tables assign that same number to the LT6 Z06 (quantity of TWO required per vehicle) and give the LT2 GM 84321605 / ACDelco A3239C</b> — and the live 2025 layer carries no engine-air-filter entry at all. A number the manuals themselves move between engines is never carried into a new year as a headline, and no LT7 element number appears in the live layer. Order by VIN and match the element removed — and on a Z06, order the pair, not one. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: 'X6', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 BMW X6 (By Engine/VIN — Numbers HELD For 2026, Order By VIN)',
oemBrand: 'BMW spec', oemPart: 'Engine air filter (each, by engine/VIN) — numbers HELD for 2026, see companion',
rows: [
{ brand: 'BMW spec', part: 'Engine air filter (each, by engine/VIN) — numbers HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Engine air filter (each, by engine/VIN) — numbers HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 element number for either engine, so none is headlined. CARRIED CONTEXT (labelled, not 2026 headlines): this catalog\'s live 2025 X6 layer carries the LCI B58 element as BMW <b>13715A24FB2</b> (single panel filter) and the S68 car as a PAIR of two different elements, <b>13718091495 (cyl 1-4) + 13718091496 (cyl 5-8)</b> — both standing there on earlier X6-by-name ETK verification; neither is asserted for 2026 here. <b>Traps:</b> the pre-LCI element 13718577171 does NOT fit the LCI airbox; the B58 car\'s single element does not fit the V8, the N63 pair 13718613250/251 does not carry over, and a V8 job needs BOTH bank elements, never one. Order by VIN and match the element removed. Grey rows are placeholders only.'
}
], [23323,23333,23363]);
RPF_REGISTER("g|1960", [
{
partId: 'steering-rack', make: 'Hyundai', model: 'Elantra', y0: 2013, y1: 2013,
title: 'Steering Rack — 2013 Hyundai Elantra Sedan 1.8L Nu MPI (HELD)',
oemBrand: 'Hyundai', oemPart: 'Steering Rack — number HELD',
rows: [
{ brand: 'Hyundai', part: 'Steering Rack — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Steering Rack — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a steering rack-and-pinion gear box IS fitted — it is the mechanical gear the column-mounted MDPS motor assists through the column (see the power-steering-pump entry in this batch: assist is electric and column-mounted, the rack itself is a plain mechanical rack-and-pinion gear with no hydraulic ports). The MD service manual proves the gear box directly: its Suspension/Steering tightening torques list "Steering gear box to sub frame" at 58.8 ~ 78.8 Nm (6.0 ~ 8.0 kgf.m, 43.4 ~ 57.9 lb-ft) and "Bolt connecting universal joint to pinion" at 32.4 ~ 38.3 Nm (3.3 ~ 3.8 kgf.m, 23.9 ~ 27.5 lb-ft), and the Owner\'s Manual maintenance section lists "steering gear box, linkage & boots" as a scheduled inspection item. But no source read in this build prints a part number for the gear box assembly, and no Hyundai catalog number was verified for the 2013 sedan 1.8L in this build. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (sources read in the 2026-12-17 whole-car research for this batch: the 2013 Elantra sedan Owner\'s Manual (US edition) — Electric Power Steering / MDPS, Ignition Switch, Battery and Fuses sections including both fuse-panel tables — the 2013 Elantra (MD) Hyundai service manual — Suspension System specifications and tightening torques, Electric Power Steering (EPS) Description and Operation, and Engine Electrical System general information — and Hyundai TSB 19-ST-001H on column-mounted MDPS, cited on the face of each entry where it applies) — no Hyundai catalog page tying a number to the 2013 Elantra 1.8L was read, so no number is printed rather than guessed. Grey rows are placeholders only — live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-rack', make: 'Honda', model: 'CR-V', y0: 2016, y1: 2016,
title: 'Steering Rack - 2016 Honda CR-V 2.4L K24W9 (HELD)',
oemBrand: 'Honda', oemPart: 'Steering Rack - number HELD',
rows: [
{ brand: 'Honda', part: 'Steering Rack - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Steering Rack - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a steering rack IS fitted, and it is the EPS gear: Honda Newsroom 2016 CR-V Specifications & Features lists Motion-Adaptive Electric Power-Assisted Rack-and-Pinion Steering (EPS) on every 2016 trim - there is no hydraulic rack, pump or fluid on this car (see the verified-negative power-steering-pump entry, batch 1371). In Honda terminology the rack is the BOX COMP., POWER STEERING GEAR, with the EPS motor/control unit on the gear. Honda parts catalog diagrams read in this build show that gear box for CR-V, but only on non-US (including right-hand-drive) model types, and remanufactured-gear listings conflict on the US gear number, so no number is printed - confirm by VIN, as EPS gears are build-specific. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-17 whole-car research for these batches: Honda Newsroom 2016 CR-V Specifications & Features, Honda dealer catalog pages via AutoNation Parts, and Honda parts catalog diagrams via PartSouq, catalog HONDA202406, non-US model types only) - no Honda catalog page tying a number to the 2016 CR-V 2.4L was read, so no number is printed rather than guessed. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [26166,26426]);
RPF_REGISTER("g|1988", [
{
partId: 'reduction-gear-fluid', make: 'Lexus', model: 'RX 450h', y0: 2011, y1: 2011,
title: 'Reduction Gear Fluid - 2011 Lexus RX 450h 3.5L V6 2GR-FXE Hybrid (HELD)',
oemBrand: 'Lexus', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Lexus', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the reduction gearing on this hybrid lives inside the front hybrid transaxle (and, on AWD, inside the rear electric motor unit) and is lubricated by the transaxle fluid - the front and rear transaxle fluid entries are already in this catalog. No separate reduction-gear fluid product or specification is printed here, so a reduction-gear service is ordered from those transaxle entries, never from a generic gear-oil listing. Held honestly: no number for this part was verified in a primary Lexus/Toyota source read in this build (the 2026-12-18 whole-car research for batches 1408-1412: Lexus USA Newsroom 2011 RX 450h release via pressroom.lexus.com, re-read this run, the Lexus 2011 RX brochure specifications, the RX 450h owner\'s-manual specification pages, and Lexus dealer catalog searches via parts.lexus.com, which returned no number tied to this car for this part type). Numbers circulating in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Lexus', model: 'CT 200h', motor: 'Hybrid', y0: 2011, y1: 2017,
title: 'Reduction Gear Fluid — 2011–2017 Lexus CT 200h (1.8L Hybrid) (HELD)',
oemBrand: 'Lexus (OEM)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Lexus (OEM)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus (OEM)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the reduction gear arrangement for this hybrid transaxle was not verified in this build - whether it is serviced separately from the transaxle ATF on the specific car is confirmed before ordering, so this part type is held rather than guessed. Held honestly: no number for this part was verified in a primary Toyota/Lexus source read in this build (the 2026-12-20 whole-car research for batches 1659-1663, CT 200h 2ZR-FXE transmission, fuel, exhaust and filters/fluids). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Reduction Gear Fluid - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> whether this hybrid transaxle carries a separately serviced reduction-gear fluid apart from its transaxle fluid was not verified in this build, so no product or number is printed - service fluid is ordered from the transmission fluid entry unless Hyundai service data for the VIN says otherwise. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Toyota', model: 'Camry', y0: 2018, y1: 2024,
title: 'Reduction Gear Fluid - 2018-2024 Toyota Camry (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the reduction gears on this car live inside the transaxle (the Hybrid eCVT power-split device and the automatic both carry their reduction gearing internally) and share the transaxle fluid - there is no separate reduction-gear fluid service apart from the transaxle service covered in the transmission-fluid entry. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-21 whole-car research for batches 1721-1725). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Toyota', model: 'RAV4', y0: 2019, y1: 2025,
title: 'Reduction Gear Fluid - 2019-2025 Toyota RAV4 (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> reduction gear fluid IS a service item inside the hybrid transaxle on the Hybrid and Prime forms (on those forms it is serviced with the transmission fluid arrangement - the powertrain on the actual car is the referee; gasoline forms have no separate reduction gear case); no separate fluid product number was verified in this build, so none is printed. (gasoline 2.5L, Hybrid and Prime forms differ by powertrain - the powertrain fitted to the actual car is the referee) Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-21 whole-car research for batches 1762-1766). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Ford', model: 'F-150', y0: 2021, y1: 2024,
title: 'Reduction Gear Fluid - 2021-2024 Ford F-150 (HELD)',
oemBrand: 'Ford (OEM)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Ford (OEM)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> reduction gear / e-motor fluid applies to the Lightning electric forms in this range (front and rear e-motors) and to no gasoline form; no fluid product number, specification or capacity figure was verified in this build, so none is printed - those drive units are serviced to the Ford procedure for the unit actually fitted. (engines differ - 3.3L V6, 2.7L / 3.5L EcoBoost V6, 5.0L V8, 3.5L PowerBoost hybrid, Raptor and Lightning forms - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary Ford source read in this build (the 2026-12-22 whole-car research for batches 1784-1788). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Honda', model: 'CR-V', y0: 2017, y1: 2022,
title: 'Reduction Gear Fluid - 2017-2022 Honda CR-V (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a reduction-gear fluid call applies only where a form carries a separate reduction gear unit (Hybrid e-CVT arrangement); its specification differs from the gasoline CVT fluid, and no fluid is printed until the unit fitted and its specification are verified in a primary Honda source. (engines differ - 2.4L naturally aspirated I4 on the 2017-2019 LX, 1.5L turbocharged I4 on most 2017-2022 forms, and the 2.0L two-motor hybrid on 2020-2022 Hybrid forms in the US range catalogued here; FWD and AWD differ - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-23 continuation research for batches 1938-1942). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Toyota', model: 'Corolla', y0: 2020, y1: 2024,
title: 'Reduction Gear Fluid — 2020–2024 Toyota Corolla',
oemBrand: 'Toyota (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Toyota (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Toyota source read in this build (2026-12-26 Corolla research, batches 2199-2204). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, body and engine in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Toyota Corolla, E210, engines as catalogued in this range - 1.8L 2ZR-FAE GAS, 2.0L M20A-FKS GAS and 1.8L 2ZR-FXE Hybrid GAS, CVT or 6-speed manual on 2020-2022 SE, FWD, sedan and hatchback) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Toyota', model: 'Highlander', y0: 2020, y1: 2024,
title: 'Reduction Gear Fluid — 2020–2024 Toyota Highlander',
oemBrand: 'Toyota (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Toyota (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Toyota source read in this build (2026-12-26 Highlander research, batches 2212-2216). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year and engine in this range - 2020-2022 V6, 2023-2024 turbo, and Hybrid take different parts for many types, and the vehicle fitted is the referee, proven before ordering. (2020-2024 Toyota Highlander (XU70), 3.5L 2GR-FKS V6 GAS (2020-2022), 2.4L T24A-FTS turbo GAS (2023-2024) or 2.5L A25A-FXS Hybrid GAS, FWD or AWD, 8-speed automatic (gas) / eCVT (hybrid) as catalogued in this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Honda', model: 'CR-V', y0: 2023, y1: 2025,
title: 'Reduction Gear Fluid — 2023–2025 Honda CR-V',
oemBrand: 'Honda (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Honda (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Honda source read in this build (2026-12-26 CR-V research, batches 2217-2221). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, engine and drivetrain in this range - 1.5L turbo gas and 2.0L Hybrid take different parts for many types, FWD vs AWD likewise, and the vehicle fitted is the referee, proven before ordering. (2023-2025 Honda CR-V (6th generation), 1.5L L15BE turbo GAS or 2.0L Hybrid GAS (e:HEV), FWD or AWD, CVT (gas) / eCVT (hybrid) as catalogued in this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Ford', model: 'Escape', y0: 2020, y1: 2025,
title: 'Reduction Gear Fluid \u2014 2020\u20132025 Ford Escape',
oemBrand: 'Ford (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Ford (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Ford source read in this build (2026-12-26 Escape 2020-2025 research, batches 2287-2291). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by powertrain (1.5L EcoBoost / 2.0L EcoBoost 2020-2022 / 2.5L Hybrid / 2.5L Plug-In Hybrid), transmission (8F24 vs 8F35 vs eCVT), drivetrain (FWD vs AWD - AWD-only hardware such as the power transfer unit and rear drive unit does not exist on FWD cars), year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2020-2025 Ford Escape compact SUV (1.5L EcoBoost GAS / 2.0L EcoBoost GAS 2020-2022 / 2.5L Hybrid / 2.5L Plug-In Hybrid (PHEV, 2021-2025), 8-speed automatic (8F24 / 8F35) on gasoline cars / eCVT on hybrid and PHEV cars, FWD / AWD (AWD via power transfer unit + disconnect rear drive unit), electric power steering as catalogued) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Ford', model: 'Explorer', y0: 2020, y1: 2025,
title: 'Reduction Gear Fluid \u2014 2020\u20132025 Ford Explorer',
oemBrand: 'Ford (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Ford (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Ford source read in this build (2026-12-27 Explorer 2020-2025 research, batches 2309-2313). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. HYBRID SCOPING: the 3.3L gasoline and 3.3L HEV powertrains exist in the catalogued material only as Police/fleet units explicitly not built as retail here - no retail hybrid entry is catalogued for this generation, so this type is HELD with that scoping, never closed as a generation negative in this build. Fitment splits by engine (2.3L EcoBoost / 3.0L EcoBoost ST-Platinum), the 2025 facelift, model year (2020 vs 2021+ oil spec) and drive (RWD / 4WD) take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2020-2025 Ford Explorer mid-size SUV (2.3L EcoBoost GAS turbo I4 / 3.0L EcoBoost GAS twin-turbo V6 (ST/Platinum) as catalogued retail powertrains, 10-speed automatic only, rear-wheel drive base with 4WD variant, 4-wheel disc with electronic parking brake) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Honda', model: 'Odyssey', y0: 2018, y1: 2025,
title: 'Reduction Gear Fluid \u2014 2018\u20132025 Honda Odyssey',
oemBrand: 'Honda (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Honda (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Honda source read in this build (2026-12-27 Odyssey 2018-2025 research, batches 2314-2318). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by transmission (Honda 10-speed vs ZF 9-speed 2018-2019 - ATF-Type 2.0 vs 3.1, never interchangeable), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2018-2025 Honda Odyssey minivan (3.5L SOHC i-VTEC V6 GAS, gasoline direct injection, timing-belt driven, coil-on-plug ignition, Honda 10-speed automatic 2020-2025 + 2018-2019 Touring/Elite / ZF 9-speed automatic 2018-2019 LX/EX/EX-L only, electric power steering, 4-wheel disc with electric parking brake) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Jeep', model: 'Cherokee', y0: 2019, y1: 2023,
title: 'Reduction Gear Fluid \u2014 2019\u20132023 Jeep Cherokee',
oemBrand: 'Jeep (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Jeep (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Jeep (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Jeep/Mopar source read in this build (2026-12-27 Cherokee 2019-2023 research, batches 2319-2323). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.4L 2019-2023 / 3.2L 2019-2022 only / 2.0L Turbo), drive (FWD vs 4WD with PTU/RDM), model year and trim take different parts for many types - turbo hardware is 2.0L-scoped only, timing drive is HELD (no catalogued entry states belt vs chain), the A/C refrigerant split (R-134a vs R-1234yf) is HELD with the underhood label as referee, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2019-2023 Jeep Cherokee (KL) (three gasoline engines: 2.4L Tigershark GAS 2019-2023 / 3.2L V6 GAS 2019-2022 only / 2.0L Turbo Hurricane GAS direct injection 2019-2023, ZF 948TE 9-speed automatic on every KL - Mopar ZF ATF 68218925AB, ATF+4 prohibited, no dipstick, FWD or 4WD with PTU and disconnecting rear drive module on 4WD only, electric power steering, 4-wheel disc with electric parking brake, DOT 3 specified, capless fuel filler, LED exterior lighting) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Hyundai', model: 'Santa Fe', y0: 2021, y1: 2023,
title: 'Reduction Gear Fluid \u2014 2021\u20132023 Hyundai Santa Fe',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-27 Santa Fe 2021-2023 research, batches 2324-2328). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by powertrain (2.5L GAS 2021-2023 / 2.5L Turbo GAS with DCT / 1.6L Turbo Hybrid and Plug-in Hybrid), drive (FWD vs HTRAC AWD - transfer-case and rear-differential types are AWD only), model year and trim take different parts for many types - hybrid-system types are hybrid/PHEV-scoped only, turbo hardware is 2.5T/1.6T-scoped, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2021-2023 Hyundai Santa Fe (TM facelift) (gasoline and hybrid powertrains as catalogued: 2.5L Smartstream GDI GAS / 2.5L Turbo GAS with 8-speed wet DCT / 1.6L Turbo Hybrid and Plug-in Hybrid with 6-speed automatic, no diesel and no manual transmission catalogued, front-wheel drive or HTRAC all-wheel drive with transfer case and rear differential on AWD only, electric power steering MDPS - no fluid, 4-wheel disc brakes with electric parking brake, DOT 4 brake fluid specified, R-1234yf refrigerant, LED headlamps) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Kia', model: 'Telluride', y0: 2020, y1: 2025,
title: 'Reduction Gear Fluid \u2014 2020\u20132025 Kia Telluride',
oemBrand: 'Kia (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Kia (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Kia source read in this build (2026-12-27 Telluride 2020-2025 research, batches 2329-2333). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by drive (FWD vs AWD - transfer-case and rear-differential types are AWD only), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2020-2025 Kia Telluride (3.8L V6 GDI gasoline only as catalogued - no diesel, no turbocharged and no hybrid or electric variant in this range, 8-speed automatic only, front-wheel drive or all-wheel drive, motor-driven electric power steering MDPS - no hydraulic fluid, 4-wheel disc brakes, DOT 4 brake fluid preferred where the year split allows (2020-2021 cars specify DOT 3 or DOT 4; 2022-2025 specify DOT 4 LV - see the brake-fluid entries), R-1234yf refrigerant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Hyundai', model: 'Tucson', y0: 2022, y1: 2025,
title: 'Reduction Gear Fluid \u2014 2022\u20132025 Hyundai Tucson',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-27 Tucson NX4 2022-2025 research, batches 2334-2338). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by powertrain (2.5L gas vs 1.6T Hybrid/PHEV - oil filters, air filters, coolant circuits and ATF specs differ and never cross), drive (FWD vs AWD - transfer-case and rear-differential types are AWD only), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Turbo and hybrid/inverter types are REAL and hybrid-scoped on this car, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2022-2025 Hyundai Tucson NX4 (2.5L Smartstream GDI gasoline naturally aspirated / 1.6L Turbo Hybrid and Plug-in Hybrid G1.6 T-GDI as catalogued - no diesel catalogued for this generation, automatic only: gas 8-speed ATF SP-IV / hybrid 6-speed ATF SP4M-1, never interchangeable, front-wheel drive or AWD, motor-driven electric power steering MDPS - no hydraulic fluid, 4-wheel disc brakes with electric parking brake, DOT-4 LV brake fluid (the prior TL generation DOT 3-or-4 allowance does NOT carry over), front lighting all LED, R-1234yf refrigerant) as catalogued for this range - never import TL 2016-2021 specs) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Mazda', model: 'CX-5', y0: 2017, y1: 2025,
title: 'Reduction Gear Fluid \u2014 2017\u20132025 Mazda CX-5',
oemBrand: 'Mazda (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Mazda (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Mazda (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Mazda source read in this build (2026-12-27 CX-5 KF 2017-2025 research, batches 2339-2343). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by powertrain (2.5L naturally aspirated vs 2.5L Turbo - oil filters, air filters, plugs and coolant circuits differ and never cross; the cylinder-deactivation plug split is real), drive (FWD vs AWD - transfer-case and rear-differential types are AWD only), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Turbo types are REAL on the 2.5T, never negatives. Glow plugs stay HELD: a 2019-only US diesel sat outside the catalogued entries. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2025 Mazda CX-5 KF (SKYACTIV-G 2.5L naturally aspirated GAS / 2.5L Turbo GAS 2019-2025 as catalogued, chain-driven, coil-on-plug, 6-speed automatic only, front-wheel drive or AWD, electric power steering - no hydraulic pump, 4-wheel disc brakes with electric parking brake) as catalogued for this range - a 2019-only US diesel sat outside the catalogued entries, so diesel-only types stay HELD, never whole-range negatives) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Toyota', model: 'Sienna', y0: 2021, y1: 2025,
title: 'Reduction Gear Fluid \u2014 2021\u20132025 Toyota Sienna',
oemBrand: 'Toyota (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Toyota (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Toyota source read in this build (2026-12-27 Sienna XL40 2021-2025 research, batches 2344-2348). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by drive (FWD vs AWD - the rear electric motor types are AWD only), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Hybrid and inverter types are REAL on this car, never negatives. The high-pressure fuel pump types are REAL (A25A-FXS D-4S direct injection), never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2021-2025 Toyota Sienna XL40 (2.5L A25A-FXS GAS hybrid only as catalogued, chain-driven, coil-on-plug, D-4S, eCVT hybrid transaxle, front-wheel drive or AWD with an electric rear motor - no propeller shaft, electric power steering, no accessory drive belt - electric water pump, 4-wheel disc brakes with electric parking brake, minivan liftgate body) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Kia', model: 'Sorento', y0: 2021, y1: 2025,
title: 'Reduction Gear Fluid \u2014 2021\u20132025 Kia Sorento',
oemBrand: 'Kia (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Kia (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Kia source read in this build (2026-12-27 Sorento MQ4 2021-2025 research, batches 2349-2353). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by powertrain (2.5L / 2.5L Turbo DCT / 1.6L Turbo Hybrid-PHEV), drive (FWD vs AWD - transfer-case and rear-differential types are AWD only), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Turbo and hybrid/inverter types are REAL on this car, never negatives. Timing types stay HELD on this evidence (chain-driven Smartstream, no primary number verified first-hand). Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2021-2025 Kia Sorento MQ4 (2.5L Smartstream GDI GAS / 2.5L Turbo GDI GAS 8-speed wet DCT / 1.6L Turbo Hybrid + Plug-in Hybrid 6-speed automatic as catalogued, front-wheel drive or AWD, MDPS electric power steering, 4-wheel disc brakes with electric parking brake, SUV liftgate body) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Jeep', model: 'Grand Cherokee', y0: 2021, y1: 2025,
title: 'Reduction Gear Fluid \u2014 2021\u20132025 Jeep Grand Cherokee',
oemBrand: 'Jeep (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Jeep (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Jeep (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Mopar source read in this build (2026-12-27 Grand Cherokee WL 2021-2025 research, batches 2354-2358). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by powertrain (3.6L V6 / 5.7L V8 / 2.0L Turbo 4xe plug-in hybrid), drive (RWD vs 4x4 - transfer-case and differential types are 4x4 only), body (two-row WL74 vs three-row L WL75), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Turbo and hybrid/inverter types are REAL on the 4xe, never negatives. Timing types stay HELD on this evidence (all catalogued engines are chain-driven, no primary number verified first-hand). Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2021-2025 Jeep Grand Cherokee WL (three-row Grand Cherokee L WL75 from 2021 and two-row WL74 from 2022, as catalogued for this range; 3.6L Pentastar V6 GAS / 5.7L HEMI V8 GAS / 2.0L Turbo 4xe plug-in hybrid GAS, 8-speed automatic only, rear-wheel drive or 4x4, electric power steering, 4-wheel disc brakes with electric parking brake, SUV liftgate body) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Subaru', model: 'Crosstrek', y0: 2018, y1: 2023,
title: 'Reduction Gear Fluid \u2014 2018\u20132023 Subaru Crosstrek',
oemBrand: 'Subaru (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Subaru (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Subaru (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Subaru source read in this build (2026-12-27 Crosstrek GT 2018-2023 research, batches 2359-2363). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by powertrain (2.0L FB20 / 2.5L FB25 / Hybrid plug-in hybrid), transmission (CVT vs 6-speed manual - clutch and manual-fluid types are manual only), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Hybrid/inverter types are REAL on the 2019-2023 Crosstrek Hybrid, never negatives. Timing types stay HELD on this evidence (all catalogued engines are chain-driven, no primary number verified first-hand). Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2018-2023 Subaru Crosstrek GT (second generation, as catalogued for this range; FB20 2.0L GAS / FB25 2.5L GAS from 2021, both naturally aspirated and timing-chain driven, Lineartronic CVT or 6-speed manual, all-wheel drive only, electric power steering, 4-wheel disc brakes, SUV liftgate body; Crosstrek Hybrid plug-in hybrid 2019-2023 is real on this generation) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Hyundai', model: 'Sonata', y0: 2020, y1: 2025,
title: 'Reduction Gear Fluid \u2014 2018\u20132023 Subaru Crosstrek',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-27 Sonata DN8 2020-2025 research, batches 2364-2368). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by powertrain (2.5L NA / 1.6L Turbo / 2.5L Turbo N Line / 2.0L Hybrid), transmission (8-speed automatic vs 8-speed wet DCT vs 6-speed Hybrid automatic), drive (FWD vs AWD from 2024 on the 2.5L NA), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Hybrid/inverter and turbo types are REAL on this generation, never negatives. Timing types stay HELD on this evidence (all catalogued engines are chain-driven, no primary number verified first-hand). Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2020-2025 Hyundai Sonata DN8 (eighth generation, as catalogued for this range; 2.5L Smartstream naturally aspirated GAS / 1.6L Turbo GAS / 2.5L Turbo GAS N Line / 2.0L Hybrid GAS, all timing-chain driven, 8-speed automatic or 8-speed wet DCT (N Line) or 6-speed automatic (Hybrid), front-wheel drive with all-wheel drive available on the 2.5L NA from 2024, electric power steering, 4-wheel disc brakes, sedan trunk body; Sonata Hybrid is real on this generation) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Ford', model: 'Bronco', y0: 2021, y1: 2025,
title: 'Reduction Gear Fluid \u2014 2021\u20132025 Ford Bronco',
oemBrand: 'Ford (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Ford (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Ford source read in this build (2026-12-27 Bronco U725 2021-2025 research, batches 2369-2373). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.3L / 2.7L / 3.0L Raptor), transmission (7-speed manual on the 2.3L vs 10-speed automatic), body (2-door vs 4-door), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Turbocharger and timing-chain types are REAL on every catalogued Bronco engine, and clutch / manual-transmission types are REAL on the 2.3L manual, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2021-2025 Ford Bronco sixth generation U725 (full-size SUV as catalogued for this range; 2.3L EcoBoost I4 GAS / 2.7L EcoBoost V6 GAS / 3.0L EcoBoost V6 GAS Raptor, all turbocharged timing-chain gasoline engines, 7-speed manual on the 2.3L only or 10-speed automatic, part-time four-wheel drive with transfer case, electric power-assisted steering, 4-wheel disc brakes, 2-door and 4-door with removable roof and doors and a rear swing gate; no hybrid, no diesel and no factory sunroof on this generation) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Ford', model: 'Mustang', y0: 2015, y1: 2023,
title: 'Reduction Gear Fluid \u2014 2015\u20132023 Ford Mustang',
oemBrand: 'Ford (OEM reference)', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Ford (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM reference)', part: 'Reduction Gear Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Ford source read in this build (2026-12-27 Mustang S550 2015-2023 research, batches 2375-2379). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.3L EcoBoost / 3.7L V6 / 5.0L V8 / 5.2L Shelby), transmission (6-speed manual vs automatic), body (coupe vs convertible), model year and trim (including Performance Pack / Shelby) take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Turbocharger type is REAL on the 2.3L EcoBoost only, timing-chain types are REAL on every catalogued Mustang engine, and clutch / manual-transmission types are REAL on the manual cars, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2015-2023 Ford Mustang sixth generation S550 (coupe and convertible as catalogued for this range; 2.3L EcoBoost I4 GAS turbocharged / 3.7L V6 GAS 2015-2017 / 5.0L Coyote V8 GAS / 5.2L Shelby V8 GAS, all timing-chain gasoline engines, 6-speed manual or 6-speed automatic on early cars or 10-speed automatic, rear-wheel drive, electric power-assisted steering, 4-wheel disc brakes, trunk body; no hybrid, no diesel and no factory sunroof on this generation) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [26681,29219,29410,29764,30182,30403,31885,35980,36585,36860,40361,41573,41872,42171,42463,42748,43036,43321,43592,43892,44198,44505,44808,45084,45391]);
RPF_REGISTER("g|2007", [
{
partId: 'e-lsd-fluid', make: 'Lexus', model: 'TX 350', engine: '2.4L Turbo', y0: 2024, y1: 2026,
title: 'e-LSD Fluid - 2024-2026 Lexus TX 350 2.4L Turbo (T24A-FTS) (HELD)',
oemBrand: 'Lexus', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Lexus', part: 'e-LSD Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus', part: 'e-LSD Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an e-LSD fluid product was not verified in this build - whether this car is fitted with an electronic limited-slip unit and its fluid are confirmed on the car before buying; do not buy e-LSD fluid for a car without that unit. Held honestly: no number for this part was verified in a primary Lexus/Toyota source read in this build (the 2026-12-19 whole-car research for batches 1594-1598, TX 350 cooling/transmission/suspension). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'e-LSD Fluid - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Infiniti', part: 'e-LSD Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'e-LSD Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the electronic limited-slip arrangement, where fitted, and its fluid specification were not verified in this build - whether the specific car carries such a unit is confirmed on the car before ordering. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Audi', model: 'A4', y0: 2009, y1: 2016,
title: 'e-LSD Fluid - 2009-2016 Audi A4 (2.0T) (HELD)',
oemBrand: 'Genuine VW/Audi', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Genuine VW/Audi', part: 'e-LSD Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'e-LSD Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> NOT APPLICABLE as an electronic-LSD fluid on this car - the quattro rear differential is a mechanical unit covered in the rear-differential entries; no fluid is printed here. Held honestly: no number for this part was verified in a primary VW/Audi source read in this build (the 2026-12-21 whole-car research for batches 1691-1695). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Toyota', model: 'RAV4', y0: 2019, y1: 2025,
title: 'e-LSD Fluid - 2019-2025 Toyota RAV4 (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'e-LSD Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'e-LSD Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an electronically controlled coupling / e-LSD arrangement IS fitted on certain all-wheel-drive forms of this family (fitment is by drivetrain form, so the actual car is the referee); no e-LSD-specific fluid number was verified in this build, so none is printed - the specification for the actual unit is read from the Toyota service information, never assumed. (front-wheel-drive and all-wheel-drive forms differ - the drivetrain fitted to the actual car is the referee) Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-21 whole-car research for batches 1762-1766). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Honda', model: 'CR-V', y0: 2017, y1: 2022,
title: 'e-LSD Fluid - 2017-2022 Honda CR-V (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'e-LSD Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'e-LSD Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this entry is held, not marked not equipped: no electronic limited-slip differential fluid call is printed for this range until a primary Honda source confirms such a unit and its fluid on the exact driveline fitted. (engines differ - 2.4L naturally aspirated I4 on the 2017-2019 LX, 1.5L turbocharged I4 on most 2017-2022 forms, and the 2.0L two-motor hybrid on 2020-2022 Hybrid forms in the US range catalogued here; FWD and AWD differ - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-23 continuation research for batches 1938-1942). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'e-LSD Fluid — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Toyota', model: 'Highlander', y0: 2020, y1: 2024,
title: 'e-LSD Fluid — 2020–2024 Toyota Highlander',
oemBrand: 'Toyota (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Toyota (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Toyota source read in this build (2026-12-26 Highlander research, batches 2212-2216). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year and engine in this range - 2020-2022 V6, 2023-2024 turbo, and Hybrid take different parts for many types, and the vehicle fitted is the referee, proven before ordering. (2020-2024 Toyota Highlander (XU70), 3.5L 2GR-FKS V6 GAS (2020-2022), 2.4L T24A-FTS turbo GAS (2023-2024) or 2.5L A25A-FXS Hybrid GAS, FWD or AWD, 8-speed automatic (gas) / eCVT (hybrid) as catalogued in this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Honda', model: 'CR-V', y0: 2023, y1: 2025,
title: 'e-LSD Fluid — 2023–2025 Honda CR-V',
oemBrand: 'Honda (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Honda (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Honda source read in this build (2026-12-26 CR-V research, batches 2217-2221). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, engine and drivetrain in this range - 1.5L turbo gas and 2.0L Hybrid take different parts for many types, FWD vs AWD likewise, and the vehicle fitted is the referee, proven before ordering. (2023-2025 Honda CR-V (6th generation), 1.5L L15BE turbo GAS or 2.0L Hybrid GAS (e:HEV), FWD or AWD, CVT (gas) / eCVT (hybrid) as catalogued in this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'e-LSD Fluid \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Ford', model: 'Explorer', y0: 2020, y1: 2025,
title: 'e-LSD Fluid \u2014 2020\u20132025 Ford Explorer',
oemBrand: 'Ford (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Ford (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Ford source read in this build (2026-12-27 Explorer 2020-2025 research, batches 2309-2313). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.3L EcoBoost / 3.0L EcoBoost ST-Platinum), the 2025 facelift, model year (2020 vs 2021+ oil spec) and drive (RWD / 4WD) take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2020-2025 Ford Explorer mid-size SUV (2.3L EcoBoost GAS turbo I4 / 3.0L EcoBoost GAS twin-turbo V6 (ST/Platinum) as catalogued retail powertrains, 10-speed automatic only, rear-wheel drive base with 4WD variant, 4-wheel disc with electronic parking brake) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Honda', model: 'Odyssey', y0: 2018, y1: 2025,
title: 'e-LSD Fluid \u2014 2018\u20132025 Honda Odyssey',
oemBrand: 'Honda (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Honda (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Honda source read in this build (2026-12-27 Odyssey 2018-2025 research, batches 2314-2318). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by transmission (Honda 10-speed vs ZF 9-speed 2018-2019 - ATF-Type 2.0 vs 3.1, never interchangeable), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2018-2025 Honda Odyssey minivan (3.5L SOHC i-VTEC V6 GAS, gasoline direct injection, timing-belt driven, coil-on-plug ignition, Honda 10-speed automatic 2020-2025 + 2018-2019 Touring/Elite / ZF 9-speed automatic 2018-2019 LX/EX/EX-L only, electric power steering, 4-wheel disc with electric parking brake) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Jeep', model: 'Cherokee', y0: 2019, y1: 2023,
title: 'e-LSD Fluid \u2014 2019\u20132023 Jeep Cherokee',
oemBrand: 'Jeep (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Jeep (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Jeep (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Jeep/Mopar source read in this build (2026-12-27 Cherokee 2019-2023 research, batches 2319-2323). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.4L 2019-2023 / 3.2L 2019-2022 only / 2.0L Turbo), drive (FWD vs 4WD with PTU/RDM), model year and trim take different parts for many types - turbo hardware is 2.0L-scoped only, timing drive is HELD (no catalogued entry states belt vs chain), the A/C refrigerant split (R-134a vs R-1234yf) is HELD with the underhood label as referee, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2019-2023 Jeep Cherokee (KL) (three gasoline engines: 2.4L Tigershark GAS 2019-2023 / 3.2L V6 GAS 2019-2022 only / 2.0L Turbo Hurricane GAS direct injection 2019-2023, ZF 948TE 9-speed automatic on every KL - Mopar ZF ATF 68218925AB, ATF+4 prohibited, no dipstick, FWD or 4WD with PTU and disconnecting rear drive module on 4WD only, electric power steering, 4-wheel disc with electric parking brake, DOT 3 specified, capless fuel filler, LED exterior lighting) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Hyundai', model: 'Santa Fe', y0: 2021, y1: 2023,
title: 'e-LSD Fluid \u2014 2021\u20132023 Hyundai Santa Fe',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-27 Santa Fe 2021-2023 research, batches 2324-2328). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by powertrain (2.5L GAS 2021-2023 / 2.5L Turbo GAS with DCT / 1.6L Turbo Hybrid and Plug-in Hybrid), drive (FWD vs HTRAC AWD - transfer-case and rear-differential types are AWD only), model year and trim take different parts for many types - hybrid-system types are hybrid/PHEV-scoped only, turbo hardware is 2.5T/1.6T-scoped, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2021-2023 Hyundai Santa Fe (TM facelift) (gasoline and hybrid powertrains as catalogued: 2.5L Smartstream GDI GAS / 2.5L Turbo GAS with 8-speed wet DCT / 1.6L Turbo Hybrid and Plug-in Hybrid with 6-speed automatic, no diesel and no manual transmission catalogued, front-wheel drive or HTRAC all-wheel drive with transfer case and rear differential on AWD only, electric power steering MDPS - no fluid, 4-wheel disc brakes with electric parking brake, DOT 4 brake fluid specified, R-1234yf refrigerant, LED headlamps) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Kia', model: 'Telluride', y0: 2020, y1: 2025,
title: 'e-LSD Fluid \u2014 2020\u20132025 Kia Telluride',
oemBrand: 'Kia (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Kia (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Kia source read in this build (2026-12-27 Telluride 2020-2025 research, batches 2329-2333). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by drive (FWD vs AWD - transfer-case and rear-differential types are AWD only), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2020-2025 Kia Telluride (3.8L V6 GDI gasoline only as catalogued - no diesel, no turbocharged and no hybrid or electric variant in this range, 8-speed automatic only, front-wheel drive or all-wheel drive, motor-driven electric power steering MDPS - no hydraulic fluid, 4-wheel disc brakes, DOT 4 brake fluid preferred where the year split allows (2020-2021 cars specify DOT 3 or DOT 4; 2022-2025 specify DOT 4 LV - see the brake-fluid entries), R-1234yf refrigerant) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Hyundai', model: 'Tucson', y0: 2022, y1: 2025,
title: 'e-LSD Fluid \u2014 2022\u20132025 Hyundai Tucson',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-27 Tucson NX4 2022-2025 research, batches 2334-2338). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by powertrain (2.5L gas vs 1.6T Hybrid/PHEV - oil filters, air filters, coolant circuits and ATF specs differ and never cross), drive (FWD vs AWD - transfer-case and rear-differential types are AWD only), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Turbo and hybrid/inverter types are REAL and hybrid-scoped on this car, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2022-2025 Hyundai Tucson NX4 (2.5L Smartstream GDI gasoline naturally aspirated / 1.6L Turbo Hybrid and Plug-in Hybrid G1.6 T-GDI as catalogued - no diesel catalogued for this generation, automatic only: gas 8-speed ATF SP-IV / hybrid 6-speed ATF SP4M-1, never interchangeable, front-wheel drive or AWD, motor-driven electric power steering MDPS - no hydraulic fluid, 4-wheel disc brakes with electric parking brake, DOT-4 LV brake fluid (the prior TL generation DOT 3-or-4 allowance does NOT carry over), front lighting all LED, R-1234yf refrigerant) as catalogued for this range - never import TL 2016-2021 specs) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Kia', model: 'Sorento', y0: 2021, y1: 2025,
title: 'e-LSD Fluid \u2014 2021\u20132025 Kia Sorento',
oemBrand: 'Kia (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Kia (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Kia source read in this build (2026-12-27 Sorento MQ4 2021-2025 research, batches 2349-2353). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by powertrain (2.5L / 2.5L Turbo DCT / 1.6L Turbo Hybrid-PHEV), drive (FWD vs AWD - transfer-case and rear-differential types are AWD only), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Turbo and hybrid/inverter types are REAL on this car, never negatives. Timing types stay HELD on this evidence (chain-driven Smartstream, no primary number verified first-hand). Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2021-2025 Kia Sorento MQ4 (2.5L Smartstream GDI GAS / 2.5L Turbo GDI GAS 8-speed wet DCT / 1.6L Turbo Hybrid + Plug-in Hybrid 6-speed automatic as catalogued, front-wheel drive or AWD, MDPS electric power steering, 4-wheel disc brakes with electric parking brake, SUV liftgate body) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Jeep', model: 'Grand Cherokee', y0: 2021, y1: 2025,
title: 'e-LSD Fluid \u2014 2021\u20132025 Jeep Grand Cherokee',
oemBrand: 'Jeep (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Jeep (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Jeep (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Mopar source read in this build (2026-12-27 Grand Cherokee WL 2021-2025 research, batches 2354-2358). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by powertrain (3.6L V6 / 5.7L V8 / 2.0L Turbo 4xe plug-in hybrid), drive (RWD vs 4x4 - transfer-case and differential types are 4x4 only), body (two-row WL74 vs three-row L WL75), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Turbo and hybrid/inverter types are REAL on the 4xe, never negatives. Timing types stay HELD on this evidence (all catalogued engines are chain-driven, no primary number verified first-hand). Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2021-2025 Jeep Grand Cherokee WL (three-row Grand Cherokee L WL75 from 2021 and two-row WL74 from 2022, as catalogued for this range; 3.6L Pentastar V6 GAS / 5.7L HEMI V8 GAS / 2.0L Turbo 4xe plug-in hybrid GAS, 8-speed automatic only, rear-wheel drive or 4x4, electric power steering, 4-wheel disc brakes with electric parking brake, SUV liftgate body) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Subaru', model: 'Crosstrek', y0: 2018, y1: 2023,
title: 'e-LSD Fluid \u2014 2018\u20132023 Subaru Crosstrek',
oemBrand: 'Subaru (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Subaru (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Subaru (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Subaru source read in this build (2026-12-27 Crosstrek GT 2018-2023 research, batches 2359-2363). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by powertrain (2.0L FB20 / 2.5L FB25 / Hybrid plug-in hybrid), transmission (CVT vs 6-speed manual - clutch and manual-fluid types are manual only), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Hybrid/inverter types are REAL on the 2019-2023 Crosstrek Hybrid, never negatives. Timing types stay HELD on this evidence (all catalogued engines are chain-driven, no primary number verified first-hand). Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2018-2023 Subaru Crosstrek GT (second generation, as catalogued for this range; FB20 2.0L GAS / FB25 2.5L GAS from 2021, both naturally aspirated and timing-chain driven, Lineartronic CVT or 6-speed manual, all-wheel drive only, electric power steering, 4-wheel disc brakes, SUV liftgate body; Crosstrek Hybrid plug-in hybrid 2019-2023 is real on this generation) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Hyundai', model: 'Sonata', y0: 2020, y1: 2025,
title: 'e-LSD Fluid \u2014 2018\u20132023 Subaru Crosstrek',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-27 Sonata DN8 2020-2025 research, batches 2364-2368). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by powertrain (2.5L NA / 1.6L Turbo / 2.5L Turbo N Line / 2.0L Hybrid), transmission (8-speed automatic vs 8-speed wet DCT vs 6-speed Hybrid automatic), drive (FWD vs AWD from 2024 on the 2.5L NA), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Hybrid/inverter and turbo types are REAL on this generation, never negatives. Timing types stay HELD on this evidence (all catalogued engines are chain-driven, no primary number verified first-hand). Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2020-2025 Hyundai Sonata DN8 (eighth generation, as catalogued for this range; 2.5L Smartstream naturally aspirated GAS / 1.6L Turbo GAS / 2.5L Turbo GAS N Line / 2.0L Hybrid GAS, all timing-chain driven, 8-speed automatic or 8-speed wet DCT (N Line) or 6-speed automatic (Hybrid), front-wheel drive with all-wheel drive available on the 2.5L NA from 2024, electric power steering, 4-wheel disc brakes, sedan trunk body; Sonata Hybrid is real on this generation) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Ford', model: 'Bronco', y0: 2021, y1: 2025,
title: 'e-LSD Fluid \u2014 2021\u20132025 Ford Bronco',
oemBrand: 'Ford (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Ford (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Ford source read in this build (2026-12-27 Bronco U725 2021-2025 research, batches 2369-2373). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.3L / 2.7L / 3.0L Raptor), transmission (7-speed manual on the 2.3L vs 10-speed automatic), body (2-door vs 4-door), model year and trim take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Turbocharger and timing-chain types are REAL on every catalogued Bronco engine, and clutch / manual-transmission types are REAL on the 2.3L manual, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2021-2025 Ford Bronco sixth generation U725 (full-size SUV as catalogued for this range; 2.3L EcoBoost I4 GAS / 2.7L EcoBoost V6 GAS / 3.0L EcoBoost V6 GAS Raptor, all turbocharged timing-chain gasoline engines, 7-speed manual on the 2.3L only or 10-speed automatic, part-time four-wheel drive with transfer case, electric power-assisted steering, 4-wheel disc brakes, 2-door and 4-door with removable roof and doors and a rear swing gate; no hybrid, no diesel and no factory sunroof on this generation) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Ford', model: 'Mustang', y0: 2015, y1: 2023,
title: 'e-LSD Fluid \u2014 2015\u20132023 Ford Mustang',
oemBrand: 'Ford (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Ford (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Ford source read in this build (2026-12-27 Mustang S550 2015-2023 research, batches 2375-2379). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by engine (2.3L EcoBoost / 3.7L V6 / 5.0L V8 / 5.2L Shelby), transmission (6-speed manual vs automatic), body (coupe vs convertible), model year and trim (including Performance Pack / Shelby) take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Turbocharger type is REAL on the 2.3L EcoBoost only, timing-chain types are REAL on every catalogued Mustang engine, and clutch / manual-transmission types are REAL on the manual cars, never negatives. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2015-2023 Ford Mustang sixth generation S550 (coupe and convertible as catalogued for this range; 2.3L EcoBoost I4 GAS turbocharged / 3.7L V6 GAS 2015-2017 / 5.0L Coyote V8 GAS / 5.2L Shelby V8 GAS, all timing-chain gasoline engines, 6-speed manual or 6-speed automatic on early cars or 10-speed automatic, rear-wheel drive, electric power-assisted steering, 4-wheel disc brakes, trunk body; no hybrid, no diesel and no factory sunroof on this generation) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [28544,28996,29489,30166,31875,36289,36574,36849,39130,41562,41861,42159,42452,42737,43025,43881,44187,44494,44797,45074,45376]);
