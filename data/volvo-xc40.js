RPF_REGISTER("volvo|xc40", [
// Batch 218 — built 2026-12-07 (see batch218-entries.txt).
// Batch 218 (Volvo XC40 2019-2024 NEW MODEL x12 — oil filter, engine air, cabin QUALIFIER MC02/MC04-MC05, spark plugs, coolant spec, brake fluid spec, 12V battery, front pads QUALIFIER 322/345, rear pads, front rotors 322-only, rear rotors, front wiper blades; research batch218-research-xc40.md — CMA platform (type 536), NOT SPA: MANN-FILTER application guide naming the XC40 T5 (air C 24 051/1, oil HU 8014 z), cross data tying MANN C 24 051/1 to Volvo OE 32146443, Volvo US parts catalog cabin 31497285 (MC02) / 32226484 (MC04/MC05), VolvoPartsGiant fitment of plug kit 32290011 to XC40 T4/T5/B4/B5 with NGK 95660 cross, Volvo Support XC40 pages for coolant, brake fluid and the H6 AGM battery table, Brembo catalog data naming the XC40 (536) for P86033N / P 86 027 / P 86 032 / 09.D251.11 / 08.D893.11, Volvo TJ 36169.2.0 (type 536 included) for the rear comfort pad 32287447, dealer catalog wiper kit 32341612 superseding 31662390. HELD: rear wiper blade (no OE number verified), 345 mm front disc OE number, 322-car front pad Volvo OE number, cabin aftermarket cross (blog 'CUK 27 009' is a Renault-family filter — rejected), PHEV Twin Engine items, engine-oil spec entry. ALL ROWS GREY) built 2026-12-07.
{
partId: 'oil-filter', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2024,
title: 'Oil Filter — 2019–2024 Volvo XC40 (T4 / T5 / B4 / B5)',
oemBrand: 'Volvo (OEM)', oemPart: '31372212 / 32140029',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 8014 z', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31372212', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cartridge element in the housing on top of the engine — the XC40\'s 2.0L Drive-E four uses the same filter family as the other modern Volvos, verified for THIS car: MANN-FILTER\'s own application guide lists the <b>XC40 T5 AWD</b> against its <b>HU 8014 z</b>, and MANN\'s OEM data pairs that filter with Volvo OE numbers <b>31372212 and 32140029</b>. <b>Trap:</b> 30788490 is the older P3-era Volvo filter — it does not fit this car. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2024,
title: 'Engine Air Filter — 2019–2024 Volvo XC40 (T4 / T5 / B4 / B5)',
oemBrand: 'Volvo (OEM)', oemPart: '32146443',
rows: [
{ brand: 'MANN-FILTER', part: 'C 24 051/1', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32146443', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel element in the air box. The XC40 is a CMA-platform car and does <b>NOT</b> take the XC60\'s SPA air filter — MANN-FILTER\'s application guide lists the XC40 T5 against its <b>C 24 051/1</b>, and cross-reference data ties that MANN number to Volvo OE <b>32146443</b> (31474521 is in the same family). <b>Trap:</b> the plug-in hybrid XC40 takes a different element (31474821) — this entry is for the gas and mild-hybrid cars. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2024,
title: 'Cabin Air Filter — 2019–2024 Volvo XC40 (T4 / T5 / B4 / B5)',
oemBrand: 'Volvo (OEM)', oemPart: '31497285 (multi filter, variant MC02)',
rows: [
{ brand: 'Volvo (OEM)', part: '31497285 (Multi Filter, MC02)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31497285 (Multi Filter, MC02)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The filter sits behind the glovebox. Volvo\'s US parts catalog lists <b>31497285</b> as the cabin filter for the 2019–2024 gas and mild-hybrid XC40 with climate variant code <b>MC02</b>. <b>Variant warning:</b> cars with variant code <b>MC04 or MC05</b> take a DIFFERENT filter, <b>32226484</b> — the variant is equipment data, not something you can see on the old filter, so order by VIN if there is any doubt. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2024,
title: 'Spark Plugs — 2019–2024 Volvo XC40 (T4 / T5 / B4 / B5)',
oemBrand: 'Volvo (OEM)', oemPart: '32290011 (kit of 4; replaces 31673604)',
rows: [
{ brand: 'NGK', part: '95660 (ILZKAR8J8SY)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32290011 (kit of 4)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'One plug per cylinder, four total, under individual coils. VolvoPartsGiant lists the Genuine Volvo kit <b>32290011</b> for the 2019–2025 XC40 T4, T5, B4 and B5 — it <b>replaces 31673604 and 31380014</b>, so a box with either older number is the same plug family, not a wrong part. NGK\'s <b>95660</b> cross-lists those Volvo numbers in its own OE data. Plugs come pre-gapped at <b>0.7 mm (0.028 in)</b> — check, don\'t re-gap the fine-wire electrode. IPD and FCP Euro list <b>18 Nm</b> torque for this kit on the VEA four-cylinder. Volvo schedules plugs at 60,000 miles. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2024,
title: 'Coolant / Antifreeze — 2019–2024 Volvo XC40 (T4 / T5 / B4 / B5)',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo-approved ready-mixed coolant (concentrate 31439721)',
rows: [
{ brand: 'Volvo (OEM)', part: '31439721 (Concentrate, mix 50/50)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31439721 (Concentrate, mix 50/50)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Volvo\'s own XC40 support pages prescribe <b>ready-mixed coolant approved by Volvo</b>; if you use concentrate, mix it <b>50% with water of approved quality</b>. The Genuine concentrate is <b>31439721</b>. Never mix in a universal coolant: Volvo warns non-approved coolant can impair the cooling system and damage the engine. (The plug-in hybrid XC40 has additional cooling circuits — it is not covered by this entry.) No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2024,
title: 'Brake Fluid — 2019–2024 Volvo XC40',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo Original Brake Fluid (DOT 4 / DOT 5.1 / ISO 4925 Class 6)',
rows: [
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Volvo\'s XC40 support pages specify <b>Volvo Original brake fluid, or an equivalent meeting DOT 4, DOT 5.1 and ISO 4925 Class 6 combined</b> (a low-viscosity fluid — plain DOT 4 off the shelf is not automatically the same thing). <b>Never DOT 5 silicone</b>, and never mix types. Volvo recommends brake-fluid work be entrusted to a workshop. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2024,
title: '12V Battery — 2019–2024 Volvo XC40 (T4 / T5 / B4 / B5)',
oemBrand: 'Volvo spec (AGM)', oemPart: 'H6 AGM (70Ah)',
rows: [
{ brand: 'Volvo spec', part: 'H6 AGM (12V-70Ah, 760 CCA)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'H6 AGM (12V-70Ah, 760 CCA)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The starter battery lives in the ENGINE compartment on the XC40 (not the cargo area like its bigger brothers). The XC40 owner\'s manual\'s battery table lists one size: <b>H6 AGM — 70 Ah, 760 CCA, 278 × 175 × 190 mm</b>. <b>Disclosure:</b> some markets and later spec pages list an H6 <b>EFB</b> battery (680/720 CCA) in the same case — replace with the <b>same size, cold-start capacity and type as the label on your current battery</b>, exactly as the manual instructs. Separate part: the car also carries a small <b>support battery</b> (AGM, 12V, 10 Ah, 170 CCA); B4/B5 mild hybrids add a 48V battery. The plug-in hybrid\'s larger 80 Ah battery is not covered here. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2024,
title: 'Front Brake Pads — 2019–2024 Volvo XC40',
oemBrand: 'Brembo (catalog)', oemPart: 'P86033N (322 mm) / P 86 027 (345 mm) — pick your brake size below',
rows: [
{ brand: 'Brembo', part: 'P86033N (NAO, 322 mm discs)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P86033N (NAO, 322 mm discs)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P86033N (front axle set, 2-wheel — 322 mm discs only, NAO ceramic compound)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fbrembo%2Fbrp86033n' }
],
qualifier: {
question: 'Which front brakes does your XC40 have? (disc size)',
helpText: 'Volvo built this car with TWO different front brakes that do NOT interchange — different calipers, pad shapes and discs, fitted by equipment, not by badge: US-market T4/T5 cars wear the 322 mm brake, while some versions (notably certain AWD and Polestar-equipped cars) wear a 345 mm brake. Measure the front disc diameter across the face: about 322 mm or about 345 mm settles it. The brake size is also on the build data a Volvo parts counter can read from your VIN.',
options: [
{ label: '322 mm discs (US T4 / T5 cars)', useEntry: true },
{ label: '345 mm discs', oemBrand: 'Volvo (OEM)', oemPart: '31445975 / 31499905 (family)',
rows: [
{ brand: 'Brembo', part: 'P 86 027', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 86 027', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31499905', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 345 mm car: OE family <b>31445975 / 31499905</b> (31445976 / 31499906 / 31665288 in the same family) — Brembo\'s own catalog ties exactly those OE numbers to its <b>P 86 027</b> and lists the XC40 (536) among its applications.' }
]
},
companion: 'The 322 mm car — the standard US fitment: Brembo\'s North American NAO pad for the 2019–2022 XC40 T4/T5 is <b>P86033N</b> (pad shape FMSI D2137 in US kit data). No single Genuine Volvo number for this pad verified yet, so the entry headlines the Brembo catalog number. The two pad families are NOT interchangeable — measure the disc first, then order. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2024,
title: 'Rear Brake Pads — 2019–2024 Volvo XC40',
oemBrand: 'Volvo (OEM)', oemPart: '32276933 (family — FMSI D2136)',
rows: [
{ brand: 'Brembo', part: 'P 86 032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 86 032', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32287447 (Comfort pad, RC02)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P86032 (rear axle set, 2-wheel)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fbrembo%2Fbrp86032' }
],
companion: 'The XC40\'s rear pad is its OWN part — not the XC60\'s rear pad, even though the cars share a brand: shape <b>FMSI D2136</b> (WVA 20510), OE family <b>31471471 / 31687033 / 32276933 / 32276934</b> — Brembo\'s catalog ties them to its <b>P 86 032</b> and fits it to the XC40 across T4 / T5 / B4 / B5. <b>Volvo\'s own fix for sticky, noisy rear pads:</b> Technical Journal TJ 36169 (Volvo Car USA, vehicle list includes the XC40 type 536) replaces problem rear pads with the <b>comfort pad 32287447</b> (variant RC02). <b>Service note:</b> electric parking brake — put the rear calipers in service mode with a scan tool before pushing pistons back; never force them. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2024,
title: 'Front Brake Rotors — 2019–2024 Volvo XC40 (322 mm brakes)',
oemBrand: 'Volvo (OEM)', oemPart: '31423724 (family)',
rows: [
{ brand: 'Brembo', part: '09.D251.11', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: '09.D251.11', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Zimmermann', part: '610.3725.20', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31423724', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The <b>322 × 28 mm</b> vented front disc (minimum thickness <b>25.5 mm</b>) for XC40s on the standard brake — the US T4/T5 fitment. Brembo\'s catalog data ties its <b>09.D251.11</b> to the Volvo OE family <b>31423724 / 31471413 / 31665446 / 32217561 / 32233185 / 32254356 / 32300122</b> and lists the XC40 (536) T4 and B4 among its applications; Zimmermann\'s <b>610.3725.20</b> is its Coat Z disc in the same cross list. <b>Scope warning:</b> XC40s on the 345 mm front brake wear a larger disc — that disc is held until its OE number verifies, so if your front disc measures about 345 mm this entry is NOT your part. Priced each — rotors are replaced in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2024,
title: 'Rear Brake Rotors — 2019–2024 Volvo XC40',
oemBrand: 'Volvo (OEM)', oemPart: '31471476 / 32300124',
rows: [
{ brand: 'Brembo', part: '08.D893.11', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: '08.D893.11', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Zimmermann', part: '610.3734.20', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31471476', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: '08.D893.11 (rear rotor, sold each — order 2 for both sides; 280 mm discs only)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-disc%2Fbrembo%2Fbr08d89311' }
],
companion: 'The <b>302 × 12 mm SOLID</b> rear disc, OE <b>31471476</b> (later number <b>32300124</b>) — Brembo\'s <b>08.D893.11</b> cross-lists exactly those OE numbers and is catalogued for the XC40 2019–2024 across T4 / T5 / B4 / B5; Zimmermann\'s <b>610.3734.20</b> is its disc for the same fitment. <b>Disclosure:</b> some early fitment data shows a smaller 280 mm rear disc on certain cars — if your rear disc does not measure about 302 mm, order by VIN instead. Priced each — rotors are replaced in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades-front', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2024,
title: 'Front Wiper Blades — 2019–2024 Volvo XC40',
oemBrand: 'Volvo (OEM)', oemPart: '32341612 (kit, both sides; replaces 31662390)',
rows: [
{ brand: 'Volvo (OEM)', part: '32341612 (Front kit)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Bosch', part: '3 397 007 297 (Aerotwin set)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32341612 (Front kit)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Bosch', part: '3397007297 (set — front wiper blade set)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fwiper-blade%2Fbosch%2Fbs3397007297' }
],
companion: 'A matched front pair: <b>24 in driver side, 20 in passenger side</b>. The current Genuine Volvo kit is <b>32341612</b> — dealer catalogs show it <b>supersedes 31662390</b>, so either number on the box is the right kit. Bosch\'s Aerotwin set <b>3 397 007 297</b> cross-lists the old Volvo kit number for the XC40 (536) in Denso/Bosch catalog data. The XC40\'s washer jets are integrated in the wiper arms on many cars — the blades themselves are a standard push-button fit. (Rear blade held this pass: the 14 in size is consistent but no Genuine number verified yet.) No verified specific listing yet — grey rows.'
},
// Batch 647: Volvo XC40 depth — built 2026-12-10.
{
partId: 'fuel', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Fuel — 2019–2022 Volvo XC40 T4/T5 (T5 Requires 91+ AKI, T4 87 Min; 14.2 gal)',
oemBrand: 'Volvo spec', oemPart: 'T5: premium 91 AKI or higher required, 93 recommended / T4: 91+ recommended, 87 minimum — tank 54 L (14.2 US gal)',
rows: [
{ brand: 'Volvo spec', part: 'Fuel (T5 91+ / T4 87 min)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Fuel (T5 91+ / T4 87 min)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support XC40 Octane rating page (2021 edition): <b>Volvo requires premium fuel 91 octane or higher for all T5 engines and recommends AKI 93</b>; for <b>T4, 91+ is recommended but reliability should not be affected at 87 or higher</b>. Fuel tank volume page, US 21w46 edition: <b>54 litres, 14.2 US gallons, all engines</b>. No lead or manganese knock inhibitors. <b>Trap:</b> EPA and listing pages split this car into regular FWD and premium AWD without naming the engine rule — order by the T4/T5 badge, not driven wheels. European RON 95/98 wording is a different scale, not US AKI. Grey rows only.'
},
{
partId: 'fuel-filler-cap', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Fuel Filler Cap — 2019–2022 Volvo XC40 (None: Coverless Filler, Two Flaps, Funnel in Cargo Floor)',
oemBrand: 'Volvo spec', oemPart: 'No filler cap — coverless system, two flaps; funnel in foam block under cargo floor hatch',
rows: [
{ brand: 'Volvo spec', part: 'No cap (coverless filler)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'No cap (coverless filler)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 Refueling (21w46): <b>the fuel tank is equipped with a fuel filling system without a cover</b>; the nozzle must push <b>both of the two flaps</b> inside the filler pipe open before fuel can be added. For a fuel can, use the <b>funnel provided in a foam block under the floor hatch in the cargo compartment</b>. A screw-on replacement cap matched to this car is a catalog error, and forcing a short can spout past only one flap will not fill it. Funnel part number HELD. Grey rows.'
},
{
partId: 'engine-oil', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Engine Oil — 2019–2022 Volvo XC40 T4/T5 (VCC RBS0-2AE 0W-20, 5.9 qt; Early 5W-30 Book Disclosed)',
oemBrand: 'Volvo spec', oemPart: 'VCC RBS0-2AE SAE 0W-20 full synthetic — 5.6 L (5.9 US qt) incl. filter',
rows: [
{ brand: 'Volvo spec', part: 'VCC RBS0-2AE 0W-20', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'VCC RBS0-2AE 0W-20', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 Engine oil specifications, 19w46 and 21w46 editions, identical: <b>engine oil of type VCC RBS0-2AE 0W-20 must be used, 5.6 litres / 5.9 US qts including filter, no oil additives</b>, factory synthetic fill. <b>Conflict disclosed:</b> an early North American 19w17 edition printed <b>ACEA A5/B5 SAE 5W-30</b> with RBS0-2AE 0W-20 only for extreme conditions — the later US editions supersede that wording to mandatory 0W-20, so do not buy 5W-30 off an old printing or a generic Drive-E chart. Generic 0W-20 without the VCC RBS0-2AE approval is not the spec. Grey rows.'
},
{
partId: 'engine-oil', make: 'Volvo', model: 'XC40', y0: 2023, y1: 2024,
title: 'Engine Oil — 2023–2024 Volvo XC40 B4/B5 Mild Hybrid (0W-20, 6.45 qt — Half Litre More Than T4/T5)',
oemBrand: 'Volvo spec', oemPart: 'Full synthetic 0W-20, Volvo recommends VCC C6SP (earlier tables VCC RBS0-2AE) — 6.1 L (6.45 US qt) incl. filter',
rows: [
{ brand: 'Volvo spec', part: 'Volvo 0W-20 VCC C6SP', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Volvo 0W-20 VCC C6SP', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 Mild Hybrid Engine oil specifications (22w46 edition, current text): <b>fully synthetic at least 0W-20 C6 API SP, Volvo recommends VCC C6SP SAE 0W-20, approx. 6.1 litre (6.45 US qt) including filter</b>. <b>Both printings disclosed:</b> Volvo 2021 engine tables listed the B4/B5 codes B420T5/T6/T2/T10 at the same <b>6.1 L</b> but under <b>VCC RBS0-2AE 0W-20</b> — volume never changed, the named approval was updated. <b>Trap:</b> 5.6 L is the T4/T5 fill; using it here underfills by half a litre. Check the engine code label. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Transmission Fluid — 2019–2022 Volvo XC40 T4/T5 8-Speed (AW-1, Not AW-2)',
oemBrand: 'Volvo spec', oemPart: 'Prescribed automatic transmission fluid AW-1 — capacity HELD',
rows: [
{ brand: 'Volvo spec', part: 'Volvo AW-1 ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Volvo AW-1 ATF', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 Transmission fluid specifications (21w46): <b>prescribed transmission fluid AW-1</b>, and under normal driving it does not need changing during the transmission service life, though adverse conditions may require it. Volvo global tables tie <b>TG-81SC 8-speed to AW-1</b> while AWF8G30/AWF8G45 take AW-2. <b>Trap:</b> AW-1 and AW-2 are different fluids and XC40 listings mix them by year alone — confirm the gearbox variant with Volvo if unsure, exactly as the manual says. Dry and drain-fill capacities were not in the US pages read, HELD rather than borrowed from an XC60. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Volvo', model: 'XC40', y0: 2023, y1: 2024,
title: 'Transmission Fluid — 2023–2024 Volvo XC40 B4/B5 Mild Hybrid (AW-2, Not the T4/T5 AW-1)',
oemBrand: 'Volvo spec', oemPart: 'Prescribed automatic transmission fluid AW-2 — capacity HELD',
rows: [
{ brand: 'Volvo spec', part: 'Volvo AW-2 ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Volvo AW-2 ATF', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 Mild Hybrid Transmission fluid specifications: <b>prescribed transmission fluid AW-2</b>; normal driving needs no change during service life, adverse conditions may. This is the clean split from the T4/T5 cars AW-1 entry — same XC40 name, different gearbox family and fluid. Do not top up with AW-1, generic WS, or a dual-clutch oil from European 7-DCT XC40 tables (that gearbox was not the US mild-hybrid fitment in the pages read). Capacity and filter HELD. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'A/C Refrigerant — 2019–2022 Volvo XC40 (R1234yf US Cars; Charge on Hood Decal)',
oemBrand: 'Volvo spec', oemPart: 'R1234yf — charge amount printed on decal inside hood, not in US manual table',
rows: [
{ brand: 'Volvo spec', part: 'R1234yf (charge by decal)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'R1234yf (charge by decal)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 Air conditioning specifications, 19w46 and 21w46 editions: <b>the climate system uses freon-free R1234yf refrigerant; the refrigerant amount is printed on a decal on the inside/underside of the hood</b>. Trained and certified technicians only per SAE J2845, flammable refrigerant. <b>Honest hold:</b> a non-US edition prints 480 g R1234yf and 540 g R134a by market — that market table was NOT transferred to US cars; read your hood decal before charging. Never R134a in a US R1234yf system. Grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'A/C Compressor Oil — 2019–2022 Volvo XC40 Gas (PAG SP-A2, 130 ml Total)',
oemBrand: 'Volvo spec', oemPart: 'PAG SP-A2 — 130 ml (4.40 fl oz)',
rows: [
{ brand: 'Volvo spec', part: 'PAG SP-A2 130 ml', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'PAG SP-A2 130 ml', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Same Volvo Support US XC40 air conditioning tables (19w46, 21w46): <b>compressor oil 130 ml (4.40 fl. oz.), prescribed grade PAG SP-A2</b>. <b>Trap:</b> the XC40 plug-in hybrid/Twin Engine tables print <b>100 ml</b> of the same PAG SP-A2 — do not use the hybrid quantity on a gas T4/T5. That 130 ml is the system table figure; component-replacement add amounts are workshop data and HELD, never dump a full charge on top of oil still in the system. Evaporator must never be a used unit, SAE J2842. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Washer Fluid — 2019–2022 Volvo XC40 (3.5 L, or 5.5 L With Headlight Washing)',
oemBrand: 'Volvo spec', oemPart: 'Washer fluid with antifreeze below freezing — reservoir 3.5 L (3.7 qt) / 5.5 L (5.8 qt) with headlight washing',
rows: [
{ brand: 'Volvo spec', part: 'Washer fluid (antifreeze type)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Washer fluid (antifreeze type)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 Filling/Refilling washer fluid (19w46 and 20w46): one blue-cover reservoir serves windshield, tailgate and optional headlight washers; <b>5.5 liters with headlight washing, 3.5 liters without</b>, low message at about 1 litre remaining. Both designs presented — how to tell: look for headlight washer covers/jets in the front bumper. Use antifreeze washer fluid below freezing so pump, reservoir and hoses do not freeze. Volvo bottle part number HELD. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Key Battery — 2019–2022 Volvo XC40 (CR2032 3V; Key Tag Battery NOT Replaceable)',
oemBrand: 'Volvo spec', oemPart: 'CR2032 3 V coin cell, positive side up — buttonless Key Tag has no replaceable battery',
rows: [
{ brand: 'Volvo spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 Replacing the key battery (19w46 and 21w46): <b>use batteries with the designation CR2032, 3 V</b>, positive side upward, do not touch contact surfaces. <b>Trap:</b> the smaller buttonless <b>Key Tag battery cannot be replaced</b> — a discharged tag is ordered new from a Volvo workshop and the old one deleted from the car, because it can still backup-start it. Do not pry a Key Tag open looking for a CR2032. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Wheel Bolts — 2019–2022 Volvo XC40 (Bolts, Not Nuts: 140 Nm / 103 ft-lb, No Lubricant)',
oemBrand: 'Volvo spec', oemPart: 'Wheel bolts — torque 140 Nm (103 ft-lb), crosswise, dry threads; bolt part number HELD',
rows: [
{ brand: 'Volvo spec', part: 'Wheel bolt (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Wheel bolt (number held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support XC40 Wheel bolts and Changing wheel pages: <b>wheel bolts must be tightened to 140 Nm (103 foot-pound)</b>, crosswise, checked with a torque wrench, <b>do not use lubricant on the threads</b>, and re-tighten several days after a wheel change. <b>Traps:</b> this car uses bolts into the hub, so lug-nut listings are wrong hardware; anti-seize changes clamp load against Volvo instruction; locking bolts need their code wrench fully engaged. Thread size and bolt number were not in the owner pages read, HELD rather than copied from a retailer. Grey rows.'
},
{
partId: 'headlight-bulb', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Headlight Bulbs — 2019–2022 Volvo XC40 (All LED: Low, High, DRL, Fog — No Bulbs)',
oemBrand: 'Volvo spec', oemPart: 'LED low beam, LED high beam, LED DRL/position/indicators, LED front fog where fitted — lamp units by VIN',
rows: [
{ brand: 'Volvo spec', part: 'LED headlamp assembly (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'LED headlamp assembly (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 Location of exterior lights (21w46): front lights are <b>daytime running/position/direction indicators LED, high beam LED, low beam LED, front fog/cornering LED</b>; LED lamps must be replaced by a workshop and Replacing bulbs adds the entire lamp unit will normally need replacement. Any halogen or HID bulb matched to a US XC40 headlight is a catalog error. Standard versus bending/pixel equipment varies, so order assemblies by VIN; assembly numbers HELD. Grey rows.'
},
{
partId: 'turn-signal-bulb', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Rear Turn Signal Bulb — 2019–2022 Volvo XC40 (PY24W 24W; Front Is LED)',
oemBrand: 'Volvo spec', oemPart: 'Rear turn signals PY24W, 24 W — front indicators LED, no bulb',
rows: [
{ brand: 'Volvo spec', part: 'PY24W', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'PY24W', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo XC40 Bulb specifications table (18w17 through 21w46 editions, identical): the only replaceable exterior bulbs listed are <b>rear turn signals 24 W PY24W, brake lights 21 W H21W LL, rear fog 21 W H21W LL</b>. Front direction indicators are LED in the lamp unit. <b>Trap:</b> PY24W is not a 7440, 3157 or WY21W wedge — match the PY24W designation and amber function. Bulbs sit behind the cargo side panel/support bridge; do not touch bulb glass bare-handed. Grey rows.'
},
{
partId: 'brake-light-bulb', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Brake Light Bulb — 2019–2022 Volvo XC40 (H21W LL 21W; High-Mount Is LED)',
oemBrand: 'Volvo spec', oemPart: 'Brake lights H21W LL, 21 W — central high-mounted brake light LED',
rows: [
{ brand: 'Volvo spec', part: 'H21W LL', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'H21W LL', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo XC40 Bulb specifications, multiple editions: <b>brake lights 21 W, type H21W LL</b> (LL long-life designation as printed). Location of exterior lights separates them from the <b>central high-mounted LED brake light</b>, LED parking and LED backup lights. A red 7443/3157 dual-filament listing does not match Volvo table. Replace in the correct holder only — the rear fog uses the same H21W LL in its own position, which does not make the lamp functions interchangeable. Grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Rear Fog Light Bulb — 2019–2022 Volvo XC40 (H21W LL 21W, One of Only Three Bulbs)',
oemBrand: 'Volvo spec', oemPart: 'Rear fog light H21W LL, 21 W',
rows: [
{ brand: 'Volvo spec', part: 'H21W LL rear fog', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'H21W LL rear fog', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo XC40 Bulb specifications: <b>rear fog light 21 W H21W LL</b>, alongside PY24W rear turns and H21W LL brake lights — everything else exterior in the US location chart is LED. If a bulb kit for this car contains a dozen wedge and festoon bulbs, it was not built from Volvo table. Contact a workshop for faults in LED lamps; the entire unit usually must be replaced. License and interior lamp types were not printed in the tables read, HELD. Grey rows.'
},
{
partId: 'tire', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Tires — 2019–2022 Volvo XC40 (235/55R18 to 245/40R21; 33 psi, 21-Inch Conflict Disclosed)',
oemBrand: 'Volvo spec', oemPart: '235/60 R17, 235/55 R18, 235/50 R19, 245/45 R20 at 33 psi (230 kPa); 245/40 R21 see conflict',
rows: [
{ brand: 'Volvo spec', part: 'Tire by placard size', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Tire by placard size', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 Approved tire pressure (19w46): <b>235/60 R17, 235/55 R18, 235/50 R19, 245/45 R20 and 245/40 R21 all 33 psi (230 kPa) cold, up to five persons</b>, refer to the factory placard. <b>Conflict disclosed:</b> a 20w17 North American edition splits <b>245/40 R21 to 35 psi (240 kPa)</b> while keeping the rest at 33 — on 21-inch cars the door placard on YOUR car governs, do not pick a table by year alone. Not all sizes were US factory fitments every year. Load/speed ratings HELD. Grey rows.'
},
{
partId: 'spare-tire', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Temporary Spare — 2019–2022 Volvo XC40 (T125/80R18 or T125/70R18, 60 psi; Verify on Car)',
oemBrand: 'Volvo spec', oemPart: 'Temporary spare T125/80 R18 (US 19w46) / T125/70 R18 also listed 20w17 — 60 psi (420 kPa)',
rows: [
{ brand: 'Volvo spec', part: 'Temporary spare (verify size)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Temporary spare (verify size)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Both designs, because Volvo editions differ. US 19w46 approved-pressure table: <b>temporary spare T125/80 R18, 60 psi</b>. A 20w17 North American table lists <b>T125/70 R18 and T125/80 R18</b>, both 60 psi. How to tell: read the sidewall in the cargo floor before ordering a replacement — do not assume. <b>Trap:</b> T125/70 R19 at 60 psi is the XC40 Recharge Pure Electric spare, a different car with staggered tires. Some cars may carry a repair kit instead; equipment by VIN. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2024,
title: 'TPMS Sensors — 2019–2024 Volvo XC40 (None: Indirect iTPMS, Calibrate in Display)',
oemBrand: 'Volvo spec', oemPart: 'Indirect TPMS (iTPMS) — no wheel-mounted pressure sensors',
rows: [
{ brand: 'Volvo spec', part: 'No TPMS sensors (iTPMS)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'No TPMS sensors (iTPMS)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo XC40 tire pressure monitoring pages name the system <b>Indirect Tyre Pressure Monitoring System (iTPMS)</b>, calibrated through the center display Car Status TPMS screen after every pressure or wheel change, active after driving above 35 km/h (22 mph); Volvo mild-hybrid text states plainly you <b>do not need wheels mounted with TPMS sensors</b>. A 315/433 MHz sensor set sold for this XC40 is money wasted, and winter wheels need no sensors — but they DO need recalibration at correct cold pressures, or the system may not warn correctly. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Support Battery — 2019–2022 Volvo XC40 T4/T5 (Small AGM 10 Ah 170 CCA, Not the Starter Battery)',
oemBrand: 'Volvo spec', oemPart: 'AGM 12 V, 10 Ah, 170 CCA, 150x90x130 mm — lower engine compartment',
rows: [
{ brand: 'Volvo spec', part: 'Support battery AGM 10 Ah', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Support battery AGM 10 Ah', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo XC40 Support battery specifications (2020-2022 editions, identical): <b>AGM, 12 V, 170 A cold start, 10 Ah, 150x90x130 mm (5.9x3.5x5.1 in)</b>, in the lower engine compartment, helping Start/Stop. Replace with same size, cold-start capacity and type per the decal. <b>Traps:</b> this is NOT the H6 starter battery catalogued separately, and <b>mild hybrids instead carry a 48 V lithium-ion battery</b> that is workshop-only and never for jump-starting. Volvo part number HELD. Grey rows.'
},
{
partId: 'engine-specs', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Engine Specs — 2019–2022 Volvo XC40 T4 (B4204T47, 187 hp, 221 ft-lb)',
oemBrand: 'Volvo spec', oemPart: 'B4204T47 4-cyl — 140 kW / 187 hp at 4700 rpm, 300 Nm / 221 ft-lb at 1400-4000 rpm',
rows: [
{ brand: 'Volvo spec', part: 'Engine specs T4 (reference)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Engine specs T4 (reference)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 Engine specifications (21w46): <b>T4/T4 AWD B4204T47, 187 hp at 4700, 221 ft-lb at 1400-4000, 4 cylinders</b>. <b>Market trap disclosed:</b> global tables print the same code as 190 hp and list other T4 codes B4204T31/B4204T51 not in the US table — use the US rating and the code on your engine label for parts. Displacement, compression and firing order were not in the US table read and are not headlined. Grey rows, reference entry.'
},
{
partId: 'engine-specs', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Engine Specs — 2019–2022 Volvo XC40 T5 AWD (B4204T18, 248 hp, 258 ft-lb)',
oemBrand: 'Volvo spec', oemPart: 'B4204T18 4-cyl — 185 kW / 248 hp at 5500 rpm, 350 Nm / 258 ft-lb at 1800-4800 rpm',
rows: [
{ brand: 'Volvo spec', part: 'Engine specs T5 (reference)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Engine specs T5 (reference)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 Engine specifications (21w46): <b>T5 AWD B4204T18, 248 hp at 5500, 258 ft-lb at 1800-4800, 4 cylinders</b>. Global editions print 252 hp for B4204T18 plus B4204T14/B4204T36 variants — market ratings and codes, not US cars. T5 requires 91+ AKI premium where T4 tolerates 87, and both take 5.6 L of RBS0-2AE 0W-20, unlike the 6.1 L mild hybrids. Grey rows, reference entry.'
},
{
partId: 'timing-belt-kit', make: 'Volvo', model: 'XC40', y0: 2020, y1: 2021,
title: 'Timing Belt Kit — 2020–2021 Volvo XC40 (150,000 mi / 10 Years With Tensioner + Idler; Nos. Held)',
oemBrand: 'Volvo spec', oemPart: 'Timing belt, tensioner and idler pulley — replace 150,000 miles or 10 years, whichever first; part numbers HELD',
rows: [
{ brand: 'Volvo spec', part: 'Timing belt kit (numbers held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Timing belt kit (numbers held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Car USA Schedule of Factory Maintenance Service Operations 2020/2021 ICE and PHEV models, XC40 named: at <b>150,000 miles, timing belt, tensioner and idler pulley replace at 150,000 miles or 10 years whichever comes first</b>, and the accessory drive belt, its tensioner and idler on the same limit. It is a belt engine, not a chain — chain-kit listings are wrong. Complete job means belt plus tensioner plus idler, seals and water pump decisions by inspection; verified Volvo/maker kit numbers by engine code were not read this pass, HELD. Scoped to the schedule years read. Grey rows.'
},
// Batch 835: Volvo XC40 2025 — built 2026-12-12.
{
partId: 'engine-specs', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Volvo XC40 B5 AWD (B420T2 2.0L Turbo Mild Hybrid — Book 250 hp / US 247 hp, 258 lb-ft)',
oemBrand: 'Volvo spec', oemPart: 'B420T2 — 184 kW / 250 hp (book) / 247 hp (US rating), 350 Nm / 258 lb-ft',
rows: [
{ brand: 'Volvo spec', part: '2.0L Drive-E engine (by VIN / engine code)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: '2.0L Drive-E engine (by VIN / engine code)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC40 Mild Hybrid User Manual (24w46), printed p.373, read first-hand this run: the book\'s engine table lists ONE engine, <b>B420T2 — max power 184 kW / 250 hp at 5400-5700 rpm, max torque 350 Nm / 258 lb-ft at 1800-4800 rpm, 4 cylinders</b>. US specification data for model year 2025 rates the same car <b>247 hp at 5400 rpm</b> — a rating-convention difference, both figures stated. The US 2025 car is <b>B5 AWD only</b>: 2.0L turbocharged inline-4 mild hybrid, 8-speed Geartronic, all-wheel drive, EPA 23 city / 30 highway / 26 combined mpg. <b>Traps:</b> there is no US 2025 B4, T4/T5, diesel or plug-in XC40 — the global book\'s other engine rows are other-market cars; and the electric car (XC40 Recharge, renamed EX40) is a different car, fenced out of this batch. Grey rows.'
},
{
partId: 'engine-oil', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Volvo XC40 B5 (VCC C6SP SAE 0W-20 — CHANGED for 2025; 6.1 L With Filter)',
oemBrand: 'Volvo spec', oemPart: 'VCC C6SP SAE 0W-20 — approx 6.1 L (6.45 US qt), incl filter',
rows: [
{ brand: 'Volvo spec', part: 'VCC C6SP 0W-20 motor oil', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'VCC C6SP 0W-20 motor oil', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC40 Mild Hybrid User Manual (24w46), printed p.375, read first-hand this run: <b>fully synthetic engine oil, at least 0W-20 C6 (API SP), must be used — Volvo recommends VCC C6SP SAE 0W-20</b> (Castrol Edge Professional is the named oil), <b>volume approx 6.1 litre incl filter</b>, no oil additives, factory fill is synthetic. <b>CHANGE FLAGGED, verified in this car\'s own book:</b> VCC C6SP replaced VCC RBS0-2AE for 2025 — the earlier-format XC40 book\'s oil table and this catalog\'s live 2023-2024 XC40 oil entry still print the old grade, and neither carries forward; the VOLUME stayed 6.1 L, only the grade changed. Generic 0W-20 without the VCC C6SP approval is not the spec. No dipstick — the level is checked in the centre display. Grey rows.'
},
{
partId: 'oil-filter', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Volvo XC40 B5 (Volvo 31372212 / 32140029 — Carried From Live XC40 Verification)',
oemBrand: 'Volvo (OEM)', oemPart: '31372212 / 32140029',
rows: [
{ brand: 'Volvo (OEM)', part: '31372212 / 32140029', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31372212 / 32140029', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: Volvo <b>31372212 / 32140029</b> stands on this catalog\'s live 2019-2024 XC40 oil-filter entry, verified for the XC40 by name there; the 2025 book prints no filter number and confirms only the oil service itself, and the 2025 car runs the same B420T2 Drive-E engine family — confirm by VIN before ordering. <b>Trap (from the live entry):</b> 30788490 is the older P3-era Volvo filter and does not fit this car. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 Volvo XC40 B5 (Volvo 32146443 — Carried From Live XC40 Verification)',
oemBrand: 'Volvo (OEM)', oemPart: '32146443',
rows: [
{ brand: 'Volvo (OEM)', part: '32146443', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32146443', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: Volvo <b>32146443</b> stands on this catalog\'s live 2019-2024 XC40 air-filter entry, verified for the XC40 by name there; the 2025 book prints no filter number. <b>Trap (from the live entry):</b> the electric XC40 uses a different element (31474821) — that car is fenced out here; this entry is for the B5 mild hybrid. Confirm by VIN. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 Volvo XC40 (Volvo 31497285 Multi Filter — Carried From Live XC40 Verification)',
oemBrand: 'Volvo (OEM)', oemPart: '31497285 (multi filter, variant MC02)',
rows: [
{ brand: 'Volvo (OEM)', part: '31497285', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31497285', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: Volvo <b>31497285</b> (multi filter, variant MC02) stands on this catalog\'s live 2019-2024 XC40 cabin-filter entry, verified for the XC40 by name there; the 2025 book prints no filter number. The variant code is data, not something visible on the old filter — order by VIN if there is any doubt. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Volvo XC40 B5 (Volvo Kit 32290011, Set of 4 — Carried From Live XC40 Verification)',
oemBrand: 'Volvo (OEM)', oemPart: '32290011 (kit of 4; replaces 31673604)',
rows: [
{ brand: 'Volvo (OEM)', part: '32290011 (set of 4)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32290011 (set of 4)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 4 — one per cylinder, priced and sold as the kit the job needs. Disclosure: Volvo kit <b>32290011</b> (replaces 31673604) stands on this catalog\'s live 2019-2024 XC40 spark-plug entry, verified for the XC40 by name there; the 2025 book prints no plug number. Volvo schedules plugs at 60,000 miles on this engine family (per the live entry). Buy the genuine kit — counterfeit iridium plugs are judged on seller and listing evidence, never on price alone. Grey rows.'
},
{
partId: 'ignition-coils', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Ignition Coils — 2025 Volvo XC40 B5 — HELD (No XC40 Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo or maker source read this run pins a coil number to the XC40, and the coil number verified in this catalog for the XC60 (31312514) belongs to that car\'s verification — it is NOT carried across models. One pencil coil per cylinder, four total, each on its plug; there are no plug wires. Match the number on the coil removed or confirm by VIN, and move a suspect coil to another cylinder to see whether the misfire follows it before buying anything. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Coolant / Antifreeze — 2025 Volvo XC40 B5 (Volvo-Approved Ready-Mixed Coolant — Spec Carried From Live XC40 Entry)',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo-approved ready-mixed coolant (spec per live XC40 entry)',
rows: [
{ brand: 'Volvo spec', part: 'Volvo-approved ready-mixed coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Volvo-approved ready-mixed coolant', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: the coolant specification stands on this catalog\'s live 2019-2024 XC40 coolant entry, verified for the XC40 by name there. The 2025 book\'s coolant section (13.5.1.1, refilling engine coolant) was located this run but not fully re-read before a browser rate limit, so no 2025-book coolant figure is asserted here — a follow-up read is owed at merge. Use only Volvo-approved ready-mixed coolant, never mix types, and vacuum-fill after cooling-system work. The electric XC40\'s additional cooling circuits are a different car and are not covered here. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 Volvo XC40 (Volvo Original / DOT 4 + 5.1 + ISO 4925 Class 6 Combination)',
oemBrand: 'Volvo spec', oemPart: 'Volvo Original or equivalent fulfilling DOT 4, DOT 5.1 and ISO 4925 Class 6 in combination',
rows: [
{ brand: 'Volvo spec', part: 'Brake fluid DOT 4 / 5.1 / ISO 4925 Class 6', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Brake fluid DOT 4 / 5.1 / ISO 4925 Class 6', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC40 Mild Hybrid User Manual (24w46), printed p.375, read first-hand this run: <b>prescribed grade — Volvo Original or equivalent brake fluid that fulfils a combination of the DOT 4, 5.1 and ISO 4925 class 6 classifications</b>, and Volvo recommends changing or filling be entrusted to an authorised workshop. This matches the spec already carried in the live 2019-2024 XC40 brake-fluid entry. Plain DOT 4 alone does not meet the combination, and never mix types. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Transmission Fluid — 2025 Volvo XC40 B5 8-Speed Geartronic (AW-2 — Book-Verified)',
oemBrand: 'Volvo spec', oemPart: 'AW-2 (capacity and bottle number HELD)',
rows: [
{ brand: 'Volvo spec', part: 'Volvo AW-2 ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Volvo AW-2 ATF', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC40 Mild Hybrid User Manual (24w46), printed p.375, read first-hand this run: <b>prescribed transmission fluid AW-2</b>; under normal driving conditions the fluid does not need to be changed during the service life of the transmission, though adverse conditions may require it. This confirms the split already carried in this catalog: the B4/B5 mild hybrids take <b>AW-2</b>, the 2019-2022 T4/T5 cars took AW-1 — never cross them. No capacity or bottle number is printed in the 2025 book, so both stay held. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 Volvo XC40 (Type and Charge on the Hood Label — US Cars R1234yf per Live Entry)',
oemBrand: 'Volvo spec', oemPart: 'Refrigerant type and quantity printed on under-hood label — read the car',
rows: [
{ brand: 'Volvo spec', part: 'Refrigerant per hood label', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Refrigerant per hood label', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC40 Mild Hybrid User Manual (24w46), printed pp.375-376, read first-hand this run: <b>the label with climate system fluid information is on the underside of the hood and shows the refrigerant type and refrigerant quantity</b>; the book tabulates no gram figure. Disclosure: Volvo\'s US XC40 A/C data carried in this catalog\'s live 2019-2022 entry specifies <b>R1234yf</b> for US cars — expect R1234yf, but the decal on the actual car is the authority for both type and weight. Pressurised, mildly flammable system — trained and certified technicians only (SAE J2845). Compressor oil DID stay tabulated — see the A/C compressor oil entry. Grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'A/C Compressor Oil — 2025 Volvo XC40 (PAG SP-A2, 130 ml — Book-Verified)',
oemBrand: 'Volvo spec', oemPart: 'PAG SP-A2 — 130 ml (4.40 US fl oz)',
rows: [
{ brand: 'Volvo spec', part: 'PAG SP-A2', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'PAG SP-A2', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC40 Mild Hybrid User Manual (24w46), printed pp.375-376, read first-hand this run: <b>compressor oil volume 130 ml (4.40 US fl oz), prescribed grade PAG SP-A2</b> — the same grade and volume already carried in this catalog\'s live 2019-2022 XC40 A/C oil entry, so this item did not change for 2025. That is the system total in the book\'s table, not a top-up amount to dump on top of oil still in the system. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Washer Fluid — 2025 Volvo XC40 (pH 6-8 — Reservoir Capacity CONFLICT: Book Prints 10.2 L, Earlier Books 3.5 / 5.5 L)',
oemBrand: 'Volvo spec', oemPart: 'Washer fluid pH 6-8 — capacity CONFLICT, see companion',
rows: [
{ brand: 'Volvo spec', part: 'Washer fluid pH 6-8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Washer fluid pH 6-8', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC40 Mild Hybrid User Manual (24w46), section 13.2.6, printed p.303, read first-hand this run: <b>use washer fluid with a pH between 6 and 8</b> (dilute concentrate per its packaging with clean pH-neutral water; Volvo recommends antifreeze protection below freezing). <b>Capacity conflict, stated plainly:</b> the same section prints <b>your vehicle can hold 10.2 litres</b> — roughly double this catalog\'s live 2019-2022 XC40 figure (3.5 L, or 5.5 L with headlight washing) and double the 2025 XC60 book\'s 5.3 L, so the 10.2 L figure is treated as a probable book error and is NOT presented as settled; fill to the neck and do not order fluid by that number. One reservoir serves windshield, rear window and headlight washing. Grey rows.'
},
{
partId: 'fuel', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Volvo XC40 B5 (Premium 91 AKI or Higher Required, 93 Recommended — No Methanol)',
oemBrand: 'Volvo spec', oemPart: 'Premium unleaded 91 AKI or higher (93 AKI recommended), unleaded only, no methanol',
rows: [
{ brand: 'Volvo spec', part: 'Premium 91+ AKI gasoline', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Premium 91+ AKI gasoline', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC40 Mild Hybrid User Manual (24w46), section 7.2, read first-hand this run: <b>Volvo requires premium fuel, with an octane rating of 91 or higher according to AKI, for all B4, B5, B6 and T8 engines, and recommends AKI 93</b> for ideal performance and fuel economy. <b>Change vs the live 2019-2022 XC40 fuel entry:</b> the T4\'s 87 AKI minimum does not apply to this car — the US 2025 car is B5 only and B engines require premium. Unleaded only, TOP TIER detergent gasoline recommended where available. Tank volume is its own entry (fuel filler / tank). Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Fuel Tank and Filler — 2025 Volvo XC40 (Approx 54 L / 14.2 gal — Coverless Filler per Live Entry)',
oemBrand: 'Volvo spec', oemPart: 'Tank approx 54 litres (14.2 US gal) — filler cap part HELD',
rows: [
{ brand: 'Volvo spec', part: 'Fuel tank / filler (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Fuel tank / filler (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC40 Mild Hybrid User Manual (24w46), printed p.374, read first-hand this run: <b>fuel tank volume approx 54 litres (14.2 US gallons)</b> — US specification data agrees at 14.2 gal. The book\'s fuel section adds that the <b>premium fuel label is located on the inside of the fuel filler flap</b>. Disclosure on the filler itself: this catalog\'s live 2019-2022 XC40 entry verified a <b>coverless filler with two flaps</b> and a funnel stored in the cargo floor — there is no screw-on cap to buy, and a cap sold as matched to this car is a catalog error; the 2025 book prints no filler part number, so hardware stays HELD, order by VIN. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: '12V Battery — 2025 Volvo XC40 B5 (H6 AGM 70 Ah — Carried From Live XC40 Verification)',
oemBrand: 'Volvo spec (AGM)', oemPart: 'H6 AGM (70 Ah) — carried, see companion',
rows: [
{ brand: 'Volvo spec', part: 'H6 AGM 70 Ah battery', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'H6 AGM 70 Ah battery', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: the <b>H6 AGM 70 Ah</b> line stands on this catalog\'s live 2019-2024 XC40 battery entry, verified for the XC40 by name there. The 2025 book\'s 12 V battery section (13.6.1) was located this run but not fully re-read before a browser rate limit — the book text located states only that a replacement battery must have the correct specifications, such as type and capacity — so no 2025-book battery table is asserted here and a follow-up read is owed at merge. Match the group size, capacity and terminal layout on the battery fitted, and note the separate small support battery and the 48 V system are different parts again (see the support battery entry). Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Support / 48V Battery — 2025 Volvo XC40 B5 Mild Hybrid (48V System, Workshop Only — Number HELD)',
oemBrand: 'Volvo spec', oemPart: '48 V battery system plus small 12 V support battery — part numbers HELD',
rows: [
{ brand: 'Volvo spec', part: 'Support / 48V battery (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Support / 48V battery (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The B5 mild hybrid carries hardware beyond the main 12 V battery: this catalog\'s live 2019-2022 XC40 support-battery entry verified a <b>small AGM support battery (12 V, 10 Ah, 170 A)</b> on the earlier cars and records that the mild hybrids carry a <b>48 V battery that is workshop-only and never to be used for jump-starting</b> — the 2025 book\'s jump-start section repeats the 48 V warnings verbatim in substance (never use the 48 V battery to jump-start another vehicle, never connect external equipment to it), read first-hand this run. Disclosure: the 2025 book\'s own 48 V section (13.6.2) was not fully re-read this run, so no 2025 support-battery table is asserted and both part numbers stay HELD — order by VIN through a Volvo workshop. This is a SEPARATE part from the main 12 V battery. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Key Fob Battery — 2025 Volvo XC40 (CR2032 3 V — Key Tag Battery Not Replaceable)',
oemBrand: 'Volvo spec', oemPart: 'CR2032 3 V — buttonless Key Tag has no replaceable battery',
rows: [
{ brand: 'Volvo spec', part: 'CR2032 3 V coin cell', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'CR2032 3 V coin cell', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC40 Mild Hybrid User Manual (24w46), section 6.1.4, printed pp.149-151, read first-hand this run: <b>you can replace the battery yourself — the key requires a flat 3 V CR2032 cell battery</b>, positive side facing upward. This confirms the cell already verified in this catalog\'s live 2019-2022 XC40 key entry. <b>Trap, unchanged:</b> the slim buttonless Key Tag\'s battery <b>isn\'t rechargeable and can\'t be replaced</b> (section 6.1.3, printed p.149) — a discharged Key Tag goes back to a Volvo workshop to be deleted from the car\'s system, so do not pry one open looking for a coin cell. Grey rows.'
},
{
partId: 'tire', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Tires — 2025 Volvo XC40 (235/60R17, 235/55R18, 235/50R19, 245/45R20, 245/40R21 — Placard Governs Pressures)',
oemBrand: 'Volvo spec', oemPart: '235/60 R17, 235/55 R18, 235/50 R19, 245/45 R20, 245/40 R21 — pressures per book table below',
rows: [
{ brand: 'Volvo spec', part: 'Factory-size tires (by doorjamb label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Factory-size tires (by doorjamb label)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC40 Mild Hybrid User Manual (24w46), approved tyre pressure table, printed p.374, read first-hand this run, lists five sizes: <b>235/60 R17, 235/55 R18, 235/50 R19, 245/45 R20, 245/40 R21</b>. Pressures as extracted from that table: <b>33 psi (230 kPa)</b> front and rear on the 235/60 R17 row and <b>35 psi (240 kPa)</b> on the 245/40 R21 row; the table\'s middle rows did not extract cleanly from the PDF text layer, so no pressure is asserted for the 18/19/20-inch sizes here — <b>the tyre pressure label on the driver\'s door pillar governs the actual car</b>, exactly as the book itself directs. Load and speed ratings by the label on the tyre fitted. Grey rows.'
},
{
partId: 'spare-tire', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Spare Tire — 2025 Volvo XC40 (Temporary Spare T125/70 R18 or T125/80 R18, 60 psi / 420 kPa, Max 80 km/h)',
oemBrand: 'Volvo spec', oemPart: 'Temporary spare T125/70 R18 or T125/80 R18 at 420 kPa (60 psi) — size on the spare fitted governs',
rows: [
{ brand: 'Volvo spec', part: 'Temporary spare (by size on the spare fitted)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Temporary spare (by size on the spare fitted)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC40 Mild Hybrid User Manual (24w46), read first-hand this run: the approved-pressure table (printed p.374) lists the <b>temporary spare tyre at 420 kPa (60 psi)</b> in both <b>T125/70 R18 and T125/80 R18</b> sizes, and the spare wheel section 13.4.3.1 (printed pp.320-321) adds: the spare is a <b>Temporary Spare type stored in the well under the trunk floor, temporary use only, never faster than 80 km/h (50 mph)</b>, one spare fitted at a time, and it should never be repaired. Read the size off the spare actually fitted before ordering. Some cars may carry a tyre repair kit instead — check what the car carries. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Wheel Bolts — 2025 Volvo XC40 (Bolts, Not Lug Nuts; 140 Nm / 103 lb-ft for 2025 — Did NOT Change to 160 Nm)',
oemBrand: 'Volvo spec', oemPart: 'Wheel bolts — tighten crosswise to 140 Nm (103 lb-ft), threads dry',
rows: [
{ brand: 'Volvo spec', part: 'Volvo wheel bolts', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Volvo wheel bolts', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC40 Mild Hybrid User Manual (24w46), printed p.319, section 13.4.3, read first-hand this run: the wheels are fastened with <b>wheel bolts</b>; fasten <b>crosswise</b> and <b>tighten to 140 Nm (103 lb-ft)</b>, check with a torque wrench, <b>never use lubricant on the threads</b>, and re-check the fasteners a few days after a wheel change. <b>NO-CHANGE FLAG:</b> the 2025 XC60 and XC90 books raised their cars to 160 Nm — this car\'s own 2025 book does NOT, and a web torque chart claiming 160 Nm for the XC40 mild hybrid conflicts with the book and is wrong for this car; the live 2019-2022 XC40 figure of 140 Nm stands for 2025. The OE bolt part number, thread, seat and length are not printed in the 2025 book and stay HELD — order by VIN. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'TPMS — 2025 Volvo XC40 (Indirect ABS-Based System, No Wheel Sensor to Buy)',
oemBrand: 'Volvo spec', oemPart: 'Indirect tire pressure monitoring via ABS wheel speed — no TPMS sensors in the wheels',
rows: [
{ brand: 'Volvo spec', part: 'No sensor — indirect TPMS', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'No sensor — indirect TPMS', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Indirect system — already verified for the XC40 in this catalog (live 2019-2024 entry: pressure loss is inferred from wheel rotational speed and the wheels carry no sensors), and consistent with the 2025 book read this run, whose wheel-change procedure ends with <b>check the tire pressure and store a new reference value in the tire pressure monitoring system</b> (printed p.320). <b>Trap:</b> a universal direct sensor listing for this car is not proof the car has sensors — there is nothing in the wheel to replace, but the system DOES need its reference value stored at correct cold pressures after a wheel change or it may not warn correctly. Grey rows.'
},
{
partId: 'wiper-blades-front', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Front Wiper Blades — 2025 Volvo XC40 (Washer Nozzles in the Arms — Volvo Kit 32341612 Carried From Live Entry)',
oemBrand: 'Volvo (OEM)', oemPart: '32341612 (kit, both sides; replaces 31662390) — carried, see companion',
rows: [
{ brand: 'Volvo (OEM)', part: '32341612', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32341612', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: Volvo kit <b>32341612</b> (replaces 31662390) stands on this catalog\'s live 2019-2024 XC40 wiper entry, verified for the XC40 by name there; the 2025 book prints no kit number or blade lengths. What the 2025 book DOES confirm, read first-hand this run (section 13.2.8, printed pp.305-306, and section 9.3): replacement is done in the wiper service position, <b>the blade for the driver side is longer than the blade for the passenger side</b>, and <b>the washer nozzles are integrated into the wiper arms and automatically heated</b> — buy blades made for these washer-integrated arms, not a universal blade. Confirm the kit by VIN for a 2025 car before ordering. Grey rows.'
},
{
partId: 'wiper-blades-rear', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Rear Wiper Blade — 2025 Volvo XC40 — HELD (Book Confirms the Blade, Prints No Size)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the 2025 book confirms the rear blade exists and is owner-replaceable — section 13.2.9 (printed p.306) walks through replacing it, including reconnecting the blade\'s washer hose — but the book prints no rear blade length or part number, and no maker line naming the 2025 XC40 was verified this run. The rear size and number stay HELD. Measure the blade fitted before ordering. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Headlights — 2025 Volvo XC40 (LED Lamp Units, No Replaceable Bulb — Assembly by VIN)',
oemBrand: 'Volvo spec', oemPart: 'LED headlights — no bulb number, lamp unit by VIN (HELD)',
rows: [
{ brand: 'Volvo spec', part: 'LED lamp unit (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'LED lamp unit (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'LED lamp units with no replaceable bulb — the finding already carried in this catalog\'s live 2019-2022 XC40 headlight entry (low beam, high beam, daytime running lights and fog lamps all LED on that car). Disclosure: the 2025 book read this run prints no bulb table at all, consistent with LED-only service at the front, so no bulb type is headlined rather than guessed. <b>Trap:</b> a halogen bulb bought for an LED car fits nothing — identify the lamp or decode the VIN. Standard versus bending/pixel equipment varies, so assembly numbers stay HELD, order by VIN. Note the REAR of this car is different — see the exterior bulbs entry. Grey rows are placeholders only.'
},
{
partId: 'exterior-light-bulbs', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Exterior Light Bulbs — 2025 Volvo XC40 (Rear Turn PY24W 24W; Brake / Rear Fog H21W LL 21W — Carried, Flagged)',
oemBrand: 'Volvo spec', oemPart: 'Rear turn signals PY24W 24 W; brake lights and rear fog H21W LL 21 W — carried, see companion',
rows: [
{ brand: 'Volvo spec', part: 'PY24W / H21W LL bulbs (by position)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'PY24W / H21W LL bulbs (by position)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Unlike the all-LED XC60, the XC40 carries replaceable bulbs at the rear. Disclosure: the types stand on this catalog\'s live 2019-2022 XC40 bulb entries, verified for that car by name there — <b>rear turn signals PY24W (24 W)</b>, front turn signals LED; <b>brake lights H21W LL (21 W)</b>, high-mount stop lamp LED; <b>rear fog light H21W LL (21 W)</b>, one of only three bulb types on that car. <b>Flag for 2025:</b> the 2025 book prints no bulb table, so these types are carried from the earlier car\'s verification, NOT re-verified for 2025 — check the bulb removed before ordering, and if the lamp on the actual car is a sealed LED unit, order the unit by VIN instead. Do not touch bulb glass bare-handed. Grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Power Steering Fluid — 2025 Volvo XC40 (Electric Power Steering — No Fluid, No Reservoir)',
oemBrand: 'Volvo spec', oemPart: 'Electric power-assisted steering — no steering fluid to buy',
rows: [
{ brand: 'Volvo spec', part: 'No fluid — electric steering', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'No fluid — electric steering', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the honest answer to a steering-fluid lookup on this car: the XC40 steers with <b>electric power assistance</b> (the 2025 book\'s steering section covers adjustable steering feel, section 8.6.2, with no fluid, pump or reservoir anywhere in the fluid specifications), so there is no power steering fluid to check, top up or buy, and no hydraulic pump for the belt to drive. Heavy steering or a steering warning on this car is an electrical diagnosis, not a fluid top-up. Grey rows are placeholders only.'
},
{
partId: 'timing-belt-kit', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Timing Belt Kit — 2025 Volvo XC40 B5 (Belt-Driven, 150,000 mi / 10 Years — Kit Numbers HELD as in Live Entry)',
oemBrand: 'Volvo spec', oemPart: 'Timing belt kit — numbers HELD, see companion',
rows: [
{ brand: 'Volvo spec', part: 'Timing belt kit (by VIN — numbers HELD)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Timing belt kit (by VIN — numbers HELD)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Drive-E petrol engine is <b>belt-driven</b> — there is no timing chain on this car. Disclosure, exactly as this catalog\'s live 2020-2021 XC40 timing entry holds it: Volvo\'s petrol interval is <b>150,000 miles or 10 years</b> with tensioner and idler, but the kit numbers themselves were HELD in that entry and stay held here — the 2025 book prints no timing data and no XC40-by-name kit verification was completed this run, so no belt or kit number is headlined rather than borrowed from the XC60\'s kit family. This is an interference engine — a failed belt destroys it. Confirm the kit by VIN and engine code. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Thermostat (Housing Assembly) — 2025 Volvo XC40 B5 — HELD (No XC40 Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo primary source read this run pins a thermostat or housing number to the XC40, and the housing number verified in this catalog for the XC60 (31686560) belongs to that car\'s verification — it is NOT carried across models. On Drive-E engines the thermostat is a map-controlled unit built into its housing and replaced as one assembly; the intake manifold comes off for the job on this engine family, so its gaskets are disturbed parts to budget for once the number is confirmed. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Water Pump — 2025 Volvo XC40 B5 — HELD (No XC40 Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo primary source read this run pins a coolant pump number to the XC40, and the electric pump number verified in this catalog for the XC60 (31368715) belongs to that car\'s verification — it is NOT carried across models, and the B5 mild-hybrid pump situation must not be guessed from it. The 2025 book mentions the coolant pump only as a fused engine-compartment component. Confirm the pump type and number by VIN and engine code before ordering; vacuum-fill the cooling system after pump work. Grey rows are placeholders only.'
},
{
partId: 'radiator', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Radiator — 2025 Volvo XC40 B5 — HELD (No Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo primary source read this run pins a radiator part number to the 2025 XC40 — the 2025 book covers coolant quality and refilling only. No number is headlined rather than guessed; confirm by VIN, and note the mild-hybrid car\'s charge-air and low-temperature cooling hardware are separate parts again from the main radiator. Grey rows are placeholders only.'
},
{
partId: 'pcv-valve', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'PCV Valve / Oil Trap — 2025 Volvo XC40 B5 — HELD (No XC40 Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo catalog line and no maker-own catalog page naming the XC40 was verified this run for the crankcase-ventilation oil trap, and the 2025 book prints no PCV data — so no oil-trap number is headlined. On the Drive-E engine the ventilation lives in an oil-trap assembly (its torn diaphragm is the classic idle-whistle and lean-code cause) and is replaced as the whole assembly, not a screw-in valve. Confirm the number by VIN at a Volvo parts counter before ordering. Grey rows are placeholders only.'
},
{
partId: 'serpentine-belt', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Serpentine / Auxiliary Belt — 2025 Volvo XC40 B5 — HELD (2025 Book Prints No Belt Data)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the 2025 book read first-hand this run prints no auxiliary belt part number, length, routing or tensioner data — the new-format book carries no belt section at all — and no maker line isolating the XC40 B5\'s single auxiliary belt was verified this run, so no earlier-car or other-model number is carried forward on resemblance. The automatic tensioner is the usual failure point — inspect it with the belt. Confirm the number by VIN and engine code before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-filter', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Fuel Filter — 2025 Volvo XC40 B5 — HELD (No Serviceable Filter Verified in the 2025 Book)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the 2025 book read first-hand this run lists no fuel filter as a service item and prints no filter part number — its fuel sections cover octane, tank volume and refuelling only. No in-line filter number is headlined rather than borrowed from an older Volvo or a universal listing; on cars of this design the filtration lives with the in-tank fuel delivery module, so treat any screw-on filter sold for this car with suspicion and confirm the fuel-system layout by VIN before ordering anything. Grey rows are placeholders only.'
},
{
partId: 'alternator', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Alternator / Starter-Generator — 2025 Volvo XC40 B5 — HELD (48V BSG; No Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo primary source read this run pins a charging or starting machine number to the 2025 XC40. The B5 mild hybrid charges and supports starting through the <b>48 V belt starter-generator system</b> (see the support battery entry — workshop-only hardware), so a conventional alternator or bolt-on starter listing for this car is a red flag, not a shortcut, and starting hardware is integrated rather than a simple lookup. A no-crank or charging complaint starts with the 12 V battery and its connections, the common failure. Order any machine by VIN and engine code. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Front Brake Pads — 2025 Volvo XC40 (Two Brake Sizes: 322 mm / 345 mm — Carried From Live XC40 Entry, Measure First)',
oemBrand: 'Brembo (catalog)', oemPart: 'P86033N (322 mm) / P 86 027 (345 mm) — pick your brake size, carried, see companion',
rows: [
{ brand: 'Brembo', part: 'P86033N / P 86 027 (by disc size)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P86033N / P 86 027 (by disc size)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: the pad families stand on this catalog\'s live 2019-2024 XC40 front-pad entry, verified for the XC40 by name there — <b>P86033N for the 322 mm brakes, P 86 027 for the 345 mm brakes</b>; the 2025 book prints no pad numbers. <b>The two families are NOT interchangeable — measure the disc first, then order</b>, and confirm by VIN for a 2025 car. The 2025 book does settle one related fact (section 13.4.4, printed p.324): each brake disc\'s minimum thickness is engraved or printed on the disc itself — measure before ordering discs or pads. Grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 Volvo XC40 (Volvo 32276933 Family — Carried From Live XC40 Entry)',
oemBrand: 'Volvo (OEM)', oemPart: '32276933 (family — FMSI D2136), carried, see companion',
rows: [
{ brand: 'Volvo (OEM)', part: '32276933', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32276933', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: Volvo <b>32276933</b> family (FMSI D2136) stands on this catalog\'s live 2019-2024 XC40 rear-pad entry, verified for the XC40 by name there; the 2025 book prints no pad numbers — confirm by VIN for a 2025 car. Rear calipers carry the electric parking brake: put them in service mode with a scan tool before pushing pistons back, never force them. Grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Front Brake Rotors — 2025 Volvo XC40 322 mm Brakes (Volvo 31423724 Family — Carried From Live XC40 Entry)',
oemBrand: 'Volvo (OEM)', oemPart: '31423724 (family, 322 mm), carried, see companion',
rows: [
{ brand: 'Volvo (OEM)', part: '31423724', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31423724', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: Volvo <b>31423724</b> family for the <b>322 mm</b> front brakes stands on this catalog\'s live 2019-2024 XC40 front-rotor entry, verified for the XC40 by name there; the 2025 book prints no rotor numbers — confirm by VIN. <b>Trap (from the live entry):</b> if your car measures about 345 mm, this entry is NOT your part — measure the disc first. Minimum thickness is engraved on the disc itself (2025 book, section 13.4.4). Priced each — rotors are replaced in pairs. Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 Volvo XC40 (Volvo 31471476 / 32300124 — Carried From Live XC40 Entry)',
oemBrand: 'Volvo (OEM)', oemPart: '31471476 / 32300124, carried, see companion',
rows: [
{ brand: 'Volvo (OEM)', part: '31471476 / 32300124', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31471476 / 32300124', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: Volvo <b>31471476 / 32300124</b> stand on this catalog\'s live 2019-2024 XC40 rear-rotor entry, verified for the XC40 by name there; the 2025 book prints no rotor numbers — confirm by VIN, and measure the disc fitted before ordering (the live entry records the size caution for this axle). Minimum thickness is engraved on the disc itself (2025 book, section 13.4.4). Priced each — rotors are replaced in pairs. Grey rows.'
},
{
partId: 'differential-fluid', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Differential / AWD Coupling Fluid — 2025 Volvo XC40 AWD — HELD (2025 Book Prints No Rear-Drive Fluid)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the 2025 book read first-hand this run prints no angle-gear, rear differential or AWD coupling fluid type, grade or capacity — its fluid sections cover engine oil, gearbox fluid (AW-2), brake fluid and climate only — so no driveline fluid is headlined rather than borrowed from an older XC40 book or a retailer chart. Two warnings that ARE settled: the rear differential gear oil and the AWD coupling oil are <b>different fluids in different housings</b> — never fill one with the other — and neither is the transmission\'s AW-2. The slot stays HELD until a Volvo primary source for the 2025 car is read; confirm both specs by VIN at a Volvo parts counter. Grey rows are placeholders only.'
},
// Batch 1007: Volvo XC40 2026 first layer — built 2026-12-14.
{
partId: 'engine-specs', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Volvo XC40 (B4 FWD Returns: 194 hp / 221 lb-ft; B5 AWD: 247 hp / 258 lb-ft — 2.0L Turbo Mild Hybrid, 8-Speed Geartronic)',
oemBrand: 'Volvo spec', oemPart: 'B4 FWD (B420T6) — 194 hp / 221 lb-ft (US rating); B5 AWD (B420T2) — 247 hp / 258 lb-ft (US rating) — no part number applies',
rows: [
{ brand: 'Volvo spec', part: 'B4 FWD (B420T6) — 194 hp / 221 lb-ft (US rating); B5 AWD (B420T2) — 247 hp / 258 lb-ft (US rating) — no part number applies', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'B4 FWD (B420T6) — 194 hp / 221 lb-ft (US rating); B5 AWD (B420T2) — 247 hp / 258 lb-ft (US rating) — no part number applies', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Car USA 2026 XC40 Specifications page (volvocars.com/us/cars/xc40/specifications, read first-hand this run): <b>TWO US powertrains for 2026</b> — <b>B4 FWD Gas (mild hybrid), 194 hp / 221 lb-ft, 27 mpg combined, 0-60 mph 8.1 s, from $41,295</b>, and <b>B5 AWD Gas (mild hybrid), 247 hp / 258 lb-ft, 26 mpg combined, 0-60 mph 6.1 s, from $43,995</b>; both gasoline, 5 seats, 3,500 lb towing, 14.2-gal tank, length 174.8 in. on a 106.4-in. wheelbase, and an <b>8-speed Geartronic automatic</b> in the features list. Volvo Car USA 2026 XC40 model page (volvocars.com/us/cars/xc40, read first-hand this run) confirms the car is a <b>gas engine plus 48-volt mild hybrid system</b> and lists Core, Plus and Ultra equipment levels plus a new-for-2026 Black Edition. Engine codes stand on the Volvo Support US XC40 Mild Hybrid engine-specifications table (read first-hand this run for B420T2: 184 kW / 250 hp metric at 5400-5700 rpm, 350 Nm / 258 lb-ft at 1800-4800 rpm, 4 cylinders; B420T6 indexed there at 145 kW / 197 hp metric, 300 Nm / 221 lb-ft) — the metric book figures and the US ratings differ by convention, both stated. <b>RETURN TRAP:</b> the US 2025 car was B5 AWD only — the B4 FWD car is BACK for 2026, so never assume a 2026 XC40 is AWD or a B5. <b>EX40 TRAP:</b> the model page itself separates the fully electric EX40 (the renamed XC40 Recharge) as a different car — no EX40 figure or part is used here. Grey rows, reference entry.'
},
{
partId: 'engine-oil', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Volvo XC40 B4 / B5 (VCC C6SP SAE 0W-20 Verified Current; 6.1 L With Filter)',
oemBrand: 'Volvo spec', oemPart: 'VCC C6SP SAE 0W-20 — approx 6.1 L (6.45 US qt), incl filter',
rows: [
{ brand: 'Volvo spec', part: 'VCC C6SP SAE 0W-20 — approx 6.1 L (6.45 US qt), incl filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'VCC C6SP SAE 0W-20 — approx 6.1 L (6.45 US qt), incl filter', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 Mild Hybrid engine oil specifications (Volvo Support US, updated 07/22/2026, read first-hand this run): <b>fully synthetic engine oil, at least 0W-20 C6 (API SP), must be used; Volvo recommends VCC C6SP SAE 0W-20</b> (Castrol Edge Professional is the named oil), <b>volume approx 6.1 litre (6.45 US qt) incl oil filter</b>, no oil additives, factory fill is synthetic. This is the SAME grade the 2025 book introduced for this car — the C6SP change flagged in the 2025 entry stands for 2026. <b>Trap:</b> retailer and blog pages still printing VCC RBS0-2AE for a 2026 XC40 are recycling the pre-2025 grade — RBS0-2AE was superseded for this car in 2025 and is not carried back. Generic 0W-20 without the VCC C6SP approval is not the spec. No dipstick — the level is checked in the centre display. Grey rows.'
},
{
partId: 'oil-filter', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Volvo XC40 B4 / B5 (Volvo 31372212 / 32140029 — Carried From Live XC40 Verification)',
oemBrand: 'Volvo (OEM)', oemPart: '31372212 / 32140029',
rows: [
{ brand: 'Volvo (OEM)', part: '31372212 / 32140029', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31372212 / 32140029', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure — CARRIED, not 2026-verified: Volvo <b>31372212 / 32140029</b> stands on this catalog\'s live 2019-2024 XC40 oil-filter entry, verified for the XC40 by name there, and carried at the 2025 scope; no Volvo primary source read this run prints a 2026 filter number, so the number is pointed at from the earlier scope and explicitly NOT re-dressed as 2026 verification — the 2026 car runs the same B420T engine family, confirm by VIN before ordering. <b>Trap (from the live entry):</b> 30788490 is the older P3-era Volvo filter and does not fit this car. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Volvo XC40 B4 / B5 (Volvo 32146443 — Carried From Live XC40 Verification)',
oemBrand: 'Volvo (OEM)', oemPart: '32146443',
rows: [
{ brand: 'Volvo (OEM)', part: '32146443', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32146443', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure — CARRIED, not 2026-verified: Volvo <b>32146443</b> stands on this catalog\'s live 2019-2024 XC40 air-filter entry, verified for the XC40 by name there, and carried at the 2025 scope; no Volvo primary source read this run prints a 2026 filter number — confirm by VIN. <b>Trap (from the live entry):</b> the electric car (now EX40) uses a different element (31474821) — that car is fenced out here; this entry is for the B4 / B5 mild hybrids. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Volvo XC40 (Volvo 31497285 Multi Filter — Carried From Live XC40 Verification)',
oemBrand: 'Volvo (OEM)', oemPart: '31497285 (multi filter, variant MC02)',
rows: [
{ brand: 'Volvo (OEM)', part: '31497285 (multi filter, variant MC02)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31497285 (multi filter, variant MC02)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure — CARRIED, not 2026-verified: Volvo <b>31497285</b> (multi filter, variant MC02) stands on this catalog\'s live 2019-2024 XC40 cabin-filter entry, verified for the XC40 by name there, and carried at the 2025 scope; no Volvo primary source read this run prints a 2026 filter number. The variant code is data, not something visible on the old filter — order by VIN if there is any doubt. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Volvo XC40 B4 / B5 (Volvo Kit 32290011, Set of 4 — Carried From Live XC40 Verification)',
oemBrand: 'Volvo (OEM)', oemPart: '32290011 (kit of 4; replaces 31673604)',
rows: [
{ brand: 'Volvo (OEM)', part: '32290011 (kit of 4; replaces 31673604)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32290011 (kit of 4; replaces 31673604)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Set of 4 — one per cylinder, priced and sold as the kit the job needs. Disclosure — CARRIED, not 2026-verified: Volvo kit <b>32290011</b> (replaces 31673604) stands on this catalog\'s live 2019-2024 XC40 spark-plug entry, verified for the XC40 by name there, and carried at the 2025 scope; no Volvo primary source read this run prints a 2026 plug number — confirm by VIN. Buy the genuine kit — counterfeit iridium plugs are judged on seller and listing evidence, never on price alone. Grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Ignition Coils — 2026 Volvo XC40 B4 / B5 — HELD (No XC40 Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'Ignition coils (each / set of 4, by VIN) — 2026 number HELD',
rows: [
{ brand: 'Volvo spec', part: 'Ignition coils (each / set of 4, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Ignition coils (each / set of 4, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Volvo primary source read this run pins a coil number to the 2026 XC40, so none is printed. The coil number verified in this catalog for the XC60 (31312514) belongs to that car\'s verification — it is NOT carried across models, and XC60 figures are never borrowed for this car. One pencil coil per cylinder, four total, each on its plug; there are no plug wires. Match the number on the coil removed or confirm by VIN, and move a suspect coil to another cylinder to see whether the misfire follows it before buying anything. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Volvo XC40 B4 / B5 (Volvo-Approved Ready-Mixed Coolant — Spec Carried From Live XC40 Entry)',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo-approved ready-mixed coolant (spec per live XC40 entry) — carried, see companion',
rows: [
{ brand: 'Volvo (OEM spec)', part: 'Volvo-approved ready-mixed coolant (spec per live XC40 entry) — carried, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM spec)', part: 'Volvo-approved ready-mixed coolant (spec per live XC40 entry) — carried, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure — CARRIED, not 2026-verified: the coolant specification stands on this catalog\'s live 2019-2024 XC40 coolant entry, verified for the XC40 by name there, and carried at the 2025 scope; no 2026-book coolant figure is asserted here. Use only Volvo-approved ready-mixed coolant, never mix types, and vacuum-fill after cooling-system work. The electric EX40\'s additional cooling circuits are a different car and are not covered here. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Volvo XC40 (Volvo Original / DOT 4 + 5.1 + ISO 4925 Class 6 Combination)',
oemBrand: 'Volvo spec', oemPart: 'Volvo Original or equivalent fulfilling DOT 4, DOT 5.1 and ISO 4925 Class 6 in combination',
rows: [
{ brand: 'Volvo spec', part: 'Volvo Original or equivalent fulfilling DOT 4, DOT 5.1 and ISO 4925 Class 6 in combination', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Volvo Original or equivalent fulfilling DOT 4, DOT 5.1 and ISO 4925 Class 6 in combination', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 Mild Hybrid brake fluid specifications (Volvo Support, read first-hand this run via the XC40 Mild Hybrid article): <b>prescribed grade — Volvo Original or equivalent brake fluid that fulfils a combination of the Dot 4, 5.1 and ISO 4925 class 6 classifications</b>, and Volvo recommends changing or filling be entrusted to an authorised workshop. This is the same combination spec verified in this car\'s own 2025 book — it did not change. Plain DOT 4 alone does not meet the combination, and never mix types. Only new fluid from a sealed container. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Volvo XC40 B4 / B5 8-Speed Geartronic (AW-2 — Volvo Support Verified)',
oemBrand: 'Volvo spec', oemPart: 'AW-2 (capacity and bottle number HELD)',
rows: [
{ brand: 'Volvo spec', part: 'AW-2 (capacity and bottle number HELD)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'AW-2 (capacity and bottle number HELD)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Car USA 2026 XC40 Specifications page (volvocars.com/us/cars/xc40/specifications, read first-hand this run) lists an <b>8-speed Geartronic automatic</b> for both 2026 powertrains, and Volvo Support US XC40 Mild Hybrid transmission fluid specifications (Volvo Support US, updated 04/16/2025, read first-hand this run) prescribe <b>AW-2</b>, adding that under normal driving conditions the fluid does not need to be changed during the service life of the transmission. <b>DCT TRAP:</b> some non-US XC40 Mild Hybrid manuals list a 7-speed dual-clutch variant with its own D2 dual-clutch oil — the US 2026 car is the 8-speed Geartronic, so DCT fluid never goes in a US car, and the older T4/T5 cars\' AW-1 is not this car\'s fluid either. No capacity or bottle number was printed in a source read this run, so both stay held. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 Volvo XC40 (R1234yf for US Cars; Charge on the Under-Hood Decal — Read the Car)',
oemBrand: 'Volvo spec', oemPart: 'R1234yf — charge amount on the under-hood decal, read the car',
rows: [
{ brand: 'Volvo spec', part: 'R1234yf — charge amount on the under-hood decal, read the car', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'R1234yf — charge amount on the under-hood decal, read the car', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 air conditioning specifications (Volvo Support US, read first-hand this run): <b>the climate system uses a freon-free R1234yf refrigerant</b> and <b>the refrigerant amount (charge level) is printed on a decal on the underside of the hood</b> — the book tabulates no gram figure, so no charge weight is printed here. Pressurised, mildly flammable system — service only by trained and certified technicians (SAE J2845). Compressor oil DID stay tabulated — see the A/C compressor oil entry. Grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'A/C Compressor Oil — 2026 Volvo XC40 (PAG SP-A2, 130 ml — Volvo Support Verified)',
oemBrand: 'Volvo spec', oemPart: 'PAG SP-A2 — 130 ml (4.40 US fl oz)',
rows: [
{ brand: 'Volvo spec', part: 'PAG SP-A2 — 130 ml (4.40 US fl oz)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'PAG SP-A2 — 130 ml (4.40 US fl oz)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 air conditioning specifications (Volvo Support US, read first-hand this run): <b>compressor oil volume 130 ml (4.40 fl. oz.), prescribed grade PAG SP-A2</b> — the same grade and volume verified in this car\'s 2025 book, so this item did not change. That is the system total in the table, not a top-up amount to dump on top of oil still in the system. Grey rows.'
},
{
partId: 'washer-fluid', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Washer Fluid — 2026 Volvo XC40 (pH 6-8 Carried — Reservoir Capacity CONFLICT Carried From 2025)',
oemBrand: 'Volvo spec', oemPart: 'Washer fluid pH 6-8 — capacity CONFLICT, see companion',
rows: [
{ brand: 'Volvo spec', part: 'Washer fluid pH 6-8 — capacity CONFLICT, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Washer fluid pH 6-8 — capacity CONFLICT, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure — CARRIED, not 2026-verified: the <b>pH 6-8</b> washer-fluid spec and its conflict stand on this car\'s 2025 book as recorded in the live 2025 XC40 entry — use washer fluid with a pH between 6 and 8 (dilute concentrate per its packaging with clean pH-neutral water; Volvo recommends antifreeze protection below freezing). <b>Capacity conflict, carried plainly:</b> the 2025 book printed 10.2 litres, roughly double every earlier XC40 figure (3.5 L, or 5.5 L with headlight washing), and was treated there as a probable book error; no 2026 source read this run settles it, so NO capacity is presented as settled for 2026 — fill to the neck and do not order fluid by that number. One reservoir serves windshield, rear window and headlight washing. Grey rows.'
},
{
partId: 'fuel', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Volvo XC40 B4 / B5 (Tank 14.2 gal Verified 2026; Premium 91 AKI Grade Carried From the 2025 Book)',
oemBrand: 'Volvo spec', oemPart: 'Premium unleaded 91 AKI or higher (93 AKI recommended) — grade carried, see companion; tank 14.2 gal verified 2026',
rows: [
{ brand: 'Volvo spec', part: 'Premium unleaded 91 AKI or higher (93 AKI recommended) — grade carried, see companion; tank 14.2 gal verified 2026', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Premium unleaded 91 AKI or higher (93 AKI recommended) — grade carried, see companion; tank 14.2 gal verified 2026', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Car USA 2026 XC40 Specifications page (volvocars.com/us/cars/xc40/specifications, read first-hand this run) verifies the 2026 hardware first-hand: <b>Fuel Type Gasoline and Fuel Capacity 14.2 gal on both the B4 and the B5</b>. Disclosure on grade — CARRIED, flagged: the <b>91 AKI minimum / 93 AKI recommended premium</b> requirement stands on this car\'s own 2025 book (which requires premium for all B engines) as recorded in the live 2025 XC40 fuel entry; no 2026 fuel-grade article was read first-hand this run, so the grade is pointed at from the 2025 scope and not re-dressed as 2026 verification — the premium label inside the fuel filler flap on the actual car governs. <b>B4 trap:</b> the old T4 car\'s 87 AKI minimum does NOT apply to the returning B4 — B engines require premium. Unleaded only, no methanol. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Fuel Tank and Filler — 2026 Volvo XC40 (Tank 14.2 gal Verified 2026; Coverless Filler per Live Entry — Cap Part HELD)',
oemBrand: 'Volvo spec', oemPart: 'Tank 14.2 US gal (54 L) — filler cap part HELD',
rows: [
{ brand: 'Volvo spec', part: 'Tank 14.2 US gal (54 L) — filler cap part HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Tank 14.2 US gal (54 L) — filler cap part HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Car USA 2026 XC40 Specifications page (volvocars.com/us/cars/xc40/specifications, read first-hand this run) verifies <b>Fuel Capacity 14.2 gal</b> for both 2026 powertrains first-hand (54 L in the metric books). Disclosure on the filler itself — carried from the live entry: this catalog\'s live 2019-2022 XC40 entry verified a <b>coverless filler with two flaps</b> and a funnel stored in the cargo floor — there is no screw-on cap to buy, and a cap sold as matched to this car is a catalog error; no source read this run prints a filler part number, so hardware stays HELD, order by VIN. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: '12V Battery — 2026 Volvo XC40 B4 / B5 (H6 AGM 70 Ah — Carried From Live XC40 Verification)',
oemBrand: 'Volvo spec (AGM)', oemPart: 'H6 AGM (70 Ah) — carried, see companion',
rows: [
{ brand: 'Volvo spec (AGM)', part: 'H6 AGM (70 Ah) — carried, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec (AGM)', part: 'H6 AGM (70 Ah) — carried, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure — CARRIED, not 2026-verified: the <b>H6 AGM 70 Ah</b> line stands on this catalog\'s live 2019-2024 XC40 battery entry, verified for the XC40 by name there, and carried at the 2025 scope; no Volvo primary source read this run prints a 2026 battery table, so none is asserted. Match the group size, capacity and terminal layout on the battery fitted, and note the separate small support battery and the 48 V system are different parts again (see the support battery entry). Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Support / 48V Battery — 2026 Volvo XC40 B4 / B5 Mild Hybrid (48V System, Workshop Only — Number HELD)',
oemBrand: 'Volvo spec', oemPart: '48 V battery system plus small 12 V support battery — part numbers HELD',
rows: [
{ brand: 'Volvo spec', part: '48 V battery system plus small 12 V support battery — part numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: '48 V battery system plus small 12 V support battery — part numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Car USA 2026 XC40 model page (volvocars.com/us/cars/xc40, read first-hand this run) verifies the system exists for 2026 first-hand: the XC40 <b>combines a gas engine with a 48-volt mild hybrid system</b> that assists during acceleration and captures braking energy. Disclosure — numbers HELD: this catalog\'s live XC40 support-battery entry verified a <b>small AGM support battery (12 V, 10 Ah, 170 A)</b> on the earlier cars and records that the mild hybrids carry a <b>48 V battery that is workshop-only and never to be used for jump-starting</b>; no 2026 support-battery table was read this run, so no 2026 number is asserted and both part numbers stay HELD — order by VIN through a Volvo workshop. This is a SEPARATE part from the main 12 V battery. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Volvo XC40 (CR2032 3 V — Key Tag Battery Not Replaceable)',
oemBrand: 'Volvo spec', oemPart: 'CR2032 3 V — buttonless Key Tag has no replaceable battery',
rows: [
{ brand: 'Volvo spec', part: 'CR2032 3 V — buttonless Key Tag has no replaceable battery', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'CR2032 3 V — buttonless Key Tag has no replaceable battery', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 key battery article (Volvo Support US, read first-hand this run via search index): <b>use batteries with the designation CR2032, 3 V</b>, positive side facing upward — the same cell verified in this car\'s own 2025 book and carried at the 2025 scope; no 2026-book key section was read this run, so the cell is carried with that disclosure rather than re-dressed. <b>Trap, unchanged:</b> the slim buttonless Key Tag\'s battery <b>cannot be replaced</b> — a discharged Key Tag goes back to a Volvo workshop to be deleted from the car\'s system, so do not pry one open looking for a coin cell. No reprogramming is needed after a battery change. Grey rows.'
},
{
partId: 'tire', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Tires — 2026 Volvo XC40 (Approved Sizes Carried in Volvo\'s Current Table; US Wheels 18 / 19 / 20 in. — Placard Governs)',
oemBrand: 'Volvo spec', oemPart: '235/60 R17, 235/55 R18, 235/50 R19, 245/45 R20, 245/40 R21 — 33 psi (230 kPa); 245/40 R21 35 psi (240 kPa)',
rows: [
{ brand: 'Volvo spec', part: '235/60 R17, 235/55 R18, 235/50 R19, 245/45 R20, 245/40 R21 — 33 psi (230 kPa); 245/40 R21 35 psi (240 kPa)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: '235/60 R17, 235/55 R18, 235/50 R19, 245/45 R20, 245/40 R21 — 33 psi (230 kPa); 245/40 R21 35 psi (240 kPa)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC40 Mild Hybrid approved tire pressure table (Volvo Support US, updated 07/22/2026, read first-hand this run) lists five approved sizes — <b>235/60 R17, 235/55 R18, 235/50 R19, 245/45 R20 at 33 psi (230 kPa) front and rear, and 245/40 R21 at 35 psi (240 kPa)</b> — the same table verified in this car\'s 2025 book. <b>US-fitment note:</b> the 2026 US specifications page (volvocars.com/us/cars/xc40/specifications, read first-hand this run) features list shows <b>18-inch, 19-inch and 20-inch wheels with all-season tires</b> for the US car, so the 17- and 21-inch rows are approved-table sizes, not confirmed US fitments — <b>the tyre pressure label on the driver\'s door pillar governs the actual car</b>, exactly as Volvo directs. Load and speed ratings by the label on the tyre fitted. Grey rows.'
},
{
partId: 'spare-tire', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Spare Tire — 2026 Volvo XC40 (Temporary Spare Listed for 2026; T125/70 R18 or T125/80 R18, 60 psi / 420 kPa)',
oemBrand: 'Volvo spec', oemPart: 'Temporary spare T125/70 R18 or T125/80 R18 at 420 kPa (60 psi) — size on the spare fitted governs',
rows: [
{ brand: 'Volvo spec', part: 'Temporary spare T125/70 R18 or T125/80 R18 at 420 kPa (60 psi) — size on the spare fitted governs', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Temporary spare T125/70 R18 or T125/80 R18 at 420 kPa (60 psi) — size on the spare fitted governs', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Car USA 2026 XC40 Specifications page (volvocars.com/us/cars/xc40/specifications, read first-hand this run) lists a <b>Temporary spare wheel</b> among the 2026 car\'s features first-hand, and Volvo Support US XC40 Mild Hybrid approved tire pressure table (Volvo Support US, updated 07/22/2026, read first-hand this run) lists the <b>temporary spare tyre at 60 psi (420 kPa)</b> in both <b>T125/70 R18 and T125/80 R18</b> sizes — the same sizes verified in this car\'s 2025 book, where the spare is temporary use only, never faster than 80 km/h (50 mph), one fitted at a time, and never repaired. Read the size off the spare actually fitted before ordering; some cars may carry a tyre repair kit instead — check what the car carries. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Wheel Bolts — 2026 Volvo XC40 (Bolts, Not Lug Nuts — Torque HELD: 140 Nm vs 160 Nm CONFLICT, See Companion)',
oemBrand: 'Volvo spec', oemPart: 'Wheel bolts (set, by VIN) — bolt number HELD; torque HELD (conflict, see companion)',
rows: [
{ brand: 'Volvo spec', part: 'Wheel bolts (set, by VIN) — bolt number HELD; torque HELD (conflict, see companion)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Wheel bolts (set, by VIN) — bolt number HELD; torque HELD (conflict, see companion)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly — torque conflict, stated plainly:</b> every Volvo Support XC40 wheel article read first-hand this run prints <b>140 Nm (103 ft-lb), tightened crosswise, threads dry</b> — the figure this catalog verified in the car\'s own books at the 2019-2022 and 2025 scopes — while a secondary torque chart (NOT a Volvo source, NOT used as verification) claims the new-format Mild Hybrid manuals print 160 Nm (118 lb-ft). No 2026 XC40 book page printing the torque was read first-hand this run, so NEITHER figure is headlined as settled 2026 verification: <b>read the torque in the book for the actual car before tightening</b>, and never carry the XC60/XC90 figure across models on resemblance. The OE bolt part number, thread, seat and length stay HELD — order by VIN. Grey rows are placeholders only.'
},
{
partId: 'tpms-sensor', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'TPMS — 2026 Volvo XC40 (Indirect ABS-Based System, No Wheel Sensor to Buy — Carried From Live XC40 Verification)',
oemBrand: 'Volvo spec', oemPart: 'Indirect tire pressure monitoring via ABS wheel speed — no TPMS sensors in the wheels',
rows: [
{ brand: 'Volvo spec', part: 'Indirect tire pressure monitoring via ABS wheel speed — no TPMS sensors in the wheels', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Indirect tire pressure monitoring via ABS wheel speed — no TPMS sensors in the wheels', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure — CARRIED, not 2026-verified: the indirect system stands on this catalog\'s live 2019-2024 XC40 TPMS entry (pressure loss is inferred from wheel rotational speed and the wheels carry no sensors), carried at the 2025 scope; no 2026 TPMS article was read first-hand this run. <b>Trap:</b> a universal direct sensor listing for this car is not proof the car has sensors — there is nothing in the wheel to replace, but the system DOES need its reference value stored at correct cold pressures after a wheel change or it may not warn correctly. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades-front', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Front Wiper Blades — 2026 Volvo XC40 (Washer Nozzles in the Arms — Volvo Kit 32341612 Carried From Live Entry)',
oemBrand: 'Volvo (OEM)', oemPart: '32341612 (kit, both sides; replaces 31662390) — carried, see companion',
rows: [
{ brand: 'Volvo (OEM)', part: '32341612 (kit, both sides; replaces 31662390) — carried, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32341612 (kit, both sides; replaces 31662390) — carried, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure — CARRIED, not 2026-verified: Volvo kit <b>32341612</b> (replaces 31662390) stands on this catalog\'s live 2019-2024 XC40 wiper entry, verified for the XC40 by name there, and carried at the 2025 scope, where the car\'s book confirms replacement in the wiper service position, the driver-side blade longer than the passenger side, and <b>washer nozzles integrated into the wiper arms</b> — buy blades made for these washer-integrated arms, not a universal blade. No 2026 source read this run prints a kit number — confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades-rear', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Rear Wiper Blade — 2026 Volvo XC40 — HELD (No 2026 Blade Number or Size Primary-Verified)',
oemBrand: 'Volvo spec', oemPart: 'Rear wiper blade (each, by VIN) — number and size HELD',
rows: [
{ brand: 'Volvo spec', part: 'Rear wiper blade (each, by VIN) — number and size HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Rear wiper blade (each, by VIN) — number and size HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> as at the 2025 scope, the car\'s book confirms the rear blade exists and is owner-replaceable (including reconnecting the blade\'s washer hose) but prints no rear blade length or part number, and no maker line naming the 2026 XC40 was verified this run. The rear size and number stay HELD. Measure the blade fitted before ordering. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Headlights — 2026 Volvo XC40 (LED / Pixel Technology Verified for 2026; No Replaceable Bulb — Assembly by VIN)',
oemBrand: 'Volvo spec', oemPart: 'LED headlights — no bulb number, lamp unit by VIN (HELD)',
rows: [
{ brand: 'Volvo spec', part: 'LED headlights — no bulb number, lamp unit by VIN (HELD)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'LED headlights — no bulb number, lamp unit by VIN (HELD)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Car USA 2026 XC40 Specifications page (volvocars.com/us/cars/xc40/specifications, read first-hand this run) lists <b>Pixel Technology Headlights</b> and fog lights among the 2026 car\'s features first-hand, and Volvo Car USA 2026 XC40 model page (volvocars.com/us/cars/xc40, read first-hand this run) shows <b>LED headlights</b> — there is no owner bulb to sell for these lamps; service is at the lamp-unit level, exactly as this catalog\'s live XC40 headlight entries found (low beam, high beam, daytime running lights and fog lamps all LED). Assembly numbers split by side and equipment and stay HELD by VIN. <b>Trap:</b> a halogen bulb bought for an LED car fits nothing. Note the REAR of this car is different — see the exterior bulbs entry. Grey rows are placeholders only.'
},
{
partId: 'exterior-light-bulbs', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Exterior Light Bulbs — 2026 Volvo XC40 (Rear Turn PY24W 24W; Brake / Rear Fog H21W LL 21W — Carried, Flagged)',
oemBrand: 'Volvo spec', oemPart: 'Rear turn signals PY24W 24 W; brake lights and rear fog H21W LL 21 W — carried, see companion',
rows: [
{ brand: 'Volvo spec', part: 'Rear turn signals PY24W 24 W; brake lights and rear fog H21W LL 21 W — carried, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Rear turn signals PY24W 24 W; brake lights and rear fog H21W LL 21 W — carried, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Unlike the all-LED XC60, the XC40 carries replaceable bulbs at the rear. Disclosure — CARRIED, flagged: the types stand on this catalog\'s live 2019-2022 XC40 bulb entries, verified for that car by name there — <b>rear turn signals PY24W (24 W)</b>, front turn signals LED; <b>brake lights H21W LL (21 W)</b>, high-mount stop lamp LED; <b>rear fog light H21W LL (21 W)</b> — and were carried at the 2025 scope with the car\'s book printing no bulb table. No 2026 bulb table was read this run either, so these types are NOT re-verified for 2026 — check the bulb removed before ordering, and if the lamp on the actual car is a sealed LED unit, order the unit by VIN instead. Do not touch bulb glass bare-handed. Grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Power Steering Fluid — 2026 Volvo XC40 (Electric Power Steering — No Fluid, No Reservoir)',
oemBrand: 'Volvo spec', oemPart: 'Electric power-assisted steering — no steering fluid to buy',
rows: [
{ brand: 'Volvo spec', part: 'Electric power-assisted steering — no steering fluid to buy', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Electric power-assisted steering — no steering fluid to buy', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the honest answer to a steering-fluid lookup on this car: Volvo Car USA 2026 XC40 Specifications page (volvocars.com/us/cars/xc40/specifications, read first-hand this run) lists <b>Adaptive power steering</b> among the 2026 car\'s features first-hand, and the XC40 steers with <b>electric power assistance</b> with no fluid, pump or reservoir anywhere in its fluid specifications (the position verified in this car\'s 2025 book and carried in the live entry), so there is no power steering fluid to check, top up or buy. Heavy steering or a steering warning on this car is an electrical diagnosis, not a fluid top-up. Grey rows are placeholders only.'
},
{
partId: 'timing-belt-kit', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Timing Belt Kit — 2026 Volvo XC40 B4 / B5 (Belt-Driven, 150,000 mi / 10 Years Carried — Kit Numbers HELD)',
oemBrand: 'Volvo spec', oemPart: 'Timing belt kit — interval carried; numbers HELD, see companion',
rows: [
{ brand: 'Volvo spec', part: 'Timing belt kit — interval carried; numbers HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Timing belt kit — interval carried; numbers HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure — interval CARRIED, numbers HELD, exactly as this catalog\'s live XC40 timing entries hold it: the Drive-E petrol engine is <b>belt-driven</b> (there is no timing chain on this car) and Volvo\'s petrol interval is <b>150,000 miles or 10 years</b> with tensioner and idler, verified at the 2020-2021 XC40 scope and carried at 2025; no 2026 source read this run prints timing data, so no belt or kit number is headlined rather than borrowed from the XC60\'s kit family. This is an interference engine — a failed belt destroys it. Confirm the kit by VIN and engine code. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Thermostat (Housing Assembly) — 2026 Volvo XC40 B4 / B5 — HELD (No XC40 Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'Thermostat / housing assembly (by VIN) — 2026 number HELD',
rows: [
{ brand: 'Volvo spec', part: 'Thermostat / housing assembly (by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Thermostat / housing assembly (by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Volvo primary source read this run pins a thermostat or housing number to the 2026 XC40, so none is printed. The housing number verified in this catalog for the XC60 (31686560) belongs to that car\'s verification — it is NOT carried across models. On Drive-E engines the thermostat is a map-controlled unit built into its housing and replaced as one assembly; the intake manifold comes off for the job on this engine family, so its gaskets are disturbed parts to budget for once the number is confirmed. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Water Pump — 2026 Volvo XC40 B4 / B5 — HELD (No XC40 Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'Water pump (by VIN) — 2026 number HELD',
rows: [
{ brand: 'Volvo spec', part: 'Water pump (by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Water pump (by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Volvo primary source read this run pins a coolant pump number to the 2026 XC40, so none is printed. The electric pump number verified in this catalog for the XC60 (31368715) belongs to that car\'s verification — it is NOT carried across models, and the B4 / B5 mild-hybrid pump situation must not be guessed from it. Confirm the pump type and number by VIN and engine code before ordering; vacuum-fill the cooling system after pump work. Grey rows are placeholders only.'
},
{
partId: 'radiator', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Radiator — 2026 Volvo XC40 B4 / B5 — HELD (No Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'Radiator (by VIN) — 2026 number HELD',
rows: [
{ brand: 'Volvo spec', part: 'Radiator (by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Radiator (by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Volvo primary source read this run pins a radiator part number to the 2026 XC40. No number is printed rather than guessed; confirm by VIN, and note the mild-hybrid car\'s charge-air and low-temperature cooling hardware are separate parts again from the main radiator. Grey rows are placeholders only.'
},
{
partId: 'pcv-valve', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'PCV Valve / Oil Trap — 2026 Volvo XC40 B4 / B5 — HELD (No XC40 Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'PCV / oil trap assembly (by VIN) — 2026 number HELD',
rows: [
{ brand: 'Volvo spec', part: 'PCV / oil trap assembly (by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'PCV / oil trap assembly (by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Volvo catalog line and no maker-own catalog page naming the XC40 was verified this run for the crankcase-ventilation oil trap, so no oil-trap number is printed. On the Drive-E engine the ventilation lives in an oil-trap assembly (its torn diaphragm is the classic idle-whistle and lean-code cause) and is replaced as the whole assembly, not a screw-in valve. Confirm the number by VIN at a Volvo parts counter before ordering. Grey rows are placeholders only.'
},
{
partId: 'serpentine-belt', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Serpentine / Auxiliary Belt — 2026 Volvo XC40 B4 / B5 — HELD (No 2026 Belt Data Primary-Verified)',
oemBrand: 'Volvo spec', oemPart: 'Drive belt (each, by VIN) — 2026 number HELD',
rows: [
{ brand: 'Volvo spec', part: 'Drive belt (each, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Drive belt (each, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Volvo primary source read this run prints an auxiliary belt part number, length, routing or tensioner data for the 2026 XC40, and no maker line isolating the B4 / B5 belt was verified this run, so no earlier-car or other-model number is carried forward on resemblance. The automatic tensioner is the usual failure point — inspect it with the belt. Confirm the number by VIN and engine code before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-filter', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Fuel Filter — 2026 Volvo XC40 B4 / B5 — HELD (No Serviceable Filter Verified in Sources Read)',
oemBrand: 'Volvo spec', oemPart: 'Fuel filter — HELD, see companion',
rows: [
{ brand: 'Volvo spec', part: 'Fuel filter — HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Fuel filter — HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no source read this run lists a fuel filter as a service item for the 2026 XC40 or prints a filter part number — the fuel sources reached cover grade, tank volume and refuelling only. No in-line filter number is printed rather than borrowed from an older Volvo or a universal listing; on cars of this design filtration typically lives with the in-tank fuel delivery module, so treat any screw-on filter sold for this car with suspicion and confirm the fuel-system layout by VIN before ordering anything. Grey rows are placeholders only.'
},
{
partId: 'alternator', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Alternator / Starter-Generator — 2026 Volvo XC40 B4 / B5 — HELD (48V BSG; No Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'Alternator / starter-generator (by VIN) — 2026 number HELD',
rows: [
{ brand: 'Volvo spec', part: 'Alternator / starter-generator (by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Alternator / starter-generator (by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Volvo primary source read this run pins a charging or starting machine number to the 2026 XC40. The B4 / B5 mild hybrids charge and support starting through the <b>48 V belt starter-generator system</b> (see the support battery entry — workshop-only hardware), so a conventional alternator or bolt-on starter listing for this car is a red flag, not a shortcut. A no-crank or charging complaint starts with the 12 V battery and its connections, the common failure. Order any machine by VIN and engine code. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 Volvo XC40 (Two Brake Sizes: 322 mm / 345 mm — Carried From Live XC40 Entry, Measure First)',
oemBrand: 'Brembo (catalog)', oemPart: 'P86033N (322 mm) / P 86 027 (345 mm) — pick your brake size, carried, see companion',
rows: [
{ brand: 'Brembo (catalog)', part: 'P86033N (322 mm) / P 86 027 (345 mm) — pick your brake size, carried, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo (catalog)', part: 'P86033N (322 mm) / P 86 027 (345 mm) — pick your brake size, carried, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure — CARRIED, not 2026-verified: the pad families stand on this catalog\'s live 2019-2024 XC40 front-pad entry, verified for the XC40 by name there — <b>P86033N for the 322 mm brakes, P 86 027 for the 345 mm brakes</b> — and carried at the 2025 scope; no Volvo primary source read this run prints 2026 pad numbers. <b>The two families are NOT interchangeable — measure the disc first, then order</b>, and confirm by VIN for a 2026 car. Pads are replaced as an axle set with their wear hardware. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 Volvo XC40 (Volvo 32276933 Family — Carried From Live XC40 Entry)',
oemBrand: 'Volvo (OEM)', oemPart: '32276933 (family — FMSI D2136), carried, see companion',
rows: [
{ brand: 'Volvo (OEM)', part: '32276933 (family — FMSI D2136), carried, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32276933 (family — FMSI D2136), carried, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure — CARRIED, not 2026-verified: Volvo <b>32276933</b> family (FMSI D2136) stands on this catalog\'s live 2019-2024 XC40 rear-pad entry, verified for the XC40 by name there, and carried at the 2025 scope; no Volvo primary source read this run prints 2026 pad numbers — confirm by VIN for a 2026 car. Rear calipers carry the electric parking brake: put them in service mode with a scan tool before pushing pistons back, never force them. Pads are replaced as an axle set. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 Volvo XC40 322 mm Brakes (Volvo 31423724 Family — Carried From Live XC40 Entry)',
oemBrand: 'Volvo (OEM)', oemPart: '31423724 (family, 322 mm), carried, see companion',
rows: [
{ brand: 'Volvo (OEM)', part: '31423724 (family, 322 mm), carried, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31423724 (family, 322 mm), carried, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure — CARRIED, not 2026-verified: Volvo <b>31423724</b> family for the <b>322 mm</b> front brakes stands on this catalog\'s live 2019-2024 XC40 front-rotor entry, verified for the XC40 by name there, and carried at the 2025 scope; no Volvo primary source read this run prints 2026 rotor numbers — confirm by VIN. <b>Trap (from the live entry):</b> if your car measures about 345 mm, this entry is NOT your part — measure the disc first. Minimum thickness is engraved on the disc itself. Priced each — rotors are replaced in pairs. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Volvo XC40 (Volvo 31471476 / 32300124 — Carried From Live XC40 Entry)',
oemBrand: 'Volvo (OEM)', oemPart: '31471476 / 32300124, carried, see companion',
rows: [
{ brand: 'Volvo (OEM)', part: '31471476 / 32300124, carried, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31471476 / 32300124, carried, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Disclosure — CARRIED, not 2026-verified: Volvo <b>31471476 / 32300124</b> stand on this catalog\'s live 2019-2024 XC40 rear-rotor entry, verified for the XC40 by name there, and carried at the 2025 scope; no Volvo primary source read this run prints 2026 rotor numbers — confirm by VIN, and measure the disc fitted before ordering. Minimum thickness is engraved on the disc itself. Priced each — rotors are replaced in pairs. Grey rows are placeholders only.'
},
{
partId: 'differential-fluid', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Differential / AWD Coupling Fluid — 2026 Volvo XC40 B5 AWD — HELD (No 2026 Rear-Drive Fluid Primary-Verified; B4 FWD Has No Rear Drive)',
oemBrand: 'Volvo spec', oemPart: 'Differential / AWD coupling fluid — HELD, see companion',
rows: [
{ brand: 'Volvo spec', part: 'Differential / AWD coupling fluid — HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Differential / AWD coupling fluid — HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Volvo primary source read this run prints an angle-gear, rear differential or AWD coupling fluid type, grade or capacity for the 2026 car, so no driveline fluid is headlined rather than borrowed from an older XC40 book or a retailer chart. <b>B4 trap, new for 2026:</b> the returning B4 is FRONT-wheel drive — it has no rear differential and no AWD coupling at all, so this entry can only ever apply to a B5 AWD car. Two warnings that ARE settled from the live entries: the rear differential gear oil and the AWD coupling oil are <b>different fluids in different housings</b> — never fill one with the other — and neither is the transmission\'s AW-2. Confirm both specs by VIN at a Volvo parts counter. Grey rows are placeholders only.'
},
// Batch 2645: Volvo XC40 2025-2026 engine/transmission assemblies (340-tree reopen, 39 part types) - 2026-12-29
{
partId: 'engine-assembly', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132026 Volvo XC40',
oemBrand: 'Volvo (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Volvo (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Volvo source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2641-2645). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV takes the 2.0L turbocharged I4 GAS mild-hybrid (B5) only under the XC40 name for 2025-2026 in the US - the fully electric version is sold as the separate EX40 and its drive assembly does NOT interchange with the B5 gas assembly. There is no diesel XC40 for the US. Order by the VIN engine code and trim; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132026 Volvo XC40',
oemBrand: 'Volvo (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Volvo (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Volvo source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2641-2645). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: an 8-speed automatic only, AWD only on the B5 - the unit does NOT interchange with the electric EX40 single-speed drive unit. Order by the unit actually fitted; TCM programming and adaptation relearn with capable Volvo tooling after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2756: Volvo XC40 2025 engine/transmission assemblies (340-tree reopen, single-year pick, mild hybrid) - 2026-12-30
{
partId: 'engine-assembly', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 Volvo XC40',
oemBrand: 'Volvo (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Volvo (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Volvo source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2752-2756). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. For 2025 in the US this SUV takes ONE powertrain: the B5 2.0L turbocharged GAS 4-cylinder with 48V mild-hybrid assistance (247 hp, 258 lb-ft) on every trim (Core, Plus, Ultra) - no B4, diesel or plug-in version. The fully electric version is no longer an XC40: it is the separate EX40 model and is NOT this entry. Order by the VIN engine code; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Volvo', model: 'XC40', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 Volvo XC40',
oemBrand: 'Volvo (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Volvo (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Volvo source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2752-2756). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: an 8-speed Geartronic automatic, all-wheel drive standard on every 2025 trim - no FWD, manual or CVT version under this entry, and the EX40 electric drive unit is a different model\'s part and does NOT interchange. Order by the unit actually fitted; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2757: Volvo XC40 2026 engine/transmission assemblies (340-tree reopen, single-year pick, B4+B5 mild hybrid) - 2026-12-30
{
partId: 'engine-assembly', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 Volvo XC40',
oemBrand: 'Volvo (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Volvo (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Volvo source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2757-2761). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. For 2026 in the US this SUV takes the 2.0L turbocharged GAS 4-cylinder with 48V mild-hybrid assistance in TWO tunes that do NOT interchange as complete assemblies: the B4 (194 hp, 221 lb-ft, front-wheel drive) and the B5 (247 hp, 258 lb-ft, all-wheel drive, standard on Ultra trims). No diesel or plug-in version. The fully electric version is the separate EX40 model and is NOT this entry. Order by the VIN engine code and the tune actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 Volvo XC40',
oemBrand: 'Volvo (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Volvo (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Volvo source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2757-2761). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: an 8-speed Geartronic automatic on every trim - no manual or CVT version. The B4 unit is front-wheel drive and the B5 unit is all-wheel drive; FWD and AWD units do NOT interchange, and the EX40 electric drive unit is a different model\'s part. Order by the unit actually fitted and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 3079: engine/transmission assemblies (340-tree reopen) - 2027-01-02
{
partId: 'engine-assembly', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Engine Assembly (Complete / Long Block) \u2014 2019-2022 Volvo XC40',
oemBrand: 'Volvo (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Volvo (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Volvo source read in this build (2027-01-02 engine/transmission assembly stocking, batches 3077-3081). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. The engine verified in this pick is the 2.0L Drive-E four (oil filter 31372212 / 32140029 cartridge, plug kit 32290011 set of 4, oil VCC RBS0-2AE SAE 0W-20 at 5.6 L / 5.9 US qt including filter, per Volvo Support US). Tune levels (T4 vs T5 in this pick\'s own filter entries) share the filter family but are not proof an assembly interchanges - never order an XC40 assembly off a different tune or a different Volvo model\'s line (this is a CMA-platform car, not the SPA XC60). Order by the VIN and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 3079: engine/transmission assemblies (340-tree reopen) - 2027-01-02
{
partId: 'transmission-assembly', make: 'Volvo', model: 'XC40', y0: 2019, y1: 2022,
title: 'Transmission Assembly (Complete) \u2014 2019-2022 Volvo XC40',
oemBrand: 'Volvo (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Volvo (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Volvo source read in this build (2027-01-02 engine/transmission assembly stocking, batches 3077-3081). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission fluid prescribed for this pick is Volvo AW-1 (Volvo Support US, 21w46), and Volvo global tables tie the TG-81SC 8-speed automatic to AW-1. Trap: AW-1 and AW-2 are different fluids and listings mix them by year alone - the AWF8G30/AWF8G45 units take AW-2, so confirm the gearbox variant by VIN before ordering either fluid or a unit. Volvo states the fluid does not need changing during the transmission service life under normal driving. Order by VIN and drivetrain; TCM programming / adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,10356,10357,10358,10359,10360,10361,10362,10363,10364,10365,10366,10367,10368,10369,10370,10371,10372,10373,10374,10375,10376,10377,15887,15888,15889,15890,15891,15892,15893,15894,15895,15896,15897,15898,15899,15900,15901,15902,15903,15904,15905,15906,15907,15908,15909,15910,15911,15912,15913,15914,15915,15916,15917,15918,15919,15920,15921,15922,15923,15924,15925,15926,22727,22728,22729,22730,22731,22732,22733,22734,22735,22736,22737,22738,22739,22740,22741,22742,22743,22744,22745,22746,22747,22748,22749,22750,22751,22752,22753,22754,22755,22756,22757,22758,22759,22760,22761,22762,22763,22764,22765,22766,54169,54170,54389,54390,54391,54392,55035,55036]);
