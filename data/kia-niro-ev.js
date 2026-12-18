RPF_REGISTER("kia|niro ev", [
// Batch 303: Kia Niro EV + Hyundai Kona Electric (18) — built 2026-12-08.
{
partId: 'key-fob-battery', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2019, y1: 2025,
title: 'Key Fob Battery — 2019–2025 Kia Niro EV (CR2032 — both generations)',
oemBrand: 'Kia spec', oemPart: 'CR2032 (one 3 V lithium cell)',
rows: [
{ brand: 'Kia spec', part: 'CR2032 coin cell', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'CR2032 coin cell', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Kia Niro EV Owner\'s Manual is explicit in BOTH generations: Gen1 (2019–2022) — \' <b>Replace the battery with a new battery (CR2032)</b>. When replacing the battery, make sure the battery is in the correct position\'; Gen2 (2023–2025, 2025 manual p.128) repeats it — the smart key \'uses a <b>3 volt lithium battery</b>\' and you \' <b>Replace the smart key cover with a new battery. (CR2032)</b>\'. Procedure both generations: take out the mechanical key, pry open the rear cover, swap the cell, and reassemble in reverse order. This is one of the few specs that did NOT change at the 2023 generation break — but do not assume that pattern elsewhere on this car: the coolant, brake fluid and reduction-gear fluid all changed (see those entries). No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2019, y1: 2025,
title: 'Brake Fluid — 2019–2025 Kia Niro EV (Gen1: DOT 3 or DOT 4; Gen2: DOT-4 LV Class-6 ONLY — generation split)',
oemBrand: 'Kia spec', oemPart: 'See generation split — Gen1 DOT-3/DOT-4; Gen2 DOT-4 LV',
rows: [
{ brand: 'Kia spec', part: 'DOT-4 LV brake fluid (Gen2) / DOT 3 or DOT 4 (Gen1)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'DOT-4 LV brake fluid (Gen2) / DOT 3 or DOT 4 (Gen1)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>this spec tightened at the generation break, so check which Niro EV you have.</b> <b>Gen1 (2019–2022):</b> the manual\'s Specifications list \' <b>FMVSS116 DOT-3 or DOT-4</b>\', and the maintenance text repeats \'Use only hydraulic brake fluid conforming to DOT 3 or DOT 4 specification\' — US replacement every <b>60,000 miles or 48 months</b>. <b>Gen2 (2023–2025):</b> Specifications ch.9 list only \' <b>SAE J1704 DOT-4 LV, FMVSS 116 DOT-4, ISO4925 CLASS-6</b>\' — a low-viscosity DOT-4, with plain DOT-3 no longer listed; US replacement every <b>48,000 miles or 48 months</b>. A quality DOT-4 LV covers both generations and is the safe single buy; plain DOT-3 belongs in a Gen1 car only. DOT 5 (silicone) is never acceptable in either. <b>Trap:</b> generic \'Niro DOT-4\' listings usually trace to the HYBRID Niro book — the figures above are from the Niro EV\'s own manuals. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2019, y1: 2025,
title: 'Coolant — 2019–2025 Kia Niro EV (ONE circuit; Gen1 designated EV coolant 12.5–13.4 L / Gen2 phosphate ethylene-glycol ~14.3–14.5 L — generation split)',
oemBrand: 'Kia spec', oemPart: 'See generation split — designated EV coolant (Gen1) / phosphate-based ethylene glycol (Gen2)',
rows: [
{ brand: 'Kia spec', part: 'Coolant (generation-specific — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Coolant (generation-specific — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>one coolant circuit, one reservoir, in both generations</b> (the split engine + inverter coolant layout belongs to the hybrid Niro, not this car), <b>but the fluid spec and interval changed completely at the generation break.</b> <b>Gen1 (2019–2022):</b> \' <b>Designated coolant water for electric vehicles</b>\' — <b>12.5–13.0 L without heat pump, 13.0–13.4 L with</b> — and the warning is part of the spec: \' <b>Use only designated coolant water for electric vehicles, adding other types of water or antifreeze can damage the vehicle</b>\'; US replacement every <b>37,500 miles or 36 months</b>. Note Kia\'s Gen1 book never calls this fluid \'low conductivity\' — that is the Ioniq 5 / EV6 wording, and it is not printed here as this car\'s name. <b>Gen2 (2023–2025):</b> \' <b>An Phosphate based ethylene glycol based coolant</b>\', approx. <b>14.3 L without heat pump / 14.5 L with</b>, first replacement at <b>120,000 miles or 120 months</b>, then every 24,000 miles or 24 months. Quoting the Gen2 long interval for a Gen1 car — or pouring a generic coolant into a Gen1 car on the Gen2 table\'s strength — are the two mistakes this entry exists to prevent. No verified specific listing yet — grey rows.'
},
{
partId: 'reduction-gear-fluid', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2019, y1: 2025,
title: 'Reduction Gear Fluid — 2019–2025 Kia Niro EV (Gen1: SAE 70W GL-4, 1.0–1.1 L; Gen2: ATF SP4M-1, 2.8–2.9 L — NOT interchangeable)',
oemBrand: 'Kia spec', oemPart: 'See generation split — 70W GL-4 (Gen1) / ATF SP4M-1 (Gen2)',
rows: [
{ brand: 'Kia spec', part: 'Reduction gear fluid (generation-specific — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Reduction gear fluid (generation-specific — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>the biggest spec break on this car: the two generations take completely different fluids at completely different capacities, and neither carries across.</b> <b>Gen1 (2019–2022):</b> \' <b>API Service GL-4, SAE 70W</b>\', <b>1.0–1.1 L</b> — the manual names Shell Spirax S6 GHME 70W, SK HK MTF 70W and GS Caltex GS MTF HD 70W; Kia TSB TRA046 Rev 3 corroborates (UM015 CH080, 1.2 qt fill). <b>Gen2 (2023–2025):</b> \' <b>ATF SP4M-1</b>\' (SK / Michang / S-Oil / Kia Genuine), approx. <b>2.8–2.9 L</b>; the same TSB corroborates (UM022 CH269, 3.1 qt fill max). There is no transmission and no conventional ATF service on the Gen1 car, and no gear oil in the Gen2 unit. The normal schedule is inspect-only on both (Gen2 every 32,000 mi / 48 mo); Gen1 severe-use replacement is every 80,000 miles. <b>Trap:</b> the hybrid Niro\'s DCT fluid is also \'SAE 70W GL-4\' on paper but is a different product list and capacity — a third spec, not this one. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2019, y1: 2025,
title: '12V Battery — 2019–2025 Kia Niro EV (maintenance-free calcium-based — group size held)',
oemBrand: 'Kia spec', oemPart: '12V battery (group size + part number held)',
rows: [
{ brand: 'Kia spec', part: '12V battery (group held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: '12V battery (group held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no BCI group size, Kia part number or open-voltage figure is printed for this car yet.</b> What the Niro EV manuals verify in both generations: the 12V battery is a \' <b>maintenance-free, calcium-based battery</b>\', and the Gen2 manual\'s battery-capacity-label page explains the label fields (Kia model name, nominal capacity, reserve capacity, nominal voltage, SAE/EN cold-test current) without printing values. The 12V battery runs the locks, lights and the systems that wake the EV system, so a flat 12V battery disables the car even with a full traction battery, and Kia directs replacement to an authorized dealer. <b>Trap:</b> the \'CMF60L-BCI / 60 Ah / 550 CCA\' figures circulating online trace to an EXAMPLE label illustration in a non-US edition whose own text warns \'the actual battery label in the vehicle may differ from the illustration\' — they are not a verified US spec, so they are not printed here. Match the label on the battery coming out of the car before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2019, y1: 2025,
title: 'Cabin Air Filter (Climate Control Air Filter) — 2019–2025 Kia Niro EV (part number held)',
oemBrand: 'Kia spec', oemPart: 'Climate control air filter (part number held)',
rows: [
{ brand: 'Kia spec', part: 'Cabin / climate control air filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Cabin / climate control air filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no cabin filter part number is printed for this car yet.</b> The Niro EV manuals give the owner the full replacement procedure in both generations: open the glove box and remove the stopper(s), remove the glove box by pushing both sides, \' <b>Remove the climate control air filter cover by pulling out both sides of the cover</b>\', replace the filter, and reassemble in reverse order. Intervals: <b>Gen1 — replace every 15,000 miles or once a year</b>; <b>Gen2 (US) — inspect every 12 months, replace every 24 months</b>; replace sooner in dusty or heavy-traffic areas, and a dramatic drop in vent airflow means a clogged filter. There is no engine air filter on this car (no combustion engine). No Kia source retrieved this pass publishes the filter\'s part number, so none is printed — aftermarket crosses were not used. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2019, y1: 2025,
title: 'Wiper Blades — 2019–2025 Kia Niro EV (front + rear — sizes held)',
oemBrand: 'Kia spec', oemPart: 'Wiper blades (sizes + part numbers held)',
rows: [
{ brand: 'Kia spec', part: 'Front wiper blades', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Rear wiper blade', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: neither blade lengths nor part numbers are printed for this car yet.</b> What the Niro EV manuals verify in both generations: front AND rear wiper inspection and replacement procedures, and the caution that \' <b>The use of a non-specified wiper blade could result in wiper malfunction and failure</b>\' — replace blades that crack, split or streak. No Kia source retrieved this pass publishes the blade lengths, so the aftermarket-consensus sizes circulating for this car are NOT printed here as fact — measure the blades coming off the car (or read the size printed on them) before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2019, y1: 2025,
title: 'Tires — 2019–2025 Kia Niro EV (215/55R17 on both generations — 36 psi front and rear)',
oemBrand: 'Kia spec', oemPart: '215/55R17 94V on 7.0J×17',
rows: [
{ brand: 'Kia spec', part: '215/55R17 tire', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: '215/55R17 tire', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Factory fitment from the Niro EV manuals\' Specifications (\'Tires and wheels\') — <b>the US Niro EV has exactly ONE factory fitment, and it did not change at the generation break:</b> <b>215/55R17</b> (load index 94, speed symbol V) on <b>7.0J×17</b> wheels, inflated to <b>36 psi (250 kPa) front and rear</b> at normal and maximum load alike, on Gen1 (2019–2022) and Gen2 (2023–2025) cars. There is no spare — the car carries a tire mobility kit. <b>Trap:</b> the hybrid/PHEV Niro\'s 205/60R16 and 225/45R18 fitments appear in the combined Niro books and in \'Niro\' fitment guides — neither belongs on the EV, whose own manual lists only the 17-inch size. Confirm the size against the tire label on your car before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2019, y1: 2025,
title: 'Lug Nuts / Wheel Torque — 2019–2025 Kia Niro EV (79–94 ft-lbs / 107–127 Nm — both generations)',
oemBrand: 'Kia spec', oemPart: 'Wheel lug nut torque 79–94 lbf·ft (107–127 N·m)',
rows: [
{ brand: 'Kia spec', part: 'Lug nuts (torque 107–127 Nm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Lug nuts (torque 107–127 Nm)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — one figure covers every Niro EV: the manuals\' Tires and wheels tables give \' <b>Wheel lug nut torque: 79~94 lbf·ft (11~13 kgf·m, 107~127 N·m)</b>\' for Gen1 and Gen2 alike, and the Gen2 flat-tire section repeats \'11~13 kgf·m (79~94 lbf·ft)\'. The Gen2 manual also states \' <b>Your vehicle has metric threads on the wheel studs and nuts</b>\' — but neither generation publishes a thread pitch or a socket size, so neither is printed here (the M12×1.5 figure in aftermarket sources was not used). Tighten in a star pattern in stages up to the range, and re-check after a wheel change. No verified specific listing yet — grey rows.'
},
// Batch 668: Kia Niro EV depth — built 2026-12-10.
{
partId: 'ac-refrigerant', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2021, y1: 2021,
title: 'A/C Refrigerant — 2021 Kia Niro EV (R-1234yf: 650 g Without Heat Pump, 1,000 g With)',
oemBrand: 'Kia spec', oemPart: 'R-1234yf 650±25 g (22.92±0.88 oz) without heat pump / 1,000±25 g (35.27±0.88 oz) with',
rows: [
{ brand: 'Kia spec', part: 'R-1234yf (by heat pump)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'R-1234yf (by heat pump)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Kia US 2021 Niro EV manual (DEEV, Kia Motors America) p.9-5: <b>refrigerant R-1234yf, without heat pump 650±25 g, with heat pump 1,000±25 g</b>; p.5 climate text: all Kia systems here filled with R-1234yf, label under hood p.9-10. <b>Trap:</b> heat-pump charge is over 50% larger — charging a heat-pump car to 650 g leaves it badly undercharged, and the 2024 car uses different charges again. Inspect refrigerant/compressor on schedule. Grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2021, y1: 2021,
title: 'A/C Compressor Oil — 2021 Kia Niro EV (POE-1, 180±10 g — Not PAG)',
oemBrand: 'Kia spec', oemPart: 'POE-1 compressor lubricant 180±10 g (6.35±0.35 oz), with or without heat pump',
rows: [
{ brand: 'Kia spec', part: 'POE-1 A/C oil', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'POE-1 A/C oil', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021 US manual p.9-5: <b>compressor lubricant POE-1, 180±10 g both without and with heat pump</b> — same oil amount despite the very different refrigerant charges. <b>Trap:</b> this is an electric compressor on POE, not the PAG in many gas Kias; PAG in an EV compressor risks insulation/conductivity problems, so never substitute by viscosity alone. Total system amount, not a top-up guess. Grey rows.'
},
{
partId: 'headlight-bulb', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2021, y1: 2021,
title: 'Headlight Bulb — 2021 Kia Niro EV (HB3 HL+ 60W Bulb Type or LED)',
oemBrand: 'Kia spec', oemPart: 'Low/high HB3 HL+ 60 W bulb type, or LED if equipped',
rows: [
{ brand: 'Kia spec', part: 'HB3 HL+ / LED (identify)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'HB3 HL+ / LED (identify)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021 US manual bulb wattage p.9-3: <b>headlamps low/high bulb type 60 W HB3 HL+, LED type LED if equipped</b>; position and DRL LED either way. One HB3 serves low/high on bulb cars — not separate low/high bulbs, and not the hybrid Niro chart. Identify lamp type before ordering; LED assembly numbers HELD. Grey rows.'
},
{
partId: 'fog-light', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2021, y1: 2021,
title: 'Front Fog Lamps — 2021 Kia Niro EV (HB4 51W Bulb Type)',
oemBrand: 'Kia spec', oemPart: 'Front fog lamps HB4, 51 W',
rows: [
{ brand: 'Kia spec', part: 'HB4 fog bulb', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'HB4 fog bulb', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021 US manual p.9-3: <b>front fog lamps bulb type 51 W HB4</b>. Note the printed 51 W (HB4/9006 family often sold as 55 W — match the bulb coming out and do not uprate). <b>Year trap:</b> the 2024 Niro EV fog lamps are LED, so this bulb does not carry forward. Assembly numbers HELD. Grey rows.'
},
{
partId: 'turn-signal-bulb', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2021, y1: 2021,
title: 'Turn Signal Bulbs — 2021 Kia Niro EV (Front 2354NA; Rear P28/8W or P21W)',
oemBrand: 'Kia spec', oemPart: 'Front 2354NA 21/28 W or LED; rear P28/8W 28 W, or P21W 21 W if equipped',
rows: [
{ brand: 'Kia spec', part: '2354NA / P28/8W / P21W', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: '2354NA / P28/8W / P21W', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021 US manual p.9-3: <b>front turn signal bulb type 21/28 W 2354NA (LED if equipped); rear turn signal 28 W P28/8W, plus a bulb-type-if-equipped 21 W P21W line</b>. <b>Conflict/equipment disclosed:</b> the book prints two rear bulb answers without trim mapping in the table read — read the old bulb. Front NA amber dual-filament is not a plain PY21W. Grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2021, y1: 2021,
title: 'Exterior Bulbs — 2021 Kia Niro EV (P21/5W Stop/Tail, W16W Backup, W5W Plate)',
oemBrand: 'Kia spec', oemPart: 'Outside tail/stop P21/5W, inside tail W3.8W x2, backup W16W, license/side marker W5W, or LED',
rows: [
{ brand: 'Kia spec', part: 'Exterior bulbs (see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Exterior bulbs (see note)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021 US manual p.9-3, bulb-type cars: <b>rear tail outside 5 W P21/5W, inside 7.6 W W3.8W 2EA, stop outside 21 W P21/5W, side marker 5 W W5W, back-up 16 W W16W, license plate 5 W W5W, high-mount stop LED</b>; LED-type cars LED through most positions. Interior: map WEDGE 10, room/liftgate FESTOON 10, vanity FESTOON 5. Identify bulb vs LED lamp first. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2021, y1: 2021,
title: 'TPMS Sensor — 2021 Kia Niro EV (Direct, In Each Wheel; Number/Frequency Held)',
oemBrand: 'Kia spec', oemPart: 'Direct TPMS sensor inside tire behind valve stem — part number and frequency HELD',
rows: [
{ brand: 'Kia spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021 US manual pp.7-8 to 7-12: pressures display on LCD <b>1-2 minutes after driving</b> (Drive to display when stopped); <b>each wheel has a tire pressure sensor mounted inside the tire behind the valve stem, TPMS-specific wheels required</b>; malfunction telltale flashes about one minute then stays on. Unapproved sealant may damage the sensor. Spare-tire boilerplate in this section does not mean a spare is fitted — this car carries the mobility kit. Sensor number/frequency not printed, HELD. Grey rows.'
},
{
partId: 'tire-mobility-kit', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2021, y1: 2021,
title: 'Tire Mobility Kit — 2021 Kia Niro EV (One Tire, 50 mph, Do Not Drive Below 29 psi)',
oemBrand: 'Kia spec', oemPart: 'Compressor + single sealant bottle — sealant number HELD, check expiration',
rows: [
{ brand: 'Kia spec', part: 'Mobility sealant kit', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Mobility sealant kit', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021 US manual pp.7-14 to 7-20: <b>one canister, one tire only; tread punctures only, may not work over approx. 0.16 in (4 mm); compressor max 10 minutes, not below -22 F (-30 C); run approx. 5-7 minutes to cold recommended pressure; do not drive below 29 psi (200 kPa); drive 4-6 miles (7-10 km, about 10 min) to distribute, max 50 mph (80 km/h), if possible not below 12 mph</b>. Sealant container/hose cannot be reused; expired sealant must not be used; clean sealant off TPMS sensor/wheel promptly. Sealant part number HELD. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2021, y1: 2021,
title: 'Washer Fluid — 2021 Kia Niro EV (Antifreeze Solvent in Cold; Capacity Held)',
oemBrand: 'Kia spec', oemPart: 'Washer solvent with antifreeze characteristics in cold climates — reservoir capacity HELD',
rows: [
{ brand: 'Kia spec', part: 'Washer fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Washer fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021 US manual p.8-16: translucent reservoir, <b>plain water may be used if washer fluid is not available, but use washer solvent with antifreeze characteristics in cold climates</b>; never radiator coolant/antifreeze in the washer reservoir. <b>Held:</b> no reservoir capacity in the p.9-6 capacities table (reduction gear, coolant, brake only), so no litre figure is borrowed from the hybrid. Grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2021, y1: 2021,
title: 'Power Steering Fluid — 2021 Kia Niro EV (None: Electric Power Steering)',
oemBrand: 'Kia spec', oemPart: 'No hydraulic fluid — EPS with electric motor assist',
rows: [
{ brand: 'Kia spec', part: 'No fluid to buy', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'No fluid to buy', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021 US manual p.5-33: <b>equipped with Electric Power Steering; power steering uses an electric motor to assist</b>, controlled by the power steering control unit. No pump, reservoir or fluid service; a Niro EV power-steering-fluid listing is wrong for this car. Rack/column numbers HELD. Grey rows.'
},
{
partId: 'engine-specs', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2021, y1: 2021,
title: 'Motor / Battery Specs — 2021 Kia Niro EV (150 kW, 395 Nm, 180 Ah, 356 V)',
oemBrand: 'Kia spec', oemPart: 'Motor 150 kW / 395 Nm; lithium-ion polymer 180 Ah, 170 kW, 356 V; OBC 7.2 kW',
rows: [
{ brand: 'Kia spec', part: 'Motor/battery (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Motor/battery (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021 US manual p.9-2 electric vehicle specifications, single US table: <b>motor max output 150 kW, max torque 395 Nm; battery lithium-ion polymer 180 Ah, power output 170 kW, 356 V; charger (OBC) max 7.2 kW</b>. <b>Traps:</b> no kWh figure is printed in this table, so none is asserted here; and torque fell to 255 Nm on the 2024 car at the same 150 kW — motors/reduction units are not interchangeable by power alone. GVWR 4,916 lbs (2,230 kg) p.9-5. Grey rows.'
},
{
partId: 'battery-charger', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2021, y1: 2021,
title: 'Charging — 2021 Kia Niro EV (L2 30A ~9h35, DC 100 kW ~54 min to 80%, L1 ~59 h)',
oemBrand: 'Kia spec', oemPart: 'AC L1/L2 + DC; OBC 7.2 kW; portable ICCB cable if equipped',
rows: [
{ brand: 'Kia spec', part: 'Charging cable / EVSE', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Charging cable / EVSE', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021 US manual pp.1-14 to 1-15: <b>AC charge L2-normal 220-240 Vac/30 A about 9 hours 35 minutes to 100%; DC 100 kW-level about 54 minutes to 80% SOC, 50 kW-level about 75 minutes to 80% (can charge to 100%); trickle 120 V about 59 hours</b>, room temperature, times vary. Kia recommends L2 and minimizing constant DC charging for battery life. OBC is 7.2 kW (p.9-2), so a much larger home EVSE will not charge this car proportionally faster. Connector/cable part numbers HELD. Grey rows.'
},
{
partId: 'fuses-relays', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2021, y1: 2021,
title: 'Fuses / Relays — 2021 Kia Niro EV (Labels Inside Panel Covers, p.8-41)',
oemBrand: 'Kia spec', oemPart: 'Fuse/relay panels per cover labels — exact ratings by equipment, HELD here',
rows: [
{ brand: 'Kia spec', part: 'Fuses (match rating)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Fuses (match rating)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021 US manual maintenance chapter: fuse/relay panel description <b>p.8-41 — inside the fuse/relay panel covers you can find the fuse/relay label</b> describing name and capacity. The extracted tables this run were not clean enough to catalogue individual amp ratings safely, so <b>no rating list is printed from secondary fuse-box sites</b>: use your car cover label, replace same rating only, never uprate. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2024, y1: 2024,
title: 'A/C Refrigerant — 2024 Kia Niro EV (Type A R-134a OR Type B R-1234yf — Read Label; 750/850 g)',
oemBrand: 'Kia spec', oemPart: '750±25 g without heat pump / 850±25 g with — R-134a (Type A) or R-1234yf (Type B)',
rows: [
{ brand: 'Kia spec', part: 'Refrigerant (read label first)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Refrigerant (read label first)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Kia official US 2024 Niro EV manual (SG2KV en_US), Specifications — Air conditioning system: <b>Type A R-134a and Type B R-1234yf, both 850±25 g with heat pump and 750±25 g without</b>. <b>Trap of the batch:</b> the US book itself lists two refrigerants, so the underhood refrigerant label decides — never assume R-1234yf by model year, and never mix. Charges also differ completely from 2021 (650/1,000 g). Inspect refrigerant every 12 months/8,000 mi on the normal schedule. Grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2024, y1: 2024,
title: 'A/C Compressor Oil — 2024 Kia Niro EV (POE, 180±10 g — Not PAG)',
oemBrand: 'Kia spec', oemPart: 'POE compressor lubricant 180±10 g',
rows: [
{ brand: 'Kia spec', part: 'POE A/C oil', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'POE A/C oil', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 US manual (SG2KV) air conditioning table: <b>compressor lubricant 180±10 g, POE</b> — one line for both refrigerant types and heat-pump variants in the table read. Electric compressor: do not substitute gas-Kia PAG. 2021 book called it POE-1 at the same 180 g; the 2024 table prints plain POE, so that is what is catalogued. Grey rows.'
},
{
partId: 'headlight-bulb', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2024, y1: 2024,
title: 'Headlight Bulb — 2024 Kia Niro EV (Type A HB3 60W; Type B Full LED)',
oemBrand: 'Kia spec', oemPart: 'Type A high/low HB3 60 W; Type B LED high and high/low',
rows: [
{ brand: 'Kia spec', part: 'HB3 / LED (identify type)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'HB3 / LED (identify type)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 US manual bulb wattage: <b>head lamp Type A high/low HB3 60 W with LED turn/position/DRL/side marker; Type B LED high, LED high/low, LED everything</b>. Unlike 2021, front turn signals are LED on both types. Identify Type A vs B before ordering a bulb; LED assembly numbers HELD. Grey rows.'
},
{
partId: 'turn-signal-bulb', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2024, y1: 2024,
title: 'Turn Signal Bulbs — 2024 Kia Niro EV (Front LED; Rear PY21W Type A or LED Type B)',
oemBrand: 'Kia spec', oemPart: 'Front LED; rear lower Type A PY21W 21 W, Type B LED',
rows: [
{ brand: 'Kia spec', part: 'PY21W rear (Type A only)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'PY21W rear (Type A only)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 US manual bulb wattage: <b>front turn signal LED (both head-lamp types); rear lower combination Type A turn PY21W 21 W and backup W16W 16 W, Type B both LED</b>. The only turn bulb you may be able to buy is a rear PY21W, and only on Type A cars — 2021 2354NA/P28/8W bulbs do not carry over. Grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2024, y1: 2024,
title: 'Exterior Bulbs — 2024 Kia Niro EV (Mostly LED; W5W Plate, W16W Backup Type A)',
oemBrand: 'Kia spec', oemPart: 'Stop/tail/high-mount/fog/side LED; license W5W 5 W; backup W16W Type A',
rows: [
{ brand: 'Kia spec', part: 'W5W / W16W / LED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'W5W / W16W / LED', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 US manual bulb wattage: <b>stop, tail, high-mounted stop, side marker, front fog (if equipped) and side repeater all LED; license plate W5W 5 W; rear lower Type A backup W16W 16 W</b>. Interior bulb-type: map WEDGE W10W 10, room FESTOON 10, vanity FESTOON 5, glove box W5W 5, luggage FESTOON 10. No stop/tail bulb to order — LED lamp numbers HELD. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2024, y1: 2024,
title: 'TPMS — 2024 Kia Niro EV (Direct Display, 1-2 Minutes After Driving; Sensor Held)',
oemBrand: 'Kia spec', oemPart: 'Direct TPMS with LCD pressures — sensor number/frequency HELD',
rows: [
{ brand: 'Kia spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 US manual TPMS section: system <b>detects tire pressures and displays them on the LCD, 1-2 minutes after driving</b>; Drive to display when stopped; units psi/kPa/bar in Setup. Numeric display means wheel sensors, not indirect ABS. Sensor part number, frequency and valve kit are not in the owner pages read and are HELD — do not order 2021 sensors on platform logic. Grey rows.'
},
{
partId: 'tire-mobility-kit', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2024, y1: 2024,
title: 'Tire Mobility Kit — 2024 Kia Niro EV (One Tire, 50 mph, 4 mm Limit)',
oemBrand: 'Kia spec', oemPart: 'Sealant bottle + compressor in cargo area/side trim bag — sealant number HELD',
rows: [
{ brand: 'Kia spec', part: 'Mobility sealant kit', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Mobility sealant kit', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 US manual flat-tire section: kit in <b>cargo area or dedicated bag in liftgate side trim</b>; <b>one canister for one flat tire, tread only, may not be effective over approximately 0.16 inches (4 mm), max 50 mph (80 km/h), compressor no more than 10 minutes at a time, not below -22 F (-30 C), leave vehicle ON outdoors</b>; quickly remove sealant on the tire pressure sensor and wheel, wheel nut 79-94 lbf-ft on refit. Expired sealant must not be used. Sealant number HELD. Grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2024, y1: 2024,
title: 'Power Steering Fluid — 2024 Kia Niro EV (None: Electric Power Steering)',
oemBrand: 'Kia spec', oemPart: 'No hydraulic fluid — EPS',
rows: [
{ brand: 'Kia spec', part: 'No fluid to buy', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'No fluid to buy', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 US manual steering wheel section: <b>the steering wheel of this vehicle is equipped with Electric Power Steering</b>; schedule inspects steering gear rack, linkage and boots (more frequently severe), with no fluid line anywhere in capacities. No fluid to buy; rack numbers HELD. Grey rows.'
},
{
partId: 'engine-specs', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2024, y1: 2024,
title: 'Motor / Battery Specs — 2024 Kia Niro EV (150 kW, 255 Nm, 64.8 kWh, 358 V)',
oemBrand: 'Kia spec', oemPart: 'Extended 2WD: 150 kW / 255 Nm; lithium-ion 64.8 kWh, 182 kW, 358 V',
rows: [
{ brand: 'Kia spec', part: 'Motor/battery (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Motor/battery (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 US manual electric vehicle specifications: <b>Extended type 2WD, motor 150 kW and 255 Nm, battery lithium-ion 64.8 kWh, power output 182 kW, 358 V; OBC AC single phase 7 kW, AC 3 phase 10.4 kW</b>. <b>Trap:</b> same 150 kW as 2021 but torque 255 vs 395 Nm and a different reduction fluid (existing entry) — powertrain parts do not interchange by headline power. Grey rows.'
},
{
partId: 'battery-charger', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2024, y1: 2024,
title: 'On-Board Charger — 2024 Kia Niro EV (7 kW Single-Phase; 10.4 kW 3-Phase Listed)',
oemBrand: 'Kia spec', oemPart: 'OBC max 7 kW AC single phase / 10.4 kW AC 3 phase — charge times HELD',
rows: [
{ brand: 'Kia spec', part: 'Charging cable / EVSE', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Charging cable / EVSE', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 US manual EV specifications: <b>charger (OBC) max output AC single phase 7 kW, AC 3 phase 10.4 kW</b>. <b>Honest limit:</b> US home charging is single-phase, so plan around 7 kW, not the 10.4/11 kW in some listings and spec sites; the 2024 charge-time table did not extract in the official pages read this run, so no hours figure is borrowed from 2023 or secondary sites. Cable/connector numbers HELD. Grey rows.'
},
{
partId: 'fuses-relays', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2024, y1: 2024,
title: 'Fuses / Relays — 2024 Kia Niro EV (Blade, Cartridge, Multi Fuse and BFT)',
oemBrand: 'Kia spec', oemPart: 'Blade + cartridge + multi fuse + BFT — exact ratings by panel label',
rows: [
{ brand: 'Kia spec', part: 'Fuses (match type and rating)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Fuses (match type and rating)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 US manual Fuses section: four types pictured — <b>blade, cartridge, multi fuse and BFT</b>; check the driver-side fuse panel first, disconnect negative battery cable before replacing, EV button OFF, same rating only, and <b>do not remove fuses/relays/terminals fastened with bolts or nuts</b> (dealer job). Actual panel label may differ by equipment, so individual ratings are HELD to your car label rather than copied from fuse-box sites. Grey rows.'
},
// Batch 1144: Kia Niro EV 2026 first layer — built 2026-12-15.
{
partId: 'engine-specs', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Electric Motor / Battery — 2026 Kia Niro EV (201 hp / 188 lb-ft, 64.8 kWh — Kia USA 2026; EPA 2026: 113 MPGe, 253 mi — Verified For 2026; OBC Figure In Conflict, Held)',
oemBrand: 'Kia spec', oemPart: 'EPA 2026: 1 configuration, Auto (A1) Electricity, 113 MPGe (126 city / 101 hwy), 253 mi, 30 kWh/100 mi; Kia USA 2026: PMSM 201 hp / 188 lb-ft, 64.8 kWh lithium-ion polymer, 358 V, FWD (OBC held — see companion)',
rows: [
{ brand: 'Kia spec', part: 'EPA 2026: 1 configuration, Auto (A1) Electricity, 113 MPGe (126 city / 101 hwy), 253 mi, 30 kWh/100 mi; Kia USA 2026: PMSM 201 hp / 188 lb-ft, 64.8 kWh lithium-ion polymer, 358 V, FWD (OBC held — see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'EPA 2026: 1 configuration, Auto (A1) Electricity, 113 MPGe (126 city / 101 hwy), 253 mi, 30 kWh/100 mi; Kia USA 2026: PMSM 201 hp / 188 lb-ft, 64.8 kWh lithium-ion polymer, 358 V, FWD (OBC held — see companion)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 from primary sources read first-hand this run. EPA FuelEconomy.gov lists <b>exactly ONE 2026 Niro Electric configuration — Automatic (A1) on Electricity, 113 MPGe combined (126 city / 101 highway), 30 kWh/100 mi, 253 miles all-electric range, $700/yr</b> (EPA vehicle id 49664) — there is no second EV configuration and no AWD car. Kia USA\'s own 2026 Niro EV specifications page verifies the car itself: <b>Permanent Magnet Synchronous motor, 201 hp (SAE) and 188 lb-ft of torque, lithium-ion polymer drive battery at 358 V and 64.8 kWh, front-wheel drive</b>, in two trims — <b>Wind $39,700 and Wave $44,700</b> (Kia America pricing release, Jan 26, 2026, MSRP excl. $1,495 destination). The 201 hp / 188 lb-ft figures are the same outputs the live layer\'s Gen2 (2023–2025) manual record carries as 150 kW / 255 Nm — the 2026 car is the SG2 generation continued, not a new powertrain. <b>Conflict disclosed, governing source named:</b> Kia USA\'s 2026 specs page prints <b>Onboard Charger Power 11 kW</b>, while the Gen2 owner\'s-manual record carried in this catalog\'s live 2024 entry prints <b>7 kW AC single-phase / 10.4 kW AC 3-phase</b> — the two Kia sources do not agree, so <b>no single OBC figure is headlined here; the manual governs for service, and the 11 kW page figure is recorded, not settled</b>. Kia USA does verify charge times on that page: <b>DC fast charge 10–80% in approx. 43 minutes at an 85 kW EVSE, AC normal charge to 100% at 120 V in approx. 2.5 days</b>, and a CCS/J1772 port. <b>Final-year status:</b> no primary source read this run calls 2026 the final US year, so that claim is NOT made here. There is no engine of any kind on this vehicle. Grey rows.'
},
{
partId: 'tire', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Tires — 2026 Kia Niro EV (215/55R17 — Size Verified For 2026 On Kia USA Specs Page; 94V / 7.0J×17 / 36 psi CARRIED From The Live 2019–2025 Layer)',
oemBrand: 'Kia spec', oemPart: '215/55R17 (size verified for 2026, Kia USA specs) — 94V on 7.0J×17, 36 psi front and rear CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)',
rows: [
{ brand: 'Kia spec', part: '215/55R17 (size verified for 2026, Kia USA specs) — 94V on 7.0J×17, 36 psi front and rear CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: '215/55R17 (size verified for 2026, Kia USA specs) — 94V on 7.0J×17, 36 psi front and rear CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 in part: Kia USA\'s 2026 Niro EV specifications page (Wave trim page read first-hand) lists <b>17-inch Aero Alloy Wheels and Tire Size: 215/55R17</b>, with a Tire Mobility Kit and no spare. CARRIED — labelled honestly: the rest of this headline is carried from the live 2019–2025 Kia Niro EV layer, where the Niro EV manuals\' Tires and wheels tables give the US car\'s single factory fitment as <b>215/55R17, load index 94, speed symbol V, on 7.0J×17 wheels, 36 psi (250 kPa) front and rear</b> at normal and maximum load, unchanged across both generations — the 36 psi figure was NOT printed in any 2026 source read this run, so confirm against the tire label on the car. <b>Trap:</b> the hybrid/PHEV Niro\'s 205/60R16 and 225/45R18 fitments belong to the separate \'Niro\' picker model — neither belongs on the EV. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Coolant — 2026 Kia Niro EV (Gen2 Phosphate-Based Ethylene Glycol, ~14.3–14.5 L — CARRIED From The Live 2019–2025 Layer, Gen2 Line Only)',
oemBrand: 'Kia spec', oemPart: 'Phosphate-based ethylene glycol (Gen2 spec), approx. 14.3 L without heat pump / 14.5 L with — CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)',
rows: [
{ brand: 'Kia spec', part: 'Phosphate-based ethylene glycol (Gen2 spec), approx. 14.3 L without heat pump / 14.5 L with — CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Phosphate-based ethylene glycol (Gen2 spec), approx. 14.3 L without heat pump / 14.5 L with — CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Niro EV manual was read this run, so this spec is carried from the live 2019–2025 Kia Niro EV layer, Gen2 (2023–2025) line only, because the 2026 car verified above is the SG2/Gen2 car continued: the Gen2 manual specifies <b>one coolant circuit, one reservoir</b> (the split engine + inverter layout belongs to the hybrid Niro, not this car), <b>phosphate-based ethylene glycol coolant, approx. 14.3 L without heat pump / 14.5 L with</b>, first replacement at <b>120,000 miles or 120 months</b>, then every 24,000 miles or 24 months. <b>Fenced:</b> the Gen1 (2019–2022) designated-EV-coolant spec and its 37,500 mi / 36 mo interval do NOT describe a 2026 car, and no hybrid Niro UM040 CH012 figure crosses into this entry. Confirm against the 2026 car\'s own manual before any fill. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Kia Niro EV (DOT-4 LV / ISO 4925 Class-6 — CARRIED From The Live 2019–2025 Layer, Gen2 Line Only)',
oemBrand: 'Kia spec', oemPart: 'DOT-4 LV (SAE J1704 / FMVSS 116 DOT-4 / ISO 4925 Class-6) — CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)',
rows: [
{ brand: 'Kia spec', part: 'DOT-4 LV (SAE J1704 / FMVSS 116 DOT-4 / ISO 4925 Class-6) — CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'DOT-4 LV (SAE J1704 / FMVSS 116 DOT-4 / ISO 4925 Class-6) — CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Niro EV manual was read this run, so this spec is carried from the live 2019–2025 Kia Niro EV layer, Gen2 (2023–2025) line only: the Gen2 Specifications list only <b>SAE J1704 DOT-4 LV, FMVSS 116 DOT-4, ISO 4925 Class-6</b> — a low-viscosity DOT-4 — with US replacement every <b>48,000 miles or 48 months</b>. <b>Fenced:</b> the Gen1 DOT 3 or DOT 4 allowance does NOT carry to a 2026 car, plain DOT-3 is not listed for Gen2, and DOT 5 silicone is never acceptable. Confirm against the 2026 car\'s reservoir cap or manual before buying. Grey rows.'
},
{
partId: 'reduction-gear-fluid', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Reduction Gear Fluid — 2026 Kia Niro EV (ATF SP4M-1, 2.8–2.9 L — CARRIED From The Live 2019–2025 Layer, Gen2 Line Only)',
oemBrand: 'Kia spec', oemPart: 'ATF SP4M-1, approx. 2.8–2.9 L — CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual / Kia TSB records as cited there)',
rows: [
{ brand: 'Kia spec', part: 'ATF SP4M-1, approx. 2.8–2.9 L — CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual / Kia TSB records as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'ATF SP4M-1, approx. 2.8–2.9 L — CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual / Kia TSB records as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Niro EV manual was read this run, so this spec is carried from the live 2019–2025 Kia Niro EV layer, Gen2 (2023–2025) line only: <b>ATF SP4M-1, approx. 2.8–2.9 L</b> for the single-speed reduction gear (Kia TSB corroboration in the live layer: UM022 CH269, 3.1 qt fill max); normal schedule is inspect-only (Gen2 every 32,000 mi / 48 mo). <b>Fenced, the biggest spec break on this car:</b> the Gen1 car\'s SAE 70W GL-4 gear oil (1.0–1.1 L) does NOT go in a 2026 car, and the hybrid Niro\'s DCT fluid — also \'SAE 70W GL-4\' on paper — is a third, different spec that never crosses. There is no conventional transmission on this car. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Key Fob (Smart Key) Battery — 2026 Kia Niro EV (CR2032 — CARRIED From The Live 2019–2025 Layer)',
oemBrand: 'Kia spec', oemPart: 'CR2032 (one 3 V lithium cell) — CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)',
rows: [
{ brand: 'Kia spec', part: 'CR2032 (one 3 V lithium cell) — CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'CR2032 (one 3 V lithium cell) — CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Niro EV source read this run names the smart-key cell, so this spec is carried from the live 2019–2025 Kia Niro EV layer, where the Niro EV manuals of BOTH generations specify a single <b>CR2032</b> 3 V lithium cell — Gen2 manual: the smart key \'uses a 3 volt lithium battery\' and you \'Replace the smart key cover with a new battery. (CR2032)\' — replaced only with the same type, correct position. Kia USA\'s 2026 page does verify the car carries a Smart Key with push-button start, but not the cell. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2026, y1: 2026,
title: '12V Battery — 2026 Kia Niro EV (Maintenance-Free Calcium-Based — Group Size + Part Number HELD, As In The Live Layer; Carried Held Status)',
oemBrand: 'Kia spec', oemPart: '12V battery (group size + part number held) — CARRIED held status from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)',
rows: [
{ brand: 'Kia spec', part: '12V battery (group size + part number held) — CARRIED held status from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: '12V battery (group size + part number held) — CARRIED held status from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED, with the live layer\'s held status carried honestly — <b>no BCI group size or Kia part number is printed for this car, in the live layer or here</b>. What the Niro EV manuals verify in both generations, carried from the live layer: the 12V battery is a <b>maintenance-free, calcium-based battery</b>, and the Gen2 manual\'s battery-capacity-label page explains the label fields without printing values. The 12V battery runs the locks, lights and the systems that wake the EV system, so a flat 12V battery disables the car even with a full traction battery. <b>Rejected, as in the live layer:</b> the \'CMF60L-BCI / 60 Ah / 550 CCA\' figures circulating online trace to an EXAMPLE label illustration in a non-US edition — not a verified US spec. Match the label on the battery already in the car. This is the 12V auxiliary battery, not the 64.8 kWh traction battery verified for 2026 in engine-specs. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Cabin Air Filter (Climate Control Air Filter) — 2026 Kia Niro EV (Part Number HELD, As In The Live Layer; Procedure + Gen2 Interval CARRIED)',
oemBrand: 'Kia spec', oemPart: 'Climate control air filter (part number held) — CARRIED held status from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)',
rows: [
{ brand: 'Kia spec', part: 'Climate control air filter (part number held) — CARRIED held status from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Climate control air filter (part number held) — CARRIED held status from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED, with the live layer\'s held status carried honestly — <b>no cabin filter part number is printed for this car, in the live layer or here; no Kia primary source read this run publishes one, and no number is borrowed from the hybrid Niro (its 97133-N9000 belongs to the separate \'Niro\' picker model)</b>. Carried from the live layer\'s Niro EV manual records: the full glove-box replacement procedure in both generations, and the Gen2 (US) interval — <b>inspect every 12 months, replace every 24 months</b>, sooner in dusty or heavy-traffic areas. There is no engine air filter on this car (no combustion engine). Grey rows.'
},
{
partId: 'wiper-blades', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Wiper Blades — 2026 Kia Niro EV (Front + Rear — Sizes + Part Numbers HELD, As In The Live Layer; Carried Held Status)',
oemBrand: 'Kia spec', oemPart: 'Wiper blades (sizes + part numbers held) — CARRIED held status from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)',
rows: [
{ brand: 'Kia spec', part: 'Wiper blades (sizes + part numbers held) — CARRIED held status from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Wiper blades (sizes + part numbers held) — CARRIED held status from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED, with the live layer\'s held status carried honestly — <b>neither blade lengths nor part numbers are printed for this car, in the live layer or here</b>. Kia USA\'s 2026 specs page verifies the equipment only: auto rain-sensing windshield wipers and a rear window washer/wiper. Carried from the live layer\'s Niro EV manual records: front AND rear wiper inspection/replacement procedures in both generations, and the caution that \'The use of a non-specified wiper blade could result in wiper malfunction and failure\'. No Kia source retrieved publishes the blade lengths, so aftermarket-consensus sizes are NOT printed as fact — measure the blades coming off the car before ordering. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Kia', model: 'Niro EV', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Lug Nuts / Wheel Torque — 2026 Kia Niro EV (79–94 lbf·ft / 107–127 N·m — CARRIED From The Live 2019–2025 Layer)',
oemBrand: 'Kia spec', oemPart: 'Wheel lug nut torque 79–94 lbf·ft (107–127 N·m) — CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)',
rows: [
{ brand: 'Kia spec', part: 'Wheel lug nut torque 79–94 lbf·ft (107–127 N·m) — CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'Wheel lug nut torque 79–94 lbf·ft (107–127 N·m) — CARRIED from the live 2019–2025 Kia Niro EV layer (Niro EV manual records as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Niro EV manual was read this run, so this figure is carried from the live 2019–2025 Kia Niro EV layer, where the Niro EV manuals\' Tires and wheels tables give <b>wheel lug nut torque 79–94 lbf·ft (11–13 kgf·m, 107–127 N·m)</b> for Gen1 and Gen2 alike, and the Gen2 flat-tire section repeats it. The Gen2 manual also states the vehicle has metric threads on the wheel studs and nuts, but neither generation publishes a thread pitch or socket size, so neither is printed here. Tighten in a star pattern in stages up to the range, and re-check after a wheel change. Grey rows.'
}
], [3434,3435,3436,3437,3438,3439,3440,3441,3442,10817,10818,10819,10820,10821,10822,10823,10824,10825,10826,10827,10828,10829,10830,10831,10832,10833,10834,10835,10836,10837,10838,10839,10840,24152,24153,24154,24155,24156,24157,24158,24159,24160,24161]);
