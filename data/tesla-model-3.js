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
}
], [2534,2537,2539,2541,2543,2545,2547,2548,2549,2550,10369,10370,10371,10372,10373,10374,10375,10376,10377,10378,10379,10380,10381,10382,10383,10384,10385,10386,10387,10388,10389,10390,15391,15392,15393,15394,15395,15396,15397,15398,15399,15400,15401,15402,15403,15404,15405,15406,15407,15408,15409,15410,15411,15412,15413,15414,15415,15416,15417,15418,15419,15420,15421,15422,15423,15424,15425,15426,15427,23546,23547,23548,23549,23550,23551,23552,23553,23554,23555]);
