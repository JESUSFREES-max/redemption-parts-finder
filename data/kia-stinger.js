RPF_REGISTER("kia|stinger", [
{
partId: 'oil-filter', make: 'Kia', model: 'Stinger', engine: '2.0L Turbo', y0: 2018, y1: 2021,
title: 'Oil Filter — 2018–2021 Kia Stinger (2.0L Turbo)',
oemBrand: 'Kia (OEM)', oemPart: '26300-35505',
rows: [
{ brand: 'Kia (OEM)', part: '26300-35505', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B077W4K176?tag=redemptionm06-20' },
{ brand: 'Kia (OEM)', part: '26300-35505', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on filter. Kia\'s own TSB ENG222 for this engine names the "spin on oil filter housing (<b>26300-35505</b> or 26300-35504)" on the Stinger 2.0L T-GDI — the -35505 is the current number, the -35504 its predecessor; MAHLE\'s catalog crosses the same chain (OC 1673). <b>2.0T ONLY</b> — the 3.3T takes a cartridge (separate entry) and the 2022–2023 2.5T filter is not verified yet. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Kia', model: 'Stinger', engine: '3.3L Turbo', y0: 2018, y1: 2023,
title: 'Oil Filter (Cartridge) — 2018–2023 Kia Stinger (3.3L Turbo)',
oemBrand: 'Kia (OEM)', oemPart: '26320-3LTA0',
rows: [
{ brand: 'WIX', part: 'WL10237', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'WIX', part: 'WL10237', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Kia (OEM)', part: '26320-3LTA0', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE element (service kit with O-rings) — not a spin-on can. Purflux\'s own catalog confirms a cartridge element for the "KIA Stinger 3.3 T-Gdi" (engine G6DP), and the OE number <b>26320-3LTA0</b> with the WIX <b>WL10237</b> cross is the pair carried in verified listing spec data naming the Stinger 2018–2023 — graded in the research file; a direct Kia EPC hit is still wanted, so confirm by VIN if anything on the listing disagrees. <b>Traps:</b> the 2.0T\'s spin-on 26300-35505 does NOT fit this engine, and the transverse 2.5 cars\' cartridge must not be carried over to any Stinger. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Kia', model: 'Stinger', engine: '2.0L Turbo', y0: 2018, y1: 2021,
title: 'Engine Air Filter — 2018–2021 Kia Stinger (2.0L Turbo)',
oemBrand: 'Kia (OEM)', oemPart: '28113-J5100',
rows: [
{ brand: 'Luber-finer', part: 'AF10017', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Luber-finer', part: 'AF10017', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Kia (OEM)', part: '28113-J5100', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter — the 2.0T takes ONE element, Kia <b>28113-J5100</b>. Champ/Luber-finer\'s own new-product data lists exactly that OE number against its <b>AF10017</b> for the "Kia Stinger 2.0L". <b>Not</b> the 3.3T\'s filters — the V6 car takes TWO different elements (separate entry). The 2022–2023 2.5T filter is not verified yet and is not guessed from this number. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Kia', model: 'Stinger', engine: '3.3L Turbo', y0: 2018, y1: 2023,
title: 'Engine Air Filters (Two — Left + Right) — 2018–2023 Kia Stinger (3.3L Turbo)',
oemBrand: 'Kia (OEM)', oemPart: '28113-J5300 (left) / 28113-J5350 (right) — pick your side below',
rows: [
{ brand: 'Luber-finer', part: 'AF10016L (left side)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Luber-finer', part: 'AF10016L (left side)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Kia (OEM)', part: '28113-J5300 (left side)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which side air filter do you need? (the 3.3T has TWO, and they are different)',
helpText: 'The 3.3T breathes through two separate airboxes, one per bank, and the left and right elements are DIFFERENT parts that do not interchange. Order by side — driver side is LEFT on a US car. Most owners replace both at the same service; if you are doing the pair, you need one of EACH side.',
options: [
{ label: 'Left (driver side) — 28113-J5300', useEntry: true },
{ label: 'Right (passenger side) — 28113-J5350', oemBrand: 'Kia (OEM)', oemPart: '28113-J5350',
rows: [
{ brand: 'Luber-finer', part: 'AF10016R (right side)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Luber-finer', part: 'AF10016R (right side)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Kia (OEM)', part: '28113-J5350 (right side)', price: '—', where: 'eBay', nolisting: true }
],
note: 'The RIGHT element: Kia <b>28113-J5350</b> — Champ/Luber-finer\'s own data lists it against its <b>AF10016R</b> for the "Kia Stinger 3.3L Right Side". It is NOT the same part as the left filter even though the two look alike at a glance.' }
]
},
companion: 'The LEFT element: Kia <b>28113-J5300</b> — Champ/Luber-finer\'s own new-product data lists it against its <b>AF10016L</b> for the "Kia Stinger 3.3L Left Side" (the Genesis G70 3.3L twin uses the same pair). <b>Warning:</b> a single-filter listing for this engine is wrong by definition — this car always takes the sided pair. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Kia', model: 'Stinger', engine: '2.0L Turbo', y0: 2018, y1: 2021,
title: 'Spark Plugs — 2018–2021 Kia Stinger (2.0L Turbo)',
oemBrand: 'Kia (OEM spec)', oemPart: 'SILZKR8H9G',
rows: [
{ brand: 'NGK', part: 'SILZKR8H9G', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKR8H9G', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 4, iridium. Kia\'s Stinger CK service-manual specifications name the plug type <b>SILZKR8H9G</b> with a factory gap of <b>0.8–0.9 mm (0.031–0.035 in)</b>, and NGK\'s fitment data scopes this plug to the Stinger CK <b>2.0 T-GDI only</b>. <b>2.0T ONLY</b> — the 3.3T and 2.5T plugs are not verified from a primary source yet (the 0.022 in gap repeated online for the 3.3T is a tuner recommendation for modified cars, NOT a Kia factory spec — do not set plugs to it on a stock car). No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Kia', model: 'Stinger', engine: '2.0L Turbo', y0: 2018, y1: 2021,
title: 'Engine Oil (0W-30) — 2018–2021 Kia Stinger (2.0L Turbo)',
oemBrand: 'Kia (OEM spec)', oemPart: 'SAE 0W-30, API SN or ACEA C2 — 5.7 L / 6.02 US qt',
rows: [
{ brand: 'Kia (OEM spec)', part: '0W-30 (API SN or ACEA C2)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM spec)', part: '0W-30 (API SN or ACEA C2)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Stinger manual\'s lubricants table (corroborated by Kia TSB PS558 for the CK) gives the 2.0T drain-and-refill capacity <b>5.7 L (6.02 US qt)</b> in <b>SAE 0W-30</b>, API SN or ACEA C2. No bottle part number is published — Kia does not verify one in the manual. The 3.3T takes more oil in a different grade (separate entry). No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Kia', model: 'Stinger', engine: '3.3L Turbo', y0: 2018, y1: 2023,
title: 'Engine Oil (5W-30) — 2018–2023 Kia Stinger (3.3L Turbo)',
oemBrand: 'Kia (OEM spec)', oemPart: 'SAE 5W-30 — 6.9 L / 7.29 US qt',
rows: [
{ brand: 'Kia (OEM spec)', part: '5W-30 full synthetic', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM spec)', part: '5W-30 full synthetic', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — every Stinger manual checked gives the 3.3T the same fill: <b>6.9 L (7.29 US qt)</b> of <b>SAE 5W-30</b>. The spec wording tightens by year: the 2018–2021 books (and Kia TSB PS558) word it API SM/ILSAC GF-4 or above / ACEA A3, while the 2022–2023 book words it <b>full synthetic, ACEA A5/B5</b> — a current-spec full-synthetic 5W-30 satisfies both. No bottle part number is published — Kia does not verify one in the manuals. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Kia', model: 'Stinger', engine: '2.5L Turbo', y0: 2022, y1: 2023,
title: 'Engine Oil (0W-30) — 2022–2023 Kia Stinger (2.5L Turbo)',
oemBrand: 'Kia (OEM spec)', oemPart: 'SAE 0W-30 full synthetic, API SN PLUS/SP or ILSAC GF-6',
rows: [
{ brand: 'Kia (OEM spec)', part: '0W-30 full synthetic (API SP / ILSAC GF-6)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM spec)', part: '0W-30 full synthetic (API SP / ILSAC GF-6)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2023 Stinger manual gives the 2.5T <b>full synthetic SAE 0W-30, API SN PLUS/SP or ILSAC GF-6</b>, and the capacity SPLITS by drivetrain: <b>6.4 L (6.76 US qt) RWD, 6.0 L (6.34 US qt) AWD</b> — check which car you have before you pour. No bottle part number is published — Kia does not verify one in the manual. This engine\'s oil FILTER is not verified yet and is not published rather than guessed from the transverse-engine 2.5 cars. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Kia', model: 'Stinger', y0: 2018, y1: 2023,
title: 'Coolant / Antifreeze — 2018–2023 Kia Stinger',
oemBrand: 'Kia (OEM spec)', oemPart: 'Ethylene Glycol for Aluminum Radiator',
rows: [
{ brand: 'Kia (OEM)', part: 'Ethylene Glycol Coolant (aluminum radiator)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM)', part: 'Ethylene Glycol Coolant (aluminum radiator)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — all Stinger manuals checked call for an <b>ethylene-glycol coolant for an aluminum radiator</b> (mixture of antifreeze and distilled water). Capacities differ by engine: 2.0T <b>8.8 L</b>, 2.5T <b>9.5 L</b> (plus a separate 2.7 L water-cooled-intercooler circuit), 3.3T <b>11.6 L</b>. <b>Traps:</b> never green/universal coolant, never mix chemistries, only distilled water for mixing. No bottle part number is published — no Kia coolant bottle number was verified for this car. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Kia', model: 'Stinger', y0: 2018, y1: 2021,
title: 'Transmission Fluid (ATF SP-IV-RR) — 2018–2021 Kia Stinger (8-Speed Automatic)',
oemBrand: 'Kia (OEM spec)', oemPart: 'Kia Genuine ATF SP-IV-RR',
rows: [
{ brand: 'Kia (OEM spec)', part: 'ATF SP-IV-RR', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM spec)', part: 'ATF SP-IV-RR', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2018–2021 Stinger manual\'s lubricants table specifies <b>GS ATF SP-IV-RR / Kia genuine ATF SP-IV-RR</b> for the 8-speed automatic (both engines), capacity <b>9.2 L (9.71 US qt)</b>. Note the suffix: this generation\'s book says <b>SP-IV-RR</b>, while the 2022–2023 book words its fluid SP-IV (separate entry) — match the fluid to your car\'s manual, and do not substitute a generic multi-vehicle ATF that does not name the spec. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Kia', model: 'Stinger', y0: 2022, y1: 2023,
title: 'Transmission Fluid (ATF SP-IV) — 2022–2023 Kia Stinger (8-Speed Automatic)',
oemBrand: 'Kia (OEM spec)', oemPart: 'Kia Genuine ATF SP-IV',
rows: [
{ brand: 'Kia (OEM spec)', part: 'ATF SP-IV', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM spec)', part: 'ATF SP-IV', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2022–2023 Stinger manual specifies <b>SK ATF SP-IV, MICHANG ATF SP-IV, NOCA ATF SP-IV, Kia genuine ATF SP-IV</b> for the 8-speed automatic, capacity <b>9.2 L (9.72 US qt)</b>. The wording changed from the 2018–2021 book\'s SP-IV-RR (separate entry) — follow your own car\'s manual, and do not substitute a generic multi-vehicle ATF that does not name SP-IV. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Kia', model: 'Stinger', y0: 2018, y1: 2021,
title: 'Brake Fluid (DOT 3 or DOT 4) — 2018–2021 Kia Stinger',
oemBrand: 'Kia (OEM spec)', oemPart: 'DOT 3 or DOT 4 (FMVSS116)',
rows: [
{ brand: 'Kia (OEM)', part: 'DOT 4', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM)', part: 'DOT 4', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2018–2021 Stinger manuals call for brake fluid meeting <b>FMVSS116 DOT-3 or DOT-4</b> (reservoir about 0.395 L); DOT 4 is the row shown because it covers the spec. This is a real year split: 2022–2023 cars take DOT 4 LV (separate entry). Check the reservoir cap — it is the final word. Never DOT 5 silicone. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Kia', model: 'Stinger', y0: 2022, y1: 2023,
title: 'Brake Fluid (DOT 4 LV) — 2022–2023 Kia Stinger',
oemBrand: 'Kia (OEM spec)', oemPart: 'DOT 4 LV (SAE J1704 / ISO 4925 Class-6)',
rows: [
{ brand: 'Kia (OEM)', part: 'DOT 4 LV', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM)', part: 'DOT 4 LV', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2022–2023 Stinger manual tightens the brake-fluid spec to <b>SAE J1704 DOT-4 LV, ISO 4925 Class-6, FMVSS116 DOT-4</b> (reservoir about 0.395 L) — the low-viscosity DOT 4 the ABS/ESC system is tuned for. The 2018–2021 cars\' DOT 3-or-4 wording does NOT carry forward to these years. Check the reservoir cap — it is the final word. Never DOT 5 silicone. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Kia', model: 'Stinger', y0: 2018, y1: 2023,
title: 'Front Brake Pads — 2018–2023 Kia Stinger (Base vs GT Brembo — pick your brakes below)',
oemBrand: 'Kia (OEM)', oemPart: '58101-J5A00 (base) / 58101-J5A51 (GT Brembo) — pick your brake package below',
rows: [
{ brand: 'Brembo', part: 'P 30 108 (base brakes)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 30 108 (base brakes)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Kia (OEM)', part: '58101-J5A00', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P30108 (front axle set, 2-wheel — base brakes only, not GT Brembo brakes)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fbrembo%2Fbrp30108' }
],
qualifier: {
question: 'Which front brakes does your Stinger have?',
helpText: 'Stingers were built with TWO completely different front brakes that do NOT interchange. BASE cars (most 2.0T/2.5T and non-GT trims) use a floating caliper — Brembo\'s catalog data notes the base pad\'s brake system as Akebono. GT cars use a fixed 4-piston caliper with BREMBO lettering on it and a 350 mm disc. Look at the caliper through the wheel: if it says Brembo, pick the GT option.',
options: [
{ label: 'Base brakes (floating caliper, no Brembo lettering)', useEntry: true },
{ label: 'GT Brembo brakes (fixed caliper, BREMBO lettering, 350 mm disc)', oemBrand: 'Kia (OEM)', oemPart: '58101-J5A51',
rows: [
{ brand: 'Brembo', part: 'P 30 113', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 30 113', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Kia (OEM)', part: '58101-J5A51', price: '—', where: 'eBay', nolisting: true }
],
note: 'The GT pad: Kia <b>58101-J5A51</b> (superseding 58101-J5A50; the European-compound variant is 58101-J5A55) — Brembo\'s catalog data crosses exactly those OE numbers to its <b>P 30 113</b> with "Brake System: Brembo" and Stinger fitment. <b>Known pattern (Kia/Genesis service bulletins):</b> the soft US pad compound can leave uneven deposits that feel like warped rotors — scrubbing stops or a compound change, not new rotors, is the usual fix.' }
]
},
companion: 'The BASE pad: Kia <b>58101-J5A00 / 58101-J5A05</b> — Brembo catalog data ties that OE pair to its <b>P 30 108</b> (FMSI D2117, 141 × 61 × 18 mm) and notes the brake system as <b>Akebono</b>, which is the cleanest proof the base car is not a Brembo-brake car. Priced as an axle set. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Kia', model: 'Stinger', y0: 2018, y1: 2023,
title: 'Front Brake Rotors — 2018–2023 Kia Stinger (GT Brembo verified — pick your brakes below)',
oemBrand: 'Kia (OEM)', oemPart: '51712-J5500 (GT Brembo, 350 mm) — base-car number not yet verified',
rows: [
{ brand: 'Kia (OEM)', part: '51712-J5500 (GT Brembo, 350 mm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM)', part: '51712-J5500 (GT Brembo, 350 mm)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which front brakes does your Stinger have?',
helpText: 'Same split as the front pads: GT cars wear fixed Brembo calipers over a 350 mm disc; base cars wear a floating caliper over a smaller disc. The two rotors do NOT interchange. Measure the disc diameter across the face if you are unsure — about 350 mm means the GT brake.',
options: [
{ label: 'GT Brembo brakes (350 mm disc)', useEntry: true },
{ label: 'Base brakes (floating caliper)', note: 'The base car\'s front rotor OE number is NOT verified from a primary or manufacturer source yet, so no base rotor is sold from this entry rather than guessed. Retailer content points to a 320 mm disc on 2.0T cars, but that size is not published here as fact until a maker catalog confirms it. Text De a photo of your rotor/caliper or your VIN door-jamb sticker to 360-772-8205 and he will get the exact number.' }
]
},
companion: 'The GT Brembo disc: <b>350 mm diameter × 30 mm thick, minimum thickness 28 mm</b>, internally vented, OE <b>51712-J5500</b> — Zimmermann\'s manufacturer catalog data carries that OE number with its Brembo cross-reference for the Stinger. The Brembo-branded rotor number (09.D027.11 in retailer data) is NOT shown — not confirmed on Brembo\'s own catalog yet. Priced each — rotors are replaced in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Kia', model: 'Stinger', engine: '2.0L Turbo', y0: 2018, y1: 2021,
title: '12V Battery — 2018–2021 Kia Stinger (2.0L Turbo)',
oemBrand: 'BCI Group', oemPart: '94R (H7) AGM',
rows: [
{ brand: 'Kia (OEM)', part: '37110-H7A00C — Group 94R (H7) AGM', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM)', part: '37110-H7A00C — Group 94R (H7) AGM', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Kia\'s own Battery Application Guide lists the 2.0T Stinger under Kia battery <b>37110-H7A00C</b>: <b>BCI Group 94R (H7), AGM, 850 CCA</b>. AGM is the factory type — do not replace it with a flooded battery. The <b>R</b> means reversed terminals versus a plain Group 94. <b>Warning:</b> the 3.3T takes a LARGER battery (Group 49/H8, separate entry) — do not copy this size across engines. The label on the battery in the car is the final check. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Kia', model: 'Stinger', engine: '2.5L Turbo', y0: 2022, y1: 2023,
title: '12V Battery — 2022–2023 Kia Stinger (2.5L Turbo)',
oemBrand: 'BCI Group', oemPart: '94R (H7) AGM',
rows: [
{ brand: 'Kia (OEM)', part: '37110-H7A00C — Group 94R (H7) AGM', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM)', part: '37110-H7A00C — Group 94R (H7) AGM', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Kia\'s Battery Application Guide carries the 2.5T Stinger on the same battery as the 2.0T car: <b>BCI Group 94R (H7), AGM, 850 CCA</b>, Kia <b>37110-H7A00C</b>. AGM is the factory type — do not replace it with a flooded battery. The 3.3T takes a larger Group 49/H8 (separate entry). The label on the battery in the car is the final check before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Kia', model: 'Stinger', engine: '3.3L Turbo', y0: 2018, y1: 2023,
title: '12V Battery — 2018–2023 Kia Stinger (3.3L Turbo)',
oemBrand: 'BCI Group', oemPart: '49 (H8) AGM',
rows: [
{ brand: 'Kia (OEM)', part: '37110-H8A00C — Group 49 (H8) AGM', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM)', part: '37110-H8A00C — Group 49 (H8) AGM', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The V6 car takes a BIGGER battery than the 4-cylinder Stingers: Kia\'s Battery Application Guide lists the 3.3T under Kia battery <b>37110-H8A00C</b> — <b>BCI Group 49 (H8), AGM, 900 CCA</b> — and the CK service manual\'s battery spec (AGM80L-DIN, 80 Ah) confirms the AGM type. <b>Check before you order:</b> some US battery databases list the H7 for this car too — the size printed on the label of the battery IN your car is the final word. AGM only — do not replace it with a flooded battery. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Kia', model: 'Stinger', y0: 2018, y1: 2023,
title: 'Front Wiper Blades — 2018–2023 Kia Stinger (26″ driver / 18″ passenger)',
oemBrand: 'Kia (OEM)', oemPart: '26 in / 18 in (hook arm)',
rows: [
{ brand: 'TRICO', part: 'Gold 18-2618 (26 in + 18 in set)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'TRICO', part: 'Gold 18-2618 (26 in + 18 in set)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front pair only: <b>26 in driver side, 18 in passenger side</b>, hook arms. TRICO\'s own catalog data lists its <b>18-2618</b> Gold set (26 in + 18 in) for the 2018–2022 Stinger; the 2023 car is the same CK body with the same arms. No Kia OE blade number was verified this pass, so none is printed. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Kia', model: 'Stinger', y0: 2018, y1: 2023,
title: 'Key Fob Battery (CR2032) — 2018–2023 Kia Stinger',
oemBrand: 'Kia (OEM spec)', oemPart: 'CR2032',
rows: [
{ brand: 'Kia (OEM spec)', part: 'CR2032 (3V lithium coin cell)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM spec)', part: 'CR2032 (3V lithium coin cell)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Stinger owner\'s manual (CK, 2022 book read directly) instructs: "Replace the battery with a new battery (<b>CR2032</b>)" — the 3-volt lithium coin cell, one per smart key. No verified specific listing yet — grey rows.'
}
], [3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580]);
