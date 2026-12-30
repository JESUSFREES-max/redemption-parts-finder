RPF_REGISTER("honda|prologue", [
// Batch 246 entries — Honda Prologue 2024–2025 (NEW picker model, EV) x9 + Acura ZDX 2024 (NEW picker model, EV) x9. Researched 2026-12-07. See batch246-research.md
// Both cars are GM Ultium-platform EVs built by GM for Honda/Acura. Every spec below comes from the Honda/Acura owner manual or an official Honda/Acura source, or a manufacturer catalog (FRAM/TRICO) naming the exact car. NO Chevy Blazer EV / Lyriq number was carried over on platform logic alone.
// HELD, not built (see research file): front/rear brake pads and rotors for both cars (no Honda/Acura or brake-maker catalog number verified; ZDX Type S Brembo rotor diameter conflicts 15.3 vs 15.6 in between sources); Honda/Acura OEM cabin-filter part number (the panel is GM-sourced — the FRAM/WIX application numbers below are what verify); 12V battery group size and CCA (manuals say AGM + "refer to the label on the battery" only; secondary claims conflict — H5 vs H6/H7 on the Prologue, H7/760 CCA on the ZDX — none published); A/C refrigerant type and charge (both manuals defer to the underhood label — R-1234yf is NOT stated in either Honda/Acura manual and is not published); coolant capacity (both manuals say "See your dealer"); TPMS sensor OEM number (Honda 42753- numbers unverified for these cars); rear wiper blade sizes; electric-drive-unit fluid capacity.
{
partId: 'cabin-air-filter', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2025,
title: 'Cabin Air Filter — 2024–2025 Honda Prologue (FRAM CF11966)',
oemBrand: 'FRAM', oemPart: 'CF11966 (Fresh Breeze)',
rows: [
{ brand: 'FRAM', part: 'CF11966', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FRAM', part: 'CF11966', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Passenger compartment air filter — <b>FRAM CF11966</b>: FRAM fitment data names the <b>Honda Prologue 2024–2026</b> for this panel (crosses: <b>WIX 24211 / WP10192</b>, NAPA 24211). The Honda owner manual schedules replacement every <b>22,500 mi / 24 months</b>. <b>Traps:</b> this is a GM-built car — the classic Honda cabin number <b>80292-SDA-407</b> (Accord/Civic/CR-V) does NOT fit, and no Honda 80292- number was verified for the Prologue, so none is published; the panel is the GM-sourced Ultium filter, verified here by the filter makers\' own applications. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2025,
title: 'Coolant / Antifreeze — 2024–2025 Honda Prologue (Long Life Coolant – Type PZ)',
oemBrand: 'Honda spec', oemPart: 'Long Life Anti-Freeze Coolant – Type PZ',
rows: [
{ brand: 'Honda spec', part: 'Long Life Anti-Freeze Coolant – Type PZ', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Long Life Anti-Freeze Coolant – Type PZ', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2024 Prologue owner manual\'s Recommended Fluids table (p.292) specifies <b>Long Life Anti-Freeze Coolant – Type PZ</b> for the vehicle coolant circuits. Drain and fill every <b>150,000 mi or 5 years</b>; the manual lists total capacity only as "See your dealer," so no capacity is published. <b>PLATFORM TRAP:</b> GM calls its Ultium coolant DEX-COOL, but the Honda manual never uses that name for this car — buy to the Honda <b>Type PZ</b> spec on the bottle, not a generic DEX-COOL claim. Coolant service on this car is dealer-level work (multiple circuits, vacuum fill). No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2025,
title: 'Brake Fluid — 2024–2025 Honda Prologue (Brake Fluid – Type PZ / DOT 4)',
oemBrand: 'Honda spec', oemPart: 'Brake Fluid – Type PZ (DOT 4)',
rows: [
{ brand: 'Honda spec', part: 'Brake Fluid – Type PZ', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'DOT 4 hydraulic brake fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the owner manual\'s Recommended Fluids table specifies <b>Brake Fluid – Type PZ</b>, and the Brake Fluid section (p.240) states what to add: <b>only manufacturer approved DOT 4 Hydraulic Brake Fluid</b> from a clean, sealed container. Replace every <b>5 years</b> regardless of mileage. <b>Trap:</b> most gas Hondas run DOT 3 Honda fluid — this GM-built EV specifies DOT 4; do not top it with the DOT 3 bottle from a Civic job. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2025,
title: 'Electric Drive Unit Fluid — 2024–2025 Honda Prologue (BEVF – Type PZ)',
oemBrand: 'Honda spec', oemPart: 'BEVF – Type PZ',
rows: [
{ brand: 'Honda spec', part: 'BEVF – Type PZ', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'BEVF – Type PZ', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — there is no automatic transmission and no ATF: the owner manual\'s Recommended Fluids table specifies <b>BEVF – Type PZ</b> for the electric drive unit(s). <b>No change interval under normal service</b>; change every <b>45,000 mi under severe service only</b> (heavy city traffic in hot weather, mountainous terrain, frequent towing, taxi/police/delivery use). Capacity is not published in the manual, so none is shown. <b>Trap:</b> never substitute ATF, CVT fluid, or a GM DEXRON product on platform logic — the Honda spec name is BEVF – Type PZ. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2025,
title: '12V Battery — 2024–2025 Honda Prologue (AGM — group size held)',
oemBrand: 'Honda spec', oemPart: 'AGM 12-volt (group size held — match the label)',
rows: [
{ brand: 'Honda spec', part: 'AGM 12V battery', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'AGM 12V battery', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Type-only entry — the owner manual (p.241) states the Prologue has an <b>Absorbent Glass Mat (AGM) 12-volt battery</b>, maintenance free, and directs you to the <b>replacement number on the original battery label</b>; fitting a standard flooded battery shortens its life, and chargers should use the AGM setting (14.8 V limit). <b>Held:</b> the manual publishes no BCI group or CCA, and secondary fitment claims conflict (H5/Group 47 vs H6/H7), so no group size is published — match the group and rating printed on the battery in the car. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2025,
title: 'Key Fob (Remote Key) Battery — 2024–2025 Honda Prologue (CR2450)',
oemBrand: 'Honda spec', oemPart: 'CR2450 (lithium)',
rows: [
{ brand: 'Honda spec', part: 'CR2450', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'CR2450', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The owner manual\'s remote-key battery procedure states: "Replace with a <b>CR2450 Lithium</b> or equivalent battery," positive side facing up, under the sealed battery cover. <b>Trap:</b> nearly every other Honda fob takes a CR2032 — this GM-built car\'s fob does NOT; generic "Honda fob = CR2032" charts (and at least one Prologue spec aggregator) get this car wrong. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2025,
title: 'Wiper Blades — 2024–2025 Honda Prologue (26 in / 20 in)',
oemBrand: 'Honda spec', oemPart: '26 in driver / 20 in passenger (blade numbers held)',
rows: [
{ brand: 'Honda spec', part: '26 in (driver)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: '20 in (passenger)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Sizes: <b>driver 26 in, passenger 20 in</b>. TRICO\'s own fitment data lists its 20 in blades (e.g. 25-200, 56-200, 90-200) for the <b>Prologue 2024–2026</b> passenger side, and Prologue-specific front sets are cataloged 26 in + 20 in, top-lock fitment. The car also has a rear wiper — its size was not verified, so none is published. <b>Held:</b> no Honda blade part number was verified, so none is shown. The manual defers blade type to the dealer. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2025,
title: 'Tires — 2024–2025 Honda Prologue (255/60R19 or 275/45R21)',
oemBrand: 'Honda spec', oemPart: '255/60R19 109H / 275/45R21 107H',
rows: [
{ brand: 'Honda spec', part: '255/60R19 109H', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: '275/45R21 107H', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Factory sizes from Honda\'s official 2024 Prologue specification sheet: <b>255/60R19 109H</b> on 19 x 8.5 wheels (EX / EX-L) and <b>275/45R21 107H</b> on 21 x 9.5 wheels (Touring / Elite; self-sealing on the top trim). There is <b>no spare</b> — the car carries a tire repair kit. Rotate every <b>7,500 mi</b> per the owner manual schedule, and always confirm the size on the driver-door placard before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2025,
title: 'Lug Nuts / Wheel Nut Torque — 2024–2025 Honda Prologue (140 lbf·ft)',
oemBrand: 'Honda spec', oemPart: 'Wheel nut torque 140 lbf·ft (190 N·m) — nut part number held',
rows: [
{ brand: 'Honda spec', part: 'Wheel nuts (torque 140 lbf·ft)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Wheel nuts (torque 140 lbf·ft)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Torque entry — the owner manual\'s Technical Data (p.295) specifies <b>wheel nut torque 140 lbf·ft (190 N·m)</b> — far above the 80 lbf·ft of a gas Honda, so do not torque this car from Honda habit. <b>Held:</b> the wheel-nut part number and thread size were not verified from a Honda source, so no nut is specified here — match the nuts on the car. No verified specific listing yet — grey rows.'
},
// Batch 670: Honda Prologue depth — built 2026-12-10.
{
partId: 'liftgate-support-strut', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2024,
title: 'Hood / Body Lift Gas Struts — 2024 Honda Prologue (100,000 Miles or 10 Years)',
oemBrand: 'Honda spec', oemPart: 'Hood and/or body lift support gas struts, every 161,000 km (100,000 mi) or 10 years — numbers HELD',
rows: [
{ brand: 'Honda spec', part: 'Gas struts (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Gas struts (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 US manual Maintenance Schedule p.290: <b>every 161,000 km (100,000 mi), replace the hood and/or body lift support gas struts, or every 10 years, whichever comes first</b> (Gas Strut(s) p.245). <b>Trap:</b> this is a scheduled replacement, not wait-until-it-drops, and hood and liftgate/body struts are not assumed identical. Length, force and numbers not in owner book — HELD; no shared-platform GM strut borrowed. Grey rows.'
},
{
partId: 'chassis-lubrication', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2024,
title: 'Body Component Lubrication — 2024 Honda Prologue (Every 7,500 Miles)',
oemBrand: 'Honda spec', oemPart: 'Lubricate body components every 12,000 km (7,500 mi) — lubricant name HELD for 2024',
rows: [
{ brand: 'Honda spec', part: 'Body lubricant (Honda spec)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Body lubricant (Honda spec)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 manual p.290: at every <b>12,000 km (7,500 mi)</b> tire rotation, <b>lubricate body components</b> (Exterior Care p.280); the first rotation is the most important. This is hinges/latches/body hardware, <b>not</b> a chassis grease-zerk service and not suspension grease. The 2024 lubricant table was not cleanly read this run, so the product name is HELD rather than copied from 2025. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2024,
title: 'TPMS Sensors — 2024 Honda Prologue (Direct Sensors, DIC; Sealant Can Damage Them)',
oemBrand: 'Honda spec', oemPart: 'Direct TPMS wheel sensors — number, frequency and relearn detail HELD',
rows: [
{ brand: 'Honda spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 manual TPMS pages (p.261 area): a low-pressure condition lights the warning and <b>a message to check the pressure in a specific tire displays in the Driver Information Center</b> — direct sensors, not Honda indirect calibration used on many gas Hondas. <b>Trap:</b> non-approved tire sealant could damage the TPMS sensors and that damage is not warranty-covered; use only manufacturer-approved sealant. Pressures are on the Tire and Loading label (p.256), not printed as one psi figure here. Sensor number/frequency HELD; no GM sensor assumed. Grey rows.'
},
{
partId: 'tire-repair-kit', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2024,
title: 'Tire Sealant and Compressor Kit — 2024 Honda Prologue (If Equipped, Under Load Floor)',
oemBrand: 'Honda spec', oemPart: 'Manufacturer-approved sealant + compressor kit — sealant number/expiry HELD',
rows: [
{ brand: 'Honda spec', part: 'Sealant compressor kit', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Sealant compressor kit', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 manual pp.271-276: kit (if equipped) is under the liftgate load floor, strapped in; inflate to the <b>recommended pressure on the Tire and Loading Information label</b>, turning compressor off for an accurate gauge reading. <b>If recommended pressure cannot be reached after approximately 25 minutes, do not drive farther</b> — tire too severely damaged. Accessory adapters are on the compressor bottom. Approved sealant only (TPMS, see that entry). Number HELD. Grey rows.'
},
{
partId: 'spare-tire', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2024,
title: 'Spare Tire — 2024 Honda Prologue (None: No Spare, Tools, or Storage Place)',
oemBrand: 'Honda spec', oemPart: 'No spare tire, no tire changing equipment, no place to store a tire',
rows: [
{ brand: 'Honda spec', part: 'No spare to buy', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'No spare to buy', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 manual p.270, in Honda words: <b>the vehicle has no spare tire, no tire changing equipment, and no place to store a tire</b>. Self-sealing-tire cars (p.255) typically do not lose air from tread punctures, but a flat still means Roadside Assistance; other cars may have the sealant kit. <b>Trap:</b> a donut-spare listing for this car has no factory well, jack or lug wrench behind it, and load rating matters on a heavy EV. Grey rows.'
},
{
partId: 'wheel-rim', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2024,
title: 'Wheels — 2024 Honda Prologue (New Honda OE Only; Same Load, Diameter, Width, Offset)',
oemBrand: 'Honda spec', oemPart: '19/21-inch OE wheels by trim — bolt pattern, width, offset, numbers HELD',
rows: [
{ brand: 'Honda spec', part: 'OE wheel (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'OE wheel (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 manual Wheel Replacement p.269: each new wheel must have the <b>same load-carrying capacity, diameter, width and offset</b>, mounted the same way; replace wheels, bolts, nuts or TPMS sensors with <b>new Honda original equipment parts</b>, and Honda warns against used wheels of unknown history. Wrong wheels affect bearing life, brake cooling, calibration, headlamp aim and clearance. Tire sizes in book include 255/60R19 and 275/45R21 (p.270); wheel dimensions/pattern HELD — do not assume a Blazer EV wheel fits. Grey rows.'
},
{
partId: 'headlight-bulb', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2024,
title: 'Headlights and Bulbs — 2024 Honda Prologue (All Exterior Lamps LED, No Serviceable Bulbs)',
oemBrand: 'Honda spec', oemPart: 'LED lamp assemblies only — assembly numbers HELD',
rows: [
{ brand: 'Honda spec', part: 'LED assembly (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'LED assembly (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 manual Bulb Replacement / LED Lighting (Vehicle Care, p.246 mirror): <b>LED light sources for all exterior lamps; the lamp assemblies do not contain any serviceable light sources (e.g., incandescent bulbs)</b>. Headlamp aim is preset; crash damage is a dealer aim check. <b>Trap:</b> there is no H11/9005/turn-signal bulb chart to order from — a bulb listing for this car is wrong. Assembly numbers by side/trim HELD. Grey rows.'
},
{
partId: 'fuses-relays', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2024,
title: 'Fuses and Circuit Breakers — 2024 Honda Prologue (Underhood Block; Same Amps Only)',
oemBrand: 'Honda spec', oemPart: 'Fuses + circuit breakers, Honda original specifications — types by panel',
rows: [
{ brand: 'Honda spec', part: 'Fuses (match rating)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Fuses (match rating)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 manual Electrical System / Fuses and Circuit Breakers (pp.243-245 area): circuits are protected by fuses and circuit breakers; <b>do not exceed the specified amperage</b>, replace a bad fuse with <b>identical size and rating</b>, and fuses not meeting Honda original specifications are called dangerous. Underhood block cover releases by side/back clips. Orange high-voltage wiring is never a fuse-box job. Exact fuse types/positions by your panel table — HELD here. Grey rows.'
},
{
partId: 'battery-charger', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2024,
title: 'Charging — 2024 Honda Prologue (80% Daily, Avoid Below 20%, Plug In in Extremes)',
oemBrand: 'Honda spec', oemPart: 'AC + DC charging; 80% daily target — connector/cord numbers HELD for 2024',
rows: [
{ brand: 'Honda spec', part: 'Charge cord (Honda approved)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Charge cord (Honda approved)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 manual p.214: <b>charge to 80% for daily driving or mountainous terrain</b> (above 80% for long trips), <b>avoid allowing the battery to fall below 20%</b> if possible, keep 80% or less for steep terrain/towing to preserve regenerative braking, and <b>plug in below 0C (32F) and above 32C (90F)</b> to maximize battery life. Car cannot be driven plugged in. kW rates and adapter numbers from reviews were NOT adopted. Grey rows.'
},
{
partId: 'hybrid-battery-pack', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2024, y1: 2024,
title: 'High-Voltage Battery Storage — 2024 Honda Prologue (30% Long-Term, Key 10 ft Away)',
oemBrand: 'Honda spec', oemPart: 'HV battery — capacity/chemistry/numbers HELD to Honda service',
rows: [
{ brand: 'Honda spec', part: 'HV battery (dealer service)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'HV battery (dealer service)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 manual Vehicle Storage pp.242-243: best storage is <b>left plugged in</b> (12V maintained daily); long-term, <b>keep HV state of charge at 30%, attach an AGM/VRLA-compatible tender to the 12-volt battery, keep the remote key more than 3 m (10 ft) away</b>, and do not disconnect the 12V. If HV charge gets too low the car stops maintaining the 12V. Pack kWh/chemistry are not printed in pages read and are HELD rather than taken from press specs. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 Honda Prologue (Type and Amount on Underhood Label Only)',
oemBrand: 'Honda spec', oemPart: 'Refrigerant type/charge per underhood label — type, grams, oil HELD',
rows: [
{ brand: 'Honda spec', part: 'Refrigerant (read label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Refrigerant (read label)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 US manual Technical Data p.298: <b>for the air conditioning system refrigerant charge type and amount, see the refrigerant label under the hood</b>; cooling systems likewise say see your dealer. Climate service p.151: refrigerants must be reclaimed, never vented, and a salvage evaporator must never be reused. <b>Held:</b> no R-1234yf name, gram charge or compressor oil is printed in the owner book — none borrowed from GM platform-mates. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Washer Fluid — 2025 Honda Prologue (No Water-Repellent Coating; 3/4 Full When Very Cold)',
oemBrand: 'Honda spec', oemPart: 'Automotive washer fluid meeting regional freeze requirements — capacity HELD',
rows: [
{ brand: 'Honda spec', part: 'Washer fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Washer fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 manual p.240 and fluids table p.295 (<b>automotive windshield washer fluid that meets regional freeze protection requirements</b>): <b>do not use fluid with any water repellent coating</b> (blade chatter/skip), no engine coolant, do not dilute ready-to-use fluid, and <b>fill only three-quarters full when very cold</b> for freeze expansion. Reservoir capacity not printed in pages read — HELD. Grey rows.'
},
{
partId: 'radiator-cap', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Cooling System Pressure Caps — 2025 Honda Prologue (Tamper-Resistant, Dealer Service)',
oemBrand: 'Honda spec', oemPart: 'Tamper-resistant EV coolant surge-tank caps — pressure rating/numbers HELD',
rows: [
{ brand: 'Honda spec', part: 'Pressure cap (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Pressure cap (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 manual p.239: <b>electric vehicle cooling system pressure caps are tamper-resistant and must be fully installed on the coolant surge tanks at all times</b>; coolant only by a qualified technician, and unsecured caps can cause coolant loss and damage to vehicle/electrical systems. There are separate HV battery, power-electronics (SPIM/APM/charger) and cabin-heater loops (p.238) — <b>not one radiator cap</b> like a gas Honda. Rating/numbers HELD. Grey rows.'
},
{
partId: 'liftgate-support-strut', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Hood / Body Lift Gas Struts — 2025 Honda Prologue (100,000 Miles or 10 Years)',
oemBrand: 'Honda spec', oemPart: 'Hood and/or body lift support gas struts, 161,000 km (100,000 mi) or 10 years — numbers HELD',
rows: [
{ brand: 'Honda spec', part: 'Gas struts (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Gas struts (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 manual Maintenance Schedule p.293: <b>every 161,000 km (100,000 mi) replace the hood and/or body lift support gas struts, or every 10 years, whichever comes first</b>. Same interval read in the 2025 book itself, not carried from 2024. Hood vs body struts not assumed identical; force/length/numbers HELD. Grey rows.'
},
{
partId: 'chassis-lubrication', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Body Lubrication — 2025 Honda Prologue (Every 7,500 Miles; Superlube for Hinges/Locks)',
oemBrand: 'Honda spec', oemPart: 'Multi-Purpose Lubricant, Superlube (key locks, hood/liftgate hinges) — see dealer',
rows: [
{ brand: 'Honda spec', part: 'Superlube multi-purpose', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Superlube multi-purpose', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 manual schedule p.293 (lubricate body components with the 7,500-mile rotation) and fluids table p.295: <b>Key Lock Cylinders, Hood and Liftgate Hinges — Multi-Purpose Lubricant, Superlube. See your dealer.</b> That named product is the Honda-book answer; it is not chassis grease and there are no zerk fittings claimed. Part number HELD. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2025, y1: 2025,
title: 'TPMS Sensors — 2025 Honda Prologue (Auto Learn: Sit 20 Min, Drive 12+ mph)',
oemBrand: 'Honda spec', oemPart: 'Direct TPMS sensors, Auto Learn matching — number/frequency HELD',
rows: [
{ brand: 'Honda spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 manual p.267, TPMS Sensor Matching — Auto Learn: each sensor has a unique ID matched after rotation/replacement; <b>vehicle must be stationary for about 20 minutes before the system recalculates, then relearn takes up to 10 minutes driving at a minimum 20 km/h (12 mph)</b>, dash or pressure in DIC. <b>Trap:</b> no Honda TPMS calibration button routine from gas models, and no relearn tool assumed. Tire-fill alert interference: move about 1 m (3 ft) and retry. Sensor number/frequency HELD. Grey rows.'
},
{
partId: 'tire-repair-kit', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Tire Sealant and Compressor Kit — 2025 Honda Prologue (Drive 5 mi, 10 psi Drop = Stop)',
oemBrand: 'Honda spec', oemPart: 'Approved sealant + compressor — sealant number HELD',
rows: [
{ brand: 'Honda spec', part: 'Sealant compressor kit', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Sealant compressor kit', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 manual p.277: after sealing, <b>immediately drive 8 km (5 mi)</b> to distribute sealant, then recheck; <b>if pressure has fallen more than 68 kPa (10 psi) below recommended, stop driving</b>. Dealer repair/replacement <b>within 161 km (100 mi)</b>; if recommended pressure cannot be reached after approximately 25 minutes, do not drive farther. Obey the maximum-speed label from the canister (speed figure on label, not guessed here). Grey rows.'
},
{
partId: 'spare-tire', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Spare Tire — 2025 Honda Prologue (None, and Textile Traction Devices Only)',
oemBrand: 'Honda spec', oemPart: 'No spare/tools/storage; snow socks only on 255/60R19 or 275/45R21',
rows: [
{ brand: 'Honda spec', part: 'No spare to buy', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'No spare to buy', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 manual p.273: <b>no spare tire, no tire changing equipment, and no place to store a tire</b>, self-sealing tires p.257 where fitted. Same page traction trap: with 255/60R19 or 275/45R21, <b>only use textile traction devices, such as tire snow socks</b>, proper size, <b>drive axle only</b> — steel chains are not the book answer. Grey rows.'
},
{
partId: 'wheel-rim', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Wheels — 2025 Honda Prologue (New Honda OE; Loose Nuts = Wheel, Bolts and Nuts)',
oemBrand: 'Honda spec', oemPart: 'OE wheels same load/diameter/width/offset — dimensions/numbers HELD',
rows: [
{ brand: 'Honda spec', part: 'OE wheel (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'OE wheel (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 manual pp.272-273: replace any bent, cracked, badly rusted/corroded or air-leaking wheel; <b>if wheel nuts keep coming loose, the wheel, wheel bolts, and wheel nuts should be replaced</b> together. New Honda OE parts, used wheels warned against, some aluminum wheels can be repaired per dealer. Bolt pattern/offset/numbers HELD — platform-mate wheels not assumed. Grey rows.'
},
{
partId: 'headlight-bulb', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Headlights and Bulbs — 2025 Honda Prologue (All-LED Exterior, Assemblies Only)',
oemBrand: 'Honda spec', oemPart: 'LED assemblies, no serviceable bulbs — numbers HELD',
rows: [
{ brand: 'Honda spec', part: 'LED assembly (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'LED assembly (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 manual p.247: <b>LED light sources for all exterior lamps; lamp assemblies do not contain any serviceable light sources</b>. Rapid turn-signal flash may be a burned-out signal LED — dealer service, or check the instrument-panel fuse block (p.117). IntelliBeam/fog equipment varies, so assemblies are by VIN. No bulb numbers exist in this book. Grey rows.'
},
{
partId: 'fuses-relays', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Fuses — 2025 Honda Prologue (Underhood + Instrument Panel; Puller in Underhood Block)',
oemBrand: 'Honda spec', oemPart: 'Fuses/circuit breakers, identical rating — panel tables pp.250-255',
rows: [
{ brand: 'Honda spec', part: 'Fuses (match rating)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Fuses (match rating)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 manual pp.248-255: fuse puller lives in the <b>underhood compartment fuse block</b> (p.248); borrow only a same-amperage fuse from a non-essential feature in an emergency (p.249); <b>do not exceed specified amperage</b>. Instrument-panel table includes items like F35 Headlamp Left and F38 Diagnostic Link Connector/Wireless Charger/USB (p.255) — use your car table, equipment varies. Orange HV wiring is off limits. Grey rows.'
},
{
partId: 'battery-charger', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Charging — 2025 Honda Prologue (CCS1 DC, Portable Cord 120V 15A to 240V 40A)',
oemBrand: 'Honda spec', oemPart: 'CCS1 DC; portable cord min 120V/15A, max 240V/40A — kW/adapter numbers HELD',
rows: [
{ brand: 'Honda spec', part: 'CCS1 charge cord (approved)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'CCS1 charge cord (approved)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 manual pp.213, 216-222: <b>compatible with a Combined Charging System1 (CCS1) connector</b>, DC cable <b>less than 10m (33ft)</b> in length; portable charge cord circuit <b>minimum 120 volt – 15 amps, maximum 240 volt – 40 amps</b> (p.222); never charge from backup generating equipment, utility power only. 80% daily, plug in below 32F/above 90F (p.213); emergency manual DC release handle is under the hood (p.218). <b>Traps:</b> native port is CCS1 in the book — NACS adapter claims/numbers and kW rates from reviews NOT adopted. Grey rows.'
},
{
partId: 'hybrid-battery-pack', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2025, y1: 2025,
title: 'High-Voltage Battery Storage — 2025 Honda Prologue (30%, AGM Tender, Do Not Disconnect 12V)',
oemBrand: 'Honda spec', oemPart: 'HV battery dealer service — capacity/chemistry HELD',
rows: [
{ brand: 'Honda spec', part: 'HV battery (dealer service)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'HV battery (dealer service)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 manual pp.244-245: long-term storage at <b>30% HV charge, AGM/VRLA-compatible tender on the 12V, remote key more than 3 m (10 ft) away; do not disconnect the 12-volt battery during storage</b>. With a tender connected the car monitors the 12V daily without using HV energy. After extended storage the car may not operate until plugged in and charged. Pack specs/numbers HELD. Grey rows.'
},
// Batch 969: Honda Prologue 2026 first layer — built 2026-12-13.
{
partId: 'cabin-air-filter', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Honda Prologue (FRAM CF11966 — Carried from 2024–2025 Verification)',
oemBrand: 'FRAM', oemPart: 'CF11966 (Fresh Breeze)',
rows: [
{ brand: 'FRAM', part: 'CF11966 (Fresh Breeze)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'FRAM', part: 'CF11966 (Fresh Breeze)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Passenger compartment air filter — <b>FRAM CF11966</b>, <b>carried</b> from the verified 2024–2025 Prologue layer: FRAM fitment data names the <b>Honda Prologue 2024–2026</b> for this panel (crosses: <b>WIX 24211 / WP10192</b>, NAPA 24211), and the Honda owner manual schedules replacement every <b>22,500 mi / 24 months</b>. <b>Traps:</b> this is a GM-built car — the classic Honda cabin number <b>80292-SDA-407</b> (Accord/Civic/CR-V) does NOT fit, and no Honda 80292- number was verified for the Prologue in any year, so none is published; the panel is the GM-sourced Ultium filter, verified by the filter makers\' own applications, never by a GM sibling part number. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Honda Prologue (Long Life Coolant – Type PZ — Carried Spec)',
oemBrand: 'Honda spec', oemPart: 'Long Life Anti-Freeze Coolant – Type PZ',
rows: [
{ brand: 'Honda spec', part: 'Long Life Anti-Freeze Coolant – Type PZ', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Long Life Anti-Freeze Coolant – Type PZ', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b> from the verified 2024–2025 Prologue layer: the 2024 Prologue owner manual\'s Recommended Fluids table (p.292) specifies <b>Long Life Anti-Freeze Coolant – Type PZ</b> for the vehicle coolant circuits. Drain and fill every <b>150,000 mi or 5 years</b>; the manual lists total capacity only as \"See your dealer,\" so no capacity is published for 2026 either. <b>PLATFORM TRAP:</b> GM calls its Ultium coolant DEX-COOL, but the Honda manual never uses that name for this car — buy to the Honda <b>Type PZ</b> spec on the bottle, not a generic DEX-COOL claim, and never borrow a Blazer EV / Equinox EV / Lyriq capacity or bottle number. Coolant service is dealer-level work (multiple circuits, vacuum fill). Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Honda Prologue (Brake Fluid – Type PZ / DOT 4 — Carried Spec)',
oemBrand: 'Honda spec', oemPart: 'Brake Fluid – Type PZ (DOT 4)',
rows: [
{ brand: 'Honda spec', part: 'Brake Fluid – Type PZ (DOT 4)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Brake Fluid – Type PZ (DOT 4)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b> from the verified 2024–2025 Prologue layer: the owner manual\'s Recommended Fluids table specifies <b>Brake Fluid – Type PZ</b>, and the Brake Fluid section states to add <b>only manufacturer approved DOT 4 Hydraulic Brake Fluid</b> from a clean, sealed container. Replace every <b>5 years</b> regardless of mileage. <b>Trap:</b> most gas Hondas run DOT 3 Honda fluid — this GM-built EV specifies DOT 4; do not top it with the DOT 3 bottle from a Civic job. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Electric Drive Unit Fluid — 2026 Honda Prologue (BEVF – Type PZ — Carried Spec)',
oemBrand: 'Honda spec', oemPart: 'BEVF – Type PZ',
rows: [
{ brand: 'Honda spec', part: 'BEVF – Type PZ', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'BEVF – Type PZ', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b> from the verified 2024–2025 Prologue layer: there is no automatic transmission and no ATF — the owner manual\'s Recommended Fluids table specifies <b>BEVF – Type PZ</b> for the electric drive unit(s). <b>No change interval under normal service</b> in the live layer\'s reading; change every <b>45,000 mi under severe service only</b> (heavy city traffic in hot weather, mountainous terrain, frequent towing, taxi/police/delivery use). Capacity is not published in the manual, so none is shown. <b>Trap:</b> never substitute ATF, CVT fluid, or a GM DEXRON product on platform logic — GM sibling drive-unit fluid names and capacities (e.g. DEXRON ULV on a GM book) are NOT Prologue verification; the Honda spec name is BEVF – Type PZ. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: '12V Battery — 2026 Honda Prologue (AGM — Group Size Held, Carried Spec)',
oemBrand: 'Honda spec', oemPart: 'AGM 12-volt (group size held — match the label)',
rows: [
{ brand: 'Honda spec', part: 'AGM 12-volt (group size held — match the label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'AGM 12-volt (group size held — match the label)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Type entry, <b>carried</b> from the verified 2024–2025 Prologue layer: the owner manual states the Prologue has an <b>Absorbent Glass Mat (AGM) 12-volt battery</b>, maintenance free, and directs you to the <b>replacement number on the original battery label</b>; fitting a standard flooded battery shortens its life, and chargers should use the AGM setting (14.8 V limit). <b>Held:</b> the manual publishes no BCI group or CCA, and secondary fitment claims conflict (H5/Group 47 vs H6/H7), so no group size is published for 2026 either — match the group and rating printed on the battery in the car. <b>Trap:</b> a GM sibling\'s battery group is not verification for this Honda-badged car. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Key Fob (Remote Key) Battery — 2026 Honda Prologue (CR2450 — Carried)',
oemBrand: 'Honda spec', oemPart: 'CR2450 (lithium)',
rows: [
{ brand: 'Honda spec', part: 'CR2450 (lithium)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'CR2450 (lithium)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cell <b>carried</b> from the verified 2024–2025 Prologue layer: the owner manual\'s remote-key battery procedure states: \"Replace with a <b>CR2450 Lithium</b> or equivalent battery,\" positive side facing up, under the sealed battery cover. <b>Trap:</b> nearly every other Honda fob takes a CR2032 — this GM-built car\'s fob does NOT; generic \"Honda fob = CR2032\" charts get this car wrong. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'wiper-blades', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Wiper Blades — 2026 Honda Prologue (26 in / 20 in — Carried Sizes)',
oemBrand: 'Honda spec', oemPart: '26 in driver / 20 in passenger (blade numbers held)',
rows: [
{ brand: 'Honda spec', part: '26 in driver / 20 in passenger (blade numbers held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: '26 in driver / 20 in passenger (blade numbers held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Sizes <b>carried</b> from the verified 2024–2025 Prologue layer: <b>driver 26 in, passenger 20 in</b>. TRICO\'s own fitment data lists its 20 in blades for the <b>Prologue 2024–2026</b> passenger side, and Prologue-specific front sets are cataloged 26 in + 20 in, top-lock fitment. The car also has a rear wiper — its size was not verified in any year, so none is published (see wiper-blades-rear). <b>Held:</b> no Honda blade part number was verified, so none is shown. <b>Trap:</b> do not copy the Acura ZDX\'s 18 in passenger blade or any GM sibling size on platform logic. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Tires — 2026 Honda Prologue (255/60R19 or 275/45R21 — Carried)',
oemBrand: 'Honda spec', oemPart: '255/60R19 109H / 275/45R21 107H',
rows: [
{ brand: 'Honda spec', part: '255/60R19 109H / 275/45R21 107H', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: '255/60R19 109H / 275/45R21 107H', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Factory sizes <b>carried</b> from the verified 2024–2025 Prologue layer (Honda\'s official 2024 Prologue specification sheet): <b>255/60R19 109H</b> on 19 x 8.5 wheels and <b>275/45R21 107H</b> on 21 x 9.5 wheels (self-sealing on the top trim). The Honda Newsroom 2026 release read this run confirms 19-inch aluminum alloy wheels as standard for 2026, but no 2026 tire-size table was read first-hand, so sizes stay labelled carried. There is <b>no spare</b> — the car carries a tire repair kit. Rotate every <b>7,500 mi</b> per the owner manual schedule, and always confirm the size on the driver-door placard before ordering. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'lug-nuts', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Lug Nuts / Wheel Nut Torque — 2026 Honda Prologue (140 lbf·ft — Carried)',
oemBrand: 'Honda spec', oemPart: 'Wheel nut torque 140 lbf·ft (190 N·m) — nut part number held',
rows: [
{ brand: 'Honda spec', part: 'Wheel nut torque 140 lbf·ft (190 N·m) — nut part number held', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Wheel nut torque 140 lbf·ft (190 N·m) — nut part number held', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Torque entry, <b>carried</b> from the verified 2024–2025 Prologue layer: the owner manual\'s Technical Data specifies <b>wheel nut torque 140 lbf·ft (190 N·m)</b> — far above the 80 lbf·ft of a gas Honda, so do not torque this car from Honda habit. <b>Held:</b> the wheel-nut part number and thread size were not verified from a Honda source in any year, so no nut is specified here — match the nuts on the car. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'liftgate-support-strut', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Hood / Body Lift Gas Struts — 2026 Honda Prologue (100,000 Miles or 10 Years — Carried Interval)',
oemBrand: 'Honda spec', oemPart: 'Hood and/or body lift support gas struts, every 161,000 km (100,000 mi) or 10 years — numbers HELD',
rows: [
{ brand: 'Honda spec', part: 'Hood and/or body lift support gas struts, every 161,000 km (100,000 mi) or 10 years — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Hood and/or body lift support gas struts, every 161,000 km (100,000 mi) or 10 years — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Interval <b>carried</b> from the verified 2024–2025 Prologue layer (read in both the 2024 and 2025 US manuals): <b>every 161,000 km (100,000 mi), replace the hood and/or body lift support gas struts, or every 10 years, whichever comes first</b>. <b>Trap:</b> this is a scheduled replacement, not wait-until-it-drops, and hood and liftgate/body struts are not assumed identical. Length, force and part numbers were never in the owner book — HELD; no shared-platform GM strut number is borrowed. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'chassis-lubrication', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Body Lubrication — 2026 Honda Prologue (Every 7,500 Miles; Superlube — Carried)',
oemBrand: 'Honda spec', oemPart: 'Multi-Purpose Lubricant, Superlube (key locks, hood/liftgate hinges) — see dealer',
rows: [
{ brand: 'Honda spec', part: 'Multi-Purpose Lubricant, Superlube (key locks, hood/liftgate hinges) — see dealer', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Multi-Purpose Lubricant, Superlube (key locks, hood/liftgate hinges) — see dealer', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec <b>carried</b> from the verified 2024–2025 Prologue layer: at every <b>12,000 km (7,500 mi)</b> tire rotation, <b>lubricate body components</b>; the 2025 manual\'s fluids table names <b>Key Lock Cylinders, Hood and Liftgate Hinges — Multi-Purpose Lubricant, Superlube</b>. This is hinges/latches/body hardware, <b>not</b> a chassis grease-zerk service and not suspension grease. Part number HELD in every year. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'spare-tire', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Spare Tire — 2026 Honda Prologue (NONE: No Spare, Tools, or Storage Place — Carried)',
oemBrand: 'Honda spec', oemPart: 'No spare tire, no tire changing equipment, no place to store a tire',
rows: [
{ brand: 'Honda spec', part: 'No spare tire, no tire changing equipment, no place to store a tire', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'No spare tire, no tire changing equipment, no place to store a tire', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b> from the verified 2024–2025 Prologue layer, in Honda\'s own words: <b>the vehicle has no spare tire, no tire changing equipment, and no place to store a tire</b>. With 255/60R19 or 275/45R21 tires, <b>only textile traction devices, such as tire snow socks</b>, proper size, drive axle only — steel chains are not the book answer. <b>Trap:</b> a donut-spare listing for this car has no factory well, jack or lug wrench behind it, and load rating matters on a heavy EV. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Headlights and Bulbs — 2026 Honda Prologue (All Exterior Lamps LED, No Serviceable Bulbs — Carried)',
oemBrand: 'Honda spec', oemPart: 'LED lamp assemblies only — assembly numbers HELD',
rows: [
{ brand: 'Honda spec', part: 'LED lamp assemblies only — assembly numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'LED lamp assemblies only — assembly numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b> from the verified 2024–2025 Prologue layer: <b>LED light sources for all exterior lamps; the lamp assemblies do not contain any serviceable light sources (e.g., incandescent bulbs)</b>. Headlamp aim is preset; crash damage is a dealer aim check. <b>Trap:</b> there is no H11/9005/turn-signal bulb chart to order from — a bulb listing for this car is wrong. Assembly numbers by side/trim HELD in every year. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'battery-charger', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Charging — 2026 Honda Prologue (CCS1 DC, Portable Cord 120V 15A to 240V 40A — Carried; Portable Kit Standard for 2026)',
oemBrand: 'Honda spec', oemPart: 'CCS1 DC; portable cord min 120V/15A, max 240V/40A — kW/adapter numbers HELD',
rows: [
{ brand: 'Honda spec', part: 'CCS1 DC; portable cord min 120V/15A, max 240V/40A — kW/adapter numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'CCS1 DC; portable cord min 120V/15A, max 240V/40A — kW/adapter numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Charging facts <b>carried</b> from the verified 2025 Prologue layer: <b>compatible with a Combined Charging System 1 (CCS1) connector</b>; portable charge cord circuit <b>minimum 120 volt – 15 amps, maximum 240 volt – 40 amps</b>; charge to <b>80% for daily driving</b>, avoid below 20%, plug in below 32F / above 90F. <b>2026-verified (Honda Newsroom release read first-hand this run):</b> the previously optional <b>Portable Charging Kit is now standard equipment</b> for 2026, DC fast charging is <b>up to 150 kW</b> on an <b>85 kWh</b> pack (about 65 miles in 10 minutes; EPA range 308 mi 2WD / 294 mi AWD / 283 mi Elite), and Tesla Supercharger access is via the <b>Honda NACS-CCS adapter</b> — the native port in the owner book remains CCS1, and no adapter part number was verified, so none is printed. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'hybrid-battery-pack', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'High-Voltage Battery Storage — 2026 Honda Prologue (30% Long-Term, Key 10 ft Away — Carried)',
oemBrand: 'Honda spec', oemPart: 'HV battery — capacity/chemistry/numbers HELD to Honda service',
rows: [
{ brand: 'Honda spec', part: 'HV battery — capacity/chemistry/numbers HELD to Honda service', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'HV battery — capacity/chemistry/numbers HELD to Honda service', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Storage guidance <b>carried</b> from the verified 2024–2025 Prologue layer: best storage is <b>left plugged in</b>; long-term, <b>keep HV state of charge at 30%, attach an AGM/VRLA-compatible tender to the 12-volt battery, keep the remote key more than 3 m (10 ft) away</b>, and do not disconnect the 12V. The Honda Newsroom 2026 release read this run confirms the pack is an <b>85 kWh lithium-ion</b> unit for 2026 — that figure is 2026-verified as a release fact, but pack part numbers, chemistry detail and service parts stay HELD to Honda service in every year. High-voltage work is dealer-level only. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Washer Fluid — 2026 Honda Prologue (No Water-Repellent Coating; 3/4 Full When Very Cold — Carried)',
oemBrand: 'Honda spec', oemPart: 'Automotive washer fluid meeting regional freeze requirements — capacity HELD',
rows: [
{ brand: 'Honda spec', part: 'Automotive washer fluid meeting regional freeze requirements — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Automotive washer fluid meeting regional freeze requirements — capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec <b>carried</b> from the verified 2025 Prologue layer: <b>automotive windshield washer fluid that meets regional freeze protection requirements</b>; <b>do not use fluid with any water repellent coating</b> (blade chatter/skip), no engine coolant, do not dilute ready-to-use fluid, and <b>fill only three-quarters full when very cold</b> for freeze expansion. Reservoir capacity was not printed in the pages read in any year — HELD. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'fuses-relays', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Fuses and Circuit Breakers — 2026 Honda Prologue (Underhood + Instrument Panel — Carried)',
oemBrand: 'Honda spec', oemPart: 'Fuses + circuit breakers, Honda original specifications — types by panel',
rows: [
{ brand: 'Honda spec', part: 'Fuses + circuit breakers, Honda original specifications — types by panel', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Fuses + circuit breakers, Honda original specifications — types by panel', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec <b>carried</b> from the verified 2024–2025 Prologue layer: circuits are protected by fuses and circuit breakers; <b>do not exceed the specified amperage</b>, replace a bad fuse with <b>identical size and rating</b>, and the fuse puller lives in the <b>underhood compartment fuse block</b>. Fuses not meeting Honda original specifications are called dangerous in the book. Exact fuse types/positions come from YOUR car\'s panel table — HELD here. Orange high-voltage wiring is never a fuse-box job. Carried from the verified 2024–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'tpms-sensor', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'TPMS Sensors — 2026 Honda Prologue (Direct Sensors, Auto Learn — Number HELD, Carried)',
oemBrand: 'Honda spec', oemPart: 'Direct TPMS wheel sensors — number, frequency and relearn detail HELD',
rows: [
{ brand: 'Honda spec', part: 'Direct TPMS wheel sensors — number, frequency and relearn detail HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Direct TPMS wheel sensors — number, frequency and relearn detail HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held on the number, carried on the system:</b> the 2024–2025 layer verified a <b>direct</b> TPMS (a message names the specific tire in the Driver Information Center — not the indirect calibration of gas Hondas) with <b>Auto Learn</b> matching (stationary about 20 minutes, then up to 10 minutes driving at 12+ mph). <b>Trap:</b> non-approved tire sealant can damage the sensors and that damage is not warranty-covered. Sensor part number and frequency were never verified from a Honda source — HELD, and no GM 135xxxxx sensor number is borrowed on platform logic. Grey rows are placeholders only.'
},
{
partId: 'tire-repair-kit', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Tire Sealant and Compressor Kit — 2026 Honda Prologue (Under Load Floor — Number HELD, Carried)',
oemBrand: 'Honda spec', oemPart: 'Manufacturer-approved sealant + compressor kit — sealant number/expiry HELD',
rows: [
{ brand: 'Honda spec', part: 'Manufacturer-approved sealant + compressor kit — sealant number/expiry HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Manufacturer-approved sealant + compressor kit — sealant number/expiry HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held on the number, carried on the procedure:</b> the 2024–2025 layer verified the kit (if equipped) sits under the liftgate load floor; after sealing, <b>immediately drive 8 km (5 mi)</b>, recheck, and <b>if pressure has fallen more than 68 kPa (10 psi) below recommended, stop driving</b>; if recommended pressure cannot be reached after approximately 25 minutes, do not drive farther; dealer repair within 161 km (100 mi). Approved sealant only (see TPMS entry). Sealant part number and expiry were never verified — HELD. Note the 2026 Newsroom release makes a Portable Charging Kit standard — that is a charging kit, not this tire kit; do not conflate them. Grey rows are placeholders only.'
},
{
partId: 'wheel-rim', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Wheels / Rims — 2026 Honda Prologue (New Honda OE Only — Numbers HELD, Carried)',
oemBrand: 'Honda spec', oemPart: '19/21-inch OE wheels by trim — bolt pattern, width, offset, numbers HELD',
rows: [
{ brand: 'Honda spec', part: '19/21-inch OE wheels by trim — bolt pattern, width, offset, numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: '19/21-inch OE wheels by trim — bolt pattern, width, offset, numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held on the numbers, carried on the rule:</b> the 2024–2025 layer verified each new wheel must have the <b>same load-carrying capacity, diameter, width and offset</b>, mounted the same way, replaced with <b>new Honda original equipment parts</b> (used wheels warned against), and <b>if wheel nuts keep coming loose, the wheel, wheel bolts, and wheel nuts should be replaced</b> together. The 2026 Newsroom release confirms 19-inch aluminum alloy wheels standard for 2026. Bolt pattern, offset and wheel part numbers were never verified from a Honda source — HELD; do not assume a Blazer EV wheel fits. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 Honda Prologue (Type and Amount on Underhood Label Only — HELD, Carried)',
oemBrand: 'Honda spec', oemPart: 'Refrigerant type/charge per underhood label — type, grams, oil HELD',
rows: [
{ brand: 'Honda spec', part: 'Refrigerant type/charge per underhood label — type, grams, oil HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Refrigerant type/charge per underhood label — type, grams, oil HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the 2024–2025 layer verified the owner book prints <b>no refrigerant name, gram charge or compressor oil</b> — Technical Data defers to <b>the refrigerant label under the hood</b>, and refrigerants must be reclaimed, never vented. That position is carried to 2026 unchanged: <b>R-1234yf is NOT stated in the Honda manual and is not published here</b>, however confidently GM sibling books state it — a Blazer EV / Equinox EV / Lyriq charge figure is never Prologue verification. Read YOUR car\'s underhood label. Certified-technician A/C work. Grey rows are placeholders only.'
},
{
partId: 'radiator-cap', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Cooling System Pressure Caps — 2026 Honda Prologue (Tamper-Resistant, Dealer Service — HELD, Carried)',
oemBrand: 'Honda spec', oemPart: 'Tamper-resistant EV coolant surge-tank caps — pressure rating/numbers HELD',
rows: [
{ brand: 'Honda spec', part: 'Tamper-resistant EV coolant surge-tank caps — pressure rating/numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Tamper-resistant EV coolant surge-tank caps — pressure rating/numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held on the rating, carried on the rule:</b> the 2025 layer verified <b>electric vehicle cooling system pressure caps are tamper-resistant and must be fully installed on the coolant surge tanks at all times</b>; coolant only by a qualified technician. There are separate HV battery, power-electronics and cabin-heater loops — <b>not one radiator cap</b> like a gas Honda. Pressure rating and cap numbers were never verified — HELD. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Front brake pads (set, by VIN) — number HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Front brake pads (set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Front brake pads (set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Honda catalog or brake-maker (Brembo / Akebono / TRW) line pinning a front pad set number or FMSI shape to the Prologue was verified in any year. Regenerative braking does most of the slowing, so pads wear slowly — but wear is not a part number. Read the number off the old pads or confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Brake Pads (Electric Parking Brake) — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Rear brake pads (set, by VIN) — number HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Rear brake pads (set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Rear brake pads (set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Honda catalog or brake-maker line pinning a rear pad set number to the Prologue was verified in any year. The rear calipers integrate the electric parking brake — put the EPB in service mode before pushing pistons back. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Front brake rotor (each, by VIN) — number HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Front brake rotor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Front brake rotor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Honda catalog or rotor-maker line pinning a front rotor number, diameter or thickness to the US Prologue was verified in any year — secondary aggregator diameters for this car conflict and are not published. Measure the rotor coming off and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Rear brake rotor (each, by VIN) — number HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Rear brake rotor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Rear brake rotor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Honda catalog or rotor-maker line pinning a rear rotor number or thickness to the US Prologue was verified in any year. Confirm the EPB arrangement against the old rotor and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'ac-compressor', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'A/C Compressor (Electric, Heat-Pump System) — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'A/C compressor (each, by VIN) — number HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'A/C compressor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'A/C compressor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Honda catalog line pinning an A/C compressor number to the Prologue was verified in any year. System facts carried: an electric (high-voltage, not belt-driven) compressor on a system whose refrigerant type/charge live only on the underhood label (see ac-refrigerant). A belt-driven compressor from any gas Honda is categorically wrong. Certified-technician, high-voltage work. Grey rows are placeholders only.'
},
{
partId: 'ac-condenser', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'A/C Condenser — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'A/C condenser (each, by VIN) — number HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'A/C condenser (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'A/C condenser (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no condenser number naming the Prologue was verified in a primary source this run — this entry is new to the Prologue in this catalog. Condenser work opens the A/C system (see ac-refrigerant and ac-desiccant) — plan seals with the job, all by VIN. Grey rows are placeholders only.'
},
{
partId: 'ac-desiccant', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'A/C Desiccant (Replace Every 7 Years) — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'A/C desiccant (each, by VIN) — number HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'A/C desiccant (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'A/C desiccant (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no desiccant part number for the Prologue was verified in any year — this entry is new to the Prologue in this catalog. Carried schedule context: dealer mirrors of the Prologue owner-manual schedule read this run list desiccant replacement every 7 years, but no Honda primary line pinning a desiccant number was read first-hand, so the interval is stated as mirror-reported and the number stays HELD. Replace by VIN whenever the system is opened. Grey rows are placeholders only.'
},
{
partId: 'brake-booster', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Brake Booster — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Brake booster (each, by VIN) — number HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Brake booster (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Brake booster (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no booster number or booster type for the Prologue was verified in a primary source this run — this EV blends regenerative and friction braking, so the booster arrangement must come from Honda EPC/service data, never from a gas-Honda or GM-sibling analogue. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'brake-hose', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Brake Hoses — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Brake hoses (each, by corner/VIN) — numbers HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Brake hoses (each, by corner/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Brake hoses (each, by corner/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no brake hose number for any corner of the Prologue was verified in a primary source this run — this entry is new to the Prologue in this catalog. Order by corner and VIN, match each hose removed including banjo seals where fitted, and bleed with DOT 4 Type PZ fluid only (brake-fluid entry). Grey rows are placeholders only.'
},
{
partId: 'brake-master-cylinder', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Brake Master Cylinder — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Brake master cylinder (each, by VIN) — number HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Brake master cylinder (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Brake master cylinder (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no master cylinder number naming the Prologue was verified in a primary source this run — this entry is new to the Prologue in this catalog. Bleed and fill with DOT 4 Type PZ fluid only. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'brake-caliper', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Brake Calipers — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Brake caliper (each, by corner/VIN) — numbers HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Brake caliper (each, by corner/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Brake caliper (each, by corner/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Honda catalog or caliper-maker line pinning a front or rear caliper number to the Prologue was verified in any year — calipers are side-, axle- and bracket-specific and the rear units integrate the electric parking brake actuator. Confirm by VIN and side and compare the EPB connector against the old unit. Grey rows are placeholders only.'
},
{
partId: 'wheel-hub-assembly', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Wheel Bearings / Hubs — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Hub assembly (each, by corner/VIN) — numbers HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Hub assembly (each, by corner/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Hub assembly (each, by corner/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Honda catalog or bearing-maker (Timken / SKF / NSK) line pinning a hub/bearing number to the Prologue was verified in any year. This is a heavy EV — hub load ratings, ABS tone rings and stud patterns are model-specific, and a hub borrowed on Ultium platform resemblance (Blazer EV / Equinox EV / Lyriq) is unverified for this Honda-badged car. Wheel torque on refitting is 140 lbf·ft (lug-nuts entry). Confirm by VIN and axle. Grey rows are placeholders only.'
},
{
partId: 'cv-axle', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Drive Shafts / CV Axles (FWD Front / AWD Front + Rear) — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Drive shaft / CV axle (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Drive shaft / CV axle (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Drive shaft / CV axle (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Honda catalog line pinning a drive shaft / half-shaft number to the Prologue was verified in any year. Layout: single-motor cars drive the FRONT wheels only; dual-motor AWD cars add a rear motor and rear shafts — a rear CV axle order for a 2WD car is a part for hardware the car does not have. Shafts are side- and drivetrain-specific and mate to the BEVF – Type PZ drive units. Confirm by VIN, drivetrain and side. Grey rows are placeholders only.'
},
{
partId: 'control-arm', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Control Arms — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Control arm (each, by side/position/VIN) — numbers HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Control arm (each, by side/position/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Control arm (each, by side/position/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no control arm number for the Prologue was verified in a primary source this run — this entry is new to the Prologue in this catalog. Upper and lower, front and rear are separate parts — order by position, side and VIN, and align after replacement. Never substitute a Blazer EV or gas-Honda arm on platform or brand resemblance. Grey rows are placeholders only.'
},
{
partId: 'ball-joint', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Ball Joints — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Ball joint (each, by position/VIN) — numbers HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Ball joint (each, by position/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Ball joint (each, by position/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no ball joint number naming the Prologue was verified this run, and whether a joint is serviced separately or only with its control arm is not asserted — confirm by position and VIN in Honda EPC data. This entry is new to the Prologue in this catalog. Grey rows are placeholders only.'
},
{
partId: 'tie-rod-end', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Tie Rod Ends — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Tie rod end (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Tie rod end (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Tie rod end (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no tie rod end number for the Prologue was verified this run — this entry is new to the Prologue in this catalog. Inner and outer are separate parts; confirm by side and VIN and align after replacement. Steering is electric power-assist — no hydraulic parts belong here. Grey rows are placeholders only.'
},
{
partId: 'sway-bar-link', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Sway Bar Links — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Stabilizer link (each / pair, by VIN) — numbers HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Stabilizer link (each / pair, by VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Stabilizer link (each / pair, by VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no stabilizer link number for the Prologue was verified in a primary source this run — this entry is new to the Prologue in this catalog. Front and rear links differ; confirm by end and VIN. Aggregator stabilizer-bar diameters for this car are not verification and are not published. Grey rows are placeholders only.'
},
{
partId: 'sway-bar-bushing', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Sway Bar Bushings — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Stabilizer bushings (pair, by position/VIN) — numbers HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Stabilizer bushings (pair, by position/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Stabilizer bushings (pair, by position/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no stabilizer bushing number or bar diameter for the Prologue was verified this run — this entry is new to the Prologue in this catalog. Bushings are sized to the bar — measure the bar on the car and confirm by VIN rather than guessing a diameter. Grey rows are placeholders only.'
},
{
partId: 'shock-absorber', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Shock Absorbers / Struts — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Shock absorber / strut (each / pair, by VIN/trim) — numbers HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Shock absorber / strut (each / pair, by VIN/trim) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Shock absorber / strut (each / pair, by VIN/trim) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no shock or strut number for the Prologue was verified in a primary source this run — this entry is new to the Prologue in this catalog. Dampers are trim- and drivetrain-sensitive on a heavy EV; confirm by VIN and replace in axle pairs. Grey rows are placeholders only.'
},
{
partId: 'rear-shock-absorber', make: 'Honda', model: 'Prologue', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Shock Absorbers — 2026 Honda Prologue — HELD (No Number Verified for 2026)',
oemBrand: 'Honda Genuine Parts', oemPart: 'Rear shock absorber (each / pair, by VIN/trim) — numbers HELD',
rows: [
{ brand: 'Honda Genuine Parts', part: 'Rear shock absorber (each / pair, by VIN/trim) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda Genuine Parts', part: 'Rear shock absorber (each / pair, by VIN/trim) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no rear shock number for the Prologue was verified in a primary source this run — this entry is new to the Prologue in this catalog. Confirm by VIN/trim and replace in pairs. Grey rows are placeholders only.'
},
// Batch 2707: Honda Prologue 2026 engine/transmission assemblies (340-tree reopen, single-year pick, pure EV) - 2026-12-30
{
partId: 'engine-assembly', make: 'Honda', model: 'Prologue', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 Honda Prologue',
oemBrand: 'Honda (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - NOT EQUIPPED (pure electric vehicle - no internal-combustion engine)',
rows: [
{ brand: 'Honda (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - NOT EQUIPPED (pure electric vehicle - no internal-combustion engine)', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - NOT EQUIPPED (pure electric vehicle - no internal-combustion engine)', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Verified negative: this is a pure electric vehicle and has NO internal-combustion engine assembly - there is no engine to order for this car. The drive motors are part of the electric drive units; see the Transmission Assembly entry, which carries this car\'s single-speed drive unit.'
},
{
partId: 'transmission-assembly', make: 'Honda', model: 'Prologue', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 Honda Prologue',
oemBrand: 'Honda (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Honda (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Honda source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2707-2711). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: a single-speed electric drive unit - there is no multi-gear automatic, CVT or manual. Single-motor cars carry one front drive unit; dual-motor AWD cars add a rear drive unit, and front vs rear units do NOT interchange. The 2026 pick is separate from the 2024-2025 Prologue entries. Order by the unit actually fitted and position (front/rear); drive-unit programming and relearn with a capable scan tool after install. A core charge may apply on reman drive units. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [2446,2447,2448,2449,2450,2451,2452,2453,2454,10874,10875,10876,10877,10878,10879,10880,10881,10882,10883,10884,10885,10886,10887,10888,10889,10890,10891,10892,10893,10894,10895,10896,21202,21203,21204,21205,21206,21207,21208,21209,21210,21211,21212,21213,21214,21215,21216,21217,21218,21219,21220,21221,21222,21223,21224,21225,21226,21227,21228,21229,21230,21231,21232,21233,21234,21235,21236,21237,21238,21239,21240,21241,21242,21243,54291,54292]);
