RPF_REGISTER("volvo|s60", [
// Batch 216 — built 2026-12-07 (see batch216-entries.txt).
// Batch 216 (Volvo S60 2019-2024 SPA x11 — oil filter, engine air, cabin, spark plugs, coolant spec, brake fluid spec, transmission fluid spec, 12V battery, front pads QUALIFIER 322/345, rear pads BOTH DESIGNS, rear rotors 302-only; research batch216-research-s60.md — MANN-FILTER HU 8014 z applicability naming S60 III (224) B3/B4/B5 with Volvo OE 31372212/32140029, MANN C 29 021 / Volvo 31370089 catalog data naming S60 III, MANN-FILTER's own CUK 34 003 page listing S60 III (OE family 31404470/31407747), VolvoPartsGiant supersession 32290011 replacing 31673604/31380014 for S60 T5/T6/B5/T8 with NGK 95660 = ILZKAR8J8SY cross, S60 owner's manual spec pages for coolant / brake fluid / AW1 transmission fluid, Volvo Support S60 starter + support battery tables, Brembo catalog data for front pads P 86 028 / P 86 027 and rear pads P 86 030 (OE 31423653) + P 86 029 (OE 31471265) both fitted to S60 III, Brembo 08.D249.11 / Volvo 31423721 rear disc fitted to S60 III. HELD: front rotors (no S60-named OE/Brembo disc line verified; XC60's 31400569 NOT assumed across), rear rotors 320 mm, wiper blades (no primary set line + AquaBlade variants), coolant concentrate bottle 31439721 for S60 (XC60-verified only), support-battery entry. ALL ROWS GREY) built 2026-12-07.
{
partId: 'oil-filter', make: 'Volvo', model: 'S60', y0: 2019, y1: 2024,
title: 'Oil Filter — 2019–2024 Volvo S60 (all engines)',
oemBrand: 'Volvo (OEM)', oemPart: '31372212 / 32140029',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 8014 z', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31372212', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cartridge element in the housing on top of the engine — every US S60 III (T5, T6, B5) uses this same filter. MANN-FILTER\'s applicability data fits its <b>HU 8014 z</b> to the <b>S60 III</b> by name and pairs it with Volvo OE numbers <b>31372212 and 32140029</b>. <b>Oil spec:</b> Volvo\'s S60 pages require <b>VCC RBS0-2AE 0W-20</b> full synthetic — about <b>5.6 litres</b> with filter on the T5/T6 cars, about <b>6.1 litres</b> on the B5 mild hybrid; check your engine code before filling. <b>Trap:</b> 30788490 is the older-generation Volvo filter — it does not fit this car. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Volvo', model: 'S60', y0: 2019, y1: 2024,
title: 'Engine Air Filter — 2019–2024 Volvo S60 (all engines)',
oemBrand: 'Volvo (OEM)', oemPart: '31370089',
rows: [
{ brand: 'MANN-FILTER', part: 'C 29 021', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31370089', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel element in the air box — one element for every S60 III engine. Catalog data for Volvo <b>31370089</b> names the <b>S60 III</b> alongside the XC60 II and XC90 II, and MANN\'s own <b>C 29 021</b> (about 285 × 234 × 60 mm) is the element against that OE number, with S60 III fitments recorded for it. <b>Trap:</b> the 2011–2018 S60 takes a different, larger panel — do not order by the S60 name alone. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Volvo', model: 'S60', y0: 2019, y1: 2024,
title: 'Cabin Air Filter — 2019–2024 Volvo S60 (all engines)',
oemBrand: 'Volvo (OEM)', oemPart: '31407747',
rows: [
{ brand: 'MANN-FILTER', part: 'CU 34 003', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31407747', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The filter sits under the passenger side of the dash. MANN-FILTER\'s own product page lists the <b>S60 III</b> as a main application for its <b>CU 34 003</b> family (337 × 238 × 41 mm; the activated-carbon version is <b>CUK 34 003</b>), and the OE cross list for that family gives Volvo <b>31407747</b> (with 31404470 in the same list) for the 2019+ S60. <b>Trap:</b> cars equipped with Volvo\'s Advanced Air Cleaner use a DIFFERENT filter — order by VIN if your car has it. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Volvo', model: 'S60', y0: 2019, y1: 2024,
title: 'Spark Plugs — 2019–2024 Volvo S60 (all engines)',
oemBrand: 'Volvo (OEM)', oemPart: '32290011 (kit of 4; replaces 31673604)',
rows: [
{ brand: 'NGK', part: '95660 (ILZKAR8J8SY)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32290011 (kit of 4)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'One plug per cylinder, four total, under individual coils. The current Genuine Volvo kit for the S60\'s T5, T6, B5 and T8 cars is <b>32290011</b> — it <b>replaces 31673604 and 31380014</b>, so a box with either older number is the same plug family, not a wrong part. NGK\'s <b>95660 (ILZKAR8J8SY)</b> cross-lists those Volvo numbers and is fitted to the S60 III by name in NGK fitment data. The plugs come pre-gapped — check, don\'t re-gap the fine-wire electrode. IPD and FCP Euro list <b>18 Nm</b> torque for this kit on the four-cylinder; follow the figure printed with the plugs you buy if it differs. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Volvo', model: 'S60', y0: 2019, y1: 2024,
title: 'Coolant / Antifreeze — 2019–2024 Volvo S60 (all engines)',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo-approved ready-mixed coolant',
rows: [
{ brand: 'Volvo (OEM)', part: 'Volvo-approved coolant (ready-mixed)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: 'Volvo-approved coolant (ready-mixed)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the S60 owner\'s manual prescribes <b>ready-mixed coolant approved by Volvo</b>; if you use concentrate, mix it <b>50% with water of approved quality</b>. The T8 / Recharge has MORE THAN ONE cooling circuit (engine plus hybrid components) — top up only the circuit you opened, and never mix in a universal coolant: Volvo warns non-approved coolant can impair the cooling system and damage the engine. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Volvo', model: 'S60', y0: 2019, y1: 2024,
title: 'Brake Fluid — 2019–2024 Volvo S60',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo Original Brake Fluid (DOT 4 / DOT 5.1 / ISO 4925 Class 6)',
rows: [
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the S60 owner\'s manual specifies <b>Volvo Original brake fluid, or an equivalent meeting DOT 4, DOT 5.1 and ISO 4925 Class 6 combined</b> (a low-viscosity fluid — plain DOT 4 off the shelf is not automatically the same thing). <b>Never DOT 5 silicone</b>, and never mix types. Volvo treats brake-fluid work as workshop work because the car\'s brake assistance depends on it. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Volvo', model: 'S60', y0: 2019, y1: 2024,
title: 'Transmission Fluid — 2019–2024 Volvo S60 (automatic)',
oemBrand: 'Volvo (OEM spec)', oemPart: 'AW1',
rows: [
{ brand: 'Volvo (OEM spec)', part: 'AW1 automatic transmission fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM spec)', part: 'AW1 automatic transmission fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the S60 owner\'s manual\'s specification pages prescribe exactly one fluid for the automatic transmission: <b>AW1</b>. Do not substitute a generic multi-vehicle ATF on the strength of a bottle label alone — if an aftermarket fluid does not name the AW1 specification, it is not verified for this gearbox. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Volvo', model: 'S60', y0: 2019, y1: 2024,
title: '12V Battery — 2019–2024 Volvo S60 (all engines)',
oemBrand: 'Volvo spec (AGM)', oemPart: 'H7 AGM (80Ah) or H8 AGM (95Ah)',
rows: [
{ brand: 'Volvo spec', part: 'H7 AGM (12V-80Ah, 800 CCA)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'H8 AGM (12V-95Ah, 850 CCA)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The main 12-volt battery lives in the CARGO area / trunk (jump-start posts are under the hood). Volvo\'s own S60 starter-battery page lists TWO AGM fitments by equipment: <b>H7 — 80 Ah, 800 CCA, 315 × 175 × 190 mm</b> and <b>H8 — 95 Ah, 850 CCA, 353 × 175 × 190 mm</b> (the T8 Twin Engine manual prints the H8 row only). Volvo\'s own caution: replace with the <b>same size, cold-start capacity and type as the label on your current battery</b> — AGM only, never a plain flooded battery in this start/stop car. Separate part: most cars also carry a small <b>support battery</b> in the engine bay (AGM, 12V, 10 Ah, 170 CCA, per Volvo\'s S60 support-battery page) — B5 mild hybrids carry a 48V battery instead. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Volvo', model: 'S60', y0: 2019, y1: 2024,
title: 'Front Brake Pads — 2019–2024 Volvo S60',
oemBrand: 'Brembo (catalog)', oemPart: 'P 86 028 (322 mm) / P 86 027 (345 mm) — pick your brake size below',
rows: [
{ brand: 'Brembo', part: 'P 86 028 (322 mm discs)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 86 028 (322 mm discs)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P86028 (front axle set, 2-wheel — 322 mm discs only)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fbrembo%2Fbrp86028' }
],
qualifier: {
question: 'Which front brakes does your S60 have? (disc size)',
helpText: 'Volvo built this car with TWO different front brakes that do NOT interchange — different calipers, pad shapes and discs, fitted by equipment, not by engine: the same T5 can wear either. Measure the front disc diameter across the face: about 322 mm (the 17-inch brake) or about 345 mm (the 18-inch brake, the common US fitment). The brake size is also on the build data a Volvo parts counter can read from your VIN.',
options: [
{ label: '322 mm discs — 17″ brake', useEntry: true },
{ label: '345 mm discs — 18″ brake (most US cars)', oemBrand: 'Volvo (OEM)', oemPart: '31445975 (family — FMSI D1865)',
rows: [
{ brand: 'Brembo', part: 'P 86 027', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 86 027', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31445975', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 345 mm car: pad shape <b>FMSI D1865</b>, OE family <b>31445975 / 31445976</b> — Brembo\'s catalog data ties exactly those OE numbers to its <b>P 86 027</b> and fits that pad to the S60 III by name.' }
]
},
companion: 'The 322 mm car (17-inch brake): pad shape <b>FMSI D1924</b>, OE family <b>31423651 / 31423652</b> — Brembo\'s <b>P 86 028</b>, fitted to the S60 III by name in Brembo applicability data (B3 / B4 / B5 / T4 / T5 / T8 cars). <b>Not this entry:</b> the T8 Polestar Engineered car wears a larger front brake — its pads are held until a primary number verifies. The two pad families are NOT interchangeable — measure the disc first, then order. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Volvo', model: 'S60', y0: 2019, y1: 2024,
title: 'Rear Brake Pads — 2019–2024 Volvo S60',
oemBrand: 'Volvo (OEM)', oemPart: '31423653 (family — Brembo P 86 030)',
rows: [
{ brand: 'Brembo', part: 'P 86 030', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 86 030', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31423653', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Both-designs warning:</b> TWO different rear pad families are catalogued for the S60 III and they do NOT interchange. The family headlined here — OE <b>31423653 / 31423654</b> (later numbers 31665837 / 31687502 / 32287430), WVA <b>22568 / 22582</b> — is tied to the S60 III by name in Brembo\'s, Textar\'s and Bosch\'s catalog data as its <b>P 86 030</b> / 2258201 / 0 986 424 802 rear set. The second family — OE <b>31471265 / 31471266</b>, Brembo <b>P 86 029</b> (the XC60\'s rear pad) — also cross-lists the S60 III. <b>Compare the shape of your old pads (or the OE number on them) before ordering</b> — do not order by the S60 name alone. <b>Service note:</b> electric parking brake — put the rear calipers in service mode with a scan tool before pushing pistons back; never force them. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Volvo', model: 'S60', y0: 2019, y1: 2024,
title: 'Rear Brake Rotors — 2019–2024 Volvo S60 (302 mm solid discs)',
oemBrand: 'Volvo (OEM)', oemPart: '31423721',
rows: [
{ brand: 'Brembo', part: '08.D249.11', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: '08.D249.11', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31423721', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The <b>302 × 12 mm SOLID</b> rear disc, OE <b>31423721</b> — Brembo\'s own listing heads its <b>08.D249.11</b> with exactly that OE number and fits it to the S60 III by name (T4 / T5 / T6 / T8 cars). <b>Scope warning:</b> some S60s — the T6/T8 Twin Engine cars among them — wear a <b>320 mm VENTED</b> rear disc instead; that disc is held until its OE number verifies for the S60 by name, so if your rear disc measures about 320 mm and is vented, this entry is NOT your part. Priced each — rotors are replaced in pairs. No verified specific listing yet — grey rows.'
},
// Batch 230: Volvo S60/V60 front rotors (2) — built 2026-12-07.
{
partId: 'front-brake-rotors', make: 'Volvo', model: 'S60', y0: 2019, y1: 2024,
title: 'Front Brake Rotors — 2019–2024 Volvo S60',
oemBrand: 'Volvo (OEM)', oemPart: '31423724 (322 mm) / 31400568 (345 mm) — pick your brake size below',
rows: [
{ brand: 'Brembo', part: '09.D251.11 (322 mm discs)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: '09.D251.11 (322 mm discs)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31423724', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which front brakes does your S60 have? (disc size)',
helpText: 'Volvo built this car with TWO different front brakes that do NOT interchange — different calipers, pad shapes and discs, fitted by equipment, not by engine: the same T5 can wear either. Measure the front disc diameter across the face: about 322 mm (the 17-inch brake) or about 345 mm (the 18-inch brake, the common US fitment). The brake size is also on the build data a Volvo parts counter can read from your VIN. This is the same split as the front brake pads entry — the disc and pads must match.',
options: [
{ label: '322 mm discs — 17″ brake', useEntry: true },
{ label: '345 mm discs — 18″ brake (most US cars)', oemBrand: 'Volvo (OEM)', oemPart: '31400568',
rows: [
{ brand: 'Brembo', part: '09.C936.11', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: '09.C936.11', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31400568', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: '09.C936.11 (front rotor, sold each — order 2 for both sides; 345 mm discs only)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-disc%2Fbrembo%2Fbr09c93611' }
],
note: 'The 345 mm car: the <b>345 × 30 mm</b> vented front disc (minimum thickness <b>27.5 mm</b>), OE <b>31400568</b> — Brembo\'s catalog data ties that OE number to its <b>09.C936.11</b> and fits it to the S60 III by name. <b>Warning:</b> the XC60\'s 345 mm disc (31400569 / Brembo 09.C937.11) is a DIFFERENT disc — same diameter, not the same part; do not order by diameter alone.' }
]
},
companion: 'The 322 mm car (17-inch brake): the <b>322 × 28 mm</b> vented front disc (minimum thickness <b>25.5 mm</b>), OE <b>31423724</b> (family 31471413 / 31665446 / 32217561 / 32233185) — Brembo\'s catalog data ties those OE numbers to its <b>09.D251.11</b> and fits it to the S60 III by name (T4 / T5 / T6 / T8 cars). <b>Not this entry:</b> the T8 Polestar Engineered car wears a larger front brake — its disc is held until a primary number verifies. Priced each — rotors are replaced in pairs. No verified specific listing yet — grey rows.'
}
], [2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2218]);
