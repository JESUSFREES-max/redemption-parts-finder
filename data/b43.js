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
], [1828,1844,1881]);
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
], [2215,2804,16685]);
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
], [3130,3139,3832,4193,5745,24065]);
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
], [3369,3378]);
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
], [4078,4088,4110,4391]);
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
], [4346,4422,4559]);
RPF_REGISTER("g|790", [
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
], [5704,6937]);
RPF_REGISTER("g|889", [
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
], [8664,14782,19485]);
RPF_REGISTER("g|907", [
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
], [9317,9477]);
RPF_REGISTER("g|916", [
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
], [9333,9492]);
RPF_REGISTER("g|1450", [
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
], [15456,15532]);
RPF_REGISTER("g|1476", [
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
], [15500,15721,16599,25117]);
RPF_REGISTER("g|1671", [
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
], [19700,19742,19910]);
RPF_REGISTER("g|1705", [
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
], [20529,20613]);
RPF_REGISTER("g|1726", [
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
], [20801,20802,20868]);
RPF_REGISTER("g|1863", [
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
], [23238,23288,23338]);
RPF_REGISTER("g|1869", [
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
], [23314,23324,23354]);
RPF_REGISTER("g|1942", [
{
partId: 'valve-cover-gasket', make: 'Ford', model: 'F-250 Super Duty', y0: 2000, y1: 2000,
title: 'Valve Cover Gasket — 2000 Ford F-250 Super Duty 7.3L Power Stroke Diesel (HELD)',
oemBrand: 'Ford', oemPart: 'Valve Cover Gasket — number HELD',
rows: [
{ brand: 'Ford', part: 'Valve Cover Gasket — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford', part: 'Valve Cover Gasket — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no valve cover gasket number was verified in a primary Ford source read this run; the leading secondary candidate in the research file is unverified and is NOT printed. Job shape matters: one gasket per side (the whole job takes two), and on this engine the gasket carries the injector/glow-plug electrical pass-through connector while the under-valve-cover harness is a separate part — the 1994-1997 gasket design is different and must not be merged with the 1999-2003 design. Confirm by VIN in the Ford catalog, and price the job quantity (set of 2) when live rows are hunted. Grey rows are placeholders only.'
},
{
partId: 'valve-cover-gasket', make: 'Hyundai', model: 'Elantra', y0: 2013, y1: 2013,
title: 'Valve Cover Gasket — 2013 Hyundai Elantra Sedan 1.8L Nu MPI (HELD)',
oemBrand: 'Hyundai', oemPart: 'Valve Cover Gasket — number HELD',
rows: [
{ brand: 'Hyundai', part: 'Valve Cover Gasket — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Valve Cover Gasket — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> secondary sources read in this build give conflicting gasket numbers for the 1.8L Nu (and the spark-plug tube seals are cross-referenced separately), and no Hyundai catalog page settled which is correct for the 2013 sedan. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (sources read in the 2026-12-17 whole-car research: the 2013 Elantra sedan Owner\'s Manual (US edition), the 2013 Elantra (MD) Hyundai service manual, and Hyundai TSBs/brochure material cited on the face of each entry) — no Hyundai catalog page tying a number to the 2013 Elantra 1.8L was read, so no number is printed rather than guessed. Grey rows are placeholders only — live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Honda', model: 'CR-V', y0: 2016, y1: 2016,
title: 'Valve Cover Gasket - 2016 Honda CR-V 2.4L K24W9 (HELD)',
oemBrand: 'Honda', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Honda', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a valve cover gasket IS fitted on the K24W9 rocker cover and is renewed when the cover comes off (spark plug tube seals ride with it on this engine family). Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-17 whole-car research for these batches: the 2016 CR-V Owners Manual Ver.3 00X31-T0A-6401, Honda service bulletins 16-011 / 11-053 / 24-073, and Honda dealer catalog pages) - no Honda catalog page tying a number to the 2016 CR-V 2.4L was read, so no number is printed rather than guessed. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Lexus', model: 'RX 450h', y0: 2011, y1: 2011,
title: 'Valve Cover Gasket - 2011 Lexus RX 450h 3.5L V6 Hybrid (HELD)',
oemBrand: 'Lexus', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Lexus', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> valve cover gaskets ARE fitted - one per cylinder-head cover - but the V6 has TWO banks and the bank 1 and bank 2 cover gaskets are different parts, and the job also involves the spark-plug tube seals, which Lexus catalogue separately. The only application list read in this build that names the 2010-2015 RX 450h for a valve cover gasket set is an aftermarket maker\'s (Fel-Pro) list for its own set - that verifies an aftermarket set exists, not a Lexus part number - and no Lexus dealer catalog page tying a Lexus gasket number for either bank to the US 2011 RX 450h was read, so no number is printed rather than guessed. Confirm bank (front vs rear cover) and whether tube seals are included, and confirm by VIN before ordering. Held honestly: no number for this part was verified in a primary Lexus/Toyota source read in this build (the 2026-12-18 whole-car research for this batch: Lexus service bulletins L-SB-0127-11 Rev2 and L-SB-0155-11 Rev1, Toyota OEM catalog pages at autoparts.toyota.com, and Lexus dealer catalog searches via parts.lexus.com). Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Subaru', model: 'Forester', y0: 2017, y1: 2017,
title: 'Valve Cover Gasket - 2017 Subaru Forester 2.5L FB25 (HELD)',
oemBrand: 'Subaru', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Subaru', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> valve (rocker) cover gaskets ARE fitted, left and right banks on the boxer; their numbers were not verified in this build - on an FB engine an oil leak at the cover is distinguished from the cam carrier / timing cover leaks first, then the correct bank\'s gasket is ordered by VIN. Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-18 whole-car research for batches 1413-1417: the 2017 Forester Owner\'s Manual A8220BE-A specification pages and the Subaru 2017 Forester media specifications, both read this run, and Subaru dealer catalog searches via parts.subaru.com, which returned no number tied to this car for this part type). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Subaru', model: 'Forester', y0: 2015, y1: 2015,
title: 'Valve Cover Gasket - 2015 Subaru Forester 2.5L FB25 (HELD)',
oemBrand: 'Subaru', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Subaru', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> valve cover gaskets ARE fitted (one per bank, with plug-tube seals); the set number was not verified in this build - count the plug-tube seals in any set before ordering so they are not double-bought. Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-18 whole-car research for batches 1433-1437, and Subaru dealer catalog searches via parts.subaru.com, which returned no number tied to this car for this part type). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Honda', model: 'Accord', y0: 2013, y1: 2013,
title: 'Valve Cover Gasket - 2013 Honda Accord 2.4L (HELD)',
oemBrand: 'Honda', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Honda', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a valve cover gasket IS fitted; its number was not verified in this build - this is the gasket disturbed for the PCV/valve-cover work on this car (Boniface job, INV-000345). Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-18 whole-car research for batches 1456-1460). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Honda', model: 'Accord', y0: 2017, y1: 2017,
title: 'Valve Cover Gasket - 2017 Honda Accord 2.4L (HELD)',
oemBrand: 'Honda', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Honda', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a valve cover gasket IS fitted; its number was not verified in this build. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-18 whole-car research for batches 1476-1480). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Kia', model: 'Sorento', y0: 2018, y1: 2018,
title: 'Valve Cover Gasket - 2018 Kia Sorento 2.4L GDI (HELD)',
oemBrand: 'Kia', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Kia', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a valve cover gasket IS fitted; its number was not verified in this build - an oil leak at the cover is proven by cleaning and re-inspection before ordering (this car came in for oil-leak diagnosis, INV-000346). Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-18 whole-car research for batches 1496-1500). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Kia', model: 'Sorento', y0: 2020, y1: 2020,
title: 'Valve Cover Gasket - 2020 Kia Sorento 3.3L V6 (HELD)',
oemBrand: 'Kia', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Kia', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> valve cover gaskets ARE fitted, one per bank on this V6; their numbers were not verified in this build - count both banks and any spark-plug tube seals the job needs before ordering, so the job is priced whole. Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-19 whole-car research for batches 1520-1523). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Toyota', model: 'Corolla', y0: 1998, y1: 1998,
title: 'Valve Cover Gasket - 1998 Toyota Corolla 1.8L (HELD)',
oemBrand: 'Toyota', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Toyota', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a valve cover gasket IS fitted; its number was not verified in this build - an oil leak is proven to be this gasket and not the PCV or seals first. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-19 whole-car research for batches 1544-1548). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Chevrolet', model: 'Monte Carlo', y0: 1998, y1: 1998,
title: 'Valve Cover Gasket - 1998 Chevrolet Monte Carlo 3.1L (HELD)',
oemBrand: 'Chevrolet', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> valve cover gaskets ARE fitted; their numbers by bank were not verified in this build - a gasket is renewed on proven leakage, and the bolt seals are counted with the job. Held honestly: no number for this part was verified in a primary Chevrolet source read in this build (the 2026-12-19 whole-car research for batches 1564-1568, Monte Carlo open). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Lexus', model: 'TX 350', engine: '2.4L Turbo', y0: 2024, y1: 2026,
title: 'Valve Cover Gasket - 2024-2026 Lexus TX 350 2.4L Turbo (T24A-FTS) (HELD)',
oemBrand: 'Lexus', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Lexus', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a valve cover gasket IS fitted; its number was not verified in this build - a gasket is replaced on proven leakage, with the cover and fasteners inspected first. Held honestly: no number for this part was verified in a primary Lexus/Toyota source read in this build (the 2026-12-19 whole-car research for batches 1589-1593, TX 350 engine/cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Dodge', model: 'Grand Caravan', engine: '3.6L V6', y0: 2011, y1: 2020,
title: 'Valve Cover Gasket - 2011-2020 Dodge Grand Caravan 3.6L V6 (Pentastar) (HELD)',
oemBrand: 'Dodge', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Dodge', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Dodge', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> valve cover gaskets ARE fitted (one per bank); their number was not verified in this build - a gasket is replaced on proven leakage, and the sealing surfaces are cleaned before fitting. Held honestly: no number for this part was verified in a primary Mopar/FCA source read in this build (the 2026-12-19 whole-car research for batches 1609-1613, Grand Caravan engine/cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Valve Cover Gasket - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> valve cover gaskets ARE fitted; their numbers were not verified in this build - gaskets are renewed whenever a cover is removed, and the old gasket form is matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Lexus', model: 'CT 200h', motor: 'Hybrid', y0: 2011, y1: 2017,
title: 'Valve Cover Gasket — 2011–2017 Lexus CT 200h (1.8L Hybrid) (HELD)',
oemBrand: 'Lexus (OEM)', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Lexus (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a valve cover gasket IS fitted; its number was not verified in this build - a gasket is renewed on proven leakage, and the cover, seals and spark plug tube seals fitted to the specific car are matched before buying. Held honestly: no number for this part was verified in a primary Toyota/Lexus source read in this build (the 2026-12-20 whole-car research for batches 1649-1653, CT 200h 2ZR-FXE engine and cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Valve Cover Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a valve cover gasket IS fitted; its number was not verified in this build - an oil leak at the cover is proven by cleaning and re-inspection before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Toyota', model: 'Camry', y0: 2018, y1: 2024,
title: 'Valve Cover Gasket - 2018-2024 Toyota Camry (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a valve cover gasket IS fitted (form differs by engine - the V6 carries two); its number was not verified in this build - a gasket is renewed on proven weep/leak evidence at the cover joint, and the spark plug tube seals are counted with it where the design carries them. (2.5L, 3.5L V6 and Hybrid forms differ by engine - the engine fitted to the actual car is the referee) Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-21 whole-car research for batches 1706-1710). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Honda', model: 'Civic', y0: 2016, y1: 2021,
title: 'Valve Cover Gasket - 2016-2021 Honda Civic (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a valve cover gasket IS fitted (the 1.5L Turbo and 2.0L covers differ in form); its number was not verified in this build - a gasket is renewed whenever the cover comes off, never reused once compressed, and the spark plug tube seals are checked with it. (2.0L naturally aspirated, 1.5L Turbo and Type R 2.0L Turbo forms differ by engine - the engine fitted to the actual car is the referee) Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-21 whole-car research for batches 1726-1730). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Toyota', model: 'RAV4', y0: 2019, y1: 2025,
title: 'Valve Cover Gasket - 2019-2025 Toyota RAV4 (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a valve cover gasket IS fitted (the cover also carries the spark-plug tube seals on this engine family); its number was not verified in this build - a gasket is condemned on proven leak evidence at its joint after the cover bolts are proven torqued, never on an oil film alone. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-21 whole-car research for batches 1747-1751). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Ford', model: 'F-150', y0: 2021, y1: 2024,
title: 'Valve Cover Gasket - 2021-2024 Ford F-150 (HELD)',
oemBrand: 'Ford (OEM)', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Ford (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> valve cover gaskets ARE fitted on every gasoline/hybrid engine in this range (bank count and form differ by engine); no gasket number was verified in this build - a gasket is renewed on proven leak evidence traced to the cover, and the cover itself is proven flat and uncracked before a second leak is blamed on the gasket. (engines differ - 3.3L V6, 2.7L / 3.5L EcoBoost V6, 5.0L V8, 3.5L PowerBoost hybrid, Raptor and Lightning forms - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary Ford source read in this build (the 2026-12-21 whole-car research for batches 1770-1773). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Chevrolet', model: 'Silverado 1500', y0: 2019, y1: 2024,
title: 'Valve Cover Gasket - 2019-2024 Chevrolet Silverado 1500 (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> valve cover gaskets ARE fitted on every engine in this range (form follows the engine - the V8 and V6 covers differ from the 2.7L and diesel covers); no gasket number was verified in this build - a gasket is condemned on proven external leak evidence after the PCV / ventilation system is proven healthy, because a plugged ventilation system pushes oil past a new gasket the same way. (engines differ - 2.7L Turbo L3B, 4.3L V6 LV3, 5.3L V8 L82/L84, 6.2L V8 L87, 3.0L Duramax diesel LM2/LZ0 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-22 whole-car research for batches 1792-1796). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Ram', model: '1500', y0: 2019, y1: 2024,
title: 'Valve Cover Gasket - 2019-2024 Ram 1500 (HELD)',
oemBrand: 'Mopar (OEM)', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Mopar (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> valve cover gaskets ARE fitted on every engine in this range; no gasket number was verified in this build, so none is printed - a leak is proven at the cover (cleaned, then re-checked) before the gasket is blamed, and tube seals / grommets are counted in the whole job. (engines differ - 3.6L V6 Pentastar eTorque, 5.7L V8 HEMI / eTorque, 6.2L supercharged V8 TRX 2021-2024, 3.0L EcoDiesel V6 2020-2023 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary Mopar source read in this build (the 2026-12-22 whole-car research for batches 1810-1814). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'GMC', model: 'Sierra 1500', y0: 2019, y1: 2024,
title: 'Valve Cover Gasket - 2019-2024 GMC Sierra 1500 (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> valve cover gaskets ARE fitted on every engine in this range (form follows the engine - the V8 and V6 covers differ from the 2.7L and diesel covers); no gasket number was verified in this build - a gasket is condemned on proven external leak evidence after the PCV / ventilation system is proven healthy, because a plugged ventilation system pushes oil past a new gasket the same way. (engines differ - 2.7L Turbo L3B, 4.3L V6 LV3, 5.3L V8 L82/L84, 6.2L V8 L87, 3.0L Duramax diesel LM2/LZ0 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-22 whole-car research for batches 1828-1832). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Nissan', model: 'Rogue', y0: 2021, y1: 2025,
title: 'Valve Cover Gasket - 2021-2025 Nissan Rogue (HELD)',
oemBrand: 'Nissan (OEM)', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Nissan (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a valve cover gasket IS fitted on both engines in this range (gasket form and spark-plug tube seals follow the engine fitted); no gasket number was verified in this build, so none is printed - an oil leak is proven to the cover gasket by cleaning, dye / visual trace evidence at the cover rail after PCV function is proven, because a restricted PCV pressurizes good gaskets. (engines differ - 2.5L PR25DD for 2021, and 1.5L VC-Turbo KR15DDT for 2022-2025 in the US range catalogued here; AWD/FWD and trim differ - the engine and driveline fitted to the actual vehicle are the referee) Held honestly: no number for this part was verified in a primary Nissan source read in this build (the 2026-12-22 whole-car research for batches 1861-1863). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [25860,26044,26305,26487,26698,26915,27132,27349,27566,27780,27994,28204,28410,28613,28813,29016,29210,29545,29753,29962,30182,30415,30595,30795,31094]);
RPF_REGISTER("g|2049", [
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
], [26142,26397]);
RPF_REGISTER("g|2107", [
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
}
], [26647,29155,29346,29700,30118,30339]);
RPF_REGISTER("g|2130", [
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
}
], [28485,28937,29425,30102]);
