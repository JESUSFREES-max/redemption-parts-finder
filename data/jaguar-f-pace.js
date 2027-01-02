RPF_REGISTER("jaguar|f-pace", [
// Batch 260: Jaguar F-Pace 2021-24 (10) + E-Pace 2018-24 (10) — NEW MAKE Jaguar — built 2026-12-07.
{
partId: 'oil-filter', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Oil Filter — 2021–2024 Jaguar F-Pace (P250 2.0 I4 vs P400 3.0 I6 — different filters)',
oemBrand: 'Jaguar (OEM)', oemPart: 'JDE37128 (P250 2.0 I4) — pick your engine below',
rows: [
{ brand: 'MAHLE', part: 'OX 1138D', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MAHLE', part: 'OX 1138D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'JDE37128', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'P250 (2.0 I4) or P400 (3.0 I6)? (the two engines take DIFFERENT oil filters)',
helpText: 'Check the badge / engine: P250 = 2.0L 4-cylinder Ingenium petrol; P400 = 3.0L 6-cylinder Ingenium petrol MHEV. The cartridges are not interchangeable.',
options: [
{ label: 'P250 (2.0 I4)', useEntry: true },
{ label: 'P400 (3.0 I6)', oemBrand: 'Jaguar (OEM)', oemPart: 'T2R47312',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T2R47312', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T2R47312', price: '—', where: 'eBay', nolisting: true }
],
note: 'The P400 I6: element <b>T2R47312</b>, filter cap <b>T2R47314</b> — from JLR\'s own H506/H520 parts information for the F-PACE Ingenium I6 3.0L petrol. Do NOT use the 2.0 cartridge JDE37128 on this engine.' }
]
},
companion: 'The P250 cartridge <b>JDE37128</b> — JLR Service Action H490v3 lists it verbatim for the F-PACE from 2021 with the 2.0L I4 Ingenium petrol, and Jaguar\'s Trade Parts Catalogue lists it for the F-PACE. Maker crosses MAHLE OX 1138D / MANN HU 6024 z rest on cross-reference data (cross-list grade). <b>Trap:</b> the catalogue also shows C2Z32125 under a check-fitment flag for the 2.0 — H490 settles JDE37128 for the 2021–24 P250. The Land Rover form of this cartridge (LR073669) is not a Jaguar fitment proof on its own. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Engine Air Filter — 2021–2024 Jaguar F-Pace (P250 2.0)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4A6124',
rows: [
{ brand: 'MANN-FILTER', part: 'C 26 042', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 26 042', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LX 4335', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A6124', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Element <b>T4A6124</b> — Jaguar\'s Trade Parts Catalogue, F-PACE air filter: \'2.0TP, 2.0TD — T4A6124\' (on V6/V8 cars this element is the LH of a pair; the 2.0 uses it single). Maker crosses MANN C 26 042 / MAHLE LX 4335 are cross-list grade. <b>Correction:</b> T2H8107 — sometimes tied to Ingenium cars generally — is the E-PACE element in Jaguar\'s own catalogue and is NOT an F-Pace number. <b>Held:</b> the P400 I6 air filter (the catalogue predates that car; nothing verified, nothing assumed). No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Cabin Air Filter — 2021–2024 Jaguar F-Pace',
oemBrand: 'Jaguar (OEM)', oemPart: 'C2S52338',
rows: [
{ brand: 'MANN-FILTER', part: 'CUK 1919 (carbon)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 1919 (carbon)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LAO 490', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'C2S52338', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Pollen/cabin filter <b>C2S52338</b> — Jaguar\'s Trade Parts Catalogue, F-PACE cabin air filter: \'2016– All — C2S52338\' (no separate facelift number was found for 2021–24, and none is claimed). Crosses MANN CU 1919 / CUK 1919 / FP 1919 and MAHLE LAO 490 are cross-list grade; MANN\'s CUK 1919 data itself lists the F-PACE. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Spark Plugs — 2021–2024 Jaguar F-Pace (P250 2.0 I4 — check fitment)',
oemBrand: 'Jaguar (OEM)', oemPart: 'JDE38685',
rows: [
{ brand: 'NGK', part: 'SILZKAR8G7Y (93710)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKAR8G7Y (93710)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'JDE38685', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Plug <b>JDE38685</b> — the Ingenium 2.0 petrol plug across the Jaguar range in Jaguar\'s Trade Parts Catalogue (outright for the E-PACE 2.0TP; in the F-PACE section it appears with C2D59621 under \'Check fitment with Retailer\' — so confirm by VIN before ordering; C2D59621 is NOT confirmed and is not listed as an option). NGK cross <b>SILZKAR8G7Y</b> (Laser Iridium, 0.7 mm gap, M12x1.25) rests on TecDoc fitment data for the F-Pace 2.0 — NGK\'s own page was not fetched this pass. <b>Held:</b> the P400 I6 OE plug number (the same NGK is cross-listed for it, but no Jaguar OE number was confirmed). No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Engine Oil — 2021–2024 Jaguar F-Pace (P250 + P400 — 0W-20, STJLR.03.5006)',
oemBrand: 'Jaguar spec', oemPart: 'STJLR.03.5006 (superseded STJLR.51.5122), SAE 0W-20',
rows: [
{ brand: 'Castrol', part: 'EDGE Professional EC 0W-20 (STJLR.03.5006)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Castrol', part: 'EDGE Professional EC 0W-20 (STJLR.03.5006)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>SAE 0W-20 meeting STJLR.03.5006</b> for both petrol Ingenium engines. Castrol\'s own data sheets: the older EDGE Professional E 0W-20 carried <b>STJLR.51.5122</b> only; its successor EDGE Professional EC 0W-20 is approved for vehicles requiring STJLR.03.5006 / STJLR.51.5122 — so an older bottle/spec sheet quoting 51.5122 is the superseded spec, not a different oil. Use an oil that carries the STJLR.03.5006 approval on its data sheet; a generic 0W-20 without the Jaguar approval is not the same thing. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Coolant — 2021–2024 Jaguar F-Pace (STJLR.651.5003, OAT, 50/50)',
oemBrand: 'Jaguar spec', oemPart: 'STJLR.651.5003 (OAT extended-life, 50/50) — OE bottle number held',
rows: [
{ brand: 'Jaguar spec', part: 'Coolant meeting STJLR.651.5003 (50/50 premix)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Coolant meeting STJLR.651.5003 (50/50 premix)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>OAT extended-life coolant meeting STJLR.651.5003, used 50/50</b>: FUCHS\' maker brochure for Jaguar Land Rover lists its antifreeze against this exact spec. <b>Held:</b> the Jaguar OE coolant bottle number (none confirmed on a Jaguar/F-Pace-naming source this pass — not borrowed from a Land Rover document). Do not mix with conventional green IAT coolant; top up like-for-like. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Automatic Transmission Fluid (ZF 8HP 8-speed) — 2021–2024 Jaguar F-Pace',
oemBrand: 'Jaguar (OEM)', oemPart: 'JDE26444',
rows: [
{ brand: 'ZF', part: 'LifeguardFluid 8 (S671 090 312)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ZF', part: 'LifeguardFluid 8 (S671 090 312)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'JDE26444', price: '—', where: 'eBay', nolisting: true }
],
companion: 'For the ZF 8-speed (8HP family): <b>Jaguar oil JDE26444</b> (= 02JDE26444) — ZF\'s own approved-oils list for LifeguardFluid 8 names \'Jaguar Oil No. 02JDE26444\' among the only approved manufacturer oils for these gearboxes. ZF is the gearbox maker; its <b>LifeguardFluid 8</b> is the same approved fluid. Do NOT use LifeguardFluid 9 (that is the transverse 9HP fluid — see the E-Pace entry) or a generic multi-vehicle ATF. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: '12V Battery — 2021–2024 Jaguar F-Pace (two OE numbers — check fitment)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4A14084 / T4A14085 (size spec held)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4A14084', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A14084', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A14085', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BOTH OE numbers presented: Jaguar\'s Trade Parts Catalogue lists the F-PACE battery as <b>T4A14084 / T4A14085</b> with \'Check fitment with Retailer\' — the catalogue does not say what distinguishes them, so match the fitted battery\'s label and tray size before ordering. <b>Held:</b> the group size / Ah / AGM confirmation — no Varta finder result naming the F-Pace was retrieved, and retailer size claims (H7/94R AGM) were not admissible on their own, so no size is printed here. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Front Brake Pads — 2021–2024 Jaguar F-Pace (P250 — by front disc size)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4N13434 (325 mm discs) — pick your disc size below',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4N13434', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4N13434', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: '325 mm or 350 mm front discs? (pad designs differ by disc size)',
helpText: 'Measure the front disc diameter (or check the build spec): 325 mm cars take T4N13434; 350 mm cars take the T2H16147 family. The P400 I6 is NOT covered here — its larger front brakes are held (see companion).',
options: [
{ label: '325 mm discs', useEntry: true },
{ label: '350 mm discs (Standard)', oemBrand: 'Jaguar (OEM)', oemPart: 'T2H16147',
rows: [
{ brand: 'Brembo', part: 'P 36 031', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 36 031', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T2H16147', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P36031 (front axle set, 2-wheel — F-Pace P250: confirm your front disc size before ordering)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fbrembo%2Fbrp36031' }
],
note: 'The 350 mm Standard pad: <b>T2H16147</b>, Brembo cross <b>P 36 031</b>. A 350 mm Performance pad also exists: <b>T4N14764</b> — Standard and Performance are different pads; confirm which your car takes by VIN.' }
]
},
companion: 'Front pads by disc size from Jaguar\'s Trade Parts Catalogue (F-PACE brakes): 325 mm = <b>T4N13434</b>; 350 mm Standard = <b>T2H16147</b>; 350 mm Performance = <b>T4N14764</b>. Matching front discs (pack of 2, same catalogue): 325 mm <b>T4A34339</b>, 350 mm <b>T4A2343</b> — note Brembo cross data writes the 350 mm disc\'s OE as T4A2342, so verify disc numbers by VIN/measurement. <b>Held:</b> ALL P400 I6 brake numbers — its front discs are larger than the catalogue\'s 325/350 mm options and no Jaguar-naming source for that setup was verified. SVR cars are not covered. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Rear Brake Pads — 2021–2024 Jaguar F-Pace (non-SVR)',
oemBrand: 'Jaguar (OEM)', oemPart: 'J9C14009',
rows: [
{ brand: 'Brembo', part: 'P 86 029', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 86 029', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'J9C14009', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P86029 (rear axle set — non-SVR)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fbrembo%2Fbrp86029' }
],
companion: 'Rear pads <b>J9C14009</b> — Jaguar\'s Trade Parts Catalogue, F-PACE brakes (all, non-SVR); Brembo cross <b>P 86 029</b> carries J9C14009 in its Jaguar OE list with F-Pace fitment. Matching rear discs (pack of 2, same catalogue): <b>T4A2061</b>. SVR cars take different rear brakes — not covered here. No verified specific listing yet — grey rows.'
},
// Batch 270: Jaguar F-Pace/E-Pace deferred + depth (20) — built 2026-12-08.
{
partId: 'front-brake-rotors', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Front Brake Rotors — 2021–2024 Jaguar F-Pace (P250 — by front disc size, pack of 2)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4A34339 (325 mm discs, pack of 2) — pick your disc size below',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4A34339 (pack of 2)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A34339 (pack of 2)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: '325 mm or 350 mm front discs? (the discs — and the pads — differ by size)',
helpText: 'Measure the front disc diameter (or check the build spec): 325 mm cars take T4A34339; 350 mm cars take T4A2343. Match the pads to the same size (see the front brake pads entry). The P400 I6 is NOT covered here — its larger front brakes are held (see companion).',
options: [
{ label: '325 mm discs', useEntry: true },
{ label: '350 mm discs', oemBrand: 'Jaguar (OEM)', oemPart: 'T4A2343 (pack of 2)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4A2343 (pack of 2)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A2343 (pack of 2)', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 350 mm front disc: <b>T4A2343</b>, sold as a pack of 2 (Jaguar Trade Parts Catalogue). Note some aftermarket cross data writes this disc\'s OE number as T4A2342 — if a cross-reference shows T4A2342, confirm by VIN/disc measurement before ordering.' }
]
},
companion: 'Front discs from Jaguar\'s Trade Parts Catalogue (F-PACE BRAKE DISC, 2016– All): 325 mm = <b>T4A34339</b>, 350 mm = <b>T4A2343</b>, both sold as a pack of 2. Wear sensors (same catalogue): front <b>T4A13370</b> — replace with the pads. <b>Held:</b> the Brembo disc cross — Brembo\'s own catalogue could not be read this pass and retailer cross numbers (which also conflate T4A2342/T4A2343) are not published here; and ALL P400 I6 brake numbers, as in the pads entry. SVR discs are different parts — not covered. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Rear Brake Rotors — 2021–2024 Jaguar F-Pace (non-SVR, pack of 2)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4A2061 (pack of 2)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4A2061 (pack of 2)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A2061 (pack of 2)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Rear discs <b>T4A2061</b>, pack of 2 — Jaguar\'s Trade Parts Catalogue, F-PACE BRAKE DISC (2016– All, non-SVR). Matching rear pads: <b>J9C14009</b> (see the rear brake pads entry). Rear wear sensor (same catalogue): <b>T4A3216</b>. SVR cars take a different, single-sold rear disc — not covered here. <b>Held:</b> the Brembo cross — no Brembo candidate for this disc was found even in retailer cross data, and none is guessed. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Wiper Blades — 2021–2024 Jaguar F-Pace (front 26 in + 19 in, rear 12 in — Bosch A 309 S)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4A13718 (front LH) / T4A13717 (front RH) / T4A6078 (rear)',
rows: [
{ brand: 'Bosch', part: 'Aerotwin A 309 S (3 397 007 309) — front set 650/475 mm', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Bosch', part: 'Aerotwin A 309 S (3 397 007 309) — front set 650/475 mm', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Bosch', part: 'A300H rear blade (300 mm)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A13718 + T4A13717 (front pair)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'OE blade numbers from Jaguar\'s Trade Parts Catalogue (F-PACE wipers, 2016– All): front LH <b>T4A13718</b>, front RH <b>T4A13717</b>, rear <b>T4A6078</b>. Sizes VERIFIED from Bosch\'s own 2025 Wiper Blade Catalog (Jaguar table, F-Pace 2024-17): front set <b>A 309 S</b> — driver <b>26 in (650 mm)</b>, passenger <b>19 in (475 mm)</b>; rear <b>A300H, 12 in (300 mm)</b>. <b>Conflict resolved:</b> US listings claiming 24 in / 22 in ICON blades for this car are NOT supported by Bosch\'s own data — Bosch lists 26OE / 19OE. No verified specific listing yet — grey rows.'
},
{
partId: 'abs-wheel-speed-sensor', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'ABS Wheel Speed Sensors — 2021–2024 Jaguar F-Pace (front by VIN, rear T4A2784)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4A41082 (front, VIN HA899746 on) / T4A2784 (rear)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4A41082 (front)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A41082 (front)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A4018 (front, early VIN)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A2784 (rear)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Sensors from Jaguar\'s Trade Parts Catalogue (F-PACE ABS SENSOR, 2016– All). FRONT has a VIN split — BOTH designs presented: up to VIN HA899745 = <b>T4A4018</b>; VIN HA899746 on = <b>T4A41082</b>. The split is early production, so a 2021–24 car should take T4A41082 — but check the VIN plate before ordering, do not assume. REAR: <b>T4A2784</b>, no split listed. No verified specific listing yet — grey rows.'
},
{
partId: 'sway-bar-link', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Front Sway Bar Link (Drop Link) — 2021–2024 Jaguar F-Pace',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4A8238',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4A8238', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A8238', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front drop link <b>T4A8238</b> — Jaguar\'s Trade Parts Catalogue, F-PACE DROP LINK (front, 2016– All, all engines). One number covers the front axle; order two if replacing the pair. The E-Pace uses this same number on its own catalogue line — that does not make other F-Pace/E-Pace parts interchangeable. No verified specific listing yet — grey rows.'
},
{
partId: 'wheel-hub-assembly', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Rear Wheel Bearing — 2021–2024 Jaguar F-Pace (T2H40589)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T2H40589 (rear)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T2H40589', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T2H40589', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Rear wheel bearing <b>T2H40589</b> — Jaguar\'s Trade Parts Catalogue, F-PACE WHEEL BEARING (rear, 2016– All). The FRONT bearing on the 2.0/3.0 cars splits by drive, from the same catalogue: AWD = <b>T4A38492</b>, RWD = <b>T4A34199</b> — confirm which drive your car is before ordering a front. (The E-Pace uses T2H40589 front AND rear on its own catalogue line.) No verified specific listing yet — grey rows.'
},
{
partId: 'water-pump', make: 'Jaguar', model: 'F-Pace', engine: '2.0L I4', y0: 2021, y1: 2024,
title: 'Water Pump — 2021–2024 Jaguar F-Pace (P250 2.0 petrol — two catalogue numbers, check fitment)',
oemBrand: 'Jaguar (OEM)', oemPart: 'JDE40573 (second catalogue number JDE38893 — check fitment)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'JDE40573', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'JDE40573', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'JDE38893', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BOTH catalogue numbers presented: Jaguar\'s Trade Parts Catalogue (F-PACE WATER PUMP, 2.0TP) lists <b>JDE40573</b> outright and <b>JDE38893</b> under \'Check fitment with Retailer\' — the catalogue does not say what distinguishes them, so confirm by VIN before ordering; they are NOT collapsed to one number here. The 2.0 diesel pump (JDE40572) and the V6/V8 pumps are different parts — not covered. No verified specific listing yet — grey rows.'
},
{
partId: 'serpentine-belt', make: 'Jaguar', model: 'F-Pace', engine: '2.0L I4', y0: 2021, y1: 2024,
title: 'Drive Belt (Serpentine) — 2021–2024 Jaguar F-Pace (P250 2.0 petrol — check fitment)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T2R21156 (second catalogue number C2D19766 — check fitment)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T2R21156', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T2R21156', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'C2D19766', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BOTH catalogue numbers presented: Jaguar\'s Trade Parts Catalogue (F-PACE DRIVE BELT, 2.0TP) lists <b>T2R21156</b> outright and <b>C2D19766</b> under \'Check fitment with Retailer\'. Lay the new belt against the old one and confirm rib count and length before fitting. The same T2R21156 is the 2.0 diesel\'s belt and the E-Pace\'s all-engine belt on their own catalogue lines. No Gates/Contitech cross was maker-verified this pass, so no aftermarket row is published. No verified specific listing yet — grey rows.'
},
{
partId: 'control-arm', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Front Lower Control Arms — 2021–2024 Jaguar F-Pace (LH T4A1080 / RH T4A1078)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4A1080 (LH) / T4A1078 (RH)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4A1080 (lower LH)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A1080 (lower LH)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A1078 (lower RH)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front LOWER arms from Jaguar\'s Trade Parts Catalogue (F-PACE FRONT ARM, 2016– All engines): LH <b>T4A1080</b>, RH <b>T4A1078</b> — side-specific, not interchangeable. The front UPPER arms are T4A1069 (LH) / T4A1067 (RH), and the separate front control arm splits by suspension (Sport T4A30686 / Standard-Comfort T4A29804) — all from the same catalogue section; confirm which arm you are replacing before ordering. Alignment required after fitting. No verified specific listing yet — grey rows.'
},
{
partId: 'oxygen-sensor', make: 'Jaguar', model: 'F-Pace', engine: '2.0L I4', y0: 2021, y1: 2024,
title: 'Front Oxygen (O2) Sensor — 2021–2024 Jaguar F-Pace (P250 2.0 petrol — check fitment)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T2H39405 (second catalogue number T2H3281 — check fitment)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T2H39405', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T2H39405', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T2H3281', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BOTH catalogue numbers presented: Jaguar\'s Trade Parts Catalogue (F-PACE O2 SENSOR, Front, 2.0TP) lists <b>T2H39405</b> outright and <b>T2H3281</b> under \'Check fitment with Retailer\' — confirm by VIN. The 2.0 petrol\'s MIDDLE sensor is <b>T2H48054</b> (same catalogue) — front and middle are different parts; match the position you are replacing. Diesel and V6/V8 sensors are different numbers — not covered. No verified specific listing yet — grey rows.'
},
// Batch 839: Jaguar F-Pace 2025 — built 2026-12-12.
{
partId: 'engine-specs', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Jaguar F-Pace (P250 2.0 I4 246 hp / P400 3.0 I6 MHEV 395 hp / SVR 575 Edition 5.0 V8 567 hp)',
oemBrand: 'Jaguar spec', oemPart: 'P250 246 hp / 269 lb-ft — P400 395 hp / 406 lb-ft — SVR 575 567 hp / 516 lb-ft (US ratings)',
rows: [
{ brand: 'Jaguar spec', part: 'Engine (by VIN / powertrain badge)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Engine (by VIN / powertrain badge)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'US 2025 lineup, verified this run: <b>three powertrains, all AWD, all ZF 8-speed automatic</b>. <b>P250 R-Dynamic S</b> — 2.0L Ingenium turbocharged inline-4 (1,998 cc), <b>246 hp at 5,500 rpm (250 PS metric), 269 lb-ft (365 Nm)</b>, EPA 22 city / 27 highway / 24 combined mpg. <b>P400 R-Dynamic S</b> — 3.0L Ingenium inline-6, turbocharged AND electrically supercharged with 48V mild-hybrid assistance, <b>395 hp (400 PS), 406 lb-ft</b>, EPA 19/25/21. <b>SVR 575 Edition</b> — 5.0L supercharged V8, <b>567 hp (575 PS), 516 lb-ft (700 Nm)</b>, 0-60 mph 3.8 sec, EPA 15/21/17 (Jaguar\'s own SVR page, read this run). <b>2025 change:</b> the SVR was renamed SVR 575 Edition and gained 25 hp over the 2024 SVR (542 hp); P250 and P400 are carryover. <b>Traps:</b> no US 2025 diesel, P340 or P400e plug-in hybrid — those are other-market cars. Grey rows.'
},
{
partId: 'engine-oil', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Jaguar F-Pace (P250 + P400 + SVR — 0W-20, STJLR.03.5006; Capacity HELD)',
oemBrand: 'Jaguar spec', oemPart: 'STJLR.03.5006 (superseded STJLR.51.5122), SAE 0W-20 — capacity HELD, see companion',
rows: [
{ brand: 'Jaguar spec', part: '0W-20 motor oil meeting STJLR.03.5006', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: '0W-20 motor oil meeting STJLR.03.5006', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec carried from this catalog\'s live 2021-2024 F-Pace oil entry and re-confirmed this run on the oil maker\'s own data sheet: <b>SAE 0W-20 meeting STJLR.03.5006</b> — Castrol EDGE Professional EC 0W-20 is approved for vehicles requiring STJLR.03.5006 / STJLR.51.5122 (Castrol PDS, incl. the 16 Sep 2025 edition). An older bottle quoting only 51.5122 carries the superseded spec, not a different oil. <b>Capacity HELD, honestly:</b> the 2025 handbook\'s capacity table sits behind the VIN-gated iGuide and could not be read first-hand this run, and third-party figures for the same 2.0L engine range from about 5.0 to 7.0 litres — no capacity is asserted for any of the three engines rather than guessed; fill to the electronic level readout and confirm by VIN data. A generic 0W-20 without the STJLR.03.5006 approval is not the spec. Grey rows.'
},
{
partId: 'oil-filter', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Jaguar F-Pace (P250 2.0 I4 JDE37128 vs P400 3.0 I6 T2R47312 — Different Filters; SVR HELD)',
oemBrand: 'Jaguar (OEM)', oemPart: 'JDE37128 (P250 2.0 I4) — pick your engine below',
rows: [
{ brand: 'Jaguar (OEM)', part: 'JDE37128', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'JDE37128', price: '—', where: 'eBay', nolisting: true }
],
variants: [
{
label: 'P400 (3.0 I6)', oemBrand: 'Jaguar (OEM)', oemPart: 'T2R47312',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T2R47312', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T2R47312', price: '—', where: 'eBay', nolisting: true }
],
note: 'The P400 I6 element: <b>T2R47312</b>, filter cap <b>T2R47314</b> — carried from the live entry (JLR H506/H520 parts information for the F-PACE Ingenium I6). Do NOT use the 2.0 cartridge JDE37128 on this engine.'
}
],
companion: 'Disclosure: both numbers are carried from this catalog\'s live 2021-2024 F-Pace oil-filter entry, verified for the F-Pace by name there (P250 cartridge <b>JDE37128</b> per JLR Service Action H490v3 and Jaguar\'s Trade Parts Catalogue; P400 element <b>T2R47312</b>), and the 2025 P250/P400 engines are carryover — confirm by VIN before ordering. <b>Trap (from the live entry):</b> the catalogue also shows C2Z32125 under a check-fitment flag for the 2.0 — H490 settles JDE37128. The Land Rover form of the 2.0 cartridge is not headlined here: order the Jaguar number. <b>SVR V8 filter HELD</b> — no Jaguar source read for the 2025 SVR 575 names its element, and none is borrowed from the V8\'s other applications. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 Jaguar F-Pace (P250 2.0: T4A6124 — Carried; P400 / SVR HELD)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4A6124 (P250 2.0 only)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4A6124', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A6124', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: element <b>T4A6124</b> is carried from this catalog\'s live 2021-2024 F-Pace air-filter entry (Jaguar\'s Trade Parts Catalogue, F-PACE air filter: \'2.0TP, 2.0TD — T4A6124\'; on V6/V8 cars this element is the LH of a pair, the 2.0 uses it single), and the 2025 P250 is carryover — confirm by VIN. <b>Correction carried with it:</b> T2H8107 is the E-PACE element in Jaguar\'s own catalogue and is NOT an F-Pace number. <b>HELD:</b> the P400 I6 and SVR V8 air elements — the live entry already held the P400\'s, and nothing verified for either is asserted here. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 Jaguar F-Pace (C2S52338 — Carried From Live F-Pace Verification)',
oemBrand: 'Jaguar (OEM)', oemPart: 'C2S52338',
rows: [
{ brand: 'Jaguar (OEM)', part: 'C2S52338', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'C2S52338', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: pollen/cabin filter <b>C2S52338</b> is carried from this catalog\'s live 2021-2024 F-Pace cabin-filter entry (Jaguar\'s Trade Parts Catalogue, F-PACE cabin air filter: \'2016– All — C2S52338\'; no separate facelift number was found there and none is claimed here) — confirm by VIN for a 2025 car. Maker crosses recorded in the live entry (MANN CU 1919 family / MAHLE LAO 490) are cross-list grade. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Jaguar F-Pace (P250 2.0: JDE38685, Set of 4, Check Fitment; P400 / SVR OE HELD)',
oemBrand: 'Jaguar (OEM)', oemPart: 'JDE38685 (P250 2.0 I4 — check fitment)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'JDE38685 (set of 4)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'JDE38685 (set of 4)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 4 for the P250 — one per cylinder, the quantity the job needs (P400 takes 6, SVR takes 8, of their own plugs). Disclosure: plug <b>JDE38685</b> is carried from this catalog\'s live 2021-2024 F-Pace plug entry — in Jaguar\'s Trade Parts Catalogue it appears in the F-PACE section with C2D59621 under \'Check fitment with Retailer\', so <b>confirm by VIN before ordering; C2D59621 is NOT confirmed</b> and is not listed as an option. The NGK cross recorded there (SILZKAR8G7Y, Laser Iridium, 0.7 mm gap) rests on fitment data, not NGK\'s own page. <b>HELD:</b> the P400 I6 and SVR V8 OE plug numbers — no Jaguar OE number was confirmed for either, exactly as the live entry held the P400\'s. Buy genuine — counterfeit iridium plugs are judged on seller and listing evidence, never price alone. Grey rows.'
},
{
partId: 'ignition-coils', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Ignition Coils — 2025 Jaguar F-Pace — HELD (No F-Pace Primary Number Verified)',
oemBrand: 'Jaguar spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Jaguar source read this run or in the live 2021-2024 build pins a coil number to the F-Pace, so no coil number is headlined for any of the three engines rather than borrowed from another Jaguar or a Land Rover application. One pencil coil per cylinder (4 / 6 / 8 by engine), each on its plug; there are no plug wires. Match the number on the coil removed or confirm by VIN, and swap a suspect coil to another cylinder to see whether the misfire follows it before buying anything. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Coolant — 2025 Jaguar F-Pace (STJLR.651.5003, OAT, 50/50 — Bottle Number and Capacity HELD)',
oemBrand: 'Jaguar spec', oemPart: 'STJLR.651.5003 (OAT extended-life, 50/50) — OE bottle number held',
rows: [
{ brand: 'Jaguar spec', part: 'Coolant meeting STJLR.651.5003 (50/50 premix)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Coolant meeting STJLR.651.5003 (50/50 premix)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec carried from this catalog\'s live 2021-2024 F-Pace coolant entry: <b>OAT extended-life coolant meeting STJLR.651.5003, used 50/50</b> (FUCHS\' maker brochure for Jaguar Land Rover lists its antifreeze against this exact spec). <b>Held, as in the live entry:</b> the Jaguar OE coolant bottle number — none confirmed on a Jaguar/F-Pace-naming source — and the system capacity, which the VIN-gated 2025 iGuide could not settle this run; third-party coolant capacities for this car disagree and none is printed. Do not mix with conventional green IAT coolant; top up like-for-like. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 Jaguar F-Pace (DOT 4, ISO 4925 Class 6 Low-Viscosity)',
oemBrand: 'Jaguar spec', oemPart: 'DOT 4 meeting ISO 4925 Class 6 (low viscosity) — bottle number HELD',
rows: [
{ brand: 'Jaguar spec', part: 'Brake fluid DOT 4 ISO 4925 Class 6', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Brake fluid DOT 4 ISO 4925 Class 6', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The F-PACE handbook\'s own fallback wording, as quoted from the handbook text this run: if Jaguar brake fluid is unavailable, <b>use a non-petroleum based brake fluid meeting specification DOT4 ISO 4925 Class 6</b> — the low-viscosity grade modern ABS/ESP systems need. Plain DOT 4 that does not meet ISO 4925 Class 6 is not the full spec, DOT 5 silicone must never go in, and only new fluid from a sealed container may be used (brake fluid absorbs moisture). The Jaguar bottle number was not verified on a F-Pace-naming source and stays held. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Automatic Transmission Fluid (ZF 8HP 8-Speed) — 2025 Jaguar F-Pace (JDE26444 / LifeguardFluid 8)',
oemBrand: 'Jaguar (OEM)', oemPart: 'JDE26444 (= 02JDE26444)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'JDE26444', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'JDE26444', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Carried from this catalog\'s live 2021-2024 F-Pace transmission entry: for the ZF 8-speed (8HP family — US 2025 spec tables name the P250 gearbox 8HP51 and the P400\'s 8HP76), <b>Jaguar oil JDE26444</b> — ZF\'s own approved-oils list for LifeguardFluid 8 names \'Jaguar Oil No. 02JDE26444\' among the only approved manufacturer oils for these gearboxes, and ZF\'s <b>LifeguardFluid 8</b> is the same approved fluid. <b>Never</b> LifeguardFluid 9 (the transverse 9HP fluid — the E-Pace\'s box, despite the shared Jaguar oil-number family) and never a generic multi-vehicle ATF. No capacity or change interval is asserted here — neither was verified in a 2025 F-Pace source this run; the fill is temperature- and procedure-dependent and is a specialist job. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 Jaguar F-Pace (Type and Charge on the Under-Hood Label — Read the Car)',
oemBrand: 'Jaguar spec', oemPart: 'Refrigerant type and quantity on the under-hood label — HELD, see companion',
rows: [
{ brand: 'Jaguar spec', part: 'Refrigerant per under-hood label', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Refrigerant per under-hood label', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no 2025 F-Pace source read first-hand this run prints the refrigerant type or the gram charge, so neither is asserted — in particular R1234yf is NOT headlined on inference from other JLR cars. The authority is the <b>air-conditioning label under the hood of the actual car</b>, which states the refrigerant type and weight; charge by weight from that label, never by pressure alone. Pressurised system — certified technicians only. Grey rows are placeholders only.'
},
{
partId: 'ac-compressor-oil', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'A/C Compressor Oil — 2025 Jaguar F-Pace — HELD (No F-Pace Grade or Volume Verified)',
oemBrand: 'Jaguar spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Jaguar source read this run prints the F-Pace compressor oil grade (PAG type) or system volume, and no grade is borrowed from another model or from a generic R134a/R1234yf chart — the oil must match the refrigerant and compressor actually fitted, which the refrigerant entry above leaves to the car\'s under-hood label. When a compressor or component is replaced, the oil removed is measured and replaced like-for-like per the compressor maker\'s instruction. Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Washer Fluid — 2025 Jaguar F-Pace (Washer Fluid With Frost Protection — Reservoir Capacity HELD)',
oemBrand: 'Jaguar spec', oemPart: 'Windscreen washer fluid with frost protection — capacity HELD',
rows: [
{ brand: 'Jaguar spec', part: 'Washer fluid with frost protection', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Washer fluid with frost protection', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry: use a proper windscreen washer fluid with frost protection (dilute concentrate per its packaging in cold weather); plain water alone freezes and can split the reservoir and lines. <b>Capacity HELD:</b> no F-Pace handbook figure was read first-hand this run, so no litre figure is printed — fill to the neck of the reservoir under the hood. One reservoir serves the windscreen and the rear window washer. Grey rows.'
},
{
partId: 'fuel', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Jaguar F-Pace (Premium Gasoline — All Three US Engines)',
oemBrand: 'Jaguar spec', oemPart: 'Premium unleaded gasoline (all US 2025 engines EPA-certified on premium)',
rows: [
{ brand: 'Jaguar spec', part: 'Premium unleaded gasoline', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Premium unleaded gasoline', price: '—', where: 'eBay', nolisting: true }
],
companion: 'US EPA certification data for model year 2025, read this run: all three US F-Pace engines — 2.0L I4 turbo, 3.0L I6 turbo/supercharged hybrid, 5.0L V8 supercharged — are certified on <b>Premium Gasoline</b>, and US dealer specification data for the 2025 car states premium unleaded. EPA ratings: P250 22/27/24 mpg, P400 19/25/21, SVR 575 15/21/17. Unleaded only — never leaded fuel or diesel in a petrol car (a diesel misfuel is a stop-and-drain event, not a drive-it-off one). Tank volume is its own entry. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Fuel Tank and Filler — 2025 Jaguar F-Pace (21.9 US gal / 83 L Usable — Filler Hardware HELD)',
oemBrand: 'Jaguar spec', oemPart: 'Tank 21.9 US gal (83 litres usable) — filler cap part HELD',
rows: [
{ brand: 'Jaguar spec', part: 'Fuel tank / filler (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Fuel tank / filler (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tank volume verified two ways this run: Jaguar\'s own configurator build sheet for the P250 prints <b>fuel tank capacity (usable) 83 litres</b>, and US 2025 specification tables print <b>21.9 US gallons</b> across the lineup — the same tank. The 2025 book prints no filler hardware number in any source read, so the cap/filler hardware stays HELD — order by VIN, and treat an evaporative-emissions warning with a loose or damaged cap seal as a cap-first check before condemning the EVAP system. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: '12V Battery — 2025 Jaguar F-Pace (T4A14084 / T4A14085 — Check Fitment; Size Spec HELD)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4A14084 / T4A14085 (size spec held)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4A14084', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A14084', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A14085', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: BOTH OE numbers are carried from this catalog\'s live 2021-2024 F-Pace battery entry — Jaguar\'s Trade Parts Catalogue lists the F-PACE battery as <b>T4A14084 / T4A14085</b> with \'Check fitment with Retailer\' and does not say what distinguishes them, so match the fitted battery\'s label and tray size before ordering. <b>Held, as in the live entry:</b> the group size / Ah / AGM confirmation — retailer size claims were not admissible on their own, so no size is printed here. The P400\'s 48V mild-hybrid battery is a separate, workshop-only part again — never use it for jump-starting. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Key Fob Battery — 2025 Jaguar F-Pace (CR2032 3 V — Current Slim Smart Key)',
oemBrand: 'Jaguar spec', oemPart: 'CR2032 3 V coin cell',
rows: [
{ brand: 'Jaguar spec', part: 'CR2032 3 V coin cell', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'CR2032 3 V coin cell', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The current slim Jaguar smart key fitted to the F-Pace from 2021 on takes one <b>CR2032 3 V</b> cell — key-battery references tracing to the owner\'s manual agree for this key family, and the handbook lists the type in its smart key section. Slide the release, remove the emergency blade, and open the cover from the blade end; fit the new cell positive side up, handling it by its edges. <b>Trap:</b> a CR2025 found inside is the wrong, thinner cell fitted by a previous owner — it sits loose and makes poor contact. No reprogramming is needed after a battery change, and the \'Smart key battery low\' message clears on its own. Grey rows.'
},
{
partId: 'tire', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Tires — 2025 Jaguar F-Pace (255/55R19 Standard P250/P400; SVR 265/45R21 Front / 295/40R21 Rear — Placard Governs Pressures)',
oemBrand: 'Jaguar spec', oemPart: '255/55R19 (P250/P400 standard) — SVR 265/45R21 front, 295/40R21 rear — pressures HELD, see companion',
rows: [
{ brand: 'Jaguar spec', part: 'Factory-size tires (by doorjamb label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Factory-size tires (by doorjamb label)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'US 2025 specification data read this run: the P250 and P400 R-Dynamic S cars sit on <b>255/55R19 all-season tires on 19 x 8.5 in wheels</b> as standard fitment; the <b>SVR 575 Edition is staggered — 265/45R21 front, 295/40R21 rear</b> — front and rear are different sizes and must never be swapped or squared up. Larger optional wheels exist on the R-Dynamic cars, so read the size off the tire fitted. <b>Pressures HELD:</b> no handbook pressure table was read first-hand this run (a pressure aggregator\'s figures are not a primary source and are not headlined) — <b>the tire pressure label on the driver\'s door jamb governs the actual car</b>, checked cold. Grey rows.'
},
{
partId: 'spare-tire', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Spare Tire — 2025 Jaguar F-Pace (Temporary-Use Spare Where Fitted, Under the Loadspace Floor — Size HELD)',
oemBrand: 'Jaguar spec', oemPart: 'Temporary-use spare wheel (where fitted) — size HELD, see companion',
rows: [
{ brand: 'Jaguar spec', part: 'Temporary spare (by size on the spare fitted)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Temporary spare (by size on the spare fitted)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The F-PACE Owner\'s Handbook wheel-changing procedure, read first-hand this run, works around a <b>temporary-use spare wheel stored under the luggage compartment floor panel</b> with the tool kit and jack, released by its centre clamp — remove the spare before jacking. Disclosure: that procedure is the handbook text indexed for the earlier car (see the header note); the 2025 book could not be read first-hand, and fitment varies — some cars carry a tire repair kit instead, so check what the actual car carries before ordering anything. <b>Size and pressure HELD:</b> the handbook extract read prints no spare size, so none is asserted — read both off the spare fitted. A temporary spare is for temporary use only, at the restricted speed printed on it. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Wheel Nuts — 2025 Jaguar F-Pace (Nuts on Studs, Not Bolts; 133 Nm / 98 lb-ft per the F-Pace Handbook Procedure)',
oemBrand: 'Jaguar spec', oemPart: 'Wheel nuts — tighten in sequence to 133 Nm (98 lb-ft)',
rows: [
{ brand: 'Jaguar spec', part: 'Jaguar wheel nuts', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Jaguar wheel nuts', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The F-Pace fastens its wheels with <b>wheel nuts on studs</b> (the handbook procedure slides the wheel onto the vehicle\'s wheel studs). The F-PACE Owner\'s Handbook WHEEL CHANGING procedure [G1881470] on Jaguar\'s own ownerinfo/TOPIx host, read first-hand in full this run: with all wheels on the ground and the jack removed, <b>fully tighten the wheel nuts in the sequence shown to 98 lb.ft (133 Nm)</b>, and if they cannot be torqued at the roadside, set them to the correct torque as soon as possible. Disclosure: the indexed procedure is the 2017 handbook text — the 2025 iGuide is VIN-gated — and a torque-chart source listing F-PACE at 98 lb-ft (133 Nm) for 2017-2026 corroborates that the figure did not change; it is NOT the 125 Nm of the XF/F-TYPE. The OE nut part number is not printed in the procedure and stays HELD — order by VIN. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'TPMS — 2025 Jaguar F-Pace (Direct System, Tire-Specific Warning — Sensor Number HELD)',
oemBrand: 'Jaguar spec', oemPart: 'Direct TPMS with tire-specific low-pressure warning — sensor part number HELD',
rows: [
{ brand: 'Jaguar spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'TPMS sensor (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'US 2025 specification data read this run lists a <b>tire-specific low tire pressure warning</b> on this car — a direct TPMS that reports by wheel position, so there IS a sensor in each road wheel (unlike indirect ABS-based systems). <b>Sensor part number HELD:</b> no Jaguar source read this run pins the 2025 sensor number, and no number is borrowed from an earlier year or a universal-sensor listing — confirm by VIN, and note a replacement sensor may need the car to learn it before the warning clears. Grey rows.'
},
{
partId: 'wiper-blades-front', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Front Wiper Blades — 2025 Jaguar F-Pace (26 in + 19 in, Bosch A 309 S — OE T4A13718 / T4A13717 Carried)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4A13718 (front LH) / T4A13717 (front RH)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4A13718 + T4A13717 (front pair)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A13718 + T4A13717 (front pair)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: the OE numbers and sizes are carried from this catalog\'s live 2021-2024 F-Pace wiper entry — Jaguar\'s Trade Parts Catalogue (F-PACE wipers, 2016– All): front LH <b>T4A13718</b>, front RH <b>T4A13717</b>; sizes from Bosch\'s own 2025 Wiper Blade Catalog (Jaguar table, F-Pace 2024-17): front set <b>A 309 S — driver 26 in (650 mm), passenger 19 in (475 mm)</b> — and Bosch fitment data for the A 309 S naming the F-Pace (X761) was re-spotted this run. <b>Conflict already resolved in the live entry:</b> US listings claiming 24 in / 22 in blades for this car are NOT supported by Bosch\'s own data. The blade design did not change for 2025 — confirm by VIN. Grey rows.'
},
{
partId: 'wiper-blades-rear', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Rear Wiper Blade — 2025 Jaguar F-Pace (12 in / 300 mm, Bosch A300H — OE T4A6078 Carried)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4A6078 (rear)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4A6078 (rear)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A6078 (rear)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: carried from this catalog\'s live 2021-2024 F-Pace wiper entry — rear blade <b>T4A6078</b> (Jaguar\'s Trade Parts Catalogue, F-PACE wipers, 2016– All), size <b>12 in (300 mm)</b>, Bosch rear <b>A300H</b> per Bosch\'s own 2025 catalog as recorded there; Bosch data tying the A300H/300 mm blade to OE T4A6078 on the F-Pace was re-spotted this run. Match the blade coming off the car if there is any doubt. Grey rows.'
},
{
partId: 'headlight-bulb', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Headlights — 2025 Jaguar F-Pace (LED Headlights, No Replaceable Bulb — Assembly by VIN)',
oemBrand: 'Jaguar spec', oemPart: 'LED headlights — no bulb number, lamp unit by VIN (HELD)',
rows: [
{ brand: 'Jaguar spec', part: 'LED lamp unit (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'LED lamp unit (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'LED lamp units with no replaceable bulb: Jaguar\'s 2025 F-Pace material describes LED headlights with signature daytime running lights across the car, and the configurator equipment lists LED lighting — service is at the lamp-unit level. Disclosure: no 2025 handbook bulb table was read this run (the book prints none in the sources reached), so no bulb type is headlined rather than guessed. <b>Trap:</b> a halogen or HID bulb bought for an LED car fits nothing. Standard vs premium/matrix LED equipment varies by build, so assembly numbers stay HELD — order by VIN. The tail lights are likewise LED (Jaguar configurator equipment list) — see the exterior bulbs entry. Grey rows are placeholders only.'
},
{
partId: 'exterior-light-bulbs', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Exterior Light Bulbs — 2025 Jaguar F-Pace (LED Tail Lights — No Bulb Types Verified; Units by VIN)',
oemBrand: 'Jaguar spec', oemPart: 'LED exterior lighting — bulb types / unit numbers HELD, see companion',
rows: [
{ brand: 'Jaguar spec', part: 'Exterior lamp unit (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Exterior lamp unit (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Jaguar\'s configurator equipment list for this car, read this run, lists <b>LED tail lights</b> and a rear fog light among the standard exterior features — the rear lamps are LED units, not bulb holders, on the 2025 car. <b>Held honestly:</b> no bulb table for this car was read in any 2025 source this run, so no bulb type (and no lamp unit number) is headlined rather than carried from a pre-facelift car whose rear lamps differed. If a lamp is out, identify the unit fitted and order by VIN. Grey rows are placeholders only.'
},
{
partId: 'power-steering-fluid', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Power Steering Fluid — 2025 Jaguar F-Pace (Electric Power Steering — No Fluid, No Reservoir)',
oemBrand: 'Jaguar spec', oemPart: 'Electric power-assisted steering — no steering fluid to buy',
rows: [
{ brand: 'Jaguar spec', part: 'No fluid — electric steering', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'No fluid — electric steering', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the honest answer to a steering-fluid lookup on this car: US 2025 specification data lists <b>electric power-assist speed-sensing steering</b> (rack-and-pinion), so there is no power steering fluid to check, top up or buy, no hydraulic pump and no reservoir. Heavy steering or a steering warning on this car is an electrical diagnosis, not a fluid top-up. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Thermostat (Housing Assembly) — 2025 Jaguar F-Pace — HELD (No F-Pace Primary Number Verified)',
oemBrand: 'Jaguar spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Jaguar primary source read this run or in the live 2021-2024 build pins a thermostat or housing number to the F-Pace for any of its three engines, so none is headlined rather than borrowed from another Jaguar, a Land Rover application of the same engine family, or a retailer cross. On the Ingenium engines the thermostat is a controlled unit supplied with its housing — confirm the number by VIN and engine before ordering, and budget the seals the job disturbs once it is confirmed. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Water Pump — 2025 Jaguar F-Pace (P250 2.0: JDE40573 / JDE38893, Check Fitment — Carried; P400 / SVR HELD)',
oemBrand: 'Jaguar (OEM)', oemPart: 'JDE40573 (second catalogue number JDE38893 — check fitment)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'JDE40573', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'JDE40573', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'JDE38893', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: BOTH catalogue numbers are carried from this catalog\'s live 2021-2024 F-Pace water-pump entry (engine-scoped to the 2.0 there) — Jaguar\'s Trade Parts Catalogue (F-PACE WATER PUMP, 2.0TP) lists <b>JDE40573</b> outright and <b>JDE38893</b> under \'Check fitment with Retailer\'; the catalogue does not say what distinguishes them, so they are NOT collapsed to one number — confirm by VIN. The 2025 P250 engine is carryover. <b>HELD:</b> the P400 I6 and SVR V8 pump numbers — nothing verified for either. The 2.0 diesel pump (JDE40572) is a different part on a car the US does not get. Grey rows.'
},
{
partId: 'radiator', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Radiator — 2025 Jaguar F-Pace — HELD (No Primary Number Verified)',
oemBrand: 'Jaguar spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Jaguar primary source read this run pins a radiator part number to the 2025 F-Pace — the sources reached cover coolant quality only. No number is headlined rather than guessed; confirm by VIN and engine, and note the charge-air and auxiliary cooling hardware on the turbo and supercharged cars are separate parts again from the main radiator. Grey rows are placeholders only.'
},
{
partId: 'pcv-valve', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'PCV Valve / Crankcase Ventilation — 2025 Jaguar F-Pace — HELD (No F-Pace Primary Number Verified)',
oemBrand: 'Jaguar spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Jaguar catalog line naming the F-Pace was verified this run for the crankcase-ventilation hardware on any of the three engines, so no number is headlined. Treat any simple screw-in \'PCV valve\' listing for this car with suspicion until the ventilation layout for the exact engine is confirmed by VIN at a Jaguar parts counter — on modern Ingenium engines ventilation is handled inside the cam-cover / oil-separator hardware, not by a standalone valve of the old pattern. Grey rows are placeholders only.'
},
{
partId: 'serpentine-belt', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Drive Belt (Serpentine) — 2025 Jaguar F-Pace (P250 2.0: T2R21156 / C2D19766, Check Fitment — Carried; P400 / SVR HELD)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T2R21156 (second catalogue number C2D19766 — check fitment)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T2R21156', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T2R21156', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'C2D19766', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: BOTH catalogue numbers are carried from this catalog\'s live 2021-2024 F-Pace belt entry (engine-scoped to the 2.0 there) — Jaguar\'s Trade Parts Catalogue (F-PACE DRIVE BELT, 2.0TP) lists <b>T2R21156</b> outright and <b>C2D19766</b> under \'Check fitment with Retailer\'. Lay the new belt against the old one and confirm rib count and length before fitting; inspect the automatic tensioner with the belt — it is the usual failure point. <b>HELD:</b> the P400 and SVR belt numbers (the P400\'s belt also works around its 48V starter-generator — do not assume the 2.0 belt fits it). No aftermarket cross was maker-verified, so no aftermarket row is published. Grey rows.'
},
{
partId: 'fuel-filter', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Fuel Filter — 2025 Jaguar F-Pace — HELD (No Serviceable Filter Verified in Sources Read)',
oemBrand: 'Jaguar spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no source read this run lists a fuel filter as a service item for the 2025 F-Pace or prints a filter part number — the fuel sources reached cover octane, tank volume and refuelling only. No in-line filter number is headlined rather than borrowed from an older Jaguar or a universal listing; on cars of this design filtration typically lives with the in-tank fuel delivery module, so treat any screw-on filter sold for this car with suspicion and confirm the fuel-system layout by VIN before ordering anything. Grey rows are placeholders only.'
},
{
partId: 'alternator', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Alternator / Starter-Generator — 2025 Jaguar F-Pace — HELD (No Primary Number Verified; P400 Is 48V MHEV)',
oemBrand: 'Jaguar spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Jaguar primary source read this run pins a charging or starting machine number to the 2025 F-Pace for any engine. Two cautions that ARE settled: the <b>P400 charges and assists starting through its 48V mild-hybrid starter-generator system</b> (US spec data lists a hybrid starter generator on that car), so a conventional alternator listing for a P400 is a red flag; and on any of the three cars a no-crank or charging complaint starts with the 12V battery and its connections, the common failure. Order any machine by VIN and engine. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Front Brake Pads — 2025 Jaguar F-Pace (P250 — By Front Disc Size, Carried; P400 / SVR HELD)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4N13434 (325 mm discs) — pick your disc size below',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4N13434', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4N13434', price: '—', where: 'eBay', nolisting: true }
],
variants: [
{
label: '350 mm discs (Standard)', oemBrand: 'Jaguar (OEM)', oemPart: 'T2H16147',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T2H16147', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T2H16147', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 350 mm Standard pad: <b>T2H16147</b> (Jaguar Trade Parts Catalogue, via the live entry). The 350 mm Performance pad from the same catalogue is <b>T4N14764</b> — Standard and Performance are different pads on the same disc size; confirm which the car takes by VIN.'
}
],
companion: 'Disclosure: the pad families are carried from this catalog\'s live 2021-2024 F-Pace front-pad entry (Jaguar\'s Trade Parts Catalogue, F-PACE brakes): 325 mm = <b>T4N13434</b>; 350 mm Standard = <b>T2H16147</b>; 350 mm Performance = <b>T4N14764</b>. <b>Measure the disc first, then order</b> — and note the open flag: US 2025 specification tables print a 14.0 in (about 356 mm) front rotor for the P250, which does not map cleanly onto the catalogue\'s 325/350 mm split, so the disc on the car is the authority. <b>HELD, as in the live entry:</b> ALL P400 I6 and SVR brake numbers — their front discs are larger than the catalogue options above and no Jaguar-naming source for those setups was verified. Grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 Jaguar F-Pace (Non-SVR: J9C14009 — Carried; SVR HELD)',
oemBrand: 'Jaguar (OEM)', oemPart: 'J9C14009 (non-SVR)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'J9C14009', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'J9C14009', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: rear pads <b>J9C14009</b> are carried from this catalog\'s live 2021-2024 F-Pace rear-pad entry (Jaguar\'s Trade Parts Catalogue, F-PACE brakes, all non-SVR; Brembo cross P 86 029 recorded there) — confirm by VIN for a 2025 car. US 2025 spec data gives the non-SVR rear rotor at 12.8 in, consistent with the carried setup. <b>SVR cars take different rear brakes — HELD, not covered here.</b> Rear calipers carry the electric parking brake: put them in service mode with a scan tool before pushing pistons back, never force them. Grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Front Brake Rotors — 2025 Jaguar F-Pace (P250 — By Disc Size, Pack of 2, Carried; P400 / SVR HELD)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4A34339 (325 mm discs, pack of 2) — pick your disc size below',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4A34339 (pack of 2)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A34339 (pack of 2)', price: '—', where: 'eBay', nolisting: true }
],
variants: [
{
label: '350 mm discs', oemBrand: 'Jaguar (OEM)', oemPart: 'T4A2343 (pack of 2)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4A2343 (pack of 2)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A2343 (pack of 2)', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 350 mm front disc: <b>T4A2343</b>, sold as a pack of 2 (Jaguar Trade Parts Catalogue, via the live entry). Some aftermarket cross data writes this disc\'s OE number as T4A2342 — if a cross-reference shows T4A2342, confirm by VIN/disc measurement before ordering.'
}
],
companion: 'Disclosure: carried from this catalog\'s live 2021-2024 F-Pace front-rotor entry (Jaguar\'s Trade Parts Catalogue, F-PACE BRAKE DISC, 2016– All): 325 mm = <b>T4A34339</b>, 350 mm = <b>T4A2343</b>, both sold as a pack of 2; front wear sensor from the same catalogue: <b>T4A13370</b> — replace with the pads. Measure the disc before ordering (see the front pads entry for the US-spec 14.0 in flag). <b>HELD:</b> the aftermarket disc cross (retailer data conflates T4A2342/T4A2343) and ALL P400/SVR disc numbers, as in the live entry. Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 Jaguar F-Pace (Non-SVR: T4A2061, Pack of 2 — Carried; SVR HELD)',
oemBrand: 'Jaguar (OEM)', oemPart: 'T4A2061 (pack of 2, non-SVR)',
rows: [
{ brand: 'Jaguar (OEM)', part: 'T4A2061 (pack of 2)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM)', part: 'T4A2061 (pack of 2)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: rear discs <b>T4A2061</b>, pack of 2, carried from this catalog\'s live 2021-2024 F-Pace rear-rotor entry (Jaguar\'s Trade Parts Catalogue, F-PACE BRAKE DISC, 2016– All, non-SVR). Matching rear pads: <b>J9C14009</b>; rear wear sensor from the same catalogue: <b>T4A3216</b> (both per the live entry). <b>SVR cars take a different, single-sold rear disc — HELD, not covered here.</b> No aftermarket cross was verified and none is guessed. Grey rows.'
},
{
partId: 'differential-fluid', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Differential / Transfer Case Fluid — 2025 Jaguar F-Pace AWD — HELD (No Primary Spec Verified)',
oemBrand: 'Jaguar spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Jaguar primary source read this run prints the front differential, rear differential or transfer case fluid type, grade or capacity for the 2025 F-Pace, so no driveline fluid is headlined rather than borrowed from another JLR model or a retailer chart. Two warnings that ARE settled: the differential oils and the transfer case oil are <b>separate fluids in separate housings</b>, and none of them is the transmission\'s JDE26444 / LifeguardFluid 8. The slot stays HELD until a Jaguar primary source for the 2025 car is read; confirm all three specs by VIN at a Jaguar parts counter. Grey rows are placeholders only.'
},
// Batch 1180: Jaguar F-Pace 2026 layer — built 2026-12-15.
{
partId: 'engine-specs', make: 'Jaguar', model: 'F-Pace', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Jaguar F-Pace (Three Powertrains Only — 2.0L Turbo Four / 3.0L MHEV Six / SVR 5.0L Supercharged V8 — EPA Verified For 2026)',
oemBrand: 'Jaguar spec', oemPart: 'Three powertrains, all Automatic (S8), all Premium Gasoline (EPA FuelEconomy.gov 2026 listing): 2.0 L 4-cyl Turbo; 3.0 L 6-cyl Turbo + Supercharger MHEV; 5.0 L 8-cyl Supercharger (SVR). No diesel and no plug-in hybrid is offered on the 2026 US car',
rows: [
{ brand: 'Jaguar spec', part: 'Three powertrains, all Automatic (S8), all Premium Gasoline (EPA FuelEconomy.gov 2026 listing): 2.0 L 4-cyl Turbo; 3.0 L 6-cyl Turbo + Supercharger MHEV; 5.0 L 8-cyl Supercharger (SVR). No diesel and no plug-in hybrid is offered on the 2026 US car', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Three powertrains, all Automatic (S8), all Premium Gasoline (EPA FuelEconomy.gov 2026 listing): 2.0 L 4-cyl Turbo; 3.0 L 6-cyl Turbo + Supercharger MHEV; 5.0 L 8-cyl Supercharger (SVR). No diesel and no plug-in hybrid is offered on the 2026 US car', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 from a primary source read first-hand this run. EPA FuelEconomy.gov certifies the 2026 F-Pace in exactly three configurations — <b>2.0 L, 4 cyl, Automatic (S8), Turbo, Premium Gasoline</b> (MSRP $57,000); <b>F-Pace MHEV 3.0 L, 6 cyl, Automatic (S8), Turbo, Supercharger, Premium Gasoline</b> (MSRP $66,500); <b>F-Pace SVR 5.0 L, 8 cyl, Automatic (S8), Supercharger, Premium Gasoline</b> (MSRP $92,400) — EPA ids 48985 / 48986 / 48987. These are the P250, P400 and SVR 575 Edition powertrains of the live 2025 layer. <b>Not headlined as 2026-verified, because no 2026 primary source opened first-hand this run prints them:</b> the horsepower and torque figures — the live 2025 layer verified 246 hp / 269 lb-ft (2.0L), 395 hp / 406 lb-ft (3.0L) and 567 hp / 516 lb-ft (SVR 575 Edition) from Jaguar\'s own pages for 2025, and secondary 2026 coverage repeats them unchanged, recorded here as carried context only. <b>2026 is the final model year</b> — Jaguar ended combustion production in December 2025; the F-Pace is the one Jaguar that carried into US model year 2026. <b>Engine-split warning:</b> the three powertrains share almost no service parts — filters, plugs and quantities split by powertrain throughout this layer; never order off another powertrain\'s entry. <b>Fences:</b> the E-Pace is a different picker model, and no US 2026 diesel or P400e plug-in hybrid exists. Grey rows.'
},
{
partId: 'engine-oil', make: 'Jaguar', model: 'F-Pace', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Jaguar F-Pace (SAE 0W-20, STJLR.03.5006 — CARRIED From The Live F-Pace Layers; Capacity HELD)',
oemBrand: 'Jaguar spec', oemPart: 'SAE 0W-20 meeting STJLR.03.5006 — CARRIED from the live 2021-2025 F-Pace layers, see companion; capacity HELD for every powertrain',
rows: [
{ brand: 'Jaguar spec', part: 'SAE 0W-20 meeting STJLR.03.5006 — CARRIED from the live 2021-2025 F-Pace layers, see companion; capacity HELD for every powertrain', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'SAE 0W-20 meeting STJLR.03.5006 — CARRIED from the live 2021-2025 F-Pace layers, see companion; capacity HELD for every powertrain', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Jaguar primary source read this run prints an oil spec or capacity. CARRIED CONTEXT (labelled): the live F-Pace engine-oil entries (2021-2024 and 2025) specify <b>SAE 0W-20 meeting Jaguar Land Rover STJLR.03.5006</b> (superseding STJLR.51.5122) for the petrol Ingenium engines, corroborated by Castrol\'s own EDGE Professional EC 0W-20 data sheets (approved for STJLR.03.5006 / STJLR.51.5122, ACEA C5) read for the 2025 layer. <b>Capacity HELD for all three 2026 powertrains</b> — it was held through both live layers: third-party figures for the 2.0L alone run from about 5.0 to 7.0 L and the handbook capacity table sits behind the VIN-gated iGuide, so no capacity is asserted here; fill per the level procedure in the car\'s own book. <b>Trap:</b> an oil that is merely 0W-20 is not the spec — it must carry the STJLR.03.5006 approval. Grey rows.'
},
{
partId: 'oil-filter', make: 'Jaguar', model: 'F-Pace', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Jaguar F-Pace (Filter Splits By Powertrain — Numbers CARRIED From The Live F-Pace Layers, SVR HELD)',
oemBrand: 'Jaguar spec', oemPart: 'Engine oil filter (each) — number CARRIED from the live 2021-2025 F-Pace layers, see companion; SVR V8 filter HELD',
rows: [
{ brand: 'Jaguar spec', part: 'Engine oil filter (each) — number CARRIED from the live 2021-2025 F-Pace layers, see companion; SVR V8 filter HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Engine oil filter (each) — number CARRIED from the live 2021-2025 F-Pace layers, see companion; SVR V8 filter HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Jaguar primary source read this run prints a filter number. CARRIED CONTEXT (labelled): the live F-Pace oil-filter entries record, from Jaguar\'s own Trade Parts Catalogue, <b>2.0L four: JDE37128</b> (with the T2R47312 qualifier noted there) and <b>3.0L six: T2R47312</b> — two different filters; the 2025 layer carried exactly this split and held the SVR V8 filter, and the SVR filter stays <b>HELD</b> here too. Those numbers are named here only as carried context, never as a 2026 headline. <b>Warnings:</b> never order the other powertrain\'s filter, and never a Land Rover LR-prefixed equivalent on a Jaguar headline. Match the filter removed or confirm by VIN at a Jaguar parts counter. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Jaguar', model: 'F-Pace', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Jaguar F-Pace (2.0L Element CARRIED From The Live F-Pace Layers; 3.0L And SVR Elements HELD)',
oemBrand: 'Jaguar spec', oemPart: 'Engine air filter element (each) — 2.0L number CARRIED from the live 2021-2025 F-Pace layers, see companion; 3.0L and SVR elements HELD',
rows: [
{ brand: 'Jaguar spec', part: 'Engine air filter element (each) — 2.0L number CARRIED from the live 2021-2025 F-Pace layers, see companion; 3.0L and SVR elements HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Engine air filter element (each) — 2.0L number CARRIED from the live 2021-2025 F-Pace layers, see companion; 3.0L and SVR elements HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED in part — labelled honestly, not 2026 verification. No 2026 Jaguar primary source read this run prints an air-filter number. CARRIED CONTEXT (labelled): the live F-Pace engine-air-filter entries record <b>T4A6124</b> for the 2.0L car, verified for the F-Pace by name in Jaguar\'s Trade Parts Catalogue, and the 2025 layer carried it for the P250 while holding the 3.0L and SVR elements — those two stay <b>HELD</b> here as well; their elements are not asserted to be this one. That number is named here only as carried context, never as a 2026 headline. <b>Fence:</b> the E-Pace takes a different element (T2H8107 in its own layer) — never cross the two models. Confirm by VIN before buying. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Jaguar', model: 'F-Pace', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Jaguar F-Pace (Number CARRIED From The Live F-Pace Layers)',
oemBrand: 'Jaguar spec', oemPart: 'Cabin air filter (each) — number CARRIED from the live 2021-2025 F-Pace layers, see companion',
rows: [
{ brand: 'Jaguar spec', part: 'Cabin air filter (each) — number CARRIED from the live 2021-2025 F-Pace layers, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Cabin air filter (each) — number CARRIED from the live 2021-2025 F-Pace layers, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Jaguar primary source read this run prints a cabin-filter number. CARRIED CONTEXT (labelled): the live F-Pace cabin-air-filter entries record <b>C2S52338</b>, verified for the F-Pace by name in Jaguar\'s Trade Parts Catalogue, and the 2025 layer carried the same number. It is named here only as carried context, never as a 2026 headline. <b>Trap:</b> charcoal and plain-paper versions circulate under neighbouring numbers — match the number on the filter removed, or confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Jaguar', model: 'F-Pace', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Jaguar F-Pace (Number HELD For 2026 — Set Of 4 / Set Of 6 / Set Of 8 By Powertrain, Order By VIN)',
oemBrand: 'Jaguar spec', oemPart: 'Spark plugs — number HELD for 2026, see companion; whole-job quantity splits by powertrain: set of 4 (2.0L), set of 6 (3.0L), set of 8 (SVR V8)',
rows: [
{ brand: 'Jaguar spec', part: 'Spark plugs — number HELD for 2026, see companion; whole-job quantity splits by powertrain: set of 4 (2.0L), set of 6 (3.0L), set of 8 (SVR V8)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Spark plugs — number HELD for 2026, see companion; whole-job quantity splits by powertrain: set of 4 (2.0L), set of 6 (3.0L), set of 8 (SVR V8)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 plug number for any powertrain, so none is headlined — the job quantities are the only headline (<b>set of 4</b> for the 2.0L four, <b>set of 6</b> for the 3.0L six, <b>set of 8</b> for the SVR V8; a single plug is never the job). The earlier-year pairing is named here only as do-not-carry context: <b>JDE38685</b> was carried through the live layers for the 2.0L car ONLY, while the 3.0L and SVR OE plug numbers were already HELD in the 2025 layer — none of that is asserted for 2026. <b>Warnings:</b> the three powertrains do not share plugs; do not substitute across them. Order by VIN and match the number on a plug removed from the car. Buy the genuine plug when the number is confirmed — counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Jaguar', model: 'F-Pace', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Jaguar F-Pace (OAT Extended-Life, STJLR.651.5003, 50/50 — CARRIED From The Live F-Pace Layers; Bottle Number And Capacity HELD)',
oemBrand: 'Jaguar spec', oemPart: 'OAT extended-life coolant meeting STJLR.651.5003, 50/50 — CARRIED from the live 2021-2025 F-Pace layers, see companion; bottle number and capacity HELD',
rows: [
{ brand: 'Jaguar spec', part: 'OAT extended-life coolant meeting STJLR.651.5003, 50/50 — CARRIED from the live 2021-2025 F-Pace layers, see companion; bottle number and capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'OAT extended-life coolant meeting STJLR.651.5003, 50/50 — CARRIED from the live 2021-2025 F-Pace layers, see companion; bottle number and capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Jaguar primary source read this run prints a coolant spec or capacity. CARRIED CONTEXT (labelled): the live F-Pace coolant entries specify <b>OAT extended-life coolant meeting STJLR.651.5003, used 50/50</b>, recorded there from the FUCHS JLR fluids brochure behind the live layer. The genuine bottle number and the system capacity were held in both live layers and stay <b>HELD</b> here. <b>Traps:</b> never green/universal IAT coolant, never mix chemistries, and never top up an OAT system with a silicated coolant. Confirm in the 2026 book before buying. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Jaguar', model: 'F-Pace', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Jaguar F-Pace (8-Speed Automatic Verified For 2026 — Fluid JDE26444 / ZF LifeguardFluid 8 CARRIED From The Live F-Pace Layers)',
oemBrand: 'Jaguar spec', oemPart: 'Jaguar JDE26444 (= ZF LifeguardFluid 8) — CARRIED from the live 2021-2025 F-Pace layers; gearbox verified for 2026, capacity and interval HELD, see companion',
rows: [
{ brand: 'Jaguar spec', part: 'Jaguar JDE26444 (= ZF LifeguardFluid 8) — CARRIED from the live 2021-2025 F-Pace layers; gearbox verified for 2026, capacity and interval HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Jaguar JDE26444 (= ZF LifeguardFluid 8) — CARRIED from the live 2021-2025 F-Pace layers; gearbox verified for 2026, capacity and interval HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026: the gearbox itself — the EPA certifies every 2026 F-Pace configuration as <b>Automatic (S8)</b>, the 8-speed automatic, for all three powertrains. CARRIED CONTEXT (labelled, not 2026 verification): the live F-Pace transmission-fluid entries specify <b>Jaguar JDE26444, which is ZF LifeguardFluid 8</b>, recorded there from ZF\'s own approved-oils list for the ZF 8HP family (the live US spec data names the 8HP51 behind the 2.0L and the 8HP76 behind the 3.0L). Capacity and service interval were held in the live layers and stay <b>HELD</b>. <b>Trap:</b> LifeguardFluid 9 is the transverse 9-speed fluid (the E-Pace\'s gearbox) — it is NOT interchangeable with LifeguardFluid 8 despite the shared Jaguar number family, and generic multi-vehicle ATF is not the spec. Confirm by VIN before buying. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Jaguar', model: 'F-Pace', y0: 2026, y1: 2026,
title: '12V Battery — 2026 Jaguar F-Pace (Numbers CARRIED From The Live F-Pace Layers; Group Size And Rating HELD)',
oemBrand: 'Jaguar spec', oemPart: '12V battery (each) — numbers CARRIED from the live 2021-2025 F-Pace layers, see companion; group size and rating HELD',
rows: [
{ brand: 'Jaguar spec', part: '12V battery (each) — numbers CARRIED from the live 2021-2025 F-Pace layers, see companion; group size and rating HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: '12V battery (each) — numbers CARRIED from the live 2021-2025 F-Pace layers, see companion; group size and rating HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Jaguar primary source read this run prints a battery size or rating. CARRIED CONTEXT (labelled): the live F-Pace battery entries record the Jaguar numbers <b>T4A14084 / T4A14085</b> with a check-fitment qualifier, and the 2025 layer carried them while holding the group size and Ah rating — both stay <b>HELD</b> here. Those numbers are named here only as carried context, never as a 2026 headline. <b>Match the size, rating and terminal layout printed on your current battery\'s label</b> and confirm by VIN; the 3.0L car is a 48V mild hybrid but its service battery is still a conventional 12V unit — never substitute a 48V component for it. Grey rows.'
},
{
partId: 'fuel', make: 'Jaguar', model: 'F-Pace', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Jaguar F-Pace (Premium Gasoline, EPA — Combined 24 MPG (2.0L) / 21 MPG (3.0L MHEV) / 17 MPG (SVR), Tank 21.9 gal — Verified For 2026, Split By Powertrain)',
oemBrand: 'Jaguar spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2026 listing) — 2.0L: 24 MPG combined (22 city / 27 hwy), 526 miles range; MHEV 3.0L: 21 MPG (19/25), 460 miles; SVR 5.0L: 17 MPG (15/21), 372 miles; tank 21.9 gal',
rows: [
{ brand: 'Jaguar spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listing) — 2.0L: 24 MPG combined (22 city / 27 hwy), 526 miles range; MHEV 3.0L: 21 MPG (19/25), 460 miles; SVR 5.0L: 17 MPG (15/21), 372 miles; tank 21.9 gal', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listing) — 2.0L: 24 MPG combined (22 city / 27 hwy), 526 miles range; MHEV 3.0L: 21 MPG (19/25), 460 miles; SVR 5.0L: 17 MPG (15/21), 372 miles; tank 21.9 gal', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 from a primary source read first-hand this run. EPA FuelEconomy.gov certifies the <b>2026 Jaguar F-Pace 2.0 L</b> at <b>24 MPG combined (22 city / 27 hwy), 526 miles total range, $2,800 annual fuel cost, MSRP $57,000</b>; the <b>F-Pace MHEV 3.0 L</b> at <b>21 MPG combined (19/25), 460 miles, $3,200/yr, MSRP $66,500</b>; and the <b>F-Pace SVR 5.0 L</b> at <b>17 MPG combined (15/21), 372 miles, $3,950/yr, MSRP $92,400</b> — all Premium Gasoline, all Automatic (S8). The EPA mobile page for the 2.0L car (id 48985) prints <b>tank size 21.9 gallons</b>, consistent with all three ranges at their combined ratings. <b>Never blend them:</b> the SVR uses roughly 40 percent more fuel per mile than the 2.0L car. Annual-cost figures move with EPA fuel-price dates (other EPA mirrors print different costs for the same car), so the MPG / range / tank figures are the stable record. <b>Fence:</b> the E-Pace EPA lines are a different car. This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
},
// Batch 2653: Jaguar F-Pace 2025 engine/transmission assemblies (340-tree reopen, 38 part types) - 2026-12-29
{
partId: 'engine-assembly', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 Jaguar F-Pace',
oemBrand: 'Jaguar (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Jaguar (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Jaguar source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2652-2656). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV takes the 2.0L turbo I4 GAS (P250), the 3.0L turbo I6 GAS mild-hybrid (P400) or the 5.0L supercharged V8 GAS (SVR) for 2025 depending on trim - the three assemblies do NOT interchange, and there is no diesel US F-Pace on this generation. Order by the VIN engine code and trim; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Jaguar', model: 'F-Pace', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 Jaguar F-Pace',
oemBrand: 'Jaguar (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Jaguar (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Jaguar source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2652-2656). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: an 8-speed automatic only, AWD - units differ by engine and they do NOT interchange. Order by the unit actually fitted and engine; TCM programming and adaptation relearn with capable Jaguar tooling after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 3014: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'engine-assembly', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Engine Assembly (Complete / Long Block) \u2014 2021-2024 Jaguar F-Pace',
oemBrand: 'Jaguar / JLR (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Jaguar / JLR (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar / JLR (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Jaguar/JLR source read in this build (2027-01-01 engine/transmission assembly stocking, batches 3012-3016). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This pick\'s verified catalog entries cover the petrol Ingenium engines (P250 2.0 I4: oil filter JDE37128, plugs JDE38685, SAE 0W-20 STJLR.03.5006; OAT coolant STJLR.651.5003 50/50). Engines in this range do not substitute for each other - order by the VIN and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 3014: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'transmission-assembly', make: 'Jaguar', model: 'F-Pace', y0: 2021, y1: 2024,
title: 'Transmission Assembly (Complete) \u2014 2021-2024 Jaguar F-Pace',
oemBrand: 'Jaguar / JLR (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Jaguar / JLR (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Jaguar / JLR (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Jaguar/JLR source read in this build (2027-01-01 engine/transmission assembly stocking, batches 3012-3016). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes, per this catalog\'s verified entries: the longitudinal ZF 8-speed automatic (8HP family) on Jaguar oil JDE26444 / 02JDE26444 (ZF LifeguardFluid 8) only - do NOT use LifeguardFluid 9, which is the transverse 9HP fluid. Order by VIN; TCM programming / adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,16034,16035,16036,16037,16038,16039,16040,16041,16042,16043,16044,16045,16046,16047,16048,16049,16050,16051,16052,16053,16054,16055,16056,16057,16058,16059,16060,16061,16062,16063,16064,16065,16066,16067,16068,16069,16070,16071,24351,24352,24353,24354,24355,24356,24357,24358,24359,24360,54183,54184,54905,54906]);
