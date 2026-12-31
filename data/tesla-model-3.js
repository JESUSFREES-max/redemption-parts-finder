RPF_REGISTER("tesla|model 3", [
{
partId: 'cabin-air-filter', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2024,
title: 'Cabin Air Filter (pair) — 2017–2024 Tesla Model 3',
oemBrand: 'Tesla (OEM)', oemPart: '1107681-00-A (pair; -00-B / -00-C revisions)',
rows: [
{ brand: 'MANN-FILTER', part: 'FP 25 015 (set of 2)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'FP 25 015 (set of 2)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CF12774', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1107681-00-A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The in-cabin filter is a PAIR — two stacked elements (Tesla <b>1107681-00-A</b>, revisions -00-B/-00-C) in the passenger-footwell HVAC module; ordering one filter is half a job. MANN/FRAM cross data names the Model 3 AND Model Y together against this number (MANN FP 25 015 / CUK 25015/1-2, FRAM CF12774, WIX WP10016). Replace every 2 years per Tesla\'s DIY guide. <b>Warning:</b> orange high-voltage cables sit on the filter cover — Tesla\'s own procedure carries an injury warning. <b>Highland note:</b> a distinct 2024 filter number is hinted in maker data but was NOT verified from a Tesla source — check the number on the old filters. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2024,
title: 'Wiper Blades — 2017–2024 Tesla Model 3 (26″ / 19″ — OEM number held)',
oemBrand: 'Tesla spec', oemPart: '26 in driver / 19 in passenger (blade number held)',
rows: [
{ brand: 'Tesla spec', part: '26 in (driver)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: '19 in (passenger)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Tesla\'s own DIY guide: driver blade <b>26 in / 650 mm</b>, passenger <b>19 in / 475 mm</b>, push-button tab fitting; replace at least yearly. <b>Trap:</b> the internet\'s 28/18 pairing is the Model S, not this car. Wiper-arm tab design changed on cars built from ~2024 — check build date for aftermarket adapters. <b>Held:</b> the Tesla blade part number (a Shop SKU appears in a URL but no catalog page tied it to a side/revision, so none is published). No rear wiper. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2021,
title: '12V Battery (lead-acid cars) — 2017–2021 Tesla Model 3',
oemBrand: 'Tesla (OEM)', oemPart: '1129182-00-B (AtlasBX 85B24LS, 45 Ah)',
rows: [
{ brand: 'Tesla (OEM)', part: '1129182-00-B (85B24LS, 45 Ah)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1129182-00-B (85B24LS, 45 Ah)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'For LEAD-ACID cars only (built through ~2021): Tesla <b>1129182-00-B</b> — an AtlasBX (Hankook) <b>85B24LS</b>, 12V, 45 Ah flooded battery (Clarios/Varta supplied the same spec as the alternate factory source). Tesla\'s Service Manual names both suppliers and warns: swapping AtlasBX for Clarios (or back) requires software 2023.32+ AND a configuration update. <b>Trap:</b> cars built from ~late 2021 take a completely different LITHIUM low-voltage battery (separate entry) — a 12V lead-acid battery will not work in them. Check Controls > Software > Additional Vehicle Information before ordering. A later lead-acid number (1585792-00-B) appears in supplier listings only — held, not published. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2022, y1: 2024,
title: 'Low-Voltage Battery (lithium cars) — 2022–2024 Tesla Model 3 (spec — OEM number held)',
oemBrand: 'Tesla spec', oemPart: 'Lithium-ion 15.5-16V, 6.9 Ah (part number held)',
rows: [
{ brand: 'Tesla spec', part: 'Lithium LV battery (16V)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Lithium LV battery (16V)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — cars built from ~late 2021 use a proprietary LITHIUM-ION low-voltage battery: <b>15.5–16V, 6.9 Ah</b> per Tesla\'s manuals (some 2024 HW4 cars: 14.4V / 12 Ah LFP — an LFP car can take the NMC unit, not the reverse). It is NOT interchangeable with the 12V lead-acid battery, and Tesla publishes no owner DIY procedure for it — Tesla says attempt LV battery recovery (Toolbox) before replacing. <b>Held:</b> the lithium unit\'s Tesla part number — no Tesla source retrieved this pass publishes it, and the lead-acid number 1129182-00-B must NOT be used for it (one secondary source mislabels it — rejected). Grey rows.'
},
{
partId: 'brake-fluid', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2024,
title: 'Brake Fluid — 2017–2024 Tesla Model 3 (DOT 4)',
oemBrand: 'Tesla (OEM)', oemPart: '1012041-10-C',
rows: [
{ brand: 'Tesla (OEM)', part: '1012041-10-C', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1012041-10-C', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla <b>1012041-10-C</b> — DOT 4, BASF Hydraulan 404, the APPROVED fluid in Tesla\'s Service Manual Fluids table. <b>The cap lies by omission:</b> the filler cap is marked \'DOT 3\' — Tesla\'s manual says that is only the MINIMUM requirement. Never DOT 5 (silicone). About 750 mL–1 L for a flush (approximate). No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2024,
title: 'Coolant — 2017–2024 Tesla Model 3 (G-48)',
oemBrand: 'Tesla (OEM)', oemPart: '1029320-00-A',
rows: [
{ brand: 'Tesla (OEM)', part: '1029320-00-A (G-48, 1 gal)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1029320-00-A (G-48, 1 gal)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Valvoline Zerex', part: 'G48 (861583 concentrate)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Battery/drive coolant <b>1029320-00-A</b> — <b>G-48</b> ethylene-glycol HOAT, blue, 50/50 premix (\'do not add water\'; concentration must stay 50–60%). Valvoline\'s Zerex G48 states it meets Tesla\'s spec (its concentrate 861583 must be mixed 50/50 — the premix jug is a different SKU). <b>Warnings:</b> Tesla\'s manual says do NOT remove the filler cap or top up — low coolant means contact Tesla; this is a spec entry, not a top-up invitation. Texas-built Model Ys from Oct 2024 use ORANGE HTF-LS instead — never mix the two. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2024,
title: 'Front Brake Pads — 2017–2024 Tesla Model 3 (verify Base vs Performance)',
oemBrand: 'Tesla (OEM)', oemPart: '8008242-00-A / -00-B / -00-C / -00-D family',
rows: [
{ brand: 'Brembo', part: 'P09029', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P09029', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '8008242-00 family', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front pad kit family <b>8008242-00-A through -00-D</b> — Brembo\'s cross data (P09029) lists that family for the Model 3 front axle. <b>Conflict disclosed:</b> an EPC-compiled table labels -00-C as the Performance \'Sport\' kit, while Brembo treats the family as the standard front set — so VERIFY Base vs Performance by VIN / rotor diameter before ordering (Base front rotor 320 mm, Performance 355 mm). Pad thickness: new 10 mm, service limit ~2.8 mm (non-Performance). <b>Model Y brakes are DIFFERENT parts</b> — nothing here fits a Model Y. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2024,
title: 'Front Brake Rotors — 2017–2024 Tesla Model 3 (Base, 320 mm)',
oemBrand: 'Tesla (OEM)', oemPart: '1044611-00-D',
rows: [
{ brand: 'Tesla (OEM)', part: '1044611-00-D', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1044611-00-D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Centric', part: '121.52004', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Base front rotor <b>1044611-00-D</b> — 320 × 25 mm cast iron (service limit 23 mm), for every RWD and Long Range car WITHOUT the Performance Upgrade Package. <b>Trap:</b> the Performance rotor is 1044616-00-D (355 mm, two-piece) — a different part; and Model Y front rotors are 355 mm — do not cross the models. Priced each — replaced in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2024,
title: 'Rear Brake Rotors — 2017–2024 Tesla Model 3 (Base, 335 mm)',
oemBrand: 'Tesla (OEM)', oemPart: '1044631-00-D',
rows: [
{ brand: 'Tesla (OEM)', part: '1044631-00-D', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1044631-00-D', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Base rear rotor <b>1044631-00-D</b> — 335 × 20 mm cast iron (service limit 18 mm). <b>Trap:</b> the Performance rear rotor 1044636-00-D is ALSO 335 mm but a two-piece bimaterial part — diameter alone does not identify the rotor. Priced each — replaced in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2024,
title: 'Key Fob Battery — 2017–2024 Tesla Model 3 (CR2032)',
oemBrand: 'Tesla spec', oemPart: 'CR2032 3V',
rows: [
{ brand: 'Tesla spec', part: 'CR2032 3V', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'CR2032 3V', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The accessory key fob takes ONE <b>CR2032 3V</b> cell, \'+\' side up — Tesla Shop\'s Model 3/Y Key Fob page and both Owner\'s Manuals verify it for both models by name. Battery life ~1 year. <b>Traps:</b> Model X fob = CR2354, 2021+ Model S fob = CR2330 — do not import other Teslas\' cells. (Most cars use key cards + phone key; the fob is an accessory.) No verified specific listing yet — grey rows.'
},
// Batch 648: Tesla Model 3 depth — built 2026-12-10.
{
partId: 'lug-nuts', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2022, y1: 2023,
title: 'Lug Nuts — 2022–2023 Tesla Model 3 (129 lb-ft / 175 Nm, 21 mm Socket)',
oemBrand: 'Tesla spec', oemPart: 'Lug nut torque 129 lb-ft (175 Nm), 21 mm socket — thread and nut number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Lug nuts (129 lb-ft)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Lug nuts (129 lb-ft)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla Model 3 owner books, Wheel Specifications (Factory): 2022 p.188 and 2023 p.215 agree exactly, <b>129 lb-ft (175 Nm), 21 mm socket</b>. That is well above the 80-100 lb-ft generic charts print for a sedan this size — under-torquing a heavy EV on 235-section tires is the trap. Thread size and the Tesla nut and lug-cover numbers were not read in a Tesla primary table this pass, so they are HELD rather than copied from wheel retailers. Lift only at the four jack points per the manual, never on the battery pack. Grey rows.'
},
{
partId: 'tire', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2022, y1: 2023,
title: 'Tires — 2022–2023 Tesla Model 3 (235/45R18, 235/40R19, 235/35R20 Factory)',
oemBrand: 'Tesla spec', oemPart: 'P235/45R18 / P235/40R19 / P235/35R20, front and rear alike — pressure by door-pillar label',
rows: [
{ brand: 'Tesla spec', part: 'Factory tire sizes', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Factory tire sizes', price: '—', where: 'eBay', nolisting: true },
],
companion: '2022 owner book p.188 and 2023 p.215, Tire Specifications (Factory): <b>18 in P235/45R18, 19 in P235/40R19, 20 in P235/35R20, same size front and rear</b> on factory fitments. Tesla accessory tables in the same books list 42 psi (290 kPa) for the named Michelin, Continental, Hankook and Pirelli accessory fitments, with a rise to 44 psi before very high speed on some 20 in sets, but the factory table itself sends you to the <b>Tire and Loading Information label on the center door pillar</b> — that label governs your car. Track Package 245/35ZR20 Cup 2 is an accessory, not the factory size. Rotate every 6,250 miles or at 2/32 in tread difference. Grey rows.'
},
{
partId: 'wheel-rim', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2022, y1: 2023,
title: 'Wheels — 2022–2023 Tesla Model 3 (18x8.5 ET40, 19x8.5 ET40, 20x9.0 ET34)',
oemBrand: 'Tesla spec', oemPart: '18 and 19 in: 8.5 in wide, 40 mm offset; 20 in: 9.0 in wide, 34 mm offset — wheel numbers HELD',
rows: [
{ brand: 'Tesla spec', part: 'Factory wheels (by diameter)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Factory wheels (by diameter)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2022 p.188 and 2023 p.215 Wheel Specifications (Factory): <b>18x8.5 ET40, 19x8.5 ET40, 20x9.0 ET34</b>, front and rear alike. <b>Traps in the same books:</b> accessory wheels differ — 20 in Sport is 8.5 in ET40, Zero-G Performance is 9 in ET34, and one accessory 19 in set is ET35 — so diameter alone does not identify offset; read the casting. Bolt pattern, center bore and Tesla wheel part numbers were not in the primary pages read and are HELD. Performance brake clearance (355 mm front rotor) must be checked before downsizing wheels. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2021, y1: 2023,
title: 'TPMS Sensor — 2021–2023 Tesla Model 3 Refresh (Bluetooth BLE, Chrome-Delete Cars)',
oemBrand: 'Tesla spec', oemPart: 'BLE tire pressure sensor, sold individually, 4 per set — Tesla sensor number HELD',
rows: [
{ brand: 'Tesla spec', part: 'BLE TPMS sensor (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'BLE TPMS sensor (number held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla Shop Model 3/Y Tire Pressure Monitoring System page: compatible with <b>refresh and upgraded Model 3 vehicles with chrome-delete door handles and window trim</b>, sold individually, four needed for a set, silver or black. Tesla 2017-2023 Service Manual, Sensor - TPMS procedure: sensor nut <b>8 Nm (5.9 lb-ft), 11 mm deep socket</b>, and only NON-BLE sensors need the separate sensor ID learn. <b>Trap:</b> pre-refresh Continental radio sensors do not talk to a BLE car, and aftermarket listings print several different Tesla numbers for this sensor, so no number is published until a Tesla catalog page ties one to this car. Verify chrome-delete refresh and direct TPMS before ordering. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2020,
title: 'TPMS Sensor — 2017–2020 Tesla Model 3 Pre-Refresh (Continental Radio, Not BLE)',
oemBrand: 'Tesla spec', oemPart: 'Continental-system TPMS sensor with ID drive learn — frequency and Tesla number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Continental TPMS sensor (held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Continental TPMS sensor (held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla 2017-2023 Service Manual distinguishes the two designs by name: the TPMS sensor procedure requires a <b>sensor ID learn after replacement for a non-BLE sensor</b>, and the TPMS Sensor ID Drive Learn procedure is headed <b>for Continental systems only</b> — auto-learn starts only after the drive rail has been off more than 20 minutes, then drive at least 15 mph (24 kph) for 1-3 minutes and confirm all four readings. Sensor nut 8 Nm. <b>Honest hold:</b> Tesla pages read do not print the radio frequency or sensor number, and retailer 315 versus 433 MHz claims conflict, so neither is published. A BLE refresh sensor will not work here. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2023,
title: 'A/C Refrigerant — 2017–2023 Tesla Model 3 Without Heat Pump (660 g; Type by Label)',
oemBrand: 'Tesla (OEM)', oemPart: '660 g (640-680 g) — R134a 1012403-00-B or R1234yf 2006643-00-A by sales region',
rows: [
{ brand: 'Tesla (OEM)', part: 'Refrigerant 660 g (by label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Refrigerant 660 g (by label)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla 2017-2023 Model 3 Service Manual, Fluids and Capacities: <b>without heat pump 660 g, 640 g minimum, 680 g maximum</b>; depending on intended sales region the system is filled with <b>R134a (1012403-00-B) or R1234yf (2006643-00-A)</b> — both designs listed, read the underhood information label, which Tesla recovery procedure says always governs capacity. <b>Trap:</b> secondary guides printing 730 g or 770 g for all Model 3s conflict with Tesla own table and are rejected. Never recharge a known leak; certified refrigerant handling only. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2023,
title: 'A/C Refrigerant — 2017–2023 Tesla Model 3 With Heat Pump (1020 g; Type by Label)',
oemBrand: 'Tesla (OEM)', oemPart: '1020 g (1000-1040 g) — R134a 1012403-00-B or R1234yf 2006643-00-A by sales region',
rows: [
{ brand: 'Tesla (OEM)', part: 'Refrigerant 1020 g (by label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Refrigerant 1020 g (by label)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Same Tesla Fluids and Capacities table: <b>with heat pump 1020 g, 1000 g minimum, 1040 g maximum</b> — over half again the non-heat-pump charge, because the heat pump circuit is far larger. Charging a heat pump car to the 660 g figure, or the reverse, is the expensive trap; identify the thermal system first, then read the label for R134a versus R1234yf. Tesla procedure also requires the thermal fill/drain and heat pump commissioning routines, not a simple gauge-and-can top-up. Scoped to the service manual years, heat pump cars only. Grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2023,
title: 'A/C Compressor Oil — 2017–2023 Tesla Model 3 (ND-11 Denso vs RB100EV Hanon/Sanden)',
oemBrand: 'Tesla (OEM)', oemPart: 'Denso: ND-11 1031093-00-A / 1108849-00-A; Hanon or Sanden: RB100EV 1994534-00-A / 1031093-01-A',
rows: [
{ brand: 'Tesla (OEM)', part: 'A/C oil (by compressor maker)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'A/C oil (by compressor maker)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla Fluids and Capacities, with an explicit caution not to mix oil types: <b>Denso compressor takes ND-11 (1031093-00-A or 1108849-00-A); Hanon or Sanden takes RB100EV (1994534-00-A or 1031093-01-A)</b> — both designs, tell them apart by the compressor maker label. Total oil: <b>without heat pump 140-160 g; with heat pump 256 g (250-262 g)</b>; both oils density 0.98 g/ml at 15 C for gram-to-ml conversion. Tesla procedure: replace only the exact amount removed, measured — never dump in a full total on top of what remains, and never PAG on assumption. Grey rows.'
},
{
partId: 'ac-desiccant', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2023,
title: 'A/C Desiccant Bag — 2017–2023 Tesla Model 3 (Heat Pump 4 Years, Non-Heat-Pump 6)',
oemBrand: 'Tesla spec', oemPart: 'Desiccant bag, interval by thermal system — bag part number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Desiccant bag (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Desiccant bag (number held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla A/C Refrigerant Recovery and Recharge procedure plus owner-book service intervals agree: replace the desiccant bag when refrigerant is extracted if it has not been done within <b>4 years on heat pump vehicles, 6 years on 2017-2021 non-heat-pump Model 3</b>, and also if the system was left open to the environment for an extended time. Heat pump and non-heat-pump use different procedures (desiccant in the accumulator versus receiver dryer and desiccant), so order by thermal system and VIN. Bag number was not in the Tesla pages read, HELD. Weigh the old bag per Tesla procedure to account for trapped oil. Grey rows.'
},
{
partId: 'reduction-gear-fluid', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2023,
title: 'Front Drive Unit Fluid — 2017–2023 Tesla Model 3 AWD 3DU (1300 ml Refill)',
oemBrand: 'Tesla (OEM)', oemPart: 'ATF-9 1135241-00-A or EDF2 1616951-00-A, ultimately KAF1 V1.2 1646886-02-B / -04-B — 1300 ml',
rows: [
{ brand: 'Tesla (OEM)', part: 'Tesla gearbox fluid, front 3DU', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Tesla gearbox fluid, front 3DU', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla Fluids and Capacities: <b>front drive unit (3DU) gearbox 1300 ml refill</b>, AWD cars only. For all 3DU up to and including model year 2023 Tesla lists <b>ATF-9 1135241-00-A or EDF2 1616951-00-A, ultimately KAF1 (V1.2) 1646886-02-B or 1646886-04-B</b>. Colors matter: ATF-9 and EDF2 are dark purple, KAF1 amber, SK 212-B reddish; <b>do not mix SK 212, ATF-9 or EDF2 with each other</b>, and if you cannot tell what is in it, Tesla says refill only with KAF1 or KAF1 (V1.2). No owner-book change interval is published — do not invent one. Grey rows.'
},
{
partId: 'reduction-gear-fluid', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2023,
title: 'Rear Drive Unit Fluid — 2017–2023 Tesla Model 3 3DU (2100 ml Refill)',
oemBrand: 'Tesla (OEM)', oemPart: 'ATF-9 1135241-00-A or EDF2 1616951-00-A, ultimately KAF1 V1.2 1646886-02-B / -04-B — 2100 ml',
rows: [
{ brand: 'Tesla (OEM)', part: 'Tesla gearbox fluid, rear 3DU', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Tesla gearbox fluid, rear 3DU', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla Fluids and Capacities: <b>rear drive unit (3DU) 2100 ml refill</b>, and the 2017-2023 rear gearbox drain-and-refill procedure confirms a 2.1 liter minimum refill, new oil filter, fill plug 15 Nm, oil pump bolts 5 Nm plus 20 degrees. Same fluid family and no-mix caution as the front unit. <b>Trap:</b> an older procedure version circulating online says fill 2.75 liters of ATF-9 — that conflicts with Tesla current capacities table and current procedure, so the current Tesla figures govern and the conflict is disclosed. Single-speed fixed gear, 9:1 in the 2020 owner book — no ATF service like a stepped automatic. Grey rows.'
},
{
partId: 'reduction-gear-fluid', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2023,
title: 'Rear Drive Unit Fluid — Tesla Model 3 4DU Cars (2300 ml, KAF1 V1.2 Only)',
oemBrand: 'Tesla (OEM)', oemPart: 'KAF1 (V1.2) 1646886-02-B / 1646886-04-B — 2300 ml refill, 4DU only',
rows: [
{ brand: 'Tesla (OEM)', part: 'Tesla KAF1 V1.2, rear 4DU', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Tesla KAF1 V1.2, rear 4DU', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla 2017-2023 Fluids and Capacities lists a separate line: <b>rear drive unit (4DU) 2300 ml refill, and for all 4DU use KAF1 (V1.2) 1646886-02-B or 1646886-04-B</b> — not ATF-9, not EDF2. Which drive unit a given car carries must be verified on the car or by VIN before ordering; 3DU rear is 2100 ml in its own entry. Model year 2024 and later 3DU fluid (KAF1 1646886-02-A / -04-A) is a different suffix and was not transferred into these years. Grey rows.'
},
{
partId: 'oil-filter', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2023,
title: 'Drive Unit Oil Filter — 2017–2023 Tesla Model 3 Rear 3DU (Spin-On, Number Held)',
oemBrand: 'Tesla spec', oemPart: 'Rear drive unit spin-on oil filter, 63.5 mm x 14 socket — filter number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Rear drive unit oil filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Rear drive unit oil filter', price: '—', where: 'eBay', nolisting: true },
],
companion: 'An EV with a real spin-on oil filter: Tesla rear 3DU gearbox procedure removes it with <b>oil filter socket 1130484-00-A, 63.5 mm x 14</b>, recommends a new filter on every removal (any corrosion or leaks means replace), light coat of new gearbox fluid on the seal, torque <b>3 Nm plus 135 degrees</b>. <b>Honest hold:</b> a filter number appears in 2024 Model 3 and Model Y torque tables, but no 2017-2023 Model 3 Tesla page read ties it to this car, so it is not published here. This is gearbox fluid filtration, not an engine oil filter — there is no engine. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2023,
title: 'Washer Fluid — 2017–2023 Tesla Model 3 (Ethanol 1973926-00-A, 3.2 L Reservoir)',
oemBrand: 'Tesla (OEM)', oemPart: '1973926-00-A Tesla windshield washer solvent ethanol, 1 gallon — reservoir 3.2 L',
rows: [
{ brand: 'Tesla (OEM)', part: 'Tesla 1973926-00-A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Tesla 1973926-00-A', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla Fluids table, North America: <b>any Tesla approved ethanol-based washer fluid, including 1973926-00-A 1 gallon</b> (1973925-00-A is the 55 gallon drum). Owner book fluid reservoirs section: the washer reservoir behind the front trunk is <b>the only reservoir owners add fluid to, capacity 3.2 liters</b>, fill until visible just below the filler neck. Ethanol-based automotive fluid, winter-rated in cold weather; do not use the coolant or brake reservoirs as owner top-up points — Tesla says contact service for those. Grey rows.'
},
{
partId: 'ev-system-coolant', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2023,
title: 'Cooling System Capacity — 2017–2023 Tesla Model 3 (14.6 to 18.4 L Dry by Pack)',
oemBrand: 'Tesla (OEM)', oemPart: 'Dry fill: 14.6 L RWD SR LFP60 / 16.3 L RWD 2170 E1 / 16.7 L AWD E1 / 18.4 L AWD E3',
rows: [
{ brand: 'Tesla (OEM)', part: 'Coolant capacity (reference)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Coolant capacity (reference)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla Fluids and Capacities, cooling system filled from dry: <b>14.6 L RWD SR LFP60, 16.3 L RWD 2170 E1, 16.7 L AWD 2170 E1, 18.4 L AWD 2170 E3</b> — nearly four liters spread by pack and drive, so one jug count for all Model 3s is wrong. Fluid itself is catalogued separately (G-48 1029320-00-A gallon, 1061466-00-A drum; 50-60 percent ethylene glycol, do not add water). Tesla notes some fluid remains during service and owner books say battery coolant normally lasts the life of the vehicle and not to open the reservoir — this is a repair capacity reference, not a flush invitation. Grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2020, y1: 2023,
title: 'Rear Brake Pads, Base — 2020–2023 Tesla Model 3 (9 mm New, 2 mm Limit; No. Held)',
oemBrand: 'Tesla spec', oemPart: 'Base rear pad kit, 335 mm rotor — Tesla kit number HELD, verify by VIN',
rows: [
{ brand: 'Tesla spec', part: 'Base rear pads (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Base rear pads (number held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla owner books 2020 p.188, 2022 and 2023 subsystems agree: <b>non-Performance rear pad 9 mm new, 2 mm service limit</b> excluding back plate, 335 mm ventilated rotor 20 mm new / 18 mm limit, electrically actuated parking brake integrated into the rear caliper. Service Manual base rear pad procedure: caliper to bracket <b>26.5 Nm, 14 mm socket</b>, EPB service mode required. <b>Conflict disclosed:</b> Tesla 2024 service table prints a 2.1 mm rear limit — use your year book. Maker cross data lumps several Tesla kit numbers across Model 3 and Y and base and sport, so the kit number is HELD rather than guessed. Grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2020, y1: 2023,
title: 'Rear Brake Pads, Performance — 2020–2023 Tesla Model 3 (10 mm New, 1.8 mm Limit)',
oemBrand: 'Tesla spec', oemPart: 'Sport rear pad kit, 335 mm two-piece rotor cars — Tesla kit number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Sport rear pads (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Sport rear pads (number held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Same Tesla subsystems tables: <b>Performance rear pad 10 mm new, 1.8 mm service limit</b> — thicker pad and lower limit than base, on a rear rotor that is also 335 mm, so diameter does not identify the brake. Service Manual sport rear procedure torques differ completely from base: <b>lower caliper bolt 71 Nm, upper 34 Nm</b> versus 26.5 Nm base — applying base torques to a Performance car is the trap. Tell them apart by the 355 mm front rotor and Performance calipers, then order by VIN; kit number HELD pending a Tesla catalog read. Grey rows.'
},
{
partId: 'brake-caliper', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2023,
title: 'Brake Caliper Hardware — 2017–2023 Tesla Model 3 (Front Bolts Replace, 1088969-00-B)',
oemBrand: 'Tesla (OEM)', oemPart: 'Front caliper bolts 1088969-00-B, replace — 94 Nm E18; caliper numbers HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Tesla 1088969-00-B bolts', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Tesla 1088969-00-B bolts', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla Service Manual Torque Specifications - Brakes: <b>front caliper to knuckle 94 Nm (69.3 lb-ft), external Torx E18, bolts REPLACE, 1088969-00-B</b>; rear caliper to knuckle 83 Nm E18 replace; rotor to hub only 5 Nm; front hose bracket 5 Nm. One-time-use hardware is a line item, not a reuse. Owner-book interval: <b>clean and lubricate calipers every year or 12,500 miles where roads are salted</b> — regen means these brakes corrode from disuse. Caliper, bracket and EPB motor numbers were not catalog-verified this pass, HELD. Brake fluid capacity 750 ml non-Performance, 770 ml Performance. Grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2023,
title: 'Power Steering Fluid — 2017–2023 Tesla Model 3 (None: Electric Rack and Pinion)',
oemBrand: 'Tesla spec', oemPart: 'Rack and pinion with electronic power steering, speed sensitive — no fluid',
rows: [
{ brand: 'Tesla spec', part: 'No power steering fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'No power steering fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla 2017-2023 owner manual subsystems: <b>rack and pinion with electronic power steering, speed sensitive</b>; suspension independent double wishbone front, multi-link rear. There is no pump, reservoir or hydraulic fluid to buy — any power steering fluid or pump listing matched to a Model 3 is a catalog error. Heavy steering diagnosis goes to low-voltage supply, connectors and the steering gear itself, whose generation split is its own entry. Grey rows are placeholders only.'
},
{
partId: 'steering-rack', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2023,
title: 'Steering Rack — 2017–2023 Tesla Model 3 (Subframe Generation Split 25-Mar-2019)',
oemBrand: 'Tesla spec', oemPart: '1st vs 2nd generation rack and subframe — rack number HELD, by VIN and build date',
rows: [
{ brand: 'Tesla spec', part: 'Steering rack (by build date)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Steering rack (by build date)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla Service Manual steering rack procedure, both designs: <b>cars built before 25 March 2019 have 1st generation front subframes; 25 March 2019 and after, 2nd generation</b>. A 1st generation subframe needs special M8 bolts (27 Nm) to install a 2nd generation rack, and a 2nd generation subframe cannot take a discontinued 1st generation rack at all. Outer bolt torque follows the bolt: <b>13 mm bolts 27 Nm, 15 mm bolts 47 Nm</b>; inner bolts 75 Nm, tie rod end nut 180 Nm replace, jam nut 80 Nm. RWD and dual motor procedures differ. Rack number HELD pending EPC by VIN; alignment and firmware redeploy follow the job. Grey rows.'
},
{
partId: 'key-fob', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2023,
title: 'Key Cards — 2017–2023 Tesla Model 3 (Two Cards + Wallet; Fob Is Accessory)',
oemBrand: 'Tesla (OEM)', oemPart: 'Key card pair with bifold wallet, all Model 3 — card number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Tesla key cards (pair)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Tesla key cards (pair)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla Shop key card page: Model 3 comes with <b>two key cards and one bifold wallet</b>, replacement set is 2 cards plus wallet, compatible with all Model 3, and <b>access cannot be granted from the passenger side</b> — tap the driver-side pillar, then behind the cup holders to drive. Cards have no battery. The separate Model 3/Y key fob is an accessory, battery not included, one CR2032 (catalogued separately). New keys must be paired to the car; a loose card from another Tesla does nothing until added. Card part number not printed on the shop page read, HELD. Grey rows.'
},
{
partId: 'tire-repair-kit', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2017, y1: 2023,
title: 'Tire Repair Kit — 2017–2023 Tesla Model 3 (No Spare; Compressor + Sealant, 6 mm Max)',
oemBrand: 'Tesla (OEM)', oemPart: 'Air compressor plus tire repair kit, sealant canister — kit number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Tesla tire repair kit', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Tesla tire repair kit', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tesla owner manual: small punctures under 6 mm can be temporarily repaired with the optional Tesla tire repair kit; there is no factory spare in the normal US fitment described. Tesla Shop Air Compressor + Tire Repair Kit 3.0: compressor, storage bag and sealant, <b>holes no greater than 6 mm in the tread only, never sidewall, temporary fix, see a tire specialist as soon as possible and before 62 miles (100 km)</b>, compressor 30 minutes maximum then 60 minutes rest. <b>Hidden cost Tesla states plainly:</b> the damaged tire should be replaced along with the TPMS sensor after sealant use. Kit number HELD. Grey rows.'
},
// Batch 822: Tesla Model 3 2025 — built 2026-12-11.
{
partId: 'engine-specs', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Electric Motors / Drivetrain — 2025 Tesla Model 3 (Rear PM Motor, AWD Front Induction, Single Speed 9.03:1)',
oemBrand: 'Tesla spec', oemPart: 'Rear AC permanent magnet motor; AWD front AC induction motor; single speed fixed gear 9.03:1',
rows: [
{ brand: 'Tesla spec', part: 'Drive unit (by VIN and drive layout)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Drive unit (by VIN and drive layout)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla Model 3 Owner Manual (current Highland book), Subsystems, read first-hand on tesla.com this run: <b>rear motor AC permanent magnet synchronous, liquid-cooled, with variable frequency drive; front motor (AWD vehicles) AC induction, liquid-cooled, with variable frequency drive; transmission single speed fixed gear, gearbox ratio 9.03:1</b>. <b>Traps:</b> the ratio changed from the 9:1 the pre-Highland books print, and there is no engine of any kind — any engine, engine-oil or spark-plug listing matched to this car is a catalog error. RWD cars have the rear motor only. Grey rows.'
},
{
partId: 'hybrid-battery-pack', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'High-Voltage Battery Pack — 2025 Tesla Model 3 (Liquid-Cooled Li-ion, 355V DC Nominal — Spec)',
oemBrand: 'Tesla spec', oemPart: 'Liquid-cooled lithium ion (Li-ion), nominal voltage 355V DC — pack number HELD',
rows: [
{ brand: 'Tesla spec', part: 'HV battery pack (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'HV battery pack (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla Model 3 Owner Manual (Highland book), Subsystems, read first-hand this run: <b>high-voltage battery type liquid-cooled lithium ion (Li-ion), nominal voltage 355V DC</b>, with the book warning not to expose the car to ambient temperatures above 60 C or below -30 C for more than 24 hours. Tesla does not print a usable kWh figure or a pack part number in the owner book, so neither is headlined — range and capacity claims from review sites are not Tesla data. Pack service is Tesla-service work, never a parts-counter swap. Grey rows.'
},
{
partId: 'battery-charger', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Charging Specifications — 2025 Tesla Model 3 (NACS Port, 11.5 kW AC Onboard, Up To 250 kW DC Supercharging)',
oemBrand: 'Tesla spec', oemPart: 'NACS inlet; onboard charger 11.5 kW (48A); DC peak 250 kW Long Range / Performance',
rows: [
{ brand: 'Tesla spec', part: 'Charge port / charging equipment (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Charge port / charging equipment (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'US-market 2025 cars charge through the <b>NACS inlet</b> at the left rear. Onboard AC charging is <b>11.5 kW (48A)</b> and DC Supercharging peaks at <b>250 kW on Long Range and Performance cars</b> — figures carried in Tesla US specification data for this car and in EPA certification data for the 2025 Model 3 read this run. <b>Held:</b> the base Rear-Wheel Drive car peak DC rate is NOT headlined — published figures for the base car vary by battery fitted, so read the cars own charging screen and door data rather than a headline. Charge port door and inlet are serviced by VIN; a charge port fault is a diagnosis, not a guess-and-swap. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Coolant — 2025 Tesla Model 3 (G-48, Tesla 1029320-00-A)',
oemBrand: 'Tesla (OEM)', oemPart: '1029320-00-A (G-48, 1 gal)',
rows: [
{ brand: 'Tesla (OEM)', part: '1029320-00-A (G-48, 1 gal)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1029320-00-A (G-48, 1 gal)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla <b>1029320-00-A</b> — G-48 ethylene-glycol coolant, 50/50 premix practice per Tesla service data (keep concentration 50-60 percent, do not add water). Disclosure: the number stands on this catalogs earlier Model 3-by-name verification (live 2017-2024 Model 3 coolant entry, Tesla service documentation); Tesla published maintenance data for the Highland car continues to name G-48 for the Model 3 coolant loops. <b>Trap:</b> the orange HTF-LS coolant belongs to Cybertruck production — if the coolant in YOUR car is orange, do NOT mix G-48 into it; match the color and fluid in the car. Tesla says battery coolant needs no replacement for the life of the vehicle under most circumstances and opening the reservoir is warranty-excluded — this is a repair reference, not a flush invitation. Grey rows.'
},
{
partId: 'ev-system-coolant', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Cooling System Capacity — 2025 Tesla Model 3 (Highland — Dry-Fill Capacity HELD)',
oemBrand: 'Tesla spec', oemPart: 'Dry-fill capacity HELD for the Highland car — see companion',
rows: [
{ brand: 'Tesla spec', part: 'Coolant capacity (reference)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Coolant capacity (reference)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, held honestly: the dry-fill figures in this catalogs pre-Highland entry (14.6 to 18.4 L by battery pack) belong to the 2017-2023 packs and drive layouts and are NOT carried onto the Highland car as settled — no Tesla page read this run prints a Highland dry-fill capacity, so none is published. What IS verified for 2025: the fluid is G-48 (see the coolant entry), the system is one integrated thermal loop serving battery, drive units and cabin heat pump, and Tesla states the coolant normally lasts the life of the vehicle. A repair fill is done by the Highland service procedure (vacuum fill), never by a guessed jug count. Grey rows.'
},
{
partId: 'reduction-gear-fluid', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Front Drive Unit Fluid — 2025 Tesla Model 3 AWD (Fluid By Drive Unit — Highland Capacity HELD)',
oemBrand: 'Tesla (OEM)', oemPart: 'ATF-9 1135241-00-A or EDF2 1616951-00-A, ultimately KAF1 V1.2 1646886-02-B / -04-B — by unit',
rows: [
{ brand: 'Tesla (OEM)', part: 'Tesla gearbox fluid, front drive unit', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Tesla gearbox fluid, front drive unit', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The fluid family stands on this catalogs earlier Model 3-by-name verification (Tesla Model 3 Service Manual fluids data carried in the live 2017-2023 entries): front drive units have run <b>ATF-9, EDF2 and ultimately KAF1 V1.2</b> depending on unit generation, and the fluid in the unit decides — never mix families. <b>Held:</b> the Highland front-unit refill quantity — the 1300 ml figure in the older entry belongs to the pre-Highland 3DU and is not carried across as settled. AWD cars only; RWD cars have no front drive unit. There is no scheduled gearbox-fluid service in the owner book — fluid work follows a repair or an alert. Grey rows.'
},
{
partId: 'reduction-gear-fluid', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Rear Drive Unit Fluid — 2025 Tesla Model 3 (Fluid By Drive Unit — Highland Capacity HELD)',
oemBrand: 'Tesla (OEM)', oemPart: 'ATF-9 1135241-00-A or EDF2 1616951-00-A, ultimately KAF1 V1.2 1646886-02-B / -04-B — by unit',
rows: [
{ brand: 'Tesla (OEM)', part: 'Tesla gearbox fluid, rear drive unit', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Tesla gearbox fluid, rear drive unit', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Same disclosure as the front entry: the <b>ATF-9 / EDF2 / KAF1 V1.2</b> fluid family stands on this catalogs earlier Model 3-by-name Service Manual verification, and the unit generation fitted decides which fluid belongs in it. <b>Held:</b> the Highland rear-unit refill quantities — the pre-Highland figures (2100 ml 3DU, 2300 ml 4DU) are NOT carried onto the 2025 car as settled, because the Highland rear drive unit is a revised unit and no Tesla page read this run prints its refill quantity. Every 2025 Model 3 has a rear drive unit (it is the primary drive on all trims). Grey rows.'
},
{
partId: 'oil-filter', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Drive Unit Oil Filter — 2025 Tesla Model 3 (Spin-On Gearbox Filter — Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Rear drive unit spin-on oil filter — filter number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Rear drive unit oil filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Rear drive unit oil filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'An EV with a real spin-on oil filter — for its GEARBOX, not an engine (there is no engine). This catalogs pre-Highland Model 3 entry verifies the service pattern from Tesla procedures: the rear drive unit filter is removed with a 63.5 mm x 14 oil filter socket, Tesla recommends a new filter on every removal, and the seal gets a light coat of new gearbox fluid. <b>Honest hold, continued:</b> no Tesla page read for the Highland car ties a filter part number to the 2025 rear unit, so the number stays held rather than copied from the older car or from an aftermarket cross. Match the number on the filter removed. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 Tesla Model 3 (DOT 4, Tesla 1012041-10-C, Health Check Every 4 Years)',
oemBrand: 'Tesla (OEM)', oemPart: '1012041-10-C',
rows: [
{ brand: 'Tesla (OEM)', part: '1012041-10-C', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1012041-10-C', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla <b>1012041-10-C</b> — DOT 4 (BASF Hydraulan 404), the approved fluid in Tesla Service Manual fluids data; the number stands on this catalogs earlier Model 3-by-name verification. The 2025 interval IS first-hand from the Highland book read this run: <b>brake fluid health check every 4 years, replace if necessary</b>, and the book says do not top up brake fluid. <b>The cap lies by omission:</b> a filler cap marked DOT 3 states only the minimum requirement — the approved fluid is DOT 4. Never DOT 5 (silicone). Grey rows.'
},
{
partId: 'front-brake-pads', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Front Brake Pads, Non-Performance — 2025 Tesla Model 3 (10 mm New, 2.8 mm Limit — Kit Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Non-Performance front pad kit, 320 mm rotor — Highland kit number HELD, verify by VIN',
rows: [
{ brand: 'Tesla spec', part: 'Front pads, non-Performance (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Front pads, non-Performance (number held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla Model 3 Owner Manual (Highland book), Subsystems, read first-hand this run: <b>non-Performance front brake pad thickness new 10 mm, service limit 2.8 mm</b> (excluding back plate), on the 320 mm front rotor. <b>Held:</b> the Highland front pad kit number — the 8008242 family in this catalog belongs to the pre-Highland car and Brembo cross data, and no Tesla source read this run ties a kit number to the 2025 car, so none is published. Verify by VIN and by the pads removed. Performance cars take the Performance entry, not this one. Grey rows.'
},
{
partId: 'front-brake-pads', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Front Brake Pads, Performance — 2025 Tesla Model 3 Performance (10 mm New, 2.15 mm Limit — Kit Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Performance front pad kit, 355 mm rotor — Highland kit number HELD, verify by VIN',
rows: [
{ brand: 'Tesla spec', part: 'Front pads, Performance (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Front pads, Performance (number held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla Model 3 Owner Manual (Highland book), Subsystems, read first-hand this run: <b>Performance front brake pad thickness new 10 mm, service limit 2.15 mm</b> (excluding back plate), on the 355 mm front rotor. <b>Held:</b> the Highland Performance kit number — not verified from a Tesla source this run, and the pre-Highland Performance kit must not be assumed to carry over. The Performance front limit (2.15 mm) is TIGHTER than the base cars 2.8 mm — do not judge a Performance pad by the base figure. Grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Rear Brake Pads, Non-Performance — 2025 Tesla Model 3 (9 mm New, 2.1 mm Limit — Kit Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Non-Performance rear pad kit, 335 mm rotor — Highland kit number HELD, verify by VIN',
rows: [
{ brand: 'Tesla spec', part: 'Rear pads, non-Performance (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Rear pads, non-Performance (number held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla Model 3 Owner Manual (Highland book), Subsystems, read first-hand this run: <b>non-Performance rear brake pad thickness new 9 mm, service limit 2.1 mm</b> (excluding back plate), 335 mm ventilated rear rotor, electrically actuated parking brake integrated into the rear caliper (EPB service mode required for pad work). <b>Trap:</b> the pre-Highland books print a 2.0 mm rear limit — the Highland book says 2.1 mm; use your year book. Kit number held (no Tesla source this run ties one to the 2025 car). Grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Rear Brake Pads, Performance — 2025 Tesla Model 3 Performance (10 mm New, 1.8 mm Limit — Kit Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Performance rear pad kit, 335 mm rotor — Highland kit number HELD, verify by VIN',
rows: [
{ brand: 'Tesla spec', part: 'Rear pads, Performance (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Rear pads, Performance (number held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla Model 3 Owner Manual (Highland book), Subsystems, read first-hand this run: <b>Performance rear brake pad thickness new 10 mm, service limit 1.8 mm</b> (excluding back plate) — the Performance rear pad is a THICKER pad than the base cars 9 mm rear pad, on the same 335 mm diameter rotor. EPB service mode required. Kit number held, as with the other Highland pad entries — maker cross data lumps several Tesla kit numbers across generations and must not be guessed onto this car. Grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Front Brake Rotors, Non-Performance — 2025 Tesla Model 3 (320 mm, 25 mm New / 23 mm Limit — Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Front rotor 320 mm x 25 mm — Highland rotor number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Front rotor 320 mm (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Front rotor 320 mm (number held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla Model 3 Owner Manual (Highland book), Subsystems, read first-hand this run: <b>non-Performance front rotor diameter 320 mm, front rotor thickness new 25 mm, service limit 23 mm</b>; lateral runout max 0.050 mm (non-Performance), disc thickness variation max 0.010 mm. <b>Held:</b> the Highland rotor number — the pre-Highland base rotor 1044611-00-D is NOT carried onto the 2025 car without a Tesla source tying it to the Highland, so measure and match the number on the rotor removed. Priced each — replaced in pairs. Grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Front Brake Rotors, Performance — 2025 Tesla Model 3 Performance (355 mm — Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Performance front rotor 355 mm — Highland rotor number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Front rotor 355 mm Performance (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Front rotor 355 mm Performance (number held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla Model 3 Owner Manual (Highland book), Subsystems, read first-hand this run: <b>Performance front rotor diameter 355 mm</b>, with Performance lateral runout allowed to 0.150 mm (vs 0.050 mm non-Performance). The book front-rotor thickness line (25 mm new / 23 mm limit) is printed once for the front axle — measure a Performance rotor before condemning or ordering on thickness, because Performance hardware has differed from base hardware in earlier generations. Rotor number held — no Tesla source read this run publishes the Highland Performance rotor number. Priced each — replaced in pairs. Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 Tesla Model 3 (335 mm, 20 mm New / 18 mm Limit — Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Rear rotor 335 mm x 20 mm — Highland rotor number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Rear rotor 335 mm (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Rear rotor 335 mm (number held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla Model 3 Owner Manual (Highland book), Subsystems, read first-hand this run: <b>rear rotor diameter 335 mm on BOTH non-Performance and Performance cars, rear rotor thickness new 20 mm, service limit 18 mm</b>. <b>Caution carried from the older car:</b> pre-Highland Performance rear rotors were thicker (22 mm) in Tesla service data — so on a 2025 Performance, measure the rotor fitted rather than ordering by either figure alone. Rotor number held for the Highland car (the pre-Highland 1044631-00-D is not assumed across). Priced each — replaced in pairs. Grey rows.'
},
{
partId: 'brake-caliper', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Brake Caliper Service — 2025 Tesla Model 3 (Clean and Lubricate Yearly in Salted-Road Areas)',
oemBrand: 'Tesla spec', oemPart: 'Caliper service per book interval — caliper numbers HELD',
rows: [
{ brand: 'Tesla spec', part: 'Brake caliper (by VIN and axle)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Brake caliper (by VIN and axle)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla Model 3 Owner Manual, Maintenance Service Intervals, read first-hand this run: <b>clean and lubricate brake calipers every year or 12,500 miles (20,000 km) if in an area where roads are salted during winter</b> — on an EV whose pads can outlast the slide hardware, this service is what keeps the brakes free. Carried disclosure: the front caliper bolt number 1088969-00-B and its replace-on-removal rule stand on this catalogs pre-Highland Model 3 verification and are NOT re-verified for the Highland car here — confirm hardware by VIN before reusing old-car torque or bolt data. Caliper numbers held. Grey rows.'
},
{
partId: 'electric-parking-brake-actuator', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Electric Parking Brake — 2025 Tesla Model 3 (Integrated Into Rear Caliper — No Separate Actuator)',
oemBrand: 'Tesla spec', oemPart: 'Electrically actuated parking brake integrated into rear caliper',
rows: [
{ brand: 'Tesla spec', part: 'Rear caliper with EPB (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Rear caliper with EPB (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla Model 3 Owner Manual (Highland book), Subsystems, read first-hand this run: <b>parking brake — electrically actuated parking brake integrated into rear caliper</b>. There is no separate bolt-on EPB actuator or cable to buy for this car: an EPB fault is diagnosed at the rear caliper and its wiring, and rear pad work requires EPB service mode so the actuator winds back before the pads come out. Forcing the piston back without service mode damages the caliper. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 Tesla Model 3 (Replace Every 2 Years — Highland Filter Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Cabin filter, passenger-footwell HVAC module — Highland number HELD, match the old filters',
rows: [
{ brand: 'Tesla spec', part: 'Cabin air filter (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Cabin air filter (number held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla Model 3 Owner Manual, Maintenance Service Intervals, read first-hand this run: <b>cabin air filter replacement every 2 years</b>. <b>Held:</b> the Highland filter number — this catalogs older entry already flags that a distinct Highland filter number is hinted in maker data but was NOT verified from a Tesla source, and no Tesla page read this run settles it, so the pre-Highland pair number 1107681-00-A is NOT carried onto the 2025 car as settled. Read the number on the filters removed before ordering. <b>Warning carried from Teslas own DIY procedure:</b> orange high-voltage cables sit by the filter cover on this platform — follow the Tesla procedure. Model 3 has NO factory HEPA system — do not order Model Y / S / X HEPA hardware for it. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Low-Voltage Battery — 2025 Tesla Model 3 (Lithium-Ion 15.5V, 6.9 Ah — Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Lithium-ion low-voltage battery, 15.5V, 6.9 amp hour — part number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Lithium LV battery 15.5V (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Lithium LV battery 15.5V (number held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla Model 3 Owner Manual (Highland book), Subsystems, read first-hand this run: <b>low-voltage battery rating 6.9 amp hour, voltage 15.5V</b> — a proprietary lithium-ion unit, continuous with the 2022-2024 lithium cars in this catalog. <b>Traps:</b> the 2017-2021 lead-acid battery (1129182-00-B, AtlasBX 85B24LS) must NEVER be fitted to this car, a standard 12V lead-acid charger or maintainer must never be connected as if this were a 12V car, and replacement follows the Tesla procedure including the learn-new-battery routine where the service information requires it. The lithium units Tesla part number stays held — no Tesla page read this run publishes it. Grey rows.'
},
{
partId: 'key-fob', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Key Cards and Phone Key — 2025 Tesla Model 3 (Two Cards; Fob Is An Accessory)',
oemBrand: 'Tesla (OEM)', oemPart: 'Key card pair — card number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Tesla key cards (pair)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Tesla key cards (pair)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Carried from this catalogs Model 3-by-name verification (Tesla Shop key card page, live 2017-2023 entry): the car comes with <b>two key cards</b>, tapped on the driver-side pillar reader, cards have <b>no battery</b>, and the separate key fob is an ACCESSORY (its CR2032 cell is the next entry). Nothing in the Highland sources read this run changes the key system — phone key plus key cards remain the standard keys for 2025. A replacement card does nothing until it is paired to the car in Controls, Locks. Card part number held (not printed on the Shop page read). Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Key Fob Battery — 2025 Tesla Model 3 (CR2032, Accessory Fob Only)',
oemBrand: 'Tesla spec', oemPart: 'CR2032 3V',
rows: [
{ brand: 'Tesla spec', part: 'CR2032 3V coin battery', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'CR2032 3V coin battery', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The accessory key fob takes ONE <b>CR2032 3V</b> cell — verified for the Model 3 by name in this catalog (Tesla Shops Model 3/Y Key Fob page and the Owner Manuals, live 2017-2024 entry) and carried to 2025 with that disclosure; the key CARDS have no battery at all. <b>Traps:</b> Model X fob takes CR2354 and the 2021+ Model S fob takes CR2330 — three different cells across the Tesla range. Battery life about 1 year. Grey rows.'
},
{
partId: 'tire', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Tires, RWD and Long Range — 2025 Tesla Model 3 (235/45R18 Photon or 235/40R19 Nova, Square, 42 psi)',
oemBrand: 'Tesla spec', oemPart: 'P235/45R18 or P235/40R19, front and rear alike, 42 psi cold — placard governs',
rows: [
{ brand: 'Tesla spec', part: '235/45R18 or 235/40R19 (by wheel fitted)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: '235/45R18 or 235/40R19 (by wheel fitted)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Highland fitment cross-checked this run across three independent fitment guides attributing their tables to Tesla documentation: <b>18 in Photon wheels take 235/45R18, 19 in Nova wheels take 235/40R19, the same size front and rear (square), cold pressure 42 psi</b>. Rotate every <b>6,250 miles</b> or at a 2/32 in tread depth difference (interval first-hand from the Highland books maintenance page). <b>Trap:</b> the Performance car is a different, STAGGERED fitment — see its own entry; and the door-pillar Tire and Loading label on YOUR car governs over any chart. XL load rating required. Grey rows.'
},
{
partId: 'tire', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Tires, Performance (Staggered) — 2025 Tesla Model 3 Performance (235/35R20 Front, 275/30R20 Rear, 42 psi)',
oemBrand: 'Tesla spec', oemPart: 'Front P235/35R20, rear P275/30R20 — staggered, sold in axle pairs',
rows: [
{ brand: 'Tesla spec', part: '235/35R20 front (pair)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: '275/30R20 rear (pair)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Highland Performance runs the first STAGGERED factory fitment on a Model 3: <b>235/35R20 front, 275/30R20 rear</b> on the 20 in Warp wheels, cold pressure 42 psi — cross-checked this run across three independent fitment guides attributing their tables to Tesla documentation. <b>Traps:</b> the pre-Highland Performance ran a SQUARE 235/35R20 set — four identical tires are WRONG for this car; a staggered car cannot be rotated front to rear, so the rears wear on their own schedule and are replaced in pairs; and the 18 in Photon wheel does not clear the Performance brakes per the fitment data, so winter-wheel swaps need care. Grey rows.'
},
{
partId: 'wheel-rim', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Wheels — 2025 Tesla Model 3 (Photon 18x8.5 ET38, Nova 19x8.5 ET38, Warp Perf 20x9 ET34 / 20x10 ET45)',
oemBrand: 'Tesla spec', oemPart: '5x114.3, centre bore 64.1 mm; offsets ET38 square cars, ET34 front / ET45 rear Performance',
rows: [
{ brand: 'Tesla spec', part: 'Factory wheels (by diameter and trim)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Factory wheels (by diameter and trim)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Highland wheel data cross-checked this run across three independent fitment guides attributing their tables to Tesla documentation and service data: <b>18 in Photon 8.5 wide ET38, 19 in Nova 8.5 wide ET38, 20 in Warp Performance 9 wide ET34 front / 10 wide ET45 rear; bolt pattern 5x114.3, centre bore 64.1 mm</b>. <b>Trap:</b> the 2017-2023 cars wheels are ET40 — charts carrying ET40 onto the Highland are wrong for this car, and the Performance rear wheel (ET45, 10 wide) fits nothing else in the range. Wheel part numbers are NOT headlined — fitment-guide part leads were not verified from a Tesla catalog page this run. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Lug Nuts / Wheel Torque — 2025 Tesla Model 3 (129 lb-ft / 175 Nm, 21 mm Socket, M14x1.5)',
oemBrand: 'Tesla spec', oemPart: 'Lug nut torque 129 lb-ft (175 Nm), 21 mm socket, thread M14x1.5 — nut number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Lug nuts (129 lb-ft)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Lug nuts (129 lb-ft)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Wheel hardware carried across the Highland split on cross-checked fitment data read this run (three guides, all attributing the figures to Tesla documentation) and continuous with the first-hand owner-book figure in this catalogs 2022-2023 entry: <b>lug nut torque 129 lb-ft (175 Nm), 21 mm socket, M14x1.5 thread, 60 degree conical seat</b>. That is well above generic sedan charts — under-torquing a heavy EV is the trap. Lift only at the four designated jack points per the manual, never on the battery pack. Thread and torque verified; the Tesla nut part number stays held. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'TPMS Sensor — 2025 Tesla Model 3 (Bluetooth BLE — Tesla Sensor Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'BLE tire pressure sensor, sold individually, 4 per set — Tesla sensor number HELD',
rows: [
{ brand: 'Tesla spec', part: 'BLE TPMS sensor (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'BLE TPMS sensor (number held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Carried from this catalogs Model 3-by-name verification (Tesla Shop TPMS page and the Model 3 Service Manual procedure in the live 2021-2023 entry): current Model 3 cars use <b>Bluetooth BLE sensors</b>, the sensor nut torques to <b>8 Nm with an 11 mm deep socket</b>, and only non-BLE sensors need a separate ID learn. The Highland car continues the BLE system — nothing read this run shows a sensor change for 2025. <b>Held, still:</b> the Tesla sensor part number — aftermarket listings print several different numbers for this sensor, so none is published until a Tesla catalog page ties one to this car. Grey rows.'
},
{
partId: 'spare-tire', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Spare Tire — 2025 Tesla Model 3 (NONE Fitted — No Spare, No Jack Kit From Factory)',
oemBrand: 'Tesla spec', oemPart: 'No spare tire fitted — see the tire repair kit entry',
rows: [
{ brand: 'Tesla spec', part: 'No spare tire (factory)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'No spare tire (factory)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Honest spec entry: <b>the 2025 Model 3 is delivered with NO spare tire and no factory jack kit</b> — continuous with every Model 3 in this catalog, and nothing in the Highland sources read this run adds one. A flat is handled with the tire repair kit (compressor plus sealant, own entry), Tesla Roadside Assistance, or a tow — never by driving on the flat, and the car must not be transported with its wheels on the ground per the owner book. Any listing selling a factory spare kit FOR this car is selling an aftermarket add-on, not a Tesla part. Grey rows are placeholders only.'
},
{
partId: 'tire-repair-kit', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Tire Repair Kit — 2025 Tesla Model 3 (No Spare; Compressor + Sealant)',
oemBrand: 'Tesla (OEM)', oemPart: 'Air compressor plus tire repair kit, sealant canister — kit number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Tesla tire repair kit', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Tesla tire repair kit', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Carried from this catalogs Model 3-by-name verification (live 2017-2023 entry): with no spare fitted, the factory answer to a puncture is the <b>Tesla tire repair kit — compressor plus sealant</b>, for tread punctures only (the older entry verifies a 6 mm maximum puncture size); sidewall damage is a tow, not a sealant job, and sealant use must be declared to the tire shop because the TPMS sensor and tire interior need cleaning or replacement afterwards. The Highland car keeps the no-spare layout. Kit number held, as before. Grey rows.'
},
{
partId: 'wiper-blades', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Wiper Blades — 2025 Tesla Model 3 (Replace Every Year — Highland Blade Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Driver / passenger blade set — Highland blade number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Wiper blades (pair, by length on the car)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Wiper blades (pair, by length on the car)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla Model 3 Owner Manual, Maintenance Service Intervals, read first-hand this run: <b>wiper blade replacements every year</b>. Carried disclosure: the 26 in driver / 19 in passenger lengths stand on this catalogs pre-Highland Model 3 verification (Teslas own DIY guide, live 2017-2024 entry) — measure the blades fitted before ordering, because the Highland blade part number itself stays HELD (no Tesla catalog page read this run publishes it). <b>Trap carried from the older car:</b> the Model Y passenger blade is 20 in, not 19 — a combined Model 3/Y wiper set sold as one pairing is wrong for one of the two cars. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Washer Fluid — 2025 Tesla Model 3 (Tesla Ethanol Solvent 1973926-00-A)',
oemBrand: 'Tesla (OEM)', oemPart: '1973926-00-A Tesla windshield washer solvent ethanol, 1 gallon',
rows: [
{ brand: 'Tesla (OEM)', part: 'Tesla 1973926-00-A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Tesla 1973926-00-A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla <b>1973926-00-A</b> windshield washer solvent (ethanol) — the number stands on this catalogs earlier Model 3-by-name verification (Tesla service data in the live 2017-2023 entry). <b>Held:</b> the Highland reservoir capacity — the 3.2 L figure in the older entry belongs to the pre-Highland car and is not carried across as settled; fill to the neck per the book and do not overfill. Any quality washer fluid meeting the book guidance works; never put coolant or plain water alone in freezing weather. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 Tesla Model 3 (Heat Pump Standard — Type By Underhood Label, Charge HELD)',
oemBrand: 'Tesla spec', oemPart: 'Refrigerant type and charge by the underhood information label — Highland charge HELD',
rows: [
{ brand: 'Tesla spec', part: 'Refrigerant (by underhood label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Refrigerant (by underhood label)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Every 2025 Model 3 runs the heat pump thermal system (there is no non-heat-pump 2025 car — that split in the older entries ends with the pre-Highland range). <b>Held, honestly:</b> the Highland refrigerant charge — the 1020 g heat-pump figure in this catalog belongs to the 2017-2023 Service Manual table and is NOT carried onto the Highland car as settled, and US cars are filled with R1234yf or R134a by sales region in the older data, so the ONLY safe instruction is the one Tesla itself gives: <b>read the underhood information label, which governs type and capacity</b>. Never recharge a known leak; certified refrigerant handling only. Grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'A/C Compressor Oil — 2025 Tesla Model 3 (By Compressor Maker — ND-11 vs RB100EV)',
oemBrand: 'Tesla (OEM)', oemPart: 'Denso: ND-11 1031093-00-A / 1108849-00-A; Hanon or Sanden: RB100EV 1994534-00-A / 1031093-01-A',
rows: [
{ brand: 'Tesla (OEM)', part: 'A/C oil (by compressor maker)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'A/C oil (by compressor maker)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Carried with disclosure from this catalogs Model 3-by-name Service Manual verification (live 2017-2023 entry): the oil follows the COMPRESSOR MAKER, not the car — <b>Denso compressors take ND-11, Hanon or Sanden compressors take RB100EV</b>, and the two oils are not interchangeable in an electric compressor (wrong oil risks compressor insulation failure). Read the compressor label on the car before ordering; the Highland compressor maker was not re-verified from a Tesla page this run, so the maker split is stated and the label on YOUR compressor decides. Grey rows.'
},
{
partId: 'ac-desiccant', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'A/C Desiccant Bag — 2025 Tesla Model 3 (Heat Pump Car — Bag Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Desiccant bag, heat pump system — bag part number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Desiccant bag (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Desiccant bag (number held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Carried with disclosure from this catalogs Model 3-by-name verification (Tesla A/C recovery and recharge procedure in the live 2017-2023 entry): replace the desiccant bag when refrigerant is extracted if it has not been done within the heat-pump interval (<b>4 years</b> on heat-pump cars), and also whenever the system was left open to the environment for an extended time; weigh the old bag per the Tesla procedure to account for trapped oil. The 2025 car is a heat-pump car, so the 6-year non-heat-pump interval never applies to it. Bag number held — no Tesla page read this run prints the Highland bag number. Grey rows.'
},
{
partId: 'headlight-bulb', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Headlight — 2025 Tesla Model 3 (LED Assembly — No Replaceable Bulb)',
oemBrand: 'Tesla spec', oemPart: 'Sealed LED headlight assembly — no bulb number exists',
rows: [
{ brand: 'Tesla spec', part: 'Headlight assembly (by VIN and side)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Headlight assembly (by VIN and side)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry: the Highland Model 3 headlights are <b>sealed LED units</b> — there is no replaceable halogen-style bulb and no bulb size for this car, so any listing selling a headlight bulb for a 2025 Model 3 by bulb size is guessing. A failed lamp is an assembly / LED-unit diagnosis, ordered by VIN and side, followed by the aiming and configuration steps in Teslas service information. Assembly part numbers are held — no Tesla catalog page read this run publishes the Highland lamp numbers. Grey rows by design.'
},
{
partId: 'power-steering-fluid', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Power Steering Fluid — 2025 Tesla Model 3 (None: Electric Rack and Pinion)',
oemBrand: 'Tesla spec', oemPart: 'Rack and pinion with electronic power steering, speed sensitive — no fluid',
rows: [
{ brand: 'Tesla spec', part: 'No power steering fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'No power steering fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla Model 3 Owner Manual (Highland book), Subsystems, read first-hand this run: <b>steering type rack and pinion with electronic power steering, speed sensitive; 2.14 turns lock to lock; turning circle 11.7 m</b>. There is no pump, reservoir or hydraulic fluid to buy — any power steering fluid or pump listing matched to a Model 3 is a catalog error. Heavy steering diagnosis goes to low-voltage supply, connectors and the steering gear itself. Grey rows are placeholders only.'
},
{
partId: 'exterior-light-bulbs', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Exterior Lights — 2025 Tesla Model 3 (All LED Assemblies — No Replaceable Bulbs)',
oemBrand: 'Tesla spec', oemPart: 'LED tail, brake, turn and plate lamps as assemblies — no bulb numbers exist',
rows: [
{ brand: 'Tesla spec', part: 'Exterior lamp assembly (by VIN and position)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Exterior lamp assembly (by VIN and position)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry: every exterior lamp on the Highland Model 3 — tail, brake, turn signal, reverse and license plate — is an <b>LED assembly</b>; there are no replaceable exterior bulbs and no bulb chart for this car in the owner book. A dark lamp is diagnosed as an assembly, connector or control fault and ordered by VIN and position. Listings selling bulb sizes for a 2025 Model 3 exterior lamp are carrying pre-LED-era data onto the wrong car. Assembly numbers held (no Tesla catalog page read this run). Grey rows by design.'
},
// Batch 1059: Tesla Model 3 2026 first layer — built 2026-12-15.
{
partId: 'engine-specs', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Electric Motors / Drivetrain — 2026 Tesla Model 3 (EPA 2026 Motor Data: Standard RWD 225 kW ACPM; Performance AWD 88 + 208 kW Induction — Single-Speed Drive)',
oemBrand: 'Tesla spec', oemPart: 'Electric motors by trim (EPA FuelEconomy.gov 2026 detail pages): Standard RWD 225 kW ACPM 3-phase; Performance AWD 88 and 208 kW AC induction; single-speed drive, Automatic (A1) in EPA listings',
rows: [
{ brand: 'Tesla spec', part: 'Electric motors by trim (EPA FuelEconomy.gov 2026 detail pages): Standard RWD 225 kW ACPM 3-phase; Performance AWD 88 and 208 kW AC induction; single-speed drive, Automatic (A1) in EPA listings', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Electric motors by trim (EPA FuelEconomy.gov 2026 detail pages): Standard RWD 225 kW ACPM 3-phase; Performance AWD 88 and 208 kW AC induction; single-speed drive, Automatic (A1) in EPA listings', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 from primary sources read first-hand this run. EPA FuelEconomy.gov detail pages: the <b>2026 Model 3 Standard RWD</b> lists fuel type Electricity, drive Rear-Wheel Drive and electric motor/battery <b>\'225 kW ACPM 3-Phase\'</b>; the <b>2026 Model 3 Performance</b> lists drive All-Wheel Drive and electric motor/battery <b>\'88 and 208 kW AC Induction\'</b> (its two motors). The EPA 2026 list names every Model 3 configuration <b>Automatic (A1)</b> — a single-speed drive; there is no multi-speed gearbox. The EPA pages read this run print no motor descriptor for the Premium RWD / Premium AWD lines, so none is headlined for them. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2025 Model 3 engine-specs entry (from the Highland owner book) records — <b>rear motor AC permanent magnet synchronous, liquid-cooled, with variable frequency drive; front motor (AWD vehicles) AC induction, liquid-cooled; transmission single speed fixed gear, gearbox ratio 9.03:1</b>. <b>Traps:</b> the pre-Highland books print a 9:1 ratio — that figure belongs to the older car; and there is no engine of any kind — any engine, engine-oil or spark-plug listing matched to this car is a catalog error. RWD cars have the rear motor only. Grey rows.'
},
{
partId: 'hybrid-battery-pack', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2026, y1: 2026,
title: 'High-Voltage Battery Pack — 2026 Tesla Model 3 (EPA 2026 Range 321-363 Miles By Trim — Pack Spec CARRIED From The Live 2025 Layer, kWh HELD)',
oemBrand: 'Tesla spec', oemPart: 'Liquid-cooled lithium-ion pack, 355V DC nominal — CARRIED from the live 2025 layer, see companion; EPA 2026 range: Standard RWD 321 mi, Premium RWD 363 mi, Premium AWD 346 mi, Performance 309 mi; usable kWh and pack number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Liquid-cooled lithium-ion pack, 355V DC nominal — CARRIED from the live 2025 layer, see companion; EPA 2026 range: Standard RWD 321 mi, Premium RWD 363 mi, Premium AWD 346 mi, Performance 309 mi; usable kWh and pack number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Liquid-cooled lithium-ion pack, 355V DC nominal — CARRIED from the live 2025 layer, see companion; EPA 2026 range: Standard RWD 321 mi, Premium RWD 363 mi, Premium AWD 346 mi, Performance 309 mi; usable kWh and pack number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026: EPA FuelEconomy.gov\'s 2026 Tesla list (read first-hand this run) rates the four Model 3 configurations — <b>Standard RWD 139 MPGe combined (147 city / 130 hwy), 24 kWh/100 mi, 321 miles total range; Premium RWD 137 MPGe (145 / 128), 25 kWh/100 mi, 363 miles; Premium AWD 128 MPGe (133 / 122), 26 kWh/100 mi, 346 miles; Performance 114 MPGe (120 / 107), 30 kWh/100 mi, 309 miles</b> — all at 0 grams/mile tailpipe. (This entry uses the picker\'s hybrid-battery-pack partId for the high-voltage traction pack, exactly as the live Model 3 layer does; the car is a pure EV, not a hybrid.) CARRIED CONTEXT (labelled): the pack hardware spec — <b>liquid-cooled lithium ion (Li-ion), nominal voltage 355V DC</b> — is carried from this catalog\'s live 2025 Model 3 entry (Highland owner book); Tesla prints no usable kWh figure and no pack part number in the owner book, so both stay HELD and review-site kWh claims are not Tesla data. <b>Fences:</b> the Model Y\'s 2026 EPA lines on the same list (357 miles Long Range RWD and others) are a different car; the returning Standard trim\'s 321-mile line is its own — do not read a 2025 Long Range figure onto it. Pack service is Tesla-service work, never a parts-counter swap. Grey rows.'
},
{
partId: 'battery-charger', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Charging Specifications — 2026 Tesla Model 3 (EPA 2026 Full Charge 12.1 Hrs At 240V Standard RWD, 12.0 Hrs Performance — NACS And Peak Rates CARRIED)',
oemBrand: 'Tesla spec', oemPart: 'Charging by EPA FuelEconomy.gov 2026 detail pages: full charge 12.1 hrs at 240V (Standard RWD), 12.0 hrs at 240V (Performance); NACS inlet, onboard AC and DC peak rates CARRIED from the live 2025 layer, see companion',
rows: [
{ brand: 'Tesla spec', part: 'Charging by EPA FuelEconomy.gov 2026 detail pages: full charge 12.1 hrs at 240V (Standard RWD), 12.0 hrs at 240V (Performance); NACS inlet, onboard AC and DC peak rates CARRIED from the live 2025 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Charging by EPA FuelEconomy.gov 2026 detail pages: full charge 12.1 hrs at 240V (Standard RWD), 12.0 hrs at 240V (Performance); NACS inlet, onboard AC and DC peak rates CARRIED from the live 2025 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026: the EPA detail pages read first-hand this run print <b>time to charge battery 12.1 hrs at 240V for the Standard RWD and 12 hrs at 240V for the Performance</b>. The EPA pages read this run print no 240V time for the Premium lines in the text extracted, so none is headlined for them. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2025 Model 3 charging entry records — US cars charge through the <b>NACS inlet</b> at the left rear, onboard AC charging <b>11.5 kW (48A)</b> and DC Supercharging peaking at <b>250 kW on Long Range and Performance cars</b> (the 2025 Long Range cars are the renamed 2026 Premium cars). <b>Held for the 2026 Standard car:</b> secondary reports of Tesla\'s current page conflict on the returning Standard trim\'s onboard AC rate and peak DC rate, and no Tesla primary source was read first-hand this run, so neither rate is headlined for the Standard car — read the car\'s own charging screen and charge-port data. Charge port door and inlet are serviced by VIN; a charge port fault is a diagnosis, not a guess-and-swap. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Coolant — 2026 Tesla Model 3 (G-48, Tesla 1029320-00-A — CARRIED From The Live 2025 Layer)',
oemBrand: 'Tesla (OEM)', oemPart: '1029320-00-A (G-48, 1 gal) — CARRIED from the live 2025 layer, see companion',
rows: [
{ brand: 'Tesla (OEM)', part: '1029320-00-A (G-48, 1 gal) — CARRIED from the live 2025 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1029320-00-A (G-48, 1 gal) — CARRIED from the live 2025 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 Tesla primary source read this run prints a coolant number, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled): this catalog\'s live 2025 Model 3 coolant entry records — Tesla <b>1029320-00-A, G-48 ethylene-glycol coolant</b>, the number standing on this catalog\'s earlier Model 3-by-name verification (Tesla service documentation), with Tesla maintenance data for the Highland car continuing to name G-48 for the Model 3 coolant loops; keep concentration 50-60 percent and do not add water. <b>Trap:</b> the orange HTF-LS coolant belongs to Cybertruck production — if the coolant in YOUR car is orange, do NOT mix G-48 into it; match the color and fluid in the car. Tesla says battery coolant needs no replacement for the life of the vehicle under most circumstances and opening the reservoir is warranty-excluded — this is a repair reference, not a flush invitation. Confirm by VIN before buying. Grey rows.'
},
{
partId: 'ev-system-coolant', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Cooling System Capacity — 2026 Tesla Model 3 (Dry-Fill Capacity HELD For 2026)',
oemBrand: 'Tesla spec', oemPart: 'Dry-fill capacity HELD for 2026, see companion',
rows: [
{ brand: 'Tesla spec', part: 'Dry-fill capacity HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Dry-fill capacity HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026, exactly as the live 2025 layer holds it: the dry-fill figures in this catalog\'s pre-Highland entry (14.6 to 18.4 L by battery pack) belong to the 2017-2023 packs and drive layouts and are NOT carried onto the Highland-generation car as settled, and no Tesla page read this run prints a 2026 dry-fill capacity, so none is published. What carries, labelled: the fluid is <b>G-48</b> (see the coolant entry, CARRIED), the system is one integrated thermal loop serving battery, drive units and cabin heat pump, and Tesla states the coolant normally lasts the life of the vehicle. A repair fill is done by the Tesla service procedure (vacuum fill), never by a guessed jug count. Grey rows are placeholders only.'
},
{
partId: 'reduction-gear-fluid', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Drive Unit Fluid (Front And Rear) — 2026 Tesla Model 3 (Fluid By Drive Unit — CARRIED From The Live 2025 Layer; Capacities HELD)',
oemBrand: 'Tesla (OEM)', oemPart: 'ATF-9 1135241-00-A or EDF2 1616951-00-A, ultimately KAF1 V1.2 1646886-02-B / -04-B — by unit — CARRIED from the live 2025 layer, see companion',
rows: [
{ brand: 'Tesla (OEM)', part: 'ATF-9 1135241-00-A or EDF2 1616951-00-A, ultimately KAF1 V1.2 1646886-02-B / -04-B — by unit — CARRIED from the live 2025 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'ATF-9 1135241-00-A or EDF2 1616951-00-A, ultimately KAF1 V1.2 1646886-02-B / -04-B — by unit — CARRIED from the live 2025 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'This is the entry the gas-car standard set calls transmission-fluid: the live Model 3 layer never uses that partId for this car — the single-speed drive units take reduction-gear-fluid — and the live 2025 layer splits it into separate front-unit and rear-unit entries; this FIRST 2026 layer builds ONE combined entry to keep the 10-entry scope, covering both units. CARRIED honestly for 2026: no 2026 Tesla source read this run prints a drive-unit fluid, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled): the fluid family stands on this catalog\'s earlier Model 3-by-name verification (Tesla Model 3 Service Manual fluids data in the live entries) — drive units have run <b>ATF-9, EDF2 and ultimately KAF1 V1.2</b> depending on unit generation, and the fluid in the unit decides — never mix families. <b>Held:</b> the Highland-generation refill quantities — the pre-Highland figures (1300 ml front 3DU; 2100 ml / 2300 ml rear) are NOT carried onto the 2026 car as settled. RWD cars have no front drive unit; every 2026 Model 3 has a rear drive unit. There is no scheduled gearbox-fluid service in the owner book — fluid work follows a repair or an alert. Grey rows.'
},
{
partId: 'oil-filter', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Drive Unit Oil Filter — 2026 Tesla Model 3 (Spin-On Gearbox Filter — Number HELD For 2026)',
oemBrand: 'Tesla spec', oemPart: 'Rear drive unit spin-on oil filter — filter number HELD for 2026, see companion',
rows: [
{ brand: 'Tesla spec', part: 'Rear drive unit spin-on oil filter — filter number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Rear drive unit spin-on oil filter — filter number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026, exactly as the live 2025 layer holds it. An EV with a real spin-on oil filter — for its GEARBOX, not an engine (there is no engine, and no engine-oil filter exists for this car; this entry plus the reduction-gear-fluid entry are where the gas set\'s engine-oil slot lives in the live Model 3 layer). The service pattern stands on this catalog\'s pre-Highland Model 3 verification from Tesla procedures: the rear drive unit filter is removed with a 63.5 mm x 14 oil filter socket, Tesla recommends a new filter on every removal, and the seal gets a light coat of new gearbox fluid. No Tesla page read this run ties a filter part number to the 2026 rear unit, so the number stays held rather than copied from the older car or from an aftermarket cross. Match the number on the filter removed. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Tesla Model 3 (DOT 4, Tesla 1012041-10-C — CARRIED From The Live 2025 Layer)',
oemBrand: 'Tesla (OEM)', oemPart: '1012041-10-C — CARRIED from the live 2025 layer, see companion',
rows: [
{ brand: 'Tesla (OEM)', part: '1012041-10-C — CARRIED from the live 2025 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1012041-10-C — CARRIED from the live 2025 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 Tesla source read this run prints a brake-fluid number, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled): this catalog\'s live 2025 Model 3 brake-fluid entry records — Tesla <b>1012041-10-C, DOT 4</b> (BASF Hydraulan 404), the approved fluid in Tesla Service Manual fluids data, the number standing on this catalog\'s earlier Model 3-by-name verification; and the Highland book interval carried with it: <b>brake fluid health check every 4 years, replace if necessary</b>, and do not top up brake fluid. <b>The cap lies by omission:</b> a filler cap marked DOT 3 states only the minimum requirement — the approved fluid is DOT 4. Never DOT 5 (silicone). Confirm by VIN before buying. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Tesla Model 3 (Replace Every 2 Years, Carried Interval — Highland Filter Number HELD For 2026)',
oemBrand: 'Tesla spec', oemPart: 'Cabin filter, passenger-footwell HVAC module — number HELD for 2026, match the old filters, see companion',
rows: [
{ brand: 'Tesla spec', part: 'Cabin filter, passenger-footwell HVAC module — number HELD for 2026, match the old filters, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Cabin filter, passenger-footwell HVAC module — number HELD for 2026, match the old filters, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026, exactly as the live 2025 layer holds it. This is the ONLY air filter this car has — there is no engine-air-filter on a Model 3 in any year of this catalog, because there is no engine intake. CARRIED CONTEXT (labelled): the service interval — <b>cabin air filter replacement every 2 years</b> — is carried from the live 2025 entry (Highland owner book, Maintenance Service Intervals). <b>Held:</b> the Highland-generation filter number — the live older entry already flags that a distinct Highland filter number is hinted in maker data but was NOT verified from a Tesla source, so the pre-Highland pair number 1107681-00-A is NOT carried onto the 2026 car as settled; it is named here only as do-not-carry context. Read the number on the filters removed before ordering. <b>Warning carried from Tesla\'s own DIY procedure:</b> orange high-voltage cables sit by the filter cover on this platform — follow the Tesla procedure. Model 3 has NO factory HEPA system — do not order Model Y / S / X HEPA hardware for it. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Tesla', model: 'Model 3', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Low-Voltage Battery — 2026 Tesla Model 3 (Lithium-Ion 15.5V, 6.9 Ah — CARRIED From The Live 2025 Layer; Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Lithium-ion low-voltage battery, 15.5V, 6.9 amp hour — CARRIED from the live 2025 layer, see companion; part number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Lithium-ion low-voltage battery, 15.5V, 6.9 amp hour — CARRIED from the live 2025 layer, see companion; part number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Lithium-ion low-voltage battery, 15.5V, 6.9 amp hour — CARRIED from the live 2025 layer, see companion; part number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 Tesla source read this run prints a low-voltage battery rating, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled): this catalog\'s live 2025 Model 3 entry (Highland owner book, Subsystems) records — <b>low-voltage battery rating 6.9 amp hour, voltage 15.5V</b> — a proprietary lithium-ion unit, continuous with the 2022-2024 lithium cars in this catalog. <b>Traps:</b> the 2017-2021 lead-acid battery (1129182-00-B, named here only as do-not-fit context from the live layer) must NEVER be fitted to this car, a standard 12V lead-acid charger or maintainer must never be connected as if this were a 12V car, and replacement follows the Tesla procedure including the learn-new-battery routine where the service information requires it. The lithium unit\'s Tesla part number stays held — no Tesla page read this run publishes it, for 2025 or 2026. Grey rows are placeholders only.'
},
// Batch 2267: Tesla Model 3 2017-2023 whole-car build - 2026-12-26
{
partId: 'glow-plugs', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Glow Plugs \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Glow Plugs - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Glow Plugs - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Glow Plugs - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no glow plugs. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-pump', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Oil Pump \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Pump - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Pump - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Pump - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no oil pump. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'timing-belt-kit', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Timing Belt Kit \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Timing Belt Kit - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Timing Belt Kit - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Timing Belt Kit - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no timing belt kit. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'timing-chain', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Timing Chain \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Timing Chain - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Timing Chain - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Timing Chain - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no timing chain. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'timing-chain-kit', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Timing Chain Kit \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Timing Chain Kit - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Timing Chain Kit - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Timing Chain Kit - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no timing chain kit. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'timing-chain-tensioner', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Timing Chain Tensioner \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Timing Chain Tensioner - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Timing Chain Tensioner - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Timing Chain Tensioner - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no timing chain tensioner. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'engine-mount', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Engine Mount \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Mount - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Mount - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Mount - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Valve Cover Gasket \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Valve Cover Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Valve Cover Gasket - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Valve Cover Gasket - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no valve cover gasket. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'engine-valve-springs', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Engine Valve Springs \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Valve Springs - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Valve Springs - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Valve Springs - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no engine valve springs. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'camshaft-position-sensor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Camshaft Position Sensor \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Camshaft Position Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Camshaft Position Sensor - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Camshaft Position Sensor - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no camshaft position sensor. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'crankshaft-position-sensor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Crankshaft Position Sensor \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Crankshaft Position Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Crankshaft Position Sensor - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Crankshaft Position Sensor - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no crankshaft position sensor. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'coolant-temperature-sensor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Coolant Temperature Sensor \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Coolant Temperature Sensor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Coolant Temperature Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Coolant Temperature Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'knock-sensor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Knock Sensor \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Knock Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Knock Sensor - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Knock Sensor - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no knock sensor. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'mass-air-flow-sensor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Mass Air Flow Sensor \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Mass Air Flow Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Mass Air Flow Sensor - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Mass Air Flow Sensor - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no mass air flow sensor. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'timing-cover-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Timing Cover Gasket \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Timing Cover Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Timing Cover Gasket - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Timing Cover Gasket - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no timing cover gasket. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-gallery-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Oil Gallery Gasket \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Gallery Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Gallery Gasket - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Gallery Gasket - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no oil gallery gasket. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-pan-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Oil Pan Gasket \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Pan Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Pan Gasket - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Pan Gasket - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no oil pan gasket. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'head-gasket-set', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Head Gasket Set \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Head Gasket Set - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Head Gasket Set - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Head Gasket Set - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no head gasket set. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'intake-manifold-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Intake Manifold Gasket \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Intake Manifold Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Intake Manifold Gasket - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Intake Manifold Gasket - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no intake manifold gasket. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbocharger', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Turbocharger \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turbocharger - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turbocharger - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turbocharger - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no turbocharger. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'diverter-valve', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Diverter Valve (Turbo Bypass) \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Diverter Valve (Turbo Bypass) - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Diverter Valve (Turbo Bypass) - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Diverter Valve (Turbo Bypass) - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no diverter valve (turbo bypass). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'pcv-valve', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'PCV Valve \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'PCV Valve - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'PCV Valve - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'PCV Valve - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no pcv valve. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'purge-control-valve', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Purge Control Valve \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Purge Control Valve - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Purge Control Valve - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Purge Control Valve - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no purge control valve. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'evap-canister', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'EVAP Canister \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'EVAP Canister - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'EVAP Canister - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'EVAP Canister - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no evap canister. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'canister-close-valve', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Canister Close Valve \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Canister Close Valve - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Canister Close Valve - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Canister Close Valve - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no canister close valve. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'pcv-hose', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'PCV Hose \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'PCV Hose - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'PCV Hose - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'PCV Hose - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no pcv hose. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'crank-position-sensor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Crankshaft Position Sensor \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Crankshaft Position Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Crankshaft Position Sensor - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Crankshaft Position Sensor - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no crankshaft position sensor. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'cam-position-sensor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Camshaft Position Sensor \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Camshaft Position Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Camshaft Position Sensor - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Camshaft Position Sensor - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no camshaft position sensor. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'throttle-body-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Throttle Body Gasket \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Throttle Body Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Throttle Body Gasket - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Throttle Body Gasket - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no throttle body gasket. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-filter-housing-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Oil Filter Bracket Gasket \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Filter Bracket Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Filter Bracket Gasket - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Filter Bracket Gasket - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no oil filter bracket gasket. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-cooler-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Oil Cooler Gasket \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Cooler Gasket - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Cooler Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Cooler Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crankshaft-seal', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Crankshaft Front Seal \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Crankshaft Front Seal - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Crankshaft Front Seal - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Crankshaft Front Seal - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no crankshaft front seal. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'rear-main-seal', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Main Seal \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Main Seal - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Main Seal - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Main Seal - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no rear main seal. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'cam-adjuster-seal', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Cam Adjuster Magnet Seal \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Cam Adjuster Magnet Seal - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Cam Adjuster Magnet Seal - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Cam Adjuster Magnet Seal - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no cam adjuster magnet seal. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'vacuum-pump-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Vacuum Pump Gasket \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Vacuum Pump Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Vacuum Pump Gasket - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Vacuum Pump Gasket - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no vacuum pump gasket. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'dipstick-o-ring', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Dipstick Tube O-Ring \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Dipstick Tube O-Ring - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Dipstick Tube O-Ring - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Dipstick Tube O-Ring - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 has no engine oil - there is no dipstick tube o-ring (drive-unit oil is catalogued as reduction-gear fluid). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'dipstick', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Engine Oil Dipstick \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Oil Dipstick - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Oil Dipstick - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Oil Dipstick - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 has no engine oil - there is no engine oil dipstick (drive-unit oil is catalogued as reduction-gear fluid). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-drain-plug', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Oil Drain Plug & Washer \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Drain Plug & Washer - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Drain Plug & Washer - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Drain Plug & Washer - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 has no engine oil - there is no oil drain plug & washer (drive-unit oil is catalogued as reduction-gear fluid). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'magnetic-oil-drain-plug', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Magnetic Oil Drain Plug \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Magnetic Oil Drain Plug - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Magnetic Oil Drain Plug - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Magnetic Oil Drain Plug - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 has no engine oil - there is no magnetic oil drain plug (drive-unit oil is catalogued as reduction-gear fluid). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'drain-plug-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Oil Drain Plug Gasket \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Drain Plug Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Drain Plug Gasket - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Drain Plug Gasket - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 has no engine oil - there is no oil drain plug gasket (drive-unit oil is catalogued as reduction-gear fluid). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-pan-sealant', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Oil Pan Sealant \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Pan Sealant - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Pan Sealant - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Pan Sealant - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 has no engine oil - there is no oil pan sealant (drive-unit oil is catalogued as reduction-gear fluid). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-oil-feed-o-ring', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Turbo Oil Feed O-Ring \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turbo Oil Feed O-Ring - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turbo Oil Feed O-Ring - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turbo Oil Feed O-Ring - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no turbo oil feed o-ring. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-feed-washer', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Turbo Banjo Washer (12 mm) \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no turbo banjo washer (12 mm). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-coolant-washer', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Turbo Coolant Banjo Washer (14 mm) \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turbo Coolant Banjo Washer (14 mm) - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turbo Coolant Banjo Washer (14 mm) - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turbo Coolant Banjo Washer (14 mm) - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no turbo coolant banjo washer (14 mm). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-oil-return-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Turbo Oil Return Gasket \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turbo Oil Return Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turbo Oil Return Gasket - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turbo Oil Return Gasket - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no turbo oil return gasket. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-outlet-o-ring', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Turbo Outlet Pipe O-Ring \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turbo Outlet Pipe O-Ring - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turbo Outlet Pipe O-Ring - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turbo Outlet Pipe O-Ring - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no turbo outlet pipe o-ring. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'breather-flange-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Breather Tube Flange Gasket \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Breather Tube Flange Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Breather Tube Flange Gasket - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Breather Tube Flange Gasket - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no breather tube flange gasket. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'radiator', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Radiator \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Radiator - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Radiator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Radiator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'inverter-radiator', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Hybrid Inverter Radiator \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hybrid Inverter Radiator - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Inverter Radiator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Inverter Radiator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'water-pump', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Water Pump \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Water Pump - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Water Pump - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Water Pump - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'auxiliary-water-pump', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Auxiliary Water Pump \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Auxiliary Water Pump - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Auxiliary Water Pump - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Auxiliary Water Pump - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intercooler-water-pump', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Intercooler Water Pump \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Intercooler Water Pump - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Intercooler Water Pump - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Intercooler Water Pump - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intercooler-coolant', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Intercooler Coolant \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Intercooler Coolant - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Intercooler Coolant - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Intercooler Coolant - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no intercooler coolant. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'inverter-water-pump', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Inverter Water Pump \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Inverter Water Pump - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Inverter Water Pump - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Inverter Water Pump - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'thermostat', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Thermostat \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Thermostat - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Thermostat - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Thermostat - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'upper-radiator-hose', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Upper Radiator Hose \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Upper Radiator Hose - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Upper Radiator Hose - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Upper Radiator Hose - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-hoses', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Radiator Hoses \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Radiator Hoses - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Radiator Hoses - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Radiator Hoses - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'lower-radiator-hose', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Lower Radiator Hose \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Lower Radiator Hose - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Lower Radiator Hose - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Lower Radiator Hose - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cooling-fan', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Cooling Fan \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Cooling Fan - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Cooling Fan - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Cooling Fan - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille-shutter', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Grille Shutter (Active Air Flap) \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Grille Shutter (Active Air Flap) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Grille Shutter (Active Air Flap) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Grille Shutter (Active Air Flap) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'inverter-coolant-hoses', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Inverter Coolant Hoses \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Inverter Coolant Hoses - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Inverter Coolant Hoses - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Inverter Coolant Hoses - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batch 2268: Tesla Model 3 2017-2023 whole-car build - 2026-12-26
{
partId: 'radiator-core-support', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Radiator Core Support \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Radiator Core Support - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Radiator Core Support - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Radiator Core Support - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-cap', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Radiator Cap \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Radiator Cap - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Radiator Cap - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Radiator Cap - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-reservoir', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Coolant Reservoir \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Coolant Reservoir - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Coolant Reservoir - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Coolant Reservoir - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-flange', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Coolant Flange \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Coolant Flange - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Coolant Flange - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Coolant Flange - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-temp-sensor-seal', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Coolant Temp Sensor Seal & Clip \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Coolant Temp Sensor Seal & Clip - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Coolant Temp Sensor Seal & Clip - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Coolant Temp Sensor Seal & Clip - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'thermostat-o-ring', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Thermostat O-Ring \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Thermostat O-Ring - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Thermostat O-Ring - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Thermostat O-Ring - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pump-union-o-ring', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Water Pump Union O-Ring \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Water Pump Union O-Ring - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Water Pump Union O-Ring - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Water Pump Union O-Ring - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pump-mounting-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Water Pump Mounting Gasket \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Water Pump Mounting Gasket - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Water Pump Mounting Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Water Pump Mounting Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Brake Drum \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Brake Drum - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Brake Drum - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Brake Drum - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is 4-wheel disc - there are no service brake drums or shoes. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'parking-brake-cable', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Parking Brake Cable \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Parking Brake Cable - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Parking Brake Cable - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Parking Brake Cable - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-lines', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Steel Brake Line / Line Kit \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Steel Brake Line / Line Kit - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Steel Brake Line / Line Kit - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Steel Brake Line / Line Kit - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-brake-shoes', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Brake Shoes \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Brake Shoes - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Brake Shoes - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Brake Shoes - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is 4-wheel disc - there are no service brake drums or shoes. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'brake-hose', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Brake Hose \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Brake Hose - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Brake Hose - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Brake Hose - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-master-cylinder', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Brake Master Cylinder \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Brake Master Cylinder - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Brake Master Cylinder - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Brake Master Cylinder - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-booster', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Brake Booster \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Brake Booster - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Brake Booster - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Brake Booster - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'abs-wheel-speed-sensor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'ABS Wheel Speed Sensor \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'ABS Wheel Speed Sensor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'ABS Wheel Speed Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'ABS Wheel Speed Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'electric-parking-brake-actuator', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Electric Parking Brake Actuator \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Electric Parking Brake Actuator - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Electric Parking Brake Actuator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Electric Parking Brake Actuator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-shaft', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Intermediate Steering Shaft \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Intermediate Steering Shaft - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Intermediate Steering Shaft - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Intermediate Steering Shaft - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coil-spring', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Coil Spring \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Coil Spring - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Coil Spring - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Coil Spring - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'leaf-spring', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Leaf Spring \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Leaf Spring - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Leaf Spring - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Leaf Spring - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 uses coil springs all around - there are no leaf springs. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'shock-absorber', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Shock Absorber \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Shock Absorber - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Shock Absorber - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Shock Absorber - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'strut-assembly', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Strut Assembly \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Strut Assembly - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Strut Assembly - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Strut Assembly - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'control-arm', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Control Arm \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Control Arm - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Control Arm - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Control Arm - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ball-joint', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Ball Joint \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Ball Joint - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Ball Joint - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Ball Joint - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tie-rod-end', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Tie Rod End \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Tie Rod End - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Tie Rod End - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Tie Rod End - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tie-rod-inner', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Inner Tie Rod \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Inner Tie Rod - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Inner Tie Rod - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Inner Tie Rod - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sway-bar-link', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Sway Bar Link \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Sway Bar Link - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Sway Bar Link - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Sway Bar Link - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sway-bar-bushing', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Sway Bar Bushing \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Sway Bar Bushing - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Sway Bar Bushing - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Sway Bar Bushing - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-hub-assembly', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Wheel Bearing & Hub Assembly \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Wheel Bearing & Hub Assembly - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Wheel Bearing & Hub Assembly - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Wheel Bearing & Hub Assembly - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'strut-mount', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Strut / Shock Mount \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Strut / Shock Mount - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Strut / Shock Mount - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Strut / Shock Mount - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-control-arm', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Front Control Arm \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Control Arm - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Control Arm - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Control Arm - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-suspension-strut', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Front Suspension Strut \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Suspension Strut - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Suspension Strut - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Suspension Strut - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-shock-absorber', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Shock Absorber \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Shock Absorber - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Shock Absorber - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Shock Absorber - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-shock-mount', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Shock Mount \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Shock Mount - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Shock Mount - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Shock Mount - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'power-steering-pump', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Power Steering Pump \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Power Steering Pump - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Power Steering Pump - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Power Steering Pump - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 has electric power steering - there is no hydraulic power steering pump. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'horn', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Horn \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Horn - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Horn - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Horn - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'backup-camera', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear View Camera \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear View Camera - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear View Camera - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear View Camera - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'park-assist-sensor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Park Assist Sensor \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Park Assist Sensor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Park Assist Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Park Assist Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'alternator', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Alternator \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Alternator - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Alternator - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Alternator - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 has no combustion engine to crank or charge from - there is no alternator (the low-voltage system is fed by a DC-DC converter). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'starter', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Starter Motor \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Starter Motor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Starter Motor - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Starter Motor - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 has no combustion engine to crank or charge from - there is no starter motor (the low-voltage system is fed by a DC-DC converter). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'battery-cable-set', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Battery Cables \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Battery Cables - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Battery Cables - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Battery Cables - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ignition-switch', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Ignition Switch \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Ignition Switch - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Ignition Switch - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Ignition Switch - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no ignition switch. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'door-lock-actuator', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Door Lock Actuator \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Door Lock Actuator - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Door Lock Actuator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Door Lock Actuator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuses-relays', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Fuses & Relays \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuses & Relays - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuses & Relays - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuses & Relays - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'electrical-connector', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Electrical Connector / Housing \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Electrical Connector / Housing - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Electrical Connector / Housing - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Electrical Connector / Housing - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ground-strap', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Ground Strap \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Ground Strap - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Ground Strap - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Ground Strap - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spark-plugs', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Spark Plugs \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Spark Plugs - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Spark Plugs - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Spark Plugs - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no spark plugs. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Ignition Coils \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Ignition Coils - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Ignition Coils - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Ignition Coils - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no ignition coils. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'spark-plug-wires', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Spark Plug Wire Set \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Spark Plug Wire Set - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Spark Plug Wire Set - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Spark Plug Wire Set - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no spark plug wire set. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'distributor-cap-rotor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Distributor Cap & Rotor \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Distributor Cap & Rotor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Distributor Cap & Rotor - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Distributor Cap & Rotor - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no distributor cap & rotor. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'ignition-control-module', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Ignition Control Module \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Ignition Control Module - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Ignition Control Module - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Ignition Control Module - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no ignition control module. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Fuel (Spec) \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel (Spec) - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel (Spec) - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel (Spec) - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is battery-electric and charges through a charge port - there is no fuel (spec). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-pump', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Fuel Pump \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Pump - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Pump - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Pump - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no fuel pump. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-filter', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Fuel Filter \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Filter - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Filter - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Filter - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no fuel filter. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-injector', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Fuel Injector \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Injector - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Injector - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Injector - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no fuel injector. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-pressure-regulator', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Fuel Pressure Regulator \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Pressure Regulator - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Pressure Regulator - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Pressure Regulator - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no fuel pressure regulator. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'throttle-body', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Throttle Body \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Throttle Body - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Throttle Body - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Throttle Body - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no throttle body. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'maf-sensor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Mass Air Flow (MAF) Sensor \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Mass Air Flow (MAF) Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Mass Air Flow (MAF) Sensor - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Mass Air Flow (MAF) Sensor - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no mass air flow (maf) sensor. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-level-sending-unit', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Fuel Level Sending Unit \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Level Sending Unit - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Level Sending Unit - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Level Sending Unit - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no fuel level sending unit. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-tank', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Fuel Tank \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Tank - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Tank - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Tank - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is battery-electric and charges through a charge port - there is no fuel tank. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'high-pressure-fuel-pump', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'High-Pressure Fuel Pump \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'High-Pressure Fuel Pump - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'High-Pressure Fuel Pump - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'High-Pressure Fuel Pump - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no high-pressure fuel pump. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
// Batch 2269: Tesla Model 3 2017-2023 whole-car build - 2026-12-26
{
partId: 'cam-follower', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'HPFP Cam Follower \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'HPFP Cam Follower - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'HPFP Cam Follower - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'HPFP Cam Follower - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no hpfp cam follower. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'injector-seal-kit', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Fuel Injector Seal Kit \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Injector Seal Kit - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Injector Seal Kit - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Injector Seal Kit - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no fuel injector seal kit. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'hpfp-seal', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'HPFP Mounting Seal \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'HPFP Mounting Seal - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'HPFP Mounting Seal - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'HPFP Mounting Seal - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no hpfp mounting seal. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Fuel Pump Flange Seal \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Pump Flange Seal - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Pump Flange Seal - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Pump Flange Seal - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no fuel pump flange seal. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'exhaust-hanger', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Exhaust Hanger / Insulator \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Exhaust Hanger / Insulator - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Hanger / Insulator - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Hanger / Insulator - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no exhaust hanger / insulator. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'catalytic-converter', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Catalytic Converter \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Catalytic Converter - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Catalytic Converter - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Catalytic Converter - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no catalytic converter. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oxygen-sensor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Oxygen (O2) Sensor \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oxygen (O2) Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oxygen (O2) Sensor - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oxygen (O2) Sensor - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no oxygen (o2) sensor. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oxygen-sensor-upstream', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Oxygen Sensor — Upstream (Air/Fuel) \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oxygen Sensor — Upstream (Air/Fuel) - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oxygen Sensor — Upstream (Air/Fuel) - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oxygen Sensor — Upstream (Air/Fuel) - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no oxygen sensor — upstream (air/fuel). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oxygen-sensor-downstream', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Oxygen Sensor — Downstream \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oxygen Sensor — Downstream - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oxygen Sensor — Downstream - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oxygen Sensor — Downstream - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no oxygen sensor — downstream. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'muffler', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Muffler \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Muffler - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Muffler - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Muffler - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no muffler. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'exhaust-manifold', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Exhaust Manifold \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Exhaust Manifold - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Manifold - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Manifold - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no exhaust manifold. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'exhaust-pipe', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Exhaust Pipe / Resonator \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Exhaust Pipe / Resonator - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Pipe / Resonator - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Pipe / Resonator - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no exhaust pipe / resonator. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'egr-valve', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'EGR Valve \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'EGR Valve - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'EGR Valve - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'EGR Valve - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no egr valve. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'exhaust-manifold-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Exhaust Manifold Gasket \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Exhaust Manifold Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Manifold Gasket - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Manifold Gasket - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no exhaust manifold gasket. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-outlet-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Turbo-to-Catalyst Gasket \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turbo-to-Catalyst Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turbo-to-Catalyst Gasket - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turbo-to-Catalyst Gasket - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no turbo-to-catalyst gasket. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'flywheel-flexplate', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Flywheel / Flexplate \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Flywheel / Flexplate - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Flywheel / Flexplate - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Flywheel / Flexplate - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 uses electric drive units with a single-speed reduction gear - there is no flywheel / flexplate. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'driveshaft', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Driveshaft / Prop Shaft \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Driveshaft / Prop Shaft - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Driveshaft / Prop Shaft - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Driveshaft / Prop Shaft - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 uses electric drive units with a single-speed reduction gear - there is no driveshaft / prop shaft. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'cv-axle', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'CV Axle \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'CV Axle - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'CV Axle - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'CV Axle - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'half-shaft-drive-axle', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Half Shaft / Drive Axle \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Half Shaft / Drive Axle - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Half Shaft / Drive Axle - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Half Shaft / Drive Axle - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'clutch-kit', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Clutch Kit \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Clutch Kit - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Clutch Kit - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Clutch Kit - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 uses electric drive units with a single-speed reduction gear - there is no clutch kit. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'transmission-filter', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Transmission Filter \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Filter - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Filter - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Filter - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-transmission-drain-plug', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Magnetic Transmission Drain Plug \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Magnetic Transmission Drain Plug - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-differential-drain-plug', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Magnetic Differential Drain Plug \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Magnetic Differential Drain Plug - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Magnetic Differential Drain Plug - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Magnetic Differential Drain Plug - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-dipstick', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Transmission Dipstick \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Dipstick - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Dipstick - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Dipstick - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 uses electric drive units with a single-speed reduction gear - there is no transmission dipstick. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'torque-converter', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Torque Converter \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Torque Converter - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Torque Converter - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Torque Converter - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 uses electric drive units with a single-speed reduction gear - there is no torque converter. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'complete-transmission', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Complete Transmission \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Complete Transmission - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Complete Transmission - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Complete Transmission - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'u-joint', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Universal Joint (U-Joint) \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Universal Joint (U-Joint) - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Universal Joint (U-Joint) - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Universal Joint (U-Joint) - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 uses electric drive units with a single-speed reduction gear - there is no universal joint (u-joint). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'differential-fluid', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Differential Fluid \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Differential Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Differential Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Differential Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-differential-fluid', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Front Differential Fluid \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Differential Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Differential Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Differential Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-differential-fluid-lsd', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Differential Fluid — LSD \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Differential Fluid — LSD - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Differential Fluid — LSD - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Differential Fluid — LSD - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-transaxle-fluid', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Transaxle / e-Motor Fluid \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Transaxle / e-Motor Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Transaxle / e-Motor Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Transaxle / e-Motor Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-axle-fluid', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Front Axle Fluid \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Axle Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Axle Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Axle Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Axle Fluid \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-differential-fluid', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Differential Fluid \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Differential Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Differential Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Differential Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transfer-case-fluid', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Transfer Case Fluid \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transfer Case Fluid - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transfer Case Fluid - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transfer Case Fluid - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 has no transfer case - AWD cars use separate front and rear drive units. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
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
partId: 'transmission-mount', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Transmission Mount \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Mount - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Mount - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Mount - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shift-cable', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Shift Cable \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Shift Cable - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Shift Cable - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Shift Cable - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-axle-seal', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Transmission Axle Seal (Front Diff) \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Axle Seal (Front Diff) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Axle Seal (Front Diff) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Axle Seal (Front Diff) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-output-seal', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Transmission Output Shaft Seal \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Output Shaft Seal - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Output Shaft Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Output Shaft Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-pump-seal', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Transmission Front Pump Seal \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Front Pump Seal - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Front Pump Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Front Pump Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-support-strut', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Hood Support Strut \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hood Support Strut - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hood Support Strut - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hood Support Strut - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-drain-plug-gasket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Oil Drain Plug Gasket \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Drain Plug Gasket - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Drain Plug Gasket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Drain Plug Gasket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-air-filter', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Engine Air Filter \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Air Filter - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Air Filter - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Air Filter - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a battery-electric car with no internal-combustion engine - there is no engine air filter. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'rear-cabin-air-filter', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Cabin Air Filter \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Cabin Air Filter - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Cabin Air Filter - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Cabin Air Filter - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-oil', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Engine Oil \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Oil - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Oil - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Oil - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 has no engine oil - there is no engine oil (drive-unit oil is catalogued as reduction-gear fluid). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'engine-specs', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Engine Specifications \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Specifications - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Specifications - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Specifications - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-fluid', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Transmission Fluid \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-fluid-manual', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Manual Transmission Fluid \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Manual Transmission Fluid - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Manual Transmission Fluid - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Manual Transmission Fluid - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 uses electric drive units with a single-speed reduction gear - there is no manual transmission fluid. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'clutch-fluid', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Clutch Fluid \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Clutch Fluid - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Clutch Fluid - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Clutch Fluid - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 uses electric drive units with a single-speed reduction gear - there is no clutch fluid. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'chassis-lubrication', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Chassis Lubrication (Spec) \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Chassis Lubrication (Spec) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Chassis Lubrication (Spec) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Chassis Lubrication (Spec) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-reservoir', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Washer Reservoir \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Washer Reservoir - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Washer Reservoir - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Washer Reservoir - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-filler-cap', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Fuel Filler Cap \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Filler Cap - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Filler Cap - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Filler Cap - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is battery-electric and charges through a charge port - there is no fuel filler cap. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'liftgate-support-strut', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Liftgate Support Strut \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Liftgate Support Strut - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Liftgate Support Strut - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Liftgate Support Strut - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'serpentine-belt', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Serpentine Belt \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Serpentine Belt - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Serpentine Belt - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Serpentine Belt - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no combustion-engine accessory drive on the 2017-2023 Model 3 - there is no serpentine belt. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'drive-belt', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Drive Belt \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Drive Belt - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Drive Belt - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Drive Belt - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no combustion-engine accessory drive on the 2017-2023 Model 3 - there is no drive belt. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'water-pump-drive-belt', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Water Pump Drive Belt \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Water Pump Drive Belt - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Water Pump Drive Belt - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Water Pump Drive Belt - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no combustion-engine accessory drive on the 2017-2023 Model 3 - there is no water pump drive belt. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'belt-tensioner', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Belt Tensioner \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Belt Tensioner - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Belt Tensioner - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Belt Tensioner - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no combustion-engine accessory drive on the 2017-2023 Model 3 - there is no belt tensioner. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'drive-belt-tensioner', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Drive Belt Tensioner \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Drive Belt Tensioner - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Drive Belt Tensioner - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Drive Belt Tensioner - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no combustion-engine accessory drive on the 2017-2023 Model 3 - there is no drive belt tensioner. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'idler-pulley', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Idler Pulley \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Idler Pulley - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Idler Pulley - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Idler Pulley - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no combustion-engine accessory drive on the 2017-2023 Model 3 - there is no idler pulley. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
// Batch 2270: Tesla Model 3 2017-2023 whole-car build - 2026-12-26
{
partId: 'heater-hose', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Heater Hose \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Heater Hose - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Heater Hose - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Heater Hose - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'vacuum-hose', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Vacuum Hose \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Vacuum Hose - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Vacuum Hose - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Vacuum Hose - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'interior-light-bulb', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Interior Light Bulbs \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Interior Light Bulbs - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Interior Light Bulbs - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Interior Light Bulbs - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headlight-bulb', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Headlight Bulb \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Headlight Bulb - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Headlight Bulb - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Headlight Bulb - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headlight-assembly', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Headlight Assembly \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Headlight Assembly - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Headlight Assembly - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Headlight Assembly - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tail-light-assembly', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Tail Light Assembly \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Tail Light Assembly - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Tail Light Assembly - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Tail Light Assembly - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turn-signal-bulb', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Turn Signal Bulb \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turn Signal Bulb - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turn Signal Bulb - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turn Signal Bulb - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-light-bulb', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Brake Light Bulb \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Brake Light Bulb - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Brake Light Bulb - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Brake Light Bulb - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fog-light', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Fog Light \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fog Light - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fog Light - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fog Light - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'license-plate-bulb', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'License Plate Bulb \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'License Plate Bulb - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'License Plate Bulb - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'License Plate Bulb - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exterior-light-bulbs', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Exterior Light Bulbs \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Exterior Light Bulbs - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Exterior Light Bulbs - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Exterior Light Bulbs - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-arm', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Wiper Arm \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Wiper Arm - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Wiper Arm - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Wiper Arm - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-blades-front', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Front Wiper Blades \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Wiper Blades - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Wiper Blades - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Wiper Blades - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-blades-rear', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Wiper Blade \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Wiper Blade - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Wiper Blade - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Wiper Blade - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-motor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Wiper Motor \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Wiper Motor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Wiper Motor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Wiper Motor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-linkage', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Wiper Linkage \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Wiper Linkage - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Wiper Linkage - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Wiper Linkage - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Windshield Washer Pump \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Windshield Washer Pump - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Windshield Washer Pump - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'windshield', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Windshield \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Windshield - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Windshield - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Windshield - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-mirror', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Side Mirror \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Side Mirror - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Side Mirror - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Side Mirror - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'iccu', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'ICCU (Integrated Charging Control Unit) \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the ICCU (Integrated Charging Control Unit) is a Hyundai/Kia EV unit - it does not exist on this Tesla. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'battery-terminal-ends', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Battery Terminal Ends \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Battery Terminal Ends - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Battery Terminal Ends - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Battery Terminal Ends - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hybrid-battery-pack', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Hybrid Battery Pack \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hybrid Battery Pack - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Battery Pack - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Battery Pack - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hybrid-battery-fan', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Hybrid Battery Cooling Fan \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hybrid Battery Cooling Fan - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Battery Cooling Fan - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Battery Cooling Fan - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hybrid-battery-fan-filter', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Hybrid Battery Fan Filter \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hybrid Battery Fan Filter - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Battery Fan Filter - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Battery Fan Filter - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'battery-charger', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Battery Charger / Maintainer \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Battery Charger / Maintainer - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Battery Charger / Maintainer - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Battery Charger / Maintainer - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-evaporator', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'A/C Evaporator Core \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'A/C Evaporator Core - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'A/C Evaporator Core - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'A/C Evaporator Core - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-expansion-valve', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'A/C Expansion Valve / Orifice Tube \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'A/C Expansion Valve / Orifice Tube - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-compressor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'A/C Compressor \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'A/C Compressor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'A/C Compressor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'A/C Compressor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-condenser', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'A/C Condenser \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'A/C Condenser - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'A/C Condenser - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'A/C Condenser - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Blower Motor \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Blower Motor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Blower Motor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-core', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Heater Core \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Heater Core - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Heater Core - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Heater Core - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blend-door-actuator', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Blend Door Actuator \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Blend Door Actuator - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Blend Door Actuator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Blend Door Actuator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-o-ring', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'A/C O-Ring (by Size) \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'A/C O-Ring (by Size) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'A/C O-Ring (by Size) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'A/C O-Ring (by Size) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-center-cap', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Wheel Center Cap \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Wheel Center Cap - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Wheel Center Cap - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Wheel Center Cap - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Tire \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Tire - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Tire - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Tire - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Wheel / Rim \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Wheel / Rim - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Wheel / Rim - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'lug-nuts', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Lug Nuts \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Lug Nuts - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Lug Nuts - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Lug Nuts - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spare-tire-kit', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Spare Tire & Jack Kit \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Spare Tire & Jack Kit - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Spare Tire & Jack Kit - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Spare Tire & Jack Kit - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spare-tire', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Spare Tire \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Spare Tire - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Spare Tire - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Spare Tire - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-mobility-kit', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Tire Mobility Kit \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Tire Mobility Kit - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Tire Mobility Kit - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Tire Mobility Kit - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Hood \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hood - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hood - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hood - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-hinges', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Hood Hinges \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hood Hinges - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hood Hinges - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hood Hinges - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-latch', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Hood Latch \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hood Latch - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hood Latch - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hood Latch - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-cover', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Front Bumper Cover \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Bumper Cover - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Bumper Cover - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Bumper Cover - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-cover', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Bumper Cover \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Bumper Cover - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Bumper Cover - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Bumper Cover - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-reinforcement', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Front Bumper Reinforcement \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Bumper Reinforcement - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Bumper Reinforcement - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Bumper Reinforcement - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-bracket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Front Bumper Bracket \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Bumper Bracket - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Bumper Bracket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Bumper Bracket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-reinforcement', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Bumper Reinforcement \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Bumper Reinforcement - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Bumper Reinforcement - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Bumper Reinforcement - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-fender', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Front Fender \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Fender - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Fender - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Fender - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-quarter-panel', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Quarter Panel \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Quarter Panel - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Quarter Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Quarter Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-door', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Front Door Shell \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Door Shell - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Door Shell - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Door Shell - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-door', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Door Shell \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Door Shell - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Door Shell - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Door Shell - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-handle-exterior', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Exterior Door Handle \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Exterior Door Handle - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Exterior Door Handle - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Exterior Door Handle - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-latch', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Door Latch \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Door Latch - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Door Latch - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Door Latch - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-hinge', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Door Hinge \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Door Hinge - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Door Hinge - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Door Hinge - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-check', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Door Check Strap \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Door Check Strap - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Door Check Strap - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Door Check Strap - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Grille \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Grille - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Grille - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Grille - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 has a closed EV nose with no traditional grille. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'trunk-lid', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Trunk Lid \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Trunk Lid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Trunk Lid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Trunk Lid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'liftgate', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Liftgate / Hatch \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Liftgate / Hatch - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Liftgate / Hatch - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Liftgate / Hatch - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a sedan that closes with a trunk lid - it has no liftgate / hatch. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'tailgate', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Tailgate (Truck) \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Tailgate (Truck) - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Tailgate (Truck) - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Tailgate (Truck) - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is a sedan - it has no pickup tailgate (its trunk lid is catalogued separately). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
// Batch 2271: Tesla Model 3 2017-2023 whole-car build - 2026-12-26
{
partId: 'rocker-panel', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rocker Panel \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rocker Panel - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rocker Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rocker Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'emblems', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Emblems & Nameplates \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Emblems & Nameplates - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Emblems & Nameplates - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Emblems & Nameplates - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-door', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Fuel Filler Door \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Filler Door - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Filler Door - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Filler Door - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 is battery-electric and charges through a charge port - there is no fuel filler door. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'cowl-panel', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Cowl Panel \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Cowl Panel - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Cowl Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Cowl Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-window-glass', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Window Glass (Backlite) \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Window Glass (Backlite) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Window Glass (Backlite) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Window Glass (Backlite) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-glass', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Door Window Glass \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Door Window Glass - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Door Window Glass - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Door Window Glass - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'quarter-window-glass', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Quarter Window Glass \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Quarter Window Glass - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Quarter Window Glass - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Quarter Window Glass - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Window Regulator \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Window Regulator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Window Regulator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-motor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Window Motor \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Window Motor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Window Motor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Window Motor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-switch', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Power Window Switch \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Power Window Switch - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Power Window Switch - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Power Window Switch - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-mirror-glass', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Side Mirror Glass \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Side Mirror Glass - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Side Mirror Glass - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Side Mirror Glass - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rearview-mirror', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Interior Rearview Mirror \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Interior Rearview Mirror - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Interior Rearview Mirror - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Interior Rearview Mirror - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-glass', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Sunroof Glass Panel \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Sunroof Glass Panel - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Sunroof Glass Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Sunroof Glass Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-motor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Sunroof Motor \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Sunroof Motor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Sunroof Motor - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Sunroof Motor - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 has a fixed glass roof with no opening sunroof - there is no sunroof motor. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'washer-nozzles', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Windshield Washer Nozzles \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Windshield Washer Nozzles - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Windshield Washer Nozzles - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Windshield Washer Nozzles - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Seat Belt Assembly \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Seat Belt Assembly - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Seat Belt Assembly - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Seat Belt Assembly - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt-buckle', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Seat Belt Buckle \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Seat Belt Buckle - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Seat Belt Buckle - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Seat Belt Buckle - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-track', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Seat Track / Adjuster \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Seat Track / Adjuster - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Seat Track / Adjuster - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Seat Track / Adjuster - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-motor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Power Seat Motor \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Power Seat Motor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Power Seat Motor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Power Seat Motor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headrest', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Headrest \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Headrest - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Headrest - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Headrest - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dashboard', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Dashboard / Instrument Panel \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Dashboard / Instrument Panel - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Dashboard / Instrument Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Dashboard / Instrument Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'instrument-cluster', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Instrument Cluster \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Instrument Cluster - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Instrument Cluster - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Instrument Cluster - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'center-console', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Center Console \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Center Console - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Center Console - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Center Console - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-panel', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Interior Door Panel \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Interior Door Panel - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Interior Door Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Interior Door Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'carpet', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Carpet / Floor Liner \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Carpet / Floor Liner - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Carpet / Floor Liner - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Carpet / Floor Liner - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headliner', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Headliner \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Headliner - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Headliner - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Headliner - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sun-visor', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Sun Visor \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Sun Visor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Sun Visor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Sun Visor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'glove-box', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Glove Box Door / Assembly \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Glove Box Door / Assembly - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Glove Box Door / Assembly - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Glove Box Door / Assembly - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Steering Wheel \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Steering Wheel - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Steering Wheel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Steering Wheel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'airbag-module', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Airbag Module \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Airbag Module - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Airbag Module - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Airbag Module - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'clock-spring', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Clock Spring (SRS) \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Clock Spring (SRS) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Clock Spring (SRS) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Clock Spring (SRS) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shift-knob', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Shift Knob \u2014 2017\u20132023 Tesla Model 3 (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Shift Knob - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Shift Knob - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Shift Knob - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2017-2023 Model 3 uses electric drive units with a single-speed reduction gear - there is no shift knob. (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'pedal-pads', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Pedal Pads \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Pedal Pads - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Pedal Pads - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Pedal Pads - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'body-side-molding', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Body Side Molding \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Body Side Molding - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Body Side Molding - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Body Side Molding - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-trim-molding', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Window Surround / Belt Molding \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Window Surround / Belt Molding - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Window Surround / Belt Molding - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Window Surround / Belt Molding - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-arch-molding', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Fender / Wheel Arch Molding \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fender / Wheel Arch Molding - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fender / Wheel Arch Molding - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fender / Wheel Arch Molding - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mud-guards', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Mud Guards / Splash Guards \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Mud Guards / Splash Guards - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Mud Guards / Splash Guards - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Mud Guards / Splash Guards - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-step', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Running Boards / Side Steps \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Running Boards / Side Steps - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Running Boards / Side Steps - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Running Boards / Side Steps - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'roof-rack', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Roof Rails & Cross Bars \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Roof Rails & Cross Bars - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Roof Rails & Cross Bars - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Roof Rails & Cross Bars - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'license-plate-bracket', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'License Plate Bracket \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'License Plate Bracket - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'License Plate Bracket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'License Plate Bracket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'antenna', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Antenna Mast \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Antenna Mast - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Antenna Mast - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Antenna Mast - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mirror-cap', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Side Mirror Cover / Cap \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Side Mirror Cover / Cap - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Side Mirror Cover / Cap - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Side Mirror Cover / Cap - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spoiler', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Rear Spoiler \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Spoiler - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Spoiler - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Spoiler - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-weatherstrip', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Door Weatherstrip Seal \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Door Weatherstrip Seal - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Door Weatherstrip Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Door Weatherstrip Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'trunk-weatherstrip', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Trunk / Liftgate / Tailgate Weatherstrip \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-channel-seal', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Window Run Channel Seal \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Window Run Channel Seal - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Window Run Channel Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Window Run Channel Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'windshield-weatherstrip', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Windshield Seal / Weatherstrip \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Windshield Seal / Weatherstrip - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-seal', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Hood Seal \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hood Seal - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hood Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hood Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-seal', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Sunroof Seal \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Sunroof Seal - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Sunroof Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Sunroof Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'floor-mats', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Floor Mats \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Floor Mats - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Floor Mats - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Floor Mats - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-covers', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Seat Covers \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Seat Covers - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Seat Covers - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Seat Covers - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunshade', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Windshield Sunshade \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Windshield Sunshade - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Windshield Sunshade - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Windshield Sunshade - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'phone-mount', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Phone Mount \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Phone Mount - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Phone Mount - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Phone Mount - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'jump-starter', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Portable Jump Starter \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Portable Jump Starter - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Portable Jump Starter - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Portable Jump Starter - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-inflator', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Portable Tire Inflator \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Portable Tire Inflator - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Portable Tire Inflator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Portable Tire Inflator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cargo-organizer', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Cargo Organizer / Net \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Cargo Organizer / Net - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Cargo Organizer / Net - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Cargo Organizer / Net - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel-cover', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Steering Wheel Cover \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Steering Wheel Cover - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Steering Wheel Cover - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Steering Wheel Cover - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'key-fob-cover', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Key Fob Cover / Case \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Key Fob Cover / Case - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Key Fob Cover / Case - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Key Fob Cover / Case - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'roadside-kit', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Roadside Emergency Kit \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Roadside Emergency Kit - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Roadside Emergency Kit - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Roadside Emergency Kit - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'car-cover', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Car Cover \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Car Cover - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Car Cover - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Car Cover - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model 3 2017-2023 research, batches 2267-2271). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, motor (RWD vs dual-motor AWD), trim (Standard / Long Range / Performance) and the 2021 facelift take different parts for many types, and the vehicle fitted is the referee, proven before ordering. Bulb entries carry the LED-pick standard - the LED upgrade row is owed with the live listing hunt. Paintable body entries carry the Paint A Part standard - both the best-price row and a painted-to-match row are owed with the live listing hunts (paint code from your door-jamb label, picked at order). (2017-2023 Tesla Model 3 battery-electric sedan (single-motor RWD or dual-motor AWD, single-speed reduction gear, fixed glass roof, trunk - no liftgate or tailgate) as catalogued for this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batch 2589: Tesla Model 3 2017-2023 engine/transmission assemblies (340-tree reopen) - 2026-12-29
{
partId: 'engine-assembly', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Engine Assembly (Complete / Long Block) \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - NOT EQUIPPED (pure electric vehicle - no internal-combustion engine)',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - NOT EQUIPPED (pure electric vehicle - no internal-combustion engine)', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - NOT EQUIPPED (pure electric vehicle - no internal-combustion engine)', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Verified negative: this is a pure electric vehicle and has NO internal-combustion engine assembly - there is no engine to order for this car. Propulsion is by electric drive unit(s), which are the transmission-assembly entry for this car (a single-speed drive unit is its transmission entry). Any listing selling an \'engine\' for this car is mislabelled or is a drive-unit/motor listing - check what it actually is before ordering. Entry recorded 2026-12-29 (batches 2586-2590, 340-tree reopen stocking) so this car is not counted complete without the assembly question answered.'
},
{
partId: 'transmission-assembly', make: 'Tesla', model: 'Model 3', y0: 2017, y1: 2023,
title: 'Transmission Assembly (Complete) \u2014 2017\u20132023 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Tesla source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2586-2590). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this car actually takes: a single-speed electric drive unit - there is no conventional automatic, CVT, or manual. Rear-wheel-drive cars carry one rear drive unit; dual-motor AWD cars carry a front AND a rear drive unit, and the front and rear units do NOT interchange. Performance cars use a different rear unit from the standard cars. Order by the unit actually fitted (front/rear, RWD/AWD, standard/Performance) and model year; drive-unit replacement involves high-voltage procedures and software/configuration work with Tesla-capable tooling after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2838: Tesla Model 3 2025 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-31
{
partId: 'engine-assembly', make: 'Tesla', model: 'Model 3', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Tesla source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2837-2841). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This sedan is pure battery-electric in every 2025 version - Long Range Rear-Wheel Drive (single motor), Long Range All-Wheel Drive (dual motor) and Performance All-Wheel Drive (510 hp dual motor): it has NO combustion engine assembly at all - verified negative for this pick. The electric drive units that move the car are covered on the transmission entry. There is no gas, hybrid or diesel version of this US pick. No engine order applies; confirm the drive-unit need on the transmission entry by VIN. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Tesla', model: 'Model 3', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 Tesla Model 3',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Tesla source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2837-2841). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission types this sedan actually takes: single-speed reduction-gear drive units - a rear unit only on the Long Range Rear-Wheel Drive, and front and rear units on the Long Range All-Wheel Drive and Performance, ordered separately front vs rear; the Performance rear unit is a higher-output unit and does NOT interchange with the Long Range units. These drive units are this car\'s transmission assemblies. Order by version and the unit actually fitted; use only the specified gear fluid for that unit, and drive-unit pairing / software configuration with Tesla-level tooling after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [2541,2544,2546,2548,2550,2552,2554,2555,2556,2557,10378,10379,10380,10381,10382,10383,10384,10385,10386,10387,10388,10389,10390,10391,10392,10393,10394,10395,10396,10397,10398,10399,15400,15401,15402,15403,15404,15405,15406,15407,15408,15409,15410,15411,15412,15413,15414,15415,15416,15417,15418,15419,15420,15421,15422,15423,15424,15425,15426,15427,15428,15429,15430,15431,15432,15433,15434,15435,15436,23555,23556,23557,23558,23559,23560,23561,23562,23563,23564,38963,38964,38965,38966,38967,38968,38969,38970,38971,38972,38973,38974,38975,38976,38977,38978,38979,38980,38981,38982,38983,38984,38985,38986,38987,38988,38989,38990,38991,38992,38993,38994,38995,38996,38997,38998,38999,39000,39001,39002,39003,39004,39005,39006,39007,39008,39009,39010,39011,39012,39013,39014,39015,39016,39017,39018,39019,39020,39021,39022,39023,39024,39025,39026,39027,39028,39029,39030,39031,39032,39033,39034,39035,39036,39037,39038,39039,39040,39041,39042,39043,39044,39045,39046,39047,39048,39049,39050,39051,39052,39053,39054,39055,39056,39057,39058,39059,39060,39061,39062,39063,39064,39065,39066,39067,39068,39069,39070,39071,39072,39073,39074,39075,39076,39077,39078,39079,39080,39081,39082,39083,39084,39085,39086,39087,39088,39089,39090,39091,39092,39093,39094,39095,39096,39097,39098,39099,39100,39101,39102,39103,39104,39105,39106,39107,39108,39109,39110,39111,39112,39113,39114,39115,39116,39117,39118,39119,39120,39121,39122,39123,39124,39125,39126,39127,39128,39129,39130,39131,39132,39133,39134,39135,39136,39137,39138,39139,39140,39141,39142,39143,39144,39145,39146,39147,39148,39149,39150,39151,39152,39153,39154,39155,39156,39157,39158,39159,39160,39161,39162,39163,39164,39165,39166,39167,39168,39169,39170,39171,39172,39173,39174,39175,39176,39177,39178,39179,39180,39181,39182,39183,39184,39185,39186,39187,39188,39189,39190,39191,39192,39193,39194,39195,39196,39197,39198,39199,39200,39201,39202,39203,39204,39205,39206,39207,39208,39209,39210,39211,39212,39213,39214,39215,39216,39217,39218,39219,39220,39221,39222,39223,39224,39225,39226,39227,39228,39229,39230,39231,39232,39233,39234,39235,39236,39237,39238,39239,39240,39241,39242,39243,39244,39245,39246,39247,39248,39249,39250,39251,39252,39253,39254,39255,39256,39257,39258,39259,39260,39261,39262,39263,39264,54057,54058,54553,54554]);
