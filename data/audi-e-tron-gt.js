RPF_REGISTER("audi|e-tron gt", [
// Batch 300: Audi e-tron GT + Porsche Macan EV (18) — built 2026-12-08.
{
partId: 'key-fob-battery', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2022, y1: 2025,
title: 'Key Fob Battery — 2022–2025 Audi e-tron GT (cell type held — sources conflict)',
oemBrand: 'Audi spec', oemPart: 'Key fob cell (type held — see note)',
rows: [
{ brand: 'Audi spec', part: 'Key fob coin cell (type held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Key fob coin cell (type held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no fob cell type is printed for this car yet.</b> Third-party fob guides conflict on this exact car — most say CR2032, at least one says newer e-tron GT fobs take the thicker CR2450 — and no Audi e-tron GT owner\'s-manual text retrieved this pass names the cell, so the conflict is stated here instead of resolved by guessing. The reliable check is the cell coming out of your fob: its type is stamped on its face, and the replacement must match it exactly (a thinner cell sits loose and makes poor contact). <b>Trap:</b> do not settle this from the Porsche Taycan\'s fob — the Taycan is this car\'s J1 platform-mate, but its key is not evidence for this Audi\'s key. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2022, y1: 2025,
title: 'Brake Fluid — 2022–2025 Audi e-tron GT (change every 2 years — DOT grade held)',
oemBrand: 'Audi spec', oemPart: 'Brake fluid (DOT grade held — change every 2 years)',
rows: [
{ brand: 'Audi spec', part: 'Brake fluid (grade held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Brake fluid (grade held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no DOT grade is printed for this car yet.</b> What Audi of America itself verifies for the e-tron GT: its MY2022 Electric Vehicles Maintenance Intervals list \' <b>Brake fluid — Change — Every 2 years regardless of mileage</b>\' as an additional maintenance item, and the e-tron GT Owner\'s Manual carries the brake-fluid level check (a low level can mean worn pads or a leak — do not just top off and ignore it). No Audi source retrieved this pass names a DOT grade for the GT, and a third-party \'DOT 4 low viscosity\' compilation was rejected as unverified, so no grade is printed — read the grade on your reservoir cap or confirm with Audi before buying fluid. DOT 5 (silicone) is never acceptable in this system. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2022, y1: 2025,
title: 'Coolant — 2022–2025 Audi e-tron GT (G12evo ONLY — capacity held)',
oemBrand: 'Audi / VW spec', oemPart: 'G12evo coolant (concentrate G 12E100M2)',
rows: [
{ brand: 'Audi / VW spec', part: 'G12evo coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi / VW spec', part: 'G12evo coolant', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Audi Service Training SSP 684 for this exact car is blunt: \' <b>On the Audi e-tron GT, only G12evo coolant must be used</b>\' — the electric drive motors\' cooling jackets run on G12evo, and at the rear axle the coolant is additionally routed through the 2-speed transmission unit before it leaves the drive motor, so this one fluid serves the battery, powertrain and rear drive cooling circuits. Audi TSB 19-18-97 gives the G12evo concentrate part number as <b>G 12E100M2</b> (1.5 L), to be used as suggested by ETKA by VIN. <b>Trap:</b> a third-party compilation listing \'G13, 23.7 qt\' for this car was rejected — G13 is the wrong coolant family for the GT per Audi\'s own training, and no Audi source retrieved this pass publishes a system capacity, so the capacity is held rather than printed. Coolant work on the high-voltage circuits is an Audi-service job; never open a hot system. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2022, y1: 2025,
title: '12V Battery — 2022–2025 Audi e-tron GT (12V lithium iron phosphate — group held)',
oemBrand: 'Audi spec', oemPart: '12V lithium iron phosphate battery (group held)',
rows: [
{ brand: 'Audi spec', part: '12V LiFePO4 battery (group held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '12V LiFePO4 battery (group held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Audi\'s own e-tron GT Rescue Data Sheet (media.audi.com, covering the 2020–2024 e-tron GT) identifies this car\'s low-voltage battery in plain words: \' <b>12V lithium iron phosphate battery</b>\' — this GT does NOT use a conventional lead-acid 12V battery, so a lead-acid charger profile or a lead-acid replacement is the wrong buy. The 12V battery runs the locks, lights, displays and the systems that wake the 800 V high-voltage system, so a flat 12V battery disables the car even with a charged traction battery. <b>Held:</b> the BCI group size and Audi part number — no Audi source retrieved this pass publishes them, and a third-party \'Group H7 / 760 CCA\' claim was rejected as unverified (a CCA rating is also the wrong frame for a LiFePO4 fitment). Match the battery coming out of the car and use a LiFePO4-compatible charger. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2022, y1: 2025,
title: 'Cabin Air Filter (Dust and Pollen Filter) — 2022–2025 Audi e-tron GT (replace every 20,000 miles / 2 years; part number held)',
oemBrand: 'Audi spec', oemPart: 'Dust and pollen filter (part number held)',
rows: [
{ brand: 'Audi spec', part: 'Dust and pollen filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Dust and pollen filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no cabin filter part number is printed for this car yet.</b> Audi of America\'s MY2022 Electric Vehicles Maintenance Intervals verify the service fact for this car: \' <b>Dust and Pollen filter — Replace — Every 20,000 miles or 2 years, whichever occurs first</b>\'. There is no engine air filter on this car (no combustion engine). No Audi source retrieved this pass publishes the filter\'s part number, and no filter maker\'s own catalog naming the e-tron GT was verified this pass, so none is printed. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2022, y1: 2025,
title: 'Wiper Blades — 2022–2025 Audi e-tron GT (sizes held)',
oemBrand: 'Audi spec', oemPart: 'Wiper blades (sizes + part numbers held)',
rows: [
{ brand: 'Audi spec', part: 'Front wiper blades', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Front wiper blades', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: neither blade lengths nor part numbers are printed for this car yet.</b> What Audi verifies for the e-tron GT: the car has rain-sensing front wipers with heated washer jets, and Audi of America\'s EV maintenance schedule includes \'Wiper blades — check condition and replace if necessary\' at every minor and standard service. No Audi source retrieved this pass publishes the blade lengths, so wiper-size aggregator figures are NOT printed here as fact — measure the blades coming off the car (or read the size printed on them) before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2022, y1: 2025,
title: 'Tires — 2022–2025 Audi e-tron GT (STAGGERED 20-in: 245/45R20 front / 285/40R20 rear)',
oemBrand: 'Audi spec', oemPart: 'Staggered — 245/45R20 front / 285/40R20 rear',
rows: [
{ brand: 'Audi spec', part: '245/45R20 103 XL tire (front)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '285/40R20 108 XL tire (rear)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Factory fitment from the OEM spec tables naming the e-tron GT — <b>this car is staggered:</b> front <b>245/45R20</b> (103H XL all-season on 2024 cars; 103Y XL summer on 2025 cars) on <b>20 × 9</b> wheels / rear <b>285/40R20</b> (108H / 108Y XL) on <b>20 × 11</b> wheels. The rear tires are wider on wider rims, so wheel assemblies do not rotate front-to-back and a \'set of four identical\' listing is the wrong buy. <b>Pressures are held:</b> the manual defers to the Tire and Loading Information label on the B-pillar — and note Audi recall 06E7: the 2022 manual\'s own pressure table had its kPa and PSI columns swapped, while the B-pillar label was correct, so the label on YOUR car is the authority. Confirm the size against the tire label on your car before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2022, y1: 2025,
title: 'Wheel Bolts / Lug Torque — 2022–2025 Audi e-tron GT (120 ft-lbs / 160 Nm)',
oemBrand: 'Audi spec', oemPart: 'Wheel bolt torque 120 ft-lbs (160 Nm)',
rows: [
{ brand: 'Audi spec', part: 'Wheel bolts (torque 160 Nm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Wheel bolts (torque 160 Nm)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — this car uses wheel BOLTS, not lug nuts. The Audi e-tron GT Owner\'s Manual\'s wheel-change procedure states it plainly: tighten the wheel bolts in a diagonal pattern, and \' <b>The wheel bolts must be tightened to 120 ft lbs (160 Nm)</b>. Have them checked as soon as possible with a torque wrench\' — the bolts must be clean and turn easily, and the wheel and hub contact surfaces must be clean before fitting. Check the tire pressure on the fitted wheel as soon as possible and store it in the MMI. <b>Trap:</b> this figure is from the GT\'s own manual — it was not borrowed from the Taycan, whatever the shared J1 platform suggests. The bolt\'s own Audi part number is not published in the owner\'s literature retrieved this pass, so none is printed. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2022, y1: 2025,
title: 'Front Brake Pads — 2022–2025 Audi e-tron GT (six-piston fixed calipers, cast-iron discs — pad number held)',
oemBrand: 'Audi spec', oemPart: 'Front pad set (number held — see caliper spec)',
rows: [
{ brand: 'Audi spec', part: 'Front brake pads', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Front brake pads', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no pad number is printed for this car yet.</b> Audi Service Training SSP 684 verifies the hardware the pads must fit on this exact car: the e-tron GT runs <b>conventional cast-iron brake discs with six-piston fixed calipers on the front axle and four-piston fixed calipers on the rear</b> as standard, with <b>tungsten-carbide-coated (PSCB) discs</b> standard on the RS e-tron GT and optional on the e-tron GT — a PSCB car and a cast-iron car do not necessarily take the same pad, so confirm which brake system your car has before ordering anything. Audi\'s EV maintenance schedule checks brake pad thickness at every service. No Audi source retrieved this pass publishes a front pad part number for the GT, so the number stays held rather than guessed. Regenerative braking does most of the slowing — inspect the friction brakes for corrosion as well as wear. No verified specific listing yet — grey rows.'
},
// Batch 1130: Audi e-tron GT 2026 first layer — built 2026-12-15.
{
partId: 'engine-specs', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Electric Motors / Drivetrain — 2026 Audi e-tron GT (EPA 2026: 3 Configurations, 84–90 MPGe, 278–300 mi — Verified For 2026 In Part; See Companion)',
oemBrand: 'Audi spec', oemPart: 'EPA 2026: 3 configurations, all Auto (A1) Electricity, 84-90 MPGe, 278-300 mi; S e-tron GT (20 in / 21 in) / RS e-tron GT Performance',
rows: [
{ brand: 'Audi spec', part: 'EPA 2026: 3 configurations, all Auto (A1) Electricity, 84-90 MPGe, 278-300 mi; S e-tron GT (20 in / 21 in) / RS e-tron GT Performance', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'EPA 2026: 3 configurations, all Auto (A1) Electricity, 84-90 MPGe, 278-300 mi; S e-tron GT (20 in / 21 in) / RS e-tron GT Performance', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 in part from a primary source read first-hand this run. EPA FuelEconomy.gov certifies <b>exactly 3 configurations for the 2026 GT family, all Automatic (A1) on Electricity: S e-tron GT (20 inch wheels) 90 MPGe combined (91 city / 88 highway, 38 kWh/100 mi), 300 miles total range, $850 annual fuel cost; S e-tron GT (21 inch wheels) 88 MPGe (89 / 85, 38 kWh/100 mi), 294 miles, $850; and RS e-tron GT Performance 84 MPGe (85 / 82, 40 kWh/100 mi), 278 miles, $900</b> — so the EPA-certified 2026 span is <b>278 to 300 miles and 84 to 90 MPGe combined</b>, and no single range belongs to a motor. EPA\'s own vehicle pages for both the S (20 inch) and the RS Performance add the same drivetrain line: <b>All-Wheel Drive, Compact Cars, Electric Motor/Battery 176, 252 and 415 kW PSM 3-Phase, Time to Charge Battery 15.5 hrs at 240V</b>. <b>Naming shift disclosed:</b> EPA certifies <b>no plain base e-tron GT and no non-Performance RS e-tron GT for 2026</b> — the 2026 entry car is the S e-tron GT and the top car is the RS e-tron GT Performance, both carried inside this picker model. <b>Held:</b> horsepower and torque for 2026 and the traction battery capacity for 2026 — no Audi USA primary page was opened first-hand this run, so no output or battery figure from any secondary source is headlined. There is no engine of any kind on this vehicle. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Vehicle Key Button Cell — 2026 Audi e-tron GT (Cell Type HELD For 2026 — Sources Conflict, As In The Live Layer)',
oemBrand: 'Audi spec', oemPart: 'Key fob cell (type held — see note)',
rows: [
{ brand: 'Audi spec', part: 'Key fob cell (type held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Key fob cell (type held — see note)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026 — the headline itself is held, exactly as the live prior-year layer holds it. Carried context, labelled: the live 2022–2025 Audi e-tron GT entry records that third-party fob guides <b>conflict on this exact car — most say CR2032, at least one says newer e-tron GT fobs take the thicker CR2450</b> — and no Audi e-tron GT owner\'s-manual text retrieved there names the cell. No 2026 primary source read this run names one either, so the conflict is stated here instead of resolved by guessing. The reliable check is the cell coming out of your fob: its type is stamped on its face, and the replacement must match it exactly (a thinner cell sits loose and makes poor contact). <b>Trap:</b> do not settle this from the Porsche Taycan\'s fob — the Taycan is this car\'s J1 platform-mate, but its key is not evidence for this Audi\'s key. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Audi e-tron GT (Change Every 2 Years — DOT Grade HELD For 2026, As In The Live Layer)',
oemBrand: 'Audi spec', oemPart: 'Brake fluid (DOT grade held — change every 2 years)',
rows: [
{ brand: 'Audi spec', part: 'Brake fluid (DOT grade held — change every 2 years)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Brake fluid (DOT grade held — change every 2 years)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026 — no DOT grade is printed, exactly as the live prior-year layer holds it. Carried context, labelled: the live 2022–2025 Audi e-tron GT entry records what Audi of America itself verifies for the e-tron GT — its MY2022 Electric Vehicles Maintenance Intervals list \'<b>Brake fluid — Change — Every 2 years regardless of mileage</b>\' — and that the e-tron GT Owner\'s Manual carries the brake-fluid level check (a low level can mean worn pads or a leak — do not just top off and ignore it). No Audi source behind the live layer names a DOT grade for the GT, a third-party \'DOT 4 low viscosity\' compilation was rejected there as unverified, and no 2026 primary source read this run names a grade either — read the grade on your reservoir cap or confirm with Audi before buying fluid. DOT 5 (silicone) is never acceptable in this system. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Coolant — 2026 Audi e-tron GT (G12evo ONLY — CARRIED From The Live 2022–2025 Layer; Capacity Held)',
oemBrand: 'Audi / VW spec', oemPart: 'G12evo coolant (concentrate G 12E100M2)',
rows: [
{ brand: 'Audi / VW spec', part: 'G12evo coolant (concentrate G 12E100M2)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi / VW spec', part: 'G12evo coolant (concentrate G 12E100M2)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Audi e-tron GT manual was read this run, so this spec is carried from the live 2022–2025 Audi e-tron GT layer, where Audi Service Training SSP 684 for this exact car is blunt: \'<b>On the Audi e-tron GT, only G12evo coolant must be used</b>\' — the electric drive motors\' cooling jackets run on G12evo, and at the rear axle the coolant is additionally routed through the 2-speed transmission unit before it leaves the drive motor, so this one fluid serves the battery, powertrain and rear drive cooling circuits. Audi TSB 19-18-97 as cited there gives the G12evo concentrate part number as <b>G 12E100M2</b> (1.5 L), to be used as suggested by ETKA by VIN. <b>Held:</b> the system capacity — no Audi source behind the live layer publishes it. <b>Trap:</b> a third-party compilation listing \'G13, 23.7 qt\' for this car was rejected in the live layer — G13 is the wrong coolant family for the GT per Audi\'s own training. Coolant work on the high-voltage circuits is an Audi-service job; never open a hot system. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2026, y1: 2026,
title: '12V Battery — 2026 Audi e-tron GT (12V Lithium Iron Phosphate — CARRIED From The Live 2022–2025 Layer; Group Held)',
oemBrand: 'Audi spec', oemPart: '12V lithium iron phosphate battery (group held)',
rows: [
{ brand: 'Audi spec', part: '12V lithium iron phosphate battery (group held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '12V lithium iron phosphate battery (group held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 primary source read this run names this car\'s 12V battery, so the battery type is carried from the live 2022–2025 Audi e-tron GT layer, where Audi\'s own e-tron GT Rescue Data Sheet (media.audi.com, covering the 2020–2024 e-tron GT) identifies this car\'s low-voltage battery in plain words: \'<b>12V lithium iron phosphate battery</b>\' — this GT does NOT use a conventional lead-acid 12V battery, so a lead-acid charger profile or a lead-acid replacement is the wrong buy. The 12V battery runs the locks, lights, displays and the systems that wake the 800 V high-voltage system, so a flat 12V battery disables the car even with a charged traction battery. <b>Held:</b> the BCI group size and Audi part number — no Audi source behind the live layer publishes them, and a third-party \'Group H7 / 760 CCA\' claim was rejected there as unverified (a CCA rating is also the wrong frame for a LiFePO4 fitment). Match the battery coming out of the car and use a LiFePO4-compatible charger. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Cabin Air Filter (Dust and Pollen Filter) — 2026 Audi e-tron GT (Part Number HELD For 2026, As In The Live Layer)',
oemBrand: 'Audi spec', oemPart: 'Dust and pollen filter (part number held)',
rows: [
{ brand: 'Audi spec', part: 'Dust and pollen filter (part number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Dust and pollen filter (part number held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026 — the part number is held, exactly as the live prior-year layer holds it. Carried context, labelled: the live 2022–2025 Audi e-tron GT entry records that Audi of America\'s MY2022 Electric Vehicles Maintenance Intervals verify the service fact for this car: \'<b>Dust and Pollen filter — Replace — Every 20,000 miles or 2 years, whichever occurs first</b>\'. There is no engine air filter on this car (no combustion engine). No Audi source behind the live layer publishes the filter\'s part number, and no filter maker\'s own catalog naming the e-tron GT was verified there, so none is printed. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Wiper Blades — 2026 Audi e-tron GT (Sizes HELD For 2026, As In The Live Layer)',
oemBrand: 'Audi spec', oemPart: 'Wiper blades (sizes + part numbers held)',
rows: [
{ brand: 'Audi spec', part: 'Wiper blades (sizes + part numbers held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Wiper blades (sizes + part numbers held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026 — blade lengths and part numbers are held, exactly as the live prior-year layer holds them. Carried context, labelled: the live 2022–2025 Audi e-tron GT entry records that Audi verifies for the e-tron GT rain-sensing front wipers with heated washer jets, and that Audi of America\'s EV maintenance schedule includes \'Wiper blades — check condition and replace if necessary\' at every minor and standard service. No Audi source behind the live layer publishes the blade lengths, and no 2026 primary source read this run does either, so wiper-size aggregator figures are NOT printed here as fact — measure the blades coming off the car (or read the size printed on them) before ordering. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Tires — 2026 Audi e-tron GT (STAGGERED 20-in: 245/45R20 Front / 285/40R20 Rear — Sizes CARRIED From The Live 2022–2025 Layer)',
oemBrand: 'Audi spec', oemPart: 'Staggered — 245/45R20 front / 285/40R20 rear',
rows: [
{ brand: 'Audi spec', part: 'Staggered — 245/45R20 front / 285/40R20 rear', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Staggered — 245/45R20 front / 285/40R20 rear', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification of the sizes themselves. No 2026 Audi e-tron GT tire table was read this run, so these fitments are carried from the live 2022–2025 Audi e-tron GT layer, where they were verified from the OEM spec tables naming the e-tron GT: <b>front 245/45R20 (103H XL all-season on 2024 cars; 103Y XL summer on 2025 cars) on 20 x 9 wheels / rear 285/40R20 (108H / 108Y XL) on 20 x 11 wheels</b>. The rear tires are wider on wider rims, so wheel assemblies do not rotate front-to-back and a \'set of four identical\' listing is the wrong buy. <b>2026 caution disclosed:</b> EPA certifies the 2026 S e-tron GT in BOTH 20-inch and 21-inch wheel configurations — the carried sizes above are the 20-inch fitment only, and no 21-inch tire size is printed because no primary source read this run states one for 2026. <b>Pressures are held:</b> the manual behind the live layer defers to the Tire and Loading Information label on the B-pillar — and note Audi recall 06E7 recorded there: the 2022 manual\'s own pressure table had its kPa and PSI columns swapped, while the B-pillar label was correct, so the label on YOUR car is the authority. Confirm the size against the tire label on your car before ordering. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Wheel Bolts / Lug Torque — 2026 Audi e-tron GT (120 ft-lbs / 160 Nm — CARRIED From The Live 2022–2025 Layer)',
oemBrand: 'Audi spec', oemPart: 'Wheel bolt torque 120 ft-lbs (160 Nm)',
rows: [
{ brand: 'Audi spec', part: 'Wheel bolt torque 120 ft-lbs (160 Nm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Wheel bolt torque 120 ft-lbs (160 Nm)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Audi e-tron GT manual was read this run, so this torque is carried from the live 2022–2025 Audi e-tron GT layer, where the Audi e-tron GT Owner\'s Manual\'s wheel-change procedure states it plainly: tighten the wheel bolts in a diagonal pattern, and \'<b>The wheel bolts must be tightened to 120 ft lbs (160 Nm)</b>. Have them checked as soon as possible with a torque wrench\' — the bolts must be clean and turn easily, and the wheel and hub contact surfaces must be clean before fitting. This car uses wheel BOLTS, not lug nuts. Check the tire pressure on the fitted wheel as soon as possible and store it in the MMI. <b>Trap:</b> this figure is from the GT\'s own manual as cited in the live layer — it was not borrowed from the Taycan, whatever the shared J1 platform suggests. The bolt\'s own Audi part number is not published in the owner\'s literature behind the live layer, so none is printed. Grey rows.'
},
{
partId: 'front-brake-pads', make: 'Audi', model: 'e-tron GT', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 Audi e-tron GT (Six-Piston Fixed Calipers, Cast-Iron Discs — Pad Number HELD For 2026, As In The Live Layer)',
oemBrand: 'Audi spec', oemPart: 'Front pad set (number held — see caliper spec)',
rows: [
{ brand: 'Audi spec', part: 'Front pad set (number held — see caliper spec)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Front pad set (number held — see caliper spec)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026 — the pad number is held, exactly as the live prior-year layer holds it. Carried context, labelled: the live 2022–2025 Audi e-tron GT entry records that Audi Service Training SSP 684 verifies the hardware the pads must fit on this exact car: the e-tron GT runs <b>conventional cast-iron brake discs with six-piston fixed calipers on the front axle and four-piston fixed calipers on the rear</b> as standard, with <b>tungsten-carbide-coated (PSCB) discs</b> standard on the RS e-tron GT and optional on the e-tron GT — a PSCB car and a cast-iron car do not necessarily take the same pad, so confirm which brake system your car has before ordering anything. That hardware record is carried from the prior-year layer, not verified for the 2026 S / RS Performance cars this run. Audi\'s EV maintenance schedule as cited there checks brake pad thickness at every service. No Audi source behind the live layer publishes a front pad part number for the GT, so the number stays held rather than guessed. Regenerative braking does most of the slowing — inspect the friction brakes for corrosion as well as wear. Grey rows are placeholders only.'
}
], [3387,3388,3389,3390,3391,3392,3393,3394,3395,24049,24050,24051,24052,24053,24054,24055,24056,24057,24058]);
