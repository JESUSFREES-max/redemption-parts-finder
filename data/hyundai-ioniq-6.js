RPF_REGISTER("hyundai|ioniq 6", [
// Batch 244 entries — Hyundai Ioniq 6 2023-2025 (CE, Electric) x8 + Kia EV9 2024-2025 (MV, Electric) x8 = 16 entries. Researched 2026-12-07. See batch244-research.md
// Both are NEW picker models — no prior EV9 or Ioniq 6 coverage existed in the catalog (grep count 0 for both), so nothing is duplicated.
// EVs have NO engine oil, oil filter, spark plugs, or engine air filter — none fabricated. EV service parts only.
// HELD, not built (see batch244-research.md for detail): Ioniq 6 front + rear brake pad OE numbers (no primary/manufacturer-catalog verification found); EV9 front + rear brake pad OE numbers (same); EV9 ICCU part number (Kia TSB ELE339/SA570 verifies the ICCU service action on 2024 EV9 but the fetched TSB text names no part number — the EV9 ICCU entry below is a number-held service-action entry); EV9 OEM wiper blade part numbers (sizes verified, blade numbers not); EV9 front/rear brake rotor part numbers (Kia regional spec sheet gives disc sizes 360x30 / 345x20 for a non-US market — not published for US cars); Ioniq 6 low-conductivity coolant bottle number (the Ioniq 6 manual lists ONE phosphate-based coolant spec — the Ioniq 5 UM022-CH270 bottle was NOT carried over); EV9 coolant bottle part number (none verified).
{
partId: 'cabin-air-filter', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Cabin Air Filter — 2023–2025 Hyundai Ioniq 6',
oemBrand: 'Hyundai (OEM)', oemPart: '97133-L1000',
rows: [
{ brand: 'Hyundai (OEM)', part: '97133-L1000', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '97133-L1000', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter — manufacturer catalog application data (Premium Guard / PUREFLOW PC99594X application sheet, which lists the 2023–2025 Ioniq 6 Electric by name, and the WIX WP10651 cross family) gives OE <b>97133-L1000</b> for this car — the same element as the Ioniq 5, EV6 and EV9; the family also lists 97133-N9100 / 97133-N9000 alternates, so match the number printed on the old filter before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2025,
title: '12V Auxiliary Battery — 2023–2025 Hyundai Ioniq 6 (CMF60L-DIN)',
oemBrand: 'Hyundai spec', oemPart: 'CMF60L-DIN (12V-60Ah, 550 A)',
rows: [
{ brand: 'Hyundai spec', part: 'CMF60L-DIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'CMF60L-DIN', price: '—', where: 'eBay', nolisting: true }
],
companion: 'This is the small 12V battery that wakes the car up — NOT the high-voltage drive battery. The Ioniq 6 owner manual battery-capacity label (2025 manual) names the Hyundai battery model <b>CMF60L-DIN: 12 V, 60 Ah (20HR), 550 A cold-test current (SAE/EN), RC 92 min</b>, maintenance-free calcium type. <b>Do not copy the Ioniq 5 label blindly</b> — the Ioniq 5 manual names the sibling CMF60L-BCI; match the model and ratings on the label of the battery already in the car. A weak 12V battery is the first suspect when an E-GMP car will not start or throws power-supply warnings. No Hyundai OEM battery part number was verified — none is published here. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Brake Fluid — 2023–2025 Hyundai Ioniq 6 (DOT-4 LV)',
oemBrand: 'Hyundai spec', oemPart: 'DOT-4 LV (SAE J1704 / ISO 4925 Class-6)',
rows: [
{ brand: 'Hyundai spec', part: 'DOT-4 LV', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'DOT-4 LV', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Ioniq 6 owner manual Recommended Lubricants table specifies <b>SAE J1704 DOT-4 LV, FMVSS 116 DOT-4, ISO 4925 CLASS-6</b> — the low-viscosity DOT-4 LV, not plain DOT 3 and never DOT 5 silicone. Regenerative braking does not make the fluid last longer — it still absorbs water. No Hyundai bottle part number was verified — none is published here. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Coolant — 2023–2025 Hyundai Ioniq 6 (Phosphate-Based Ethylene Glycol, EV)',
oemBrand: 'Hyundai spec', oemPart: 'Designated EV coolant (phosphate-based ethylene glycol)',
rows: [
{ brand: 'Hyundai spec', part: 'EV coolant (phosphate-based)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'EV coolant (phosphate-based)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Ioniq 6 owner manual specifies a <b>mixture of antifreeze and water — phosphate-based ethylene glycol coolant for aluminum radiator</b> — and warns that a different type of coolant or water may damage the electrical components. The manual lists ONE coolant spec for this car (unlike the Ioniq 5\'s separate low-conductivity battery circuit — do not borrow the Ioniq 5 UM022-CH270 bottle number for this car). Total capacity is large because the battery and power electronics share the thermal system: <b>Standard battery ≈16.8–17.6 L, Extended battery ≈18.8–19.6 L</b>, varying with 2WD/AWD and heat pump (owner manual lubricants table). No Hyundai coolant bottle part number was verified for the Ioniq 6 — none is published here. No verified specific listing yet — grey rows.'
},
{
partId: 'reduction-gear-fluid', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Reduction Gear Fluid — 2023–2025 Hyundai Ioniq 6 (SP4M-1)',
oemBrand: 'Hyundai spec', oemPart: 'HK ATF 65 SP4M-1 (spec)',
rows: [
{ brand: 'Hyundai spec', part: 'SP4M-1', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'SP4M-1', price: '—', where: 'eBay', nolisting: true }
],
companion: 'No transmission in the usual sense — each drive unit has a single-speed reduction gear, and the Ioniq 6 owner manual specifies <b>HK ATF 65 SP4M-1</b> for it. Capacities: 2WD rear unit <b>3.4–3.5 L</b>; AWD adds a front unit at <b>3.2–3.3 L</b> (rear stays 3.4–3.5 L). Do NOT substitute ordinary gear oil or a generic ATF — the spec is SP4M-1 only. No Hyundai bottle part number was verified — none is published here. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Front Wiper Blades — 2023–2025 Hyundai Ioniq 6 (26 in / 18 in)',
oemBrand: 'Hyundai (OEM)', oemPart: '98350-S1000 (driver) / 98360-Q5000 (passenger)',
rows: [
{ brand: 'Hyundai (OEM)', part: '98350-S1000 / 98360-Q5000', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '98350-S1000 / 98360-Q5000', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Driver blade 26 in, passenger blade 18 in, standard 9x3 hook arms — TRICO manufacturer catalog application data for the Ioniq 6 names OE <b>98350-S1000</b> (26 in, driver) and <b>98360-Q5000</b> (18 in, passenger), the same blade numbers as the Ioniq 5; Bosch catalog fitments for the car agree on 26 in / 18 in. The Ioniq 6 is a sedan and has <b>NO rear wiper</b>. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Key Fob (Smart Key) Battery — 2023–2025 Hyundai Ioniq 6 (CR2450)',
oemBrand: 'Hyundai spec', oemPart: 'CR2450 (lithium)',
rows: [
{ brand: 'Hyundai spec', part: 'CR2450', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'CR2450', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The 2023 Ioniq 6 owner manual\'s smart-key battery replacement section states it plainly: <b>Battery Type: CR2450</b>. <b>Trap:</b> most Hyundai fobs take the thinner CR2032 — this E-GMP smart key does NOT; it takes the larger, thicker CR2450, + side up. No reprogramming is needed after a battery swap. No verified specific listing pinned yet — grey rows.'
},
{
partId: 'iccu', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2025,
title: 'ICCU — Integrated Charging Control Unit — 2023–2025 Hyundai Ioniq 6',
oemBrand: 'Hyundai Mobis (OEM)', oemPart: '36400-1XAA0',
rows: [
{ brand: 'Hyundai Mobis (OEM)', part: '36400-1XAA0', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai Mobis (OEM)', part: '36400-1XAA0', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The ICCU is the box that charges the 12V battery from the high-voltage pack and runs AC charging — when it fails the car shows “Stop vehicle and check power supply” (DTC P1A9096) and loses drive power as the 12V battery drains. Mobis ICCU <b>36400-1XAA0</b> is the E-GMP unit named for this platform in the NHTSA Recall 24V-868 (Hyundai campaign 272) coverage, which explicitly includes the <b>2023–2025 Ioniq 6</b>. <b>Before buying one:</b> these cars are recall-covered — dealers inspect, update the ICCU software and replace the ICCU and its fuse free when it has failed, so check recall status by VIN first, and confirm the part number by VIN before ordering. This is a dealer-level high-voltage job, not a driveway swap. No verified specific listing yet — grey rows.'
},
// Batch 662 entries — Hyundai Ioniq 6 US depth: 22 entries, all NEW (existing Batch 244 2023-2025 cabin/12V/brake-fluid/coolant/reduction-gear/wipers/fob/ICCU untouched; make 'Hyundai', model 'Ioniq 6', motor 'Electric'). Single years READ: 2023 x20 + 2025 x2 — 2024/2026 not stretched.
// VERIFIED: 2023 Hyundai US manual Hyundai_CE_en_US (1-15/1-17, 2-8 to 2-17, 8-7 to 8-18, 9-10 to 9-15, 9-32/9-33) + 2025 US CE-2025-en_US (1-13, 2-9/2-10/2-11/2-12/2-13) + Hyundai USA 2025 CCS/NACS-adapter statement. TRAPS: ONE phosphate coolant, no Ioniq 5 LCW; Standard AWD coolant rows vs 2WD-only EV table; every lamp LED (no Ioniq 5 PY21W/festoon); 18-in pressure 38 2WD vs 36 AWD; mobility kit 6mm vs 4mm and 29 vs 32 psi in same book; AWD rear motor 165.4 != 2WD 168.1; 2025 CCS+adapter, not native NACS.
// HELD: all OEM numbers not in owner books (coolant bottle, TPMS/frequency, lug thread, wheel offset/pattern, lamp assemblies, mobility/sealant, spare size, ICCB/adapter, HV pack, motors, rack), POE grade, washer capacity, load index/speed rating (99W is an example), brake pads/rotors, suspension, 2024, 2026 US, Ioniq 6 N. No verified metal-over-plastic option. Grey nolisting Amazon+eBay, price —, no urls/prices/stores.

{
partId: 'ev-system-coolant', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'EV System Coolant, Exact Capacities — 2023 Hyundai Ioniq 6 (One Phosphate Coolant, 16.89-19.78 L)',
oemBrand: 'Hyundai spec', oemPart: 'Phosphate-based ethylene glycol for aluminum radiator — Standard 16.89-17.73 L, Extended 18.89-19.78 L by heat pump/drive',
rows: [
{ brand: 'Hyundai spec', part: 'Phosphate ethylene-glycol coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Phosphate ethylene-glycol coolant', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 Hyundai US Ioniq 6 manual (Hyundai_CE_en_US) 2-14 lists <b>ONE coolant</b>: mixture of antifreeze and water, <b>phosphate-based ethylene glycol coolant for aluminum radiator</b>. Exact volumes: <b>Standard with heat pump 2WD 17.52 L / AWD 17.73, without 16.89 / 17.22; Extended with heat pump 19.52 / 19.78, without 18.89 / 19.27 L</b>. <b>Conflicts/traps disclosed:</b> the EV table 2-10 sells Standard as 2WD only, yet 2-14 prints Standard AWD coolant rows — use your car, not the row you wish for; and there is <b>no separate blue low-conductivity circuit in this Ioniq 6 book</b>, so Ioniq 5 LCW figures/bottles were not copied. Mix 35-60% antifreeze by ambient, 50:50 at -31 F (9-12), deionized/distilled/soft water only, dealer change (9-13). Bottle number HELD. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'A/C Refrigerant — 2023 Hyundai Ioniq 6 (R-1234yf; 900 g Heat Pump / 700 g Without)',
oemBrand: 'Hyundai spec', oemPart: 'R-1234yf — heat pump 900±25 g (32±0.9 oz), without 700±25 g (25±0.9 oz)',
rows: [
{ brand: 'Hyundai spec', part: 'R-1234yf', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'R-1234yf', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 2-13, Air Conditioning System: <b>R-1234yf, heat pump 900±25 g, without heat pump 700±25 g</b>; refrigerant label 2-17 repeats R-1234yf. <b>Trap:</b> non-US Ioniq 6 books print R-134a Type B tables — not this US car. The 200 g heat-pump split is the whole job: identify equipment before charging by weight, never by pressures alone. Grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'A/C Compressor Lubricant — 2023 Hyundai Ioniq 6 (POE; 190 g / 150 g)',
oemBrand: 'Hyundai spec', oemPart: 'POE compressor lubricant — heat pump 190±10 g, without 150±10 g; POE grade HELD',
rows: [
{ brand: 'Hyundai spec', part: 'POE compressor lubricant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'POE compressor lubricant', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 2-13: compressor lubricant classification is simply <b>POE — heat pump 190±10 g (6.11±0.35 oz), without 150±10 g (5.29±0.35 oz)</b>. <b>Held honestly:</b> this US book prints no POE viscosity/grade (global books naming RB100EV etc. were not imported), and electric-compressor POE is not interchangeable with PAG from a gas Hyundai. Read the compressor label (2-17) for oil type before ordering. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'Washer Fluid — 2023 Hyundai Ioniq 6 (Antifreeze Washer Solvent; Capacity Held)',
oemBrand: 'Hyundai spec', oemPart: 'Washer solvent with antifreeze characteristics in cold climates — reservoir capacity HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Antifreeze washer solvent', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Antifreeze washer solvent', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 9-14: plain water only if washer fluid is unavailable; <b>use washer solvent with antifreeze characteristics in cold climates</b>. Never coolant/antifreeze in the washer reservoir — it obscures the windshield and damages paint/trim. No reservoir capacity is printed in 2-14 or 9-14, so none is borrowed from the Ioniq 5. Grey rows.'
},
{
partId: 'tire', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'Tires and Pressures — 2023 Hyundai Ioniq 6 (225/55R18 or 245/40R20; Pressure by Drive)',
oemBrand: 'Hyundai spec', oemPart: '225/55R18 2WD 38 psi, AWD 36; 245/40R20 36 front / 37 rear (normal = maximum load)',
rows: [
{ brand: 'Hyundai spec', part: '225/55R18 / 245/40R20', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: '225/55R18 / 245/40R20', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 2-12: <b>225/55R18 on 7.5Jx18 — 2WD Standard and Extended 38 psi (260 kPa) all round, AWD Extended 36 (250); 245/40R20 on 8.5Jx20 Extended 2WD and AWD 36 front / 37 rear</b>, normal and maximum load identical in this table. <b>Trap:</b> same 18-inch tire, 38 vs 36 by drive — and none of these are Ioniq 5 sizes/pressures. The 245/40R20 99W on 9-25 is labeled an <b>example</b> sidewall, so load index/speed rating are HELD to your placard (driver center pillar, 2-16). +3 psi permitted if colder weather is coming. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'Wheel Lug Nuts and Torque — 2023 Hyundai Ioniq 6 (79-94 lbf-ft; Nut Number Held)',
oemBrand: 'Hyundai spec', oemPart: 'Wheel lug nut torque 79-94 lbf-ft (11-13 kgf-m, 108-127 Nm) — thread/seat/number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Lug nuts (79-94 lbf-ft)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Lug nuts (79-94 lbf-ft)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 2-12 prints <b>79-94 lbf-ft (11-13 kgf-m, 108-127 Nm)</b> across both wheel sizes, repeated 8-17/8-18 for reinstalling a repaired wheel. It is a range, not a single magic number — pick a value in it and torque evenly. Thread pitch, seat, hex and nut part number are not in the owner book and are HELD rather than copied from an Ioniq 5 or retailer. Grey rows.'
},
{
partId: 'wheel-rim', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'Wheels — 2023 Hyundai Ioniq 6 (7.5Jx18 or 8.5Jx20; Offset Held)',
oemBrand: 'Hyundai spec', oemPart: '7.5J X 18 (225/55R18) or 8.5J X 20 (245/40R20) — offset, bolt pattern, numbers HELD',
rows: [
{ brand: 'Hyundai spec', part: '7.5Jx18 / 8.5Jx20 wheel', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: '7.5Jx18 / 8.5Jx20 wheel', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 2-12 gives only <b>7.5Jx18 and 8.5Jx20</b>; tread differs by wheel (2-9: 18 in 1,635/1,644 mm, 20 in 1,630/1,639), proof the offsets/packages are not casually interchangeable. Wheels must be <b>TPMS-specific</b> (8-10). Offset, center bore, bolt pattern and wheel numbers HELD — match the stampings on the wheel coming off. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'TPMS Sensors — 2023 Hyundai Ioniq 6 (Inside Tire, Behind Valve Stem; Number Held)',
oemBrand: 'Hyundai spec', oemPart: 'In-wheel tire pressure sensor behind valve stem, each road wheel — sensor number/frequency HELD',
rows: [
{ brand: 'Hyundai spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 8-7 to 8-11: pressures display after a few minutes driving; <b>each wheel has a sensor mounted inside the tire behind the valve stem (except the spare), and TPMS-specific wheels must be used</b> (8-10). Unapproved sealant may damage the sensor; after mobility-kit use the sealant must be removed from sensor and wheel and the sensor inspected (8-17). Malfunction telltale blinks about a minute then stays on. No sensor number or MHz printed — HELD. Grey rows.'
},
{
partId: 'tire-mobility-kit', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'Tire Mobility Kit — 2023 Hyundai Ioniq 6 (Compressor + Sealant, One Tire; Conflicts Disclosed)',
oemBrand: 'Hyundai spec', oemPart: 'Tire Mobility Kit compressor + sealant bottle, if equipped — kit/sealant numbers HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Mobility kit sealant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Mobility kit sealant', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 8-12 to 8-18: compressor + sealant, <b>one flat tire only</b>, tread punctures only, then max <b>50 mph for up to 120 mi</b>, compressor 5-7 minutes and never over 10, not below -22 F, sealant expiry on the container. <b>Internal conflicts disclosed, not settled:</b> 8-13 says the kit may not work over <b>0.24 in (6 mm)</b> damage while 8-17 says <b>0.16 in (4 mm)</b>; 8-16 forbids driving below <b>29 psi</b> while 8-17 requires at least <b>32 psi</b> — the safer reading is 4 mm and 32 psi, but Hyundai prints both. Numbers HELD. Grey rows.'
},
{
partId: 'spare-tire', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'Spare Tire — 2023 Hyundai Ioniq 6 (If Equipped Only; No Size in US Book)',
oemBrand: 'Hyundai spec', oemPart: 'Spare tire if equipped, no TPMS sensor — size, pressure and wheel HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Spare tire (check trunk first)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Spare tire (check trunk first)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual mentions a spare only conditionally — <b>spare (if provided/if equipped)</b> 8-8/8-10, with <b>no tire pressure sensor</b>, so the low-pressure telltale stays on — and the 2-12 tire table lists <b>no temporary spare size or pressure at all</b>; the flat-tire procedure given is the Tire Mobility Kit (8-12). Do not order a donut from an Ioniq 5/EV6 listing on assumption: check the trunk and placard first. Size HELD. Grey rows.'
},
{
partId: 'headlight-bulb', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'Headlight Bulbs — 2023 Hyundai Ioniq 6 (None: LED Low and High)',
oemBrand: 'Hyundai spec', oemPart: 'LED headlight low and high beam — assembly by VIN, no replaceable bulb',
rows: [
{ brand: 'Hyundai spec', part: 'LED headlight assembly (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'LED headlight assembly (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 2-11 bulb table: headlight <b>low LED, high LED</b>, and parking, DRL, side marker and front trunk light are LED too. There is no halogen/HID bulb to buy; the chapter contents list headlight/parking/turn/DRL replacement at 9-44 (that procedure page was not retrieved in this pass). Assembly numbers by side/option HELD. Grey rows.'
},
{
partId: 'turn-signal-bulb', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'Turn Signal Bulbs — 2023 Hyundai Ioniq 6 US (Front, Rear and Side Repeater All LED)',
oemBrand: 'Hyundai spec', oemPart: 'LED front/rear turn signals and side repeater — no PY21W bulb',
rows: [
{ brand: 'Hyundai spec', part: 'LED turn signal assembly', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'LED turn signal assembly', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 2-11: front turn signal <b>LED</b>, rear turn signal <b>LED</b>, side repeater <b>LED</b>. <b>Sibling trap:</b> this catalog Ioniq 5 turn-signal entry is titled Front PY21W or LED (its book was not re-read here) — the Ioniq 6 table above shows no such bulb; do not order Ioniq 5 bulbs for this sedan. Chapter contents list side repeater replacement at 9-44 (not retrieved in this pass); numbers HELD. Grey rows.'
},
{
partId: 'brake-light-bulb', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'Brake and Tail Lights — 2023 Hyundai Ioniq 6 (All LED, Including High Mount)',
oemBrand: 'Hyundai spec', oemPart: 'LED stop, tail, side marker and high mounted stop light — assemblies by VIN',
rows: [
{ brand: 'Hyundai spec', part: 'LED rear lamp assembly', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'LED rear lamp assembly', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 2-11: <b>stop LED, tail LED, rear side marker LED, high mounted stop LED</b>. No stop/tail bulb exists to replace; the chapter contents list rear combination light at 9-44 and high mount at 9-45 (those pages were not retrieved in this pass). Check the 12V system and connectors before condemning a lamp on an E-GMP car. Numbers HELD. Grey rows.'
},
{
partId: 'license-plate-bulb', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'License Plate Lamp — 2023 Hyundai Ioniq 6 (LED, Not W5W)',
oemBrand: 'Hyundai spec', oemPart: 'LED license plate light — lamp number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'LED license lamp', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'LED license lamp', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 2-11 lists license plate light as <b>LED/LED</b> (type and wattage), with replacement listed at 9-45 in the chapter contents (not retrieved in this pass). A generic Hyundai W5W/194 listing is wrong for this car even though it fits older Hyundais. Lamp number HELD. Grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'Reverse and Interior Lights — 2023 Hyundai Ioniq 6 (Every Lamp LED)',
oemBrand: 'Hyundai spec', oemPart: 'LED reverse light and all interior lamps — no festoon or P21W bulbs',
rows: [
{ brand: 'Hyundai spec', part: 'LED lamp (by position/VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'LED lamp (by position/VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 2-11 is unambiguous: reverse light <b>LED</b>, and front map/room, rear room, vanity, glove box, door mood and cargo lamps are <b>all LED</b> — the entire bulb table contains not one filament bulb. <b>Sibling trap:</b> Ioniq 5 festoon 5W/10W and P21W entries in this catalog do not apply here. Chapter contents list interior light replacement at 9-46 (not retrieved in this pass); numbers HELD. Grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'Power Steering Fluid — 2023 Hyundai Ioniq 6 (None Listed; Do Not Buy PSF)',
oemBrand: 'Hyundai spec', oemPart: 'No power steering fluid in Hyundai lubricants table — steering rack/linkage inspection only',
rows: [
{ brand: 'Hyundai spec', part: 'No power steering fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'No power steering fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 2-14 Recommended Lubricants contains <b>gear fluid, coolant and brake fluid only — no power steering fluid, reservoir or capacity</b>, and the motor compartment (2-8) shows no PSF reservoir; the severe-service table lists steering gear rack, linkage and boots for inspection (9-10), and 9-11 (Steering Gear Box, Linkage & Boots/Lower Arm Ball Joint) checks free-play, linkage bends/damage, and boot/ball-joint deterioration — inspection only, no fluid. A retailer PSF fitment for this EV is a catalog error. Rack number HELD. Grey rows.'
},
{
partId: 'fuses-relays', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'Fuses and Relays — 2023 Hyundai Ioniq 6 (Blade, Cartridge and Multi; Two Panels)',
oemBrand: 'Hyundai spec', oemPart: 'Blade, cartridge and multi fuses — instrument panel + motor compartment panels',
rows: [
{ brand: 'Hyundai spec', part: 'Fuses (match type and amps)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Fuses (match type and amps)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual chapter 9: fuse types are <b>blade, cartridge and multi</b> (9-32), instrument panel and motor compartment panel replacement 9-33, fuse/relay panel description listed from 9-35 in the chapter contents; motor compartment fuse box is item (4) at 2-8. <b>Disclosure:</b> the 9-35 panel description itself was not read in this pass, so no individual fuse chart is claimed here. <b>Trap:</b> multi/cartridge fuses are not blade fuses with a different label — match type and amperage from the panel description, and remember the ICCU fuse on these cars is recall territory (see the ICCU entry), not a driveway fuse swap. Grey rows.'
},
{
partId: 'battery-charger', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'Charging — 2023 Hyundai Ioniq 6 (350 kW DC 10-80% ~18 min; 120V ICCB Included)',
oemBrand: 'Hyundai spec', oemPart: 'AC 5h20 Standard / 7h10 Extended (10-100%); DC 350 kW ~18 min, 50 kW 58/66; ICCB 46h40 / 68h',
rows: [
{ brand: 'Hyundai spec', part: 'Level 2 AC charger / 120V ICCB', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Level 2 AC charger / 120V ICCB', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 1-15 to 1-17: Level 2 AC, public DC, or the <b>120 V ICCB portable charger included with the vehicle</b>. Times at 77 F: <b>AC 10-100% about 5h20 Standard / 7h10 Extended; DC 350 kW 10-80% about 18 minutes both, 50 kW 58 / 66 minutes; portable ICCB 10-100% about 46h40 / 68 hours</b>. Constant DC charging may deteriorate battery life — occasional AC recommended (1-16). On-board charger max 10.9 kW (2-10), so a bigger home EVSE does not charge the car faster than the car allows. ICCB number HELD. Grey rows.'
},
{
partId: 'hybrid-battery-pack', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'High-Voltage Battery — 2023 Hyundai Ioniq 6 (53 kWh 480V / 77.4 kWh 697V)',
oemBrand: 'Hyundai spec', oemPart: 'Lithium-ion 53 kWh 480V 173 kW Standard; 77.4 kWh 697V 277 kW Extended — pack number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'HV battery (dealer/HV specialist)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'HV battery (dealer/HV specialist)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 2-10: <b>Standard 53 kWh, 480 V, 173 kW power output; Extended 77.4 kWh, 697 V, 277 kW</b>, lithium-ion, 10.9 kW on-board charger all versions. <b>Trap:</b> Standard is a genuinely lower-voltage pack, not a software-locked Extended — charging, coolant volume and tire pressure all split on it. This is not the 12V CMF60L-DIN already catalogued. Pack/module numbers HELD; HV work is dealer/specialist territory. Grey rows.'
},
{
partId: 'engine-specs', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2023, y1: 2023,
title: 'Motor and EV Specs — 2023 Hyundai Ioniq 6 (111.4 / 168.1 / 73.9+165.4 kW)',
oemBrand: 'Hyundai spec', oemPart: 'Standard 2WD 111.4 kW 350 Nm; Extended 2WD 168.1 kW 350 Nm; AWD 73.9+165.4 kW, 255+350 Nm',
rows: [
{ brand: 'Hyundai spec', part: 'Drive motor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Drive motor (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 US manual 2-10, read exactly: <b>Standard 2WD 111.4 kW, 350 Nm; Extended 2WD 168.1 kW, 350 Nm; Extended AWD 73.9+165.4 kW, 255+350 Nm</b>. Note the AWD rear motor (165.4) is <b>not</b> the 2WD Extended motor (168.1) on paper — do not merge drive units by rounding. Reduction gear fluid is the existing SP4M-1 entry (check every 32,000 mi, 9-13; severe-service replace every 80,000 mi, 9-10). Motor/reducer numbers HELD; motor numbers are checked at the bottom of the vehicle (2-16). Grey rows.'
},
{
partId: 'tire', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Tires and Pressures — 2025 Hyundai Ioniq 6 (Same Table, Read in 2025 Book)',
oemBrand: 'Hyundai spec', oemPart: '225/55R18 2WD 38 psi, AWD 36; 245/40R20 36 front / 37 rear; lug 79-94 lbf-ft',
rows: [
{ brand: 'Hyundai spec', part: '225/55R18 / 245/40R20', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: '225/55R18 / 245/40R20', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 US manual (CE-2025-en_US) 2-11, read in that book itself: <b>225/55R18 7.5Jx18 2WD Standard/Extended 38 psi, AWD Extended 36; 245/40R20 8.5Jx20 36 front / 37 rear</b>, normal = maximum load, lug nut <b>79-94 lbf-ft (108-127 Nm)</b>. It matches 2023, but this scope is 2025 only — 2024 was not stretched into it. EV specs 2-9 also unchanged on paper (53/77.4 kWh, 480/697V, 10.9 kW OBC) and bulbs 2-10 still LED. Load index/speed rating HELD to placard. Grey rows.'
},
{
partId: 'battery-charger', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Charging Port and Adapter — 2025 Hyundai Ioniq 6 (CCS Port; NACS Adapter, Not Native NACS)',
oemBrand: 'Hyundai spec', oemPart: 'CCS charge port, 10.9 kW on-board charger, AC 120V ICCB — NACS adapter offered, adapter number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'NACS-to-CCS adapter / Level 2 EVSE', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'NACS-to-CCS adapter / Level 2 EVSE', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 US manual 1-13: AC or DC public charging, emergency <b>ICCB on AC 120 V</b>; on-board charger <b>10.9 kW</b> (2-9). Hyundai USA states the 2025 Ioniq 6 has a <b>CCS port</b> and that from early 2025 Hyundai would offer a <b>NACS adapter</b> to owners of Hyundai EVs with a CCS port. <b>Sibling trap:</b> the 2026 Ioniq 5 native-NACS entry in this catalog is a different car and year — this Ioniq 6 needs the adapter, and no 2026 Ioniq 6 US manual was read, so 2026 is HELD entirely. Adapter/ICCB numbers HELD. Grey rows.'
},
// ===== BATCH 1000 (2026-12-13 growth run) =====
{
partId: 'tire', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Tires — 2026 Hyundai Ioniq 6 N (Verified on Hyundai)',
oemBrand: 'Hyundai spec', oemPart: 'Tire (each / set of 4) — Hyundai N size verified; number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Tire (each / set of 4) — Hyundai N size verified; number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Tire (each / set of 4) — Hyundai N size verified; number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Hyundai North America IONIQ 6 N premiere release (Hyundai pressroom, read first-hand this run): the only 2026 Ioniq 6 sold in the US is the N, on <b>275/35R20 HN-marked Pirelli P-Zero 5 tires, developed exclusively for this car</b>. There is no 18-in. standard-car fitment for 2026 US cars — the 225/55R18 / 245/40R20 sizes in this catalog belong to the 2023-2025 standard car and are <b>NEEDS CONFIRMATION, never assumed</b> for an N. Buy by the door-jamb placard. Grey rows.'
},
{
partId: 'wheel-rim', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Wheels — 2026 Hyundai Ioniq 6 N (Verified on Hyundai)',
oemBrand: 'Hyundai spec', oemPart: 'Wheel (each, N forged) — Hyundai size verified; number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Wheel (each, N forged) — Hyundai size verified; number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Wheel (each, N forged) — Hyundai size verified; number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Hyundai North America IONIQ 6 N premiere release (read first-hand this run): <b>standard 20-inch forged wheels</b> with widened fenders — a different wheel from the standard car cast wheels. Offset, load rating and part number HELD by VIN; a standard 2023-2025 Ioniq 6 or Ioniq 5 N wheel is not proven interchangeable on similarity. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Lug Nuts — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Lug nuts (set, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Lug nuts (set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Lug nuts (set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Hyundai primary source read this run prints a lug-nut part number or torque for the 2026 N car, so none is printed — torque is read from the owner book / service data for the actual car, never borrowed from the 2023-2025 standard car or the Ioniq 5 N. Hyundai verifies only the 20-in. forged wheels the nuts clamp. Grey rows are placeholders only.'
},
{
partId: 'tpms-sensor', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'TPMS Sensors — 2026 Hyundai Ioniq 6 N (Verified on Hyundai)',
oemBrand: 'Hyundai spec', oemPart: 'TPMS sensor (each / set of 4, by VIN) — number/frequency HELD',
rows: [
{ brand: 'Hyundai spec', part: 'TPMS sensor (each / set of 4, by VIN) — number/frequency HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'TPMS sensor (each / set of 4, by VIN) — number/frequency HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Hyundai Motor worldwide IONIQ 6 N release (read first-hand this run) lists a <b>TPMS Custom Mode, letting the driver set a target tire pressure</b> — the N runs a driver-adjustable TPMS, and track pressures differ from road pressures. Sensor number and frequency are not printed in any Hyundai source read this run: HELD, confirm from the old sensor or by VIN and budget the registration procedure. Grey rows.'
},
{
partId: 'engine-specs', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Motor Specs — 2026 Hyundai Ioniq 6 N (Verified on Hyundai)',
oemBrand: 'Hyundai spec', oemPart: 'Electric drive system specs — Hyundai figures verified; no part number applies',
rows: [
{ brand: 'Hyundai spec', part: 'Electric drive system specs — Hyundai figures verified; no part number applies', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Electric drive system specs — Hyundai figures verified; no part number applies', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Hyundai North America IONIQ 6 N premiere release (read first-hand this run): <b>dual-motor AWD, 641 HP and 568 lb-ft of torque with N Grin Boost, 0-60 mph in under 3.2 seconds with N Launch Control, top speed approximately 160 mph</b>; the Hyundai Motor worldwide release gives the split as <b>front 166 kW / rear 282 kW, total 448 kW, boost 478 kW</b>, with N e-Shift, N Torque Distribution and an electronic limited-slip differential. <b>Trap:</b> these are N figures only — the standard car 149-320 hp range never applies to a 2026 US car, because no standard 2026 car was offered here. Grey rows.'
},
{
partId: 'hybrid-battery-pack', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'High-Voltage Battery — 2026 Hyundai Ioniq 6 N (Verified on Hyundai)',
oemBrand: 'Hyundai spec', oemPart: 'N Battery pack, 84.0 kWh (by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'N Battery pack, 84.0 kWh (by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'N Battery pack, 84.0 kWh (by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Hyundai North America IONIQ 6 N premiere release (read first-hand this run): <b>84.0 kWh high-voltage battery with the N Battery system — thermal management adapted to drag, sprint and endurance use, with an upgraded coolant heater cutting conditioning time</b>. Pack number HELD by VIN; this is a dealer-level high-voltage assembly, never a driveway swap, and the standard car 53 / 77.4 kWh packs are different hardware. Grey rows.'
},
{
partId: 'battery-charger', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Charging — 2026 Hyundai Ioniq 6 N (Verified on Hyundai)',
oemBrand: 'Hyundai spec', oemPart: 'Charging system / port hardware (by VIN) — numbers HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Charging system / port hardware (by VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Charging system / port hardware (by VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Hyundai North America IONIQ 6 N premiere release (read first-hand this run): <b>400V-800V multi-charging architecture, 10-80% in about 18 minutes on an ultra-fast (350 kW class) charger under optimal conditions</b>, through the enhanced ICCU. Port, inlet and cable part numbers HELD by VIN. <b>Trap:</b> the 2025 standard car in this catalog is a CCS-port car needing a NACS adapter — do not carry that adapter logic onto the 2026 N without checking the actual port on the car. Grey rows.'
},
{
partId: 'iccu', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'ICCU — 2026 Hyundai Ioniq 6 N (Verified on Hyundai; Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Enhanced ICCU (by VIN) — number HELD for the N',
rows: [
{ brand: 'Hyundai spec', part: 'Enhanced ICCU (by VIN) — number HELD for the N', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Enhanced ICCU (by VIN) — number HELD for the N', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Hyundai North America IONIQ 6 N premiere release (read first-hand this run): the N carries an <b>enhanced Integrated Charging Control Unit with boosted power density and charging capacity</b> behind its 400V-800V charging. <b>Number HELD for the N:</b> the Mobis 36400-1XAA0 unit verified in this catalog is recall coverage for the <b>2023-2025 standard car</b> — it is NOT printed here as an N number, and fitting it to an N is <b>NEEDS CONFIRMATION</b> by VIN. High-voltage dealer-level job. Grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 Hyundai Ioniq 6 N (Verified on Hyundai)',
oemBrand: 'Hyundai spec', oemPart: 'Front brake rotor, 400 mm (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Front brake rotor, 400 mm (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Front brake rotor, 400 mm (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Hyundai IONIQ 6 N specification table (Hyundai pressroom, read first-hand this run): <b>front braking is a four-piston caliper on a 400 mm disc</b> — far larger than the standard car hardware, with regenerative deceleration up to 0.6 G backing it up. Rotor part number HELD by VIN. <b>Trap:</b> no standard Ioniq 6 or Ioniq 5 rotor belongs on this car by platform similarity. Job label <b>pair</b> where both sides are replaced. Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Hyundai Ioniq 6 N (Verified on Hyundai)',
oemBrand: 'Hyundai spec', oemPart: 'Rear brake rotor, 360 mm (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Rear brake rotor, 360 mm (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Rear brake rotor, 360 mm (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Hyundai IONIQ 6 N specification table (Hyundai pressroom, read first-hand this run): <b>rear braking is a single-piston caliper on a 360 mm disc</b>, with N Brake Regen up to 0.6 G (0.35 G under ABS). Rotor part number HELD by VIN; rear service follows the parking-brake service procedure for the actual car, never forced pistons. Standard-car rear rotors are <b>NEEDS CONFIRMATION</b>, never assumed. Grey rows.'
},
{
partId: 'front-brake-pads', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Front brake pad set, N four-piston caliper (axle set, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Front brake pad set, N four-piston caliper (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Front brake pad set, N four-piston caliper (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> Hyundai sources read this run verify the hardware the pads must fit — <b>four-piston front calipers on 400 mm discs</b> — but print no pad part number or compound, so none is printed. N pads are a track-capable compound family, not the standard car pad: the standard Ioniq 6 pad numbers were already HELD unverified in this catalog and stay that way. Job label <b>axle set</b>. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Rear brake pad set, N single-piston caliper (axle set, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Rear brake pad set, N single-piston caliper (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Rear brake pad set, N single-piston caliper (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> Hyundai sources read this run verify <b>single-piston rear calipers on 360 mm discs</b> and print no rear pad number or compound — none is printed. Regenerative braking does much of the rear work, so rear pads corrode and seize as often as they wear: inspect before selling. Job label <b>axle set</b>. Grey rows are placeholders only.'
},
{
partId: 'brake-caliper', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Brake Calipers — 2026 Hyundai Ioniq 6 N (Verified on Hyundai)',
oemBrand: 'Hyundai spec', oemPart: 'Front four-piston / rear single-piston caliper (each, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Front four-piston / rear single-piston caliper (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Front four-piston / rear single-piston caliper (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Hyundai IONIQ 6 N specification table (Hyundai pressroom, read first-hand this run): <b>front four pistons, rear single piston</b>, with dedicated braking modes for daily and track use. Caliper part numbers HELD by position and VIN — an N caliper is not a standard-car caliper with a bigger rotor behind it. Seal and hardware audit owed with any caliper listing. Grey rows.'
},
{
partId: 'electric-parking-brake-actuator', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Electric Parking Brake Actuator — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'EPB actuator (each side, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'EPB actuator (each side, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'EPB actuator (each side, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Hyundai primary source read this run prints an EPB actuator number for the 2026 N car. Rear brake service on this car is done in the EPB service mode for the actual car — never force a piston back. Actuator numbers HELD by side and VIN; a standard-car actuator is <b>NEEDS CONFIRMATION</b>. Grey rows are placeholders only.'
},
{
partId: 'shock-absorber', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Shock Absorbers / ECS Dampers — 2026 Hyundai Ioniq 6 N (Verified on Hyundai)',
oemBrand: 'Hyundai spec', oemPart: 'ECS damper (each position, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'ECS damper (each position, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'ECS damper (each position, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Hyundai North America IONIQ 6 N premiere release (read first-hand this run): the N runs <b>stroke-sensing Electronically Controlled Suspension (ECS) dampers on fully redesigned suspension geometry with a lowered roll center</b> — these are electronic dampers, not plain shocks, and no standard Ioniq 6 damper is a substitute. Damper numbers HELD by position and VIN. Grey rows.'
},
{
partId: 'front-suspension-strut', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Struts — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Front strut / ECS damper assembly (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Front strut / ECS damper assembly (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Front strut / ECS damper assembly (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> Hyundai sources read this run verify the system — <b>redesigned front suspension geometry, stroke-sensing ECS damping, upgraded bushings and axle stiffness</b> — but print no front strut assembly number, so none is printed. Numbers HELD by VIN; a standard-car or Ioniq 5 N front strut is <b>NEEDS CONFIRMATION</b>, never assumed. Job label <b>pair</b> where both sides are replaced. Grey rows are placeholders only.'
},
{
partId: 'rear-shock-absorber', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Shock Absorbers — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Rear ECS damper (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Rear ECS damper (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Rear ECS damper (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> Hyundai sources read this run verify a <b>stiffer rear anti-roll bar, structural underbody reinforcement and stroke-sensing ECS rear damping</b> on the N, but print no rear damper number — none is printed. Numbers HELD by VIN. Job label <b>pair</b> where both sides are replaced. Grey rows are placeholders only.'
},
{
partId: 'sway-bar-link', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Sway Bar Links — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Sway bar link (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Sway bar link (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Sway bar link (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> Hyundai North America (read this run) verifies the N chassis carries a <b>stiffer rear anti-roll bar</b> as part of its rigidity package, but no source read prints a link part number or length — none is printed. Links are bought by position and VIN; standard-car links are <b>NEEDS CONFIRMATION</b> against the stiffer N bar. Grey rows are placeholders only.'
},
{
partId: 'steering-rack', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Steering Rack — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Steering rack (by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Steering rack (by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Steering rack (by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> Hyundai North America (read this run) describes <b>upgraded steering precision and mount damping</b> in the reengineered N chassis, but prints no rack part number or ratio — none is printed. Rack numbers HELD by VIN; never borrow an Ioniq 5, EV6 or standard Ioniq 6 rack on E-GMP similarity. Grey rows are placeholders only.'
},
{
partId: 'e-lsd-fluid', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'e-LSD Fluid — 2026 Hyundai Ioniq 6 N (Spec HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Electronic limited-slip differential fluid — spec/number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Electronic limited-slip differential fluid — spec/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Electronic limited-slip differential fluid — spec/number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Hyundai North America IONIQ 6 N premiere release (read first-hand this run) verifies the car HAS an <b>electronic limited slip differential (e-LSD) actively managing wheel torque</b> — but no Hyundai source read this run prints its fluid spec, capacity or service interval, so all three are HELD. Do NOT fill it with the reduction-gear SP4M-1 spec from the standard car book on assumption: the e-LSD service spec is <b>NEEDS CONFIRMATION</b> from Hyundai service data for the N. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Hyundai Ioniq 6 N (Number HELD for 2026)',
oemBrand: 'Hyundai spec', oemPart: 'Cabin air filter (by VIN) — number HELD for the 2026 N',
rows: [
{ brand: 'Hyundai spec', part: 'Cabin air filter (by VIN) — number HELD for the 2026 N', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Cabin air filter (by VIN) — number HELD for the 2026 N', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD for 2026:</b> the 97133-L1000 element verified in this catalog covers the <b>2023-2025 standard car</b> — the 2026 N has a redesigned interior and no Hyundai source read this run confirms the same element, so that number is NOT carried onto a 2026 car. Match the number printed on the old filter or order by VIN. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: '12V Auxiliary Battery — 2026 Hyundai Ioniq 6 N (Spec HELD for 2026)',
oemBrand: 'Hyundai spec', oemPart: '12V auxiliary battery (by label/VIN) — 2026 spec HELD',
rows: [
{ brand: 'Hyundai spec', part: '12V auxiliary battery (by label/VIN) — 2026 spec HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: '12V auxiliary battery (by label/VIN) — 2026 spec HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD for 2026:</b> the CMF60L-DIN label (12 V, 60 Ah, 550 A) verified in this catalog comes from the <b>2025 standard car manual</b> — no 2026 N source read this run prints the 12V battery label, so it is not re-claimed here. Match the model and ratings on the label of the battery already in the car; a weak 12V battery is still the first suspect when an E-GMP car will not wake up. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Hyundai Ioniq 6 N (Spec HELD for 2026)',
oemBrand: 'Hyundai spec', oemPart: 'Brake fluid — 2026 N spec HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Brake fluid — 2026 N spec HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Brake fluid — 2026 N spec HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD for 2026:</b> the DOT-4 LV specification verified in this catalog comes from the <b>2023-2025 standard car manual</b>. The N adds dedicated track braking modes and far higher thermal load (400 mm front discs), and no 2026 N source read this run prints its fluid spec — read it from the N owner book / reservoir cap for the actual car, never assumed from the standard car. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Coolant — 2026 Hyundai Ioniq 6 N (Spec HELD for 2026)',
oemBrand: 'Hyundai spec', oemPart: 'Coolant (by N service data) — 2026 spec/number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Coolant (by N service data) — 2026 spec/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Coolant (by N service data) — 2026 spec/number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD for 2026:</b> Hyundai North America (read this run) verifies the N thermal system is reworked — <b>N Battery conditioning with an upgraded coolant heater</b> — but prints no coolant chemistry, capacity or bottle number for the N. The standard car single phosphate-based spec and its 16.8-19.6 L capacities (2023-2025 books) are NOT carried onto the N. Bottle number HELD. Grey rows.'
},
{
partId: 'ev-system-coolant', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'EV System Coolant — 2026 Hyundai Ioniq 6 N (Spec HELD for 2026)',
oemBrand: 'Hyundai spec', oemPart: 'EV system coolant (by N service data) — 2026 spec/number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'EV system coolant (by N service data) — 2026 spec/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'EV system coolant (by N service data) — 2026 spec/number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD for 2026:</b> no Hyundai source read this run separates an EV-system coolant spec for the N or prints a capacity. The N battery thermal system (upgraded coolant heater, drag/sprint/endurance conditioning modes, Hyundai North America, read this run) is new hardware — the 2023 standard car one-coolant table and the Ioniq 5 low-conductivity bottle are both foreign to it and are used nowhere here. Grey rows.'
},
{
partId: 'reduction-gear-fluid', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Reduction Gear Fluid — 2026 Hyundai Ioniq 6 N (Spec HELD for 2026)',
oemBrand: 'Hyundai spec', oemPart: 'Reduction gear fluid — 2026 N spec HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Reduction gear fluid — 2026 N spec HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Reduction gear fluid — 2026 N spec HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD for 2026:</b> Hyundai Motor worldwide (read this run) verifies the N drive units combine <b>motor, reducer and inverter</b> per axle, with the rear as the primary drive unit — but no 2026 source read prints the reducer fluid spec or capacities. The standard car HK ATF 65 SP4M-1 spec and its 3.2-3.5 L capacities are <b>NEEDS CONFIRMATION</b> for the higher-output N units, never assumed. Grey rows.'
},
{
partId: 'wiper-blades', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Wiper Blades — 2026 Hyundai Ioniq 6 N (Sizes HELD for 2026)',
oemBrand: 'Hyundai spec', oemPart: 'Front wiper blades (pair, by VIN) — 2026 sizes/numbers HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Front wiper blades (pair, by VIN) — 2026 sizes/numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Front wiper blades (pair, by VIN) — 2026 sizes/numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD for 2026:</b> the 26 in / 18 in sizes and the 98350-S1000 / 98360-Q5000 blade numbers verified in this catalog belong to the <b>2023-2025 standard car</b>, whose front end the facelifted N redesigns — no Hyundai source read this run prints N blade sizes, so none are claimed. Measure the blades on the car. The Ioniq 6 is a sedan and has <b>NO rear wiper</b>. Grey rows.'
},
{
partId: 'key-fob', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Key Fob / Smart Key — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Smart key (by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Smart key (by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Smart key (by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Hyundai primary source read this run prints a smart-key or transmitter part number for the 2026 N car. Key numbers HELD by VIN; a new key is a programming job, not just a part sale. (The key-fob BATTERY is its own entry in this batch.) Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Hyundai Ioniq 6 N (Type HELD for 2026)',
oemBrand: 'Hyundai spec', oemPart: 'Key fob battery — 2026 type HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Key fob battery — 2026 type HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Key fob battery — 2026 type HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD for 2026:</b> the CR2450 type verified in this catalog comes from the <b>2023 standard car manual</b> smart-key section. No 2026 N source read this run prints the fob battery type, and a redesigned key would change it — open the fob on the car and read the cell before buying. Never assume the thinner CR2032 either. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Headlight Assemblies — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'LED headlight assembly (each side, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'LED headlight assembly (each side, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'LED headlight assembly (each side, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Hyundai primary source read this run prints a headlight assembly number for the 2026 N car, and the facelifted N front end (widened fenders, N fascia) is new sheet metal — a 2023-2025 standard-car lamp is <b>NEEDS CONFIRMATION</b>, never assumed to fit. Assembly numbers by side HELD by VIN. Grey rows are placeholders only.'
},
{
partId: 'tail-light-assembly', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Tail Light Assemblies — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'LED tail light assembly (each side, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'LED tail light assembly (each side, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'LED tail light assembly (each side, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Hyundai primary source read this run prints a tail-light assembly number for the 2026 N car, whose rear carries the motorsport swan-neck wing and revised lighting. Assembly numbers by side HELD by VIN; never sell bulbs for an LED assembly by habit. Grey rows are placeholders only.'
},
{
partId: 'side-mirror', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Side Mirrors — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Side mirror assembly (each side, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Side mirror assembly (each side, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Side mirror assembly (each side, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Hyundai North America (read this run) verifies the N carries Hyundai SmartSense including <b>Blind-Spot Collision-Avoidance Assist</b> — mirror equipment is safety-system hardware, bought by side and VIN with its indicator/camera equipment matched. Assembly numbers HELD; a standard-car mirror is <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'ac-compressor', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'A/C Compressor — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Electric A/C compressor (by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Electric A/C compressor (by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Electric A/C compressor (by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Hyundai primary source read this run prints a compressor number for the 2026 N car. An EV compressor is an electric, high-voltage-driven unit — never substitute a belt-driven compressor from a gas Hyundai, and never borrow an Ioniq 5 / EV6 compressor on E-GMP similarity. HELD by VIN; seals in the audit. Grey rows are placeholders only.'
},
{
partId: 'ac-condenser', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'A/C Condenser — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'A/C condenser (by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'A/C condenser (by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'A/C condenser (by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Hyundai primary source read this run prints a condenser number or dimension for the 2026 N car, whose front fascia and cooling package are redesigned. Numbers HELD by VIN; a standard-car condenser is <b>NEEDS CONFIRMATION</b>. Grey rows are placeholders only.'
},
{
partId: 'cooling-fan', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Cooling Fan — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Cooling fan module (by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Cooling fan module (by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Cooling fan module (by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Hyundai primary source read this run prints a cooling-fan number for the 2026 N car. The N thermal package (N Battery conditioning, upgraded coolant heater — Hyundai North America, read this run) is reworked hardware; fan numbers HELD by VIN, never borrowed from the standard car or the Ioniq 5 N. Grey rows are placeholders only.'
},
{
partId: 'coolant-reservoir', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Coolant Reservoir — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Coolant reservoir (by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Coolant reservoir (by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Coolant reservoir (by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Hyundai primary source read this run prints a reservoir part number for the 2026 N car. Reservoir numbers HELD by VIN; cap pressure and tank shape are read from the part on the car, never from the standard car book. Grey rows are placeholders only.'
},
{
partId: 'control-arm', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Control Arms — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Control arm (each position, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Control arm (each position, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Control arm (each position, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> Hyundai sources read this run verify the N suspension is <b>fully redesigned geometry with new bushing applications and upgraded axle stiffness</b> — which is exactly why no standard-car arm number can be assumed. Arm numbers HELD by position and VIN. Grey rows are placeholders only.'
},
{
partId: 'ball-joint', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Ball Joints — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Ball joint (each position, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Ball joint (each position, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Ball joint (each position, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Hyundai primary source read this run prints a ball-joint number for the 2026 N car, and its redesigned suspension geometry makes a standard-car joint a guess. Numbers HELD by position and VIN, with the seal/boot audit owed. Grey rows are placeholders only.'
},
{
partId: 'tie-rod-end', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Tie Rod Ends — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Tie rod end (each side, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Tie rod end (each side, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Tie rod end (each side, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Hyundai primary source read this run prints a tie-rod-end number for the 2026 N car. Numbers HELD by side and VIN; an alignment follows any tie-rod work. Standard-car ends are <b>NEEDS CONFIRMATION</b> against the N steering package. Grey rows are placeholders only.'
},
{
partId: 'wheel-hub-assembly', make: 'Hyundai', model: 'Ioniq 6', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Wheel Hub Assemblies — 2026 Hyundai Ioniq 6 N (Number HELD)',
oemBrand: 'Hyundai spec', oemPart: 'Wheel hub assembly (each corner, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Wheel hub assembly (each corner, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Wheel hub assembly (each corner, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Hyundai primary source read this run prints a hub or bearing number for the 2026 N car, which carries 400 mm front brakes and 275-section tires — loads no standard hub listing was verified against. Numbers HELD by corner and VIN. Grey rows are placeholders only.'
},
// Batch 2740: Hyundai Ioniq 6 2026 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-30
{
partId: 'engine-assembly', make: 'Hyundai', model: 'Ioniq 6', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 Hyundai Ioniq 6',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - NOT EQUIPPED (pure electric vehicle - no internal-combustion engine)',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - NOT EQUIPPED (pure electric vehicle - no internal-combustion engine)', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - NOT EQUIPPED (pure electric vehicle - no internal-combustion engine)', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Verified negative: this is a pure electric vehicle and has NO internal-combustion engine assembly - there is no engine to order for this vehicle. Propulsion is by electric drive unit(s), which are the transmission-assembly entry for this vehicle (a single-speed drive unit is its transmission entry). Any listing selling an \'engine\' for this vehicle is mislabelled or is a drive-unit/motor listing - check what it actually is before ordering.  Entry recorded 2026-12-30 (batches 2737-2741, 340-tree reopen stocking) so this vehicle is not counted complete without the assembly question answered.'
},
{
partId: 'transmission-assembly', make: 'Hyundai', model: 'Ioniq 6', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 Hyundai Ioniq 6',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Hyundai source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2737-2741). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this car actually takes: single-speed electric drive unit(s) - there is no conventional automatic, CVT, or manual. Rear-wheel-drive cars carry one rear drive unit; all-wheel-drive cars carry a front AND a rear unit, and the front and rear units do NOT interchange. Units do NOT interchange with the Ioniq 5 / Kia EV6 units on headline alone. Order by the unit actually fitted (front/rear, RWD/AWD); drive-unit replacement involves high-voltage procedures and software/configuration work with Hyundai-capable tooling after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 3011: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'engine-assembly', make: 'Hyundai', model: 'Ioniq 6', y0: 2023, y1: 2023,
title: 'Engine Assembly (Complete / Long Block) \u2014 2023 Hyundai Ioniq 6',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Hyundai source read in this build (2027-01-01 engine/transmission assembly stocking, batches 3007-3011). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Verified negative in substance: this is a pure battery-electric car - there is NO internal-combustion engine assembly on this vehicle, so there is no long-block to order. The propulsion is the electric drive unit(s) - see the transmission assembly entry, which is this vehicle\'s drive-unit entry. This entry exists so the pick is not silently missing from the 340-type tree; do not order an engine for this car. High-voltage work is trained-tech work. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 3011: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'transmission-assembly', make: 'Hyundai', model: 'Ioniq 6', y0: 2023, y1: 2023,
title: 'Transmission Assembly (Complete) \u2014 2023 Hyundai Ioniq 6',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Hyundai source read in this build (2027-01-01 engine/transmission assembly stocking, batches 3007-3011). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this car actually takes, per this catalog\'s verified entries: there is no conventional gearbox - propulsion is by electric drive / reduction-gear unit(s) on HK ATF 65 SP4M-1 reduction-gear fluid. Motor split per the catalog: Standard 2WD 111.4 kW, Extended 2WD 168.1 kW, AWD 73.9 kW front + 165.4 kW rear - front and rear units do not interchange. EV coolant is the designated phosphate-based ethylene glycol (capacities by range/heat-pump in the catalog\'s coolant entry). Order by VIN and drive configuration; programming / relearn per factory procedure after install; high-voltage work is trained-tech work. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [2411,2412,2413,2414,2415,2416,2417,2418,10687,10688,10689,10690,10691,10692,10693,10694,10695,10696,10697,10698,10699,10700,10701,10702,10703,10704,10705,10706,10707,10708,22447,22448,22449,22450,22451,22452,22453,22454,22455,22456,22457,22458,22459,22460,22461,22462,22463,22464,22465,22466,22467,22468,22469,22470,22471,22472,22473,22474,22475,22476,22477,22478,22479,22480,22481,22482,22483,22484,22485,22486,54357,54358,54899,54900]);
