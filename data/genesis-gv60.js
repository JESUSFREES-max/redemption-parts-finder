RPF_REGISTER("genesis|gv60", [
// Batch 245 entries — Genesis GV60 2023-2025 (JW EV, NEW picker model) x9 + Genesis G90 2017-2022 (HI, 3.3T/5.0, NEW picker model) x10 = 19 entries. Researched 2026-12-07. See batch245-research.md
// Existing coverage checked: NO GV60 or G90 entries existed (Genesis picker carried only G70/G80/GV70/GV80). GV70/GV80 numbers were NOT copied — every number below is verified FOR the GV60 or G90 itself.
// Picker note: 'GV60' and 'G90' must be added to the Genesis model list in MODELS when this batch merges.
// HELD, not built: GV60 — single US OEM cabin variant (family verified, variant not), coolant split capacities + genuine bottle number (00232-19113 BSC-2 is TSB-verified only for Kona EV/Ioniq Electric), 12V battery OEM 37110- number + BCI group, Performance AWD front pad 58101-CUA10, front-pad FMSI shape by trim. G90 — 5.0 oil filter 26320-3F500 (verified only for DH Genesis sedan), engine air filters (both engines), cabin single OEM number, spark plugs (both engines — OEM/cross/gap unverified), brake pad OEM numbers, battery OEM 37110- number. All logged in batch245-research.md.
{
partId: 'cabin-air-filter', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Cabin Air Filter — 2023–2025 Genesis GV60 (EV)',
oemBrand: 'Hyundai/Genesis (OEM)', oemPart: '97133-L1000',
rows: [
{ brand: 'Hyundai/Genesis (OEM)', part: '97133-L1000', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai/Genesis (OEM)', part: '97133-L1000', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Genesis <b>97133-L1000</b> — the FRAM/Purflux (Sogefi) catalog names the <b>Genesis GV60 (JW)</b> by name for its CF12820 filter and crosses it to OEM 97133-L1000 (the same family also lists 97133-L1100 / 97133-N9000 as variant/supersession numbers for this housing). <b>Honest note:</b> which variant a US car left the factory with was not dealer-verified in this pass — match the number on the old filter. Replace every <b>15,000 mi / 12 mo</b> per the GV60 manual schedule. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Coolant / Antifreeze — 2023–2025 Genesis GV60 (EV — two circuits, total capacity)',
oemBrand: 'Genesis spec', oemPart: 'Phosphate-based ethylene glycol (EV designated coolant)',
rows: [
{ brand: 'Genesis spec', part: 'Phosphate-based ethylene glycol coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Phosphate-based ethylene glycol coolant', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry from the GV60 owner manual: <b>phosphate-based ethylene glycol</b> coolant for aluminum radiator. TOTAL capacity: <b>2WD 19.09 qt / 18.07 L; AWD Standard 18.10 qt / 17.13 L; AWD Performance 18.17 qt / 17.20 L</b>. The car has <b>TWO reservoirs — standard and low-conductivity coolant</b> — and the manual warns to use only designated coolant for electric vehicles; the two circuits are not interchangeable with pink ICE Genesis coolant. <b>Held:</b> the manual gives no per-circuit split and no genuine bottle number was verified for the GV60 (Hyundai 00232-19113 BSC-2 is TSB-verified only for Kona EV / Ioniq Electric — not published here). First change 120,000 mi / 120 mo, then every 25,000 mi / 24 mo. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Brake Fluid — 2023–2025 Genesis GV60 (DOT-4 LV / Class-6)',
oemBrand: 'Genesis spec', oemPart: 'DOT-4 LV / ISO 4925 Class-6',
rows: [
{ brand: 'Genesis spec', part: 'DOT-4 LV brake fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'DOT-4 LV brake fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry from the GV60 owner manual: <b>SAE J1704 DOT-4 LV / FMVSS 116 DOT-4 / ISO 4925 Class-6</b> — a low-viscosity fluid; plain DOT 4 does not automatically meet it. Genesis schedules replacement every <b>60,000 mi / 48 mo</b>. Never DOT 5 silicone. No verified specific listing yet — grey rows.'
},
{
partId: 'reduction-gear-fluid', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Reduction Gear Fluid — 2023–2025 Genesis GV60 (HK ATF 65 SP4M-1)',
oemBrand: 'Genesis spec', oemPart: 'HK ATF 65 SP4M-1 (spec)',
rows: [
{ brand: 'Genesis spec', part: 'SP4M-1', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'SP4M-1', price: '—', where: 'eBay', nolisting: true }
],
companion: 'No transmission in the usual sense — each drive unit has a single-speed reduction gear, and the GV60 owner manual specifies <b>HK ATF 65 SP4M-1</b> for it. Capacities: <b>2WD rear 3.4–3.5 L; AWD front 3.2–3.3 L, rear 3.4–3.5 L</b>. Do NOT substitute ordinary gear oil or a generic ATF — the spec is SP4M-1 only. Normal use is inspect-only; severe-use replacement every 80,000 mi. No Genesis bottle part number was verified — none is published here. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Wiper Blades — 2023–2025 Genesis GV60 (26 in / 18 in)',
oemBrand: 'Genesis spec', oemPart: '26 in driver / 18 in passenger (blade numbers held)',
rows: [
{ brand: 'Genesis spec', part: '26 in (driver)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: '18 in (passenger)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Sizes from the Bosch wiper catalog data naming the GV60 2023–2025 (MicroEdge 40726 / Clear Advantage 26CA + 18CA): <b>driver 26 in, passenger 18 in</b>, hook fitment. There is <b>no rear wiper</b> on this car. Any quality 26 in + 18 in hook-fit pair matches the factory sizes. <b>Held:</b> the Genesis blade part numbers were not verified, so none is published. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2023, y1: 2025,
title: '12V Battery — 2023–2025 Genesis GV60 (AGM60L-DIN, 60 Ah / 640 CCA — label spec)',
oemBrand: 'Genesis spec', oemPart: 'AGM60L-DIN (12V AGM, 60 Ah, 640 CCA, RC 100)',
rows: [
{ brand: 'Genesis spec', part: 'AGM60L-DIN (60 Ah AGM)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'AGM60L-DIN (60 Ah AGM)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Label-spec entry — the GV60 owner manual\'s battery-label decode names the fitted battery <b>AGM60L-DIN: 12V AGM, 60 Ah, CCA 640 A, RC 100 min</b>, a DIN-case maintenance-free AGM (charge only with an AGM charger). <b>Rejected:</b> battery-service sites claiming 70–80 Ah / H6–H7 / 700–800 CCA for this car contradict the Genesis manual label. <b>Held:</b> no OEM 37110- number and no BCI group were verified — match the label on the battery already in the car. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Key Fob (Smart Key) Battery — 2023–2025 Genesis GV60 (CR2032)',
oemBrand: 'Genesis spec', oemPart: 'CR2032 (lithium)',
rows: [
{ brand: 'Genesis spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The GV60 smart key takes a single <b>CR2032</b> 3V lithium coin cell — confirmed by a Genesis dealer key-fob guide naming the GV60 by name and a GV60 (JW)-specific replacement guide. Replace only with the same type, + side up. No verified specific listing pinned yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Front Brake Pads — 2023–2025 Genesis GV60 (standard brakes)',
oemBrand: 'Hyundai/Genesis (OEM)', oemPart: '58101-CUA00',
rows: [
{ brand: 'Hyundai/Genesis (OEM)', part: '58101-CUA00', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai/Genesis (OEM)', part: '58101-CUA00', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front pad set <b>58101-CUA00</b> — Brembo\'s own catalog data for pad P 30 140 lists <b>GENESIS 58101-CUA00</b> among its OE numbers (CU is the GV60/JW application suffix). <b>Scope: standard brakes only.</b> The AWD Performance car\'s larger 4-piston front brakes take a different pad (candidate 58101-CUA10) that was NOT verified in this pass — confirm by VIN before ordering for a Performance car. <b>Honest note:</b> no Genesis dealer EPC page was fetched for this number, so a VIN check is the gold confirmation. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2023, y1: 2025,
title: 'Rear Brake Pads — 2023–2025 Genesis GV60',
oemBrand: 'Hyundai/Genesis (OEM)', oemPart: '58302-CUA71',
rows: [
{ brand: 'Hyundai/Genesis (OEM)', part: '58302-CUA71', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai/Genesis (OEM)', part: '58302-CUA71', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Rear pad set <b>58302-CUA71</b> — Brembo\'s catalog data for pad P 30 152 lists <b>GENESIS 58302-CUA71</b> among its OE numbers. Put the electric parking brake in service mode before pushing the rear pistons back. <b>Honest note:</b> verified by the manufacturer OE cross, one notch below a dealer EPC page — confirm by VIN. No verified specific listing yet — grey rows.'
},
// Batch 1128 entries — 2026 Genesis GV60 FIRST 2026 layer: 10 entries scoped 2026 ONLY (y0:2026, y1:2026), make 'Genesis', model 'GV60' (the EXACT live picker string — index.html picker line: 'Genesis': ['Electrified GV70', 'Electrified G80', 'G70', 'G80', 'G90', 'GV60', 'GV70', 'GV80']), motor: 'Electric' on every entry and NO engine field, following the live Genesis GV60 layer's conventions exactly. oemBrand is 'Genesis spec' on seven entries, 'Hyundai/Genesis (OEM)' on cabin-air-filter, front-brake-pads and rear-brake-pads, exactly as in the live layer for those partIds. No Genesis part number was verified FOR 2026 in any primary source read this run, so every figure the earlier layer holds is carried labelled or held, never dressed as 2026 verification.
// PARTID SET — THE LIVE GENESIS GV60 LAYER'S OWN SET, PLUS THE MOTOR-SPEC SLOT: cabin-air-filter, coolant-antifreeze, brake-fluid, reduction-gear-fluid, wiper-blades, car-battery-12v, key-fob-battery, front-brake-pads, rear-brake-pads — the nine partIds of the live Genesis GV60 layer (2023–2025) — PLUS engine-specs as the tenth, following the Batch 1094 / 1106 / 1110 / 1114 / 1118 precedent for the motor-spec slot a shallow live layer does not build standalone. ADAPTATIONS, stated plainly: the live GV60 layer has NO tire entry and NO lug-nuts entry at any year, so none is invented here even though EPA and Genesis USA print 2026 wheel diameters — a wheel diameter is not a tire size or a lug torque. The gas-car slots do not exist on this vehicle: no engine-oil, fuel, engine-air-filter or spark-plugs entry is built. All 10 partIds are verified present in the PARTS registry usage of the live catalog (the nine live partIds by definition; engine-specs per the Batch 1094/1106/1110/1114/1118 precedent).
// COVERAGE AUDIT FIRST-HAND THIS RUN: parsed scan of site/index.html found exactly 9 entries with make 'Genesis' and model 'GV60', all in the single-quote JS format: cabin-air-filter (y0:2023, y1:2025), coolant-antifreeze (2023-2025), brake-fluid (2023-2025), reduction-gear-fluid (2023-2025), wiper-blades (2023-2025), car-battery-12v (2023-2025), key-fob-battery (2023-2025), front-brake-pads (2023-2025), rear-brake-pads (2023-2025) — every one motor 'Electric', no engine field. Max year: 2025. ZERO entries cover 2026, so no partId+2026 scope below duplicates a live scope. The live layer has NO engine-specs entry, NO tire entry and NO lug-nuts entry for this model at any year. The 'GV70' (gas), 'Electrified GV70' and 'Electrified G80' are separate picker models with their own layers — fenced completely; their figures never appear below as this car's specs.
// SOURCES READ FIRST-HAND THIS RUN (primary only): (1) EPA FuelEconomy.gov, 2026 Genesis GV60 PowerSearch page, read in full: exactly 4 configurations, all Automatic (A1) on Electricity — GV60 RWD 110 MPGe combined (119 city / 101 hwy, 31 kWh/100 mi), 306 miles, $700/yr, MSRP $52,525; GV60 AWD (19 inch Wheels) 100 MPGe (107 / 93, 34 kWh/100 mi), 282 miles, $750, $56,025; GV60 AWD Advanced (20 inch Wheels) 96 MPGe (102 / 89, 35 kWh/100 mi), 267 miles, $800, $59,405; GV60 AWD Performance 90 MPGe (97 / 83, 37 kWh/100 mi), 252 miles, $850, $71,875. EPA span: 90-110 MPGe, 252-306 miles. (2) EPA FuelEconomy.gov individual/mobile vehicle pages, read in full: AWD Performance (id 49655) — 90 MPGe, 252 miles, $850, All-Wheel Drive, Small Sport Utility Vehicle 4WD, Electric Motor/Battery 160 kW PMSM, Time to Charge Battery 9 hrs at 240V; RWD (id 49652) — 110 MPGe, 306 miles, $700; AWD (19 inch) (id 49653) — 100 MPGe, 282 miles, $750. (3) Genesis USA official 2026 GV60 page (genesis.com / sweb.genesis.com), read in full: starting MSRP $52,525; 'An upgraded 84 kWh long-range battery and 800-volt architecture delivers an EPA-estimated range of up to 306 miles'; charge from 10% to 80% in as little as 18 minutes on a 350kW/800V DC Ultra-Fast Charger; 'available 429-horsepower AWD motor'; the page's structured trim data names the 2026 GV60 RWD as 'a 168kW rear electric motor delivering 225 horsepower and 258 lb-ft of torque', price 52525 USD; new 27-inch OLED screen; available 21-inch wheels. (4) Genesis Newsroom (newsroom.genesis.com, Fountain Valley, Calif., April 23, 2026), read in full: the 2026 GV60 'is built on Genesis' Electric Global Modular Platform (E-GMP), features an upgraded 84.0 kWh long-range battery paired with an advanced 800 volt architecture, delivering an EPA estimated range of up to 306 miles. It's equipped with a native North American Charging Standard (NACS) port... GV60 can charge from 10% to 80% in approximately 18 minutes using a 350 kW DC fast charger'; the 2026 car is a refresh — 'newly refined three-dimensional front grille and bumper and available updated alloy wheel designs in 20-inch and 21-inch sizes' and a new 27 inch OLED display. NO 2026 Genesis GV60 owner's manual was read this run, so NO service figure below is labelled 2026-manual-verified; manual-derived figures are CARRIED from this catalog's live Genesis GV60 layer and labelled carried, exactly as cited in the live entries. Dealer, magazine and aggregator pages were NOT used as verification.
// US LINEUP AS VERIFIED FOR 2026: EPA and Genesis USA agree on four configurations — RWD, AWD, AWD Advanced, AWD Performance — all Automatic (A1) on electricity, all on the upgraded 84.0 kWh battery per Genesis USA / Genesis Newsroom. THE 2026 CAR IS A REFRESH WITH A NEW BATTERY: the traction battery grows from the prior car's pack to 84.0 kWh and the styling is revised, so prior-year service figures are carried as the prior car's verified figures, NOT assumed unchanged — every carried entry below says confirm by VIN, and the coolant capacities in particular ride as carried context only.
// DISCLOSURE RULE: VERIFIED-2026 = 1 entry whose 2026 headline is read in a 2026 primary source above (engine-specs — EPA's 4-configuration 2026 certification plus Genesis USA's 2026 84 kWh / 800V / RWD 168 kW / 429 hp figures and the Genesis Newsroom E-GMP / NACS / refresh facts). CARRIED = 9 entries whose headline is carried from this catalog's live 2023–2025 Genesis GV60 layer (the GV60 owner manual / FRAM-Purflux / Brembo / Bosch catalog records exactly as cited in the live entries) and labelled CARRIED in title, oemPart and companion, NEVER as 2026 verification (cabin-air-filter, coolant-antifreeze, brake-fluid, reduction-gear-fluid, wiper-blades, car-battery-12v, key-fob-battery, front-brake-pads, rear-brake-pads). HELD = 0 whole entries. Held components inside verified/carried entries: the AWD and AWD Advanced combined horsepower/torque for 2026, any Performance Boost-mode output figure, the coolant per-circuit split and genuine bottle number, the reduction-gear bottle part number, the wiper blade part numbers, the 12V battery OEM 37110- number and BCI group, the cabin filter's factory variant (97133-L1100 / 97133-N9000 ambiguity), and the AWD Performance front pad number (candidate 58101-CUA10, unverified in the live layer too).
// KEY TRAPS: (a) PLATFORM SHARING IS NOT FITMENT — the GV60 sits on Hyundai Motor Group's E-GMP platform, shared with the Hyundai Ioniq 5 and the Kia EV6; that shared architecture, and even the shared 84 kWh battery class for 2026, does NOT make an Ioniq 5 or EV6 cabin filter, brake pad, coolant or 12V battery a GV60 part — no Ioniq 5 / EV6 figure is printed below as this car's. (b) THE GV70 IS A DIFFERENT CAR — the picker carries 'GV70' (gas) and 'Electrified GV70' as separate models; the Electrified GV70 is a converted gas-platform EV, not this dedicated-EV GV60, and no GV70 or Electrified GV70 service figure is borrowed here. (c) THE 2026 BATTERY IS NEW — 84.0 kWh replaces the prior pack, so prior-year range figures (the old car's EPA span) and any prior battery-capacity claim do NOT describe a 2026 car; EPA's 2026 span is 252 to 306 miles. (d) RANGE IS CONFIGURATION-SPECIFIC — RWD tops the span at 306 miles, the AWD Performance sits at the bottom at 252 miles; no single range belongs to a motor. (e) PERFORMANCE FRONT BRAKES DIFFER — the live layer scopes its verified front pad to standard brakes only; the AWD Performance car's larger 4-piston front brakes take a different, still-unverified pad. (f) AVAILABLE 429 HP IS NOT EVERY AWD CAR — Genesis USA prints 429 hp as the AVAILABLE (Performance) figure; the RWD car is 225 hp, and no combined output for the standard AWD cars is printed by a primary source read this run, so none is headlined. (g) NO GAS PARTS EXIST — any engine-oil, spark-plug, engine-air-filter, fuel-system or multi-speed-transmission listing matched to a 2026 Genesis GV60 is a catalog error. Grey nolisting Amazon+eBay only, rows identical to oemBrand/oemPart, no urls/prices anywhere, hunts owed with dated value records before any live row.

{
partId: 'engine-specs', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Electric Motors / Drivetrain — 2026 Genesis GV60 (84.0 kWh Battery — Genesis USA; EPA 2026 Range 252–306 mi Across 4 Configurations — Verified For 2026 In Part; See Companion)',
oemBrand: 'Genesis spec', oemPart: 'EPA 2026: 4 configurations, all Auto (A1) Electricity, 90-110 MPGe, 252-306 mi; Genesis USA 2026: upgraded 84.0 kWh battery, 800V; RWD 168 kW rear motor, 225 hp / 258 lb-ft; AWD available up to 429 hp',
rows: [
{ brand: 'Genesis spec', part: 'EPA 2026: 4 configurations, all Auto (A1) Electricity, 90-110 MPGe, 252-306 mi; Genesis USA 2026: upgraded 84.0 kWh battery, 800V; RWD 168 kW rear motor, 225 hp / 258 lb-ft; AWD available up to 429 hp', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'EPA 2026: 4 configurations, all Auto (A1) Electricity, 90-110 MPGe, 252-306 mi; Genesis USA 2026: upgraded 84.0 kWh battery, 800V; RWD 168 kW rear motor, 225 hp / 258 lb-ft; AWD available up to 429 hp', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 in part from primary sources read first-hand this run. EPA FuelEconomy.gov certifies <b>exactly 4 configurations of the 2026 Genesis GV60, all Automatic (A1) on Electricity: RWD 110 MPGe / 306 mi, AWD (19 inch Wheels) 100 MPGe / 282 mi, AWD Advanced (20 inch Wheels) 96 MPGe / 267 mi, and AWD Performance 90 MPGe / 252 mi</b> — so the EPA-certified 2026 span is <b>252 to 306 miles and 90 to 110 MPGe combined (31 to 37 kWh/100 mi)</b>, and no single range belongs to a motor. Genesis USA\'s own 2026 GV60 page verifies the car itself: <b>an upgraded 84 kWh long-range battery and 800-volt architecture, EPA-estimated range of up to 306 miles, charging from 10% to 80% in as little as 18 minutes on a 350kW/800V DC Ultra-Fast Charger, and an available 429-horsepower AWD motor</b>; its trim data names the RWD car as <b>a 168 kW rear electric motor delivering 225 horsepower and 258 lb-ft of torque</b>, starting MSRP $52,525. Genesis Newsroom (April 23, 2026) adds that the 2026 GV60 <b>is built on Genesis\' Electric Global Modular Platform (E-GMP), features the upgraded 84.0 kWh battery with the 800 volt architecture, and is equipped with a native North American Charging Standard (NACS) port</b> — and that 2026 is a refresh, with a refined grille and bumper and updated wheel designs. EPA\'s own AWD Performance vehicle page records <b>Electric Motor/Battery 160 kW PMSM and a 9 hrs at 240V charge time</b> for that configuration. <b>The battery is new for 2026:</b> the 84.0 kWh pack replaces the prior car\'s smaller pack, so no prior-year range or battery figure describes this car. <b>Held:</b> the standard AWD and AWD Advanced combined horsepower/torque for 2026 and any Performance Boost-mode output — no primary source read this run prints them for 2026, so secondary-source figures are NOT headlined. There is no engine of any kind on this vehicle. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Genesis GV60 (97133-L1000 — CARRIED From The Live 2023–2025 Layer; Factory Variant Held)',
oemBrand: 'Hyundai/Genesis (OEM)', oemPart: '97133-L1000 — CARRIED from the live 2023–2025 Genesis GV60 layer (FRAM/Purflux catalog record as cited there)',
rows: [
{ brand: 'Hyundai/Genesis (OEM)', part: '97133-L1000 — CARRIED from the live 2023–2025 Genesis GV60 layer (FRAM/Purflux catalog record as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai/Genesis (OEM)', part: '97133-L1000 — CARRIED from the live 2023–2025 Genesis GV60 layer (FRAM/Purflux catalog record as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Genesis GV60 manual or catalog was read this run, and the 2026 car is a refresh, so this number is carried from the live 2023–2025 Genesis GV60 layer, where the FRAM/Purflux (Sogefi) catalog names the <b>Genesis GV60 (JW)</b> by name for its CF12820 filter and crosses it to OEM <b>97133-L1000</b>, and the GV60 manual schedule gives replacement every <b>15,000 mi / 12 mo</b>. <b>Held, as in the live layer:</b> the same family lists <b>97133-L1100 / 97133-N9000</b> as variant/supersession numbers for this housing, and which variant a US car left the factory with was not dealer-verified — match the number on the old filter and confirm by VIN before ordering. <b>Trap:</b> the Hyundai Ioniq 5 and Kia EV6 share this car\'s E-GMP platform, not its verified filter number — platform sharing is not fitment. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Genesis GV60 (EV Designated Coolant, Two Circuits — Spec + Capacities CARRIED From The Live 2023–2025 Layer; Bottle Number Held)',
oemBrand: 'Genesis spec', oemPart: 'Phosphate-based ethylene glycol (EV designated coolant) — CARRIED from the live 2023–2025 Genesis GV60 layer (GV60 owner manual record as cited there)',
rows: [
{ brand: 'Genesis spec', part: 'Phosphate-based ethylene glycol (EV designated coolant) — CARRIED from the live 2023–2025 Genesis GV60 layer (GV60 owner manual record as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Phosphate-based ethylene glycol (EV designated coolant) — CARRIED from the live 2023–2025 Genesis GV60 layer (GV60 owner manual record as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification, and carried with extra caution: the 2026 car\'s traction battery is NEW (84.0 kWh, per Genesis USA), so the capacities below are the PRIOR car\'s manual figures, carried as context only and NOT assumed unchanged for 2026. Carried context, labelled: the live 2023–2025 Genesis GV60 entry records the GV60 owner manual\'s spec — <b>phosphate-based ethylene glycol</b> coolant for the aluminum radiator — with TOTAL capacity <b>2WD 19.09 qt / 18.07 L; AWD Standard 18.10 qt / 17.13 L; AWD Performance 18.17 qt / 17.20 L</b>, <b>TWO reservoirs — standard and low-conductivity coolant</b> — and the warning to use only designated coolant for electric vehicles; the two circuits are not interchangeable with pink ICE Genesis coolant. First change 120,000 mi / 120 mo, then every 25,000 mi / 24 mo, per that manual. <b>Held, as in the live layer:</b> the per-circuit split and any genuine bottle number (Hyundai 00232-19113 BSC-2 is TSB-verified only for Kona EV / Ioniq Electric — a platform-relative, not this car — and is NOT published here). Confirm the 2026 specification and capacity against the 2026 car\'s own manual or a Genesis retailer before any fill. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Genesis GV60 (DOT-4 LV / ISO 4925 Class-6 — CARRIED From The Live 2023–2025 Layer)',
oemBrand: 'Genesis spec', oemPart: 'DOT-4 LV / ISO 4925 Class-6 — CARRIED from the live 2023–2025 Genesis GV60 layer (GV60 owner manual record as cited there)',
rows: [
{ brand: 'Genesis spec', part: 'DOT-4 LV / ISO 4925 Class-6 — CARRIED from the live 2023–2025 Genesis GV60 layer (GV60 owner manual record as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'DOT-4 LV / ISO 4925 Class-6 — CARRIED from the live 2023–2025 Genesis GV60 layer (GV60 owner manual record as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Genesis GV60 manual was read this run, so this spec is carried from the live 2023–2025 Genesis GV60 layer, where the GV60 owner manual specifies <b>SAE J1704 DOT-4 LV / FMVSS 116 DOT-4 / ISO 4925 Class-6</b> — a low-viscosity fluid; plain DOT 4 does not automatically meet it — with replacement scheduled every <b>60,000 mi / 48 mo</b>. Never DOT 5 silicone. Confirm against the 2026 car\'s reservoir cap or manual before buying. Grey rows.'
},
{
partId: 'reduction-gear-fluid', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Reduction Gear Fluid — 2026 Genesis GV60 (HK ATF 65 SP4M-1 — CARRIED From The Live 2023–2025 Layer; Bottle Number Held)',
oemBrand: 'Genesis spec', oemPart: 'HK ATF 65 SP4M-1 (spec) — CARRIED from the live 2023–2025 Genesis GV60 layer (GV60 owner manual record as cited there)',
rows: [
{ brand: 'Genesis spec', part: 'HK ATF 65 SP4M-1 (spec) — CARRIED from the live 2023–2025 Genesis GV60 layer (GV60 owner manual record as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'HK ATF 65 SP4M-1 (spec) — CARRIED from the live 2023–2025 Genesis GV60 layer (GV60 owner manual record as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Genesis GV60 manual was read this run, so this spec is carried from the live 2023–2025 Genesis GV60 layer, where the GV60 owner manual specifies <b>HK ATF 65 SP4M-1</b> for the single-speed reduction gear in each drive unit — there is no conventional transmission and no ATF in the usual sense on this car. Carried capacities: <b>2WD rear 3.4–3.5 L; AWD front 3.2–3.3 L, rear 3.4–3.5 L</b>. Normal use is inspect-only; severe-use replacement every 80,000 mi. Do NOT substitute ordinary gear oil or a generic ATF — the spec is SP4M-1 only. <b>Held, as in the live layer:</b> no Genesis bottle part number was verified, so none is printed. <b>Trap:</b> the Hyundai Ioniq 5 / Kia EV6 reduction-gear specs are platform relatives\' figures, not this car\'s — they are not borrowed here. Grey rows.'
},
{
partId: 'wiper-blades', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Wiper Blades — 2026 Genesis GV60 (26 in Driver / 18 in Passenger — CARRIED From The Live 2023–2025 Layer; Blade Numbers Held)',
oemBrand: 'Genesis spec', oemPart: '26 in driver / 18 in passenger (blade numbers held) — CARRIED from the live 2023–2025 Genesis GV60 layer (Bosch catalog record as cited there)',
rows: [
{ brand: 'Genesis spec', part: '26 in driver / 18 in passenger (blade numbers held) — CARRIED from the live 2023–2025 Genesis GV60 layer (Bosch catalog record as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: '26 in driver / 18 in passenger (blade numbers held) — CARRIED from the live 2023–2025 Genesis GV60 layer (Bosch catalog record as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Genesis GV60 source read this run prints blade sizes, and the 2026 car is a styling refresh, so these sizes are carried from the live 2023–2025 Genesis GV60 layer, where Bosch wiper catalog data naming the GV60 gives <b>driver 26 in, passenger 18 in</b>, hook fitment, and <b>no rear wiper</b> on this car. <b>Held, as in the live layer:</b> the Genesis blade part numbers were not verified, so none is published. Measure the blades coming off the car before ordering. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2026, y1: 2026,
title: '12V Battery — 2026 Genesis GV60 (AGM60L-DIN, 60 Ah / 640 CCA — CARRIED From The Live 2023–2025 Layer Label Spec; OEM Number Held)',
oemBrand: 'Genesis spec', oemPart: 'AGM60L-DIN (12V AGM, 60 Ah, 640 CCA, RC 100) — CARRIED from the live 2023–2025 Genesis GV60 layer (GV60 owner manual label record as cited there)',
rows: [
{ brand: 'Genesis spec', part: 'AGM60L-DIN (12V AGM, 60 Ah, 640 CCA, RC 100) — CARRIED from the live 2023–2025 Genesis GV60 layer (GV60 owner manual label record as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'AGM60L-DIN (12V AGM, 60 Ah, 640 CCA, RC 100) — CARRIED from the live 2023–2025 Genesis GV60 layer (GV60 owner manual label record as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Genesis GV60 manual was read this run, so this label spec is carried from the live 2023–2025 Genesis GV60 layer, where the GV60 owner manual\'s battery-label decode names the fitted battery <b>AGM60L-DIN: 12V AGM, 60 Ah, CCA 640 A, RC 100 min</b>, a DIN-case maintenance-free AGM (charge only with an AGM charger). <b>Rejected, as in the live layer:</b> battery-service sites claiming 70–80 Ah / H6–H7 / 700–800 CCA for this car contradict the Genesis manual label. <b>Held:</b> no OEM 37110- number and no BCI group were verified — match the label on the battery already in the car. This is the 12V auxiliary battery, not the 84.0 kWh traction battery verified for 2026 in engine-specs. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Key Fob (Smart Key) Battery — 2026 Genesis GV60 (CR2032 — CARRIED From The Live 2023–2025 Layer)',
oemBrand: 'Genesis spec', oemPart: 'CR2032 (lithium) — CARRIED from the live 2023–2025 Genesis GV60 layer (Genesis dealer key-fob guide record as cited there)',
rows: [
{ brand: 'Genesis spec', part: 'CR2032 (lithium) — CARRIED from the live 2023–2025 Genesis GV60 layer (Genesis dealer key-fob guide record as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'CR2032 (lithium) — CARRIED from the live 2023–2025 Genesis GV60 layer (Genesis dealer key-fob guide record as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Genesis GV60 source read this run names the smart-key cell, so this spec is carried from the live 2023–2025 Genesis GV60 layer, where a Genesis dealer key-fob guide naming the GV60 by name and a GV60 (JW)-specific replacement guide confirm a single <b>CR2032</b> 3V lithium coin cell, replaced only with the same type, + side up. Grey rows.'
},
{
partId: 'front-brake-pads', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 Genesis GV60 (58101-CUA00, Standard Brakes Only — CARRIED From The Live 2023–2025 Layer; Performance Pad Held)',
oemBrand: 'Hyundai/Genesis (OEM)', oemPart: '58101-CUA00 — CARRIED from the live 2023–2025 Genesis GV60 layer (Brembo catalog record as cited there)',
rows: [
{ brand: 'Hyundai/Genesis (OEM)', part: '58101-CUA00 — CARRIED from the live 2023–2025 Genesis GV60 layer (Brembo catalog record as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai/Genesis (OEM)', part: '58101-CUA00 — CARRIED from the live 2023–2025 Genesis GV60 layer (Brembo catalog record as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification, and carried with a refresh caution: the 2026 car\'s styling is revised, and no 2026 brake source was read this run. Carried from the live 2023–2025 Genesis GV60 layer, where Brembo\'s own catalog data for pad P 30 140 lists <b>GENESIS 58101-CUA00</b> among its OE numbers (CU is the GV60/JW application suffix). <b>Scope: standard brakes only.</b> The AWD Performance car\'s larger 4-piston front brakes take a different pad (candidate 58101-CUA10) that was NOT verified in the live layer and is NOT verified here — confirm by VIN before ordering for any car, and always for a Performance car. <b>Honest note, as in the live layer:</b> no Genesis dealer EPC page was fetched for this number, so a VIN check is the gold confirmation. Grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Genesis', model: 'GV60', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 Genesis GV60 (58302-CUA71 — CARRIED From The Live 2023–2025 Layer)',
oemBrand: 'Hyundai/Genesis (OEM)', oemPart: '58302-CUA71 — CARRIED from the live 2023–2025 Genesis GV60 layer (Brembo catalog record as cited there)',
rows: [
{ brand: 'Hyundai/Genesis (OEM)', part: '58302-CUA71 — CARRIED from the live 2023–2025 Genesis GV60 layer (Brembo catalog record as cited there)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai/Genesis (OEM)', part: '58302-CUA71 — CARRIED from the live 2023–2025 Genesis GV60 layer (Brembo catalog record as cited there)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Genesis GV60 brake source was read this run, so this number is carried from the live 2023–2025 Genesis GV60 layer, where Brembo\'s catalog data for pad P 30 152 lists <b>GENESIS 58302-CUA71</b> among its OE numbers. Put the electric parking brake in service mode before pushing the rear pistons back. <b>Honest note, as in the live layer:</b> verified by the manufacturer OE cross, one notch below a dealer EPC page — confirm by VIN. Grey rows.'
}
], [2420,2421,2422,2423,2424,2425,2426,2427,2428,24032,24033,24034,24035,24036,24037,24038,24039,24040,24041]);
