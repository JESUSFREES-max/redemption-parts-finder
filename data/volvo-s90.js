RPF_REGISTER("volvo|s90", [
// Batch 247 entries — Volvo S90 2017-2024 (SPA, NEW picker model) x11 + Volvo V90 / V90 Cross Country 2017-2024 (SPA, NEW picker model) x9 = 20 entries. Researched 2026-12-07. See batch247-research.md
// PICKER: parent must add 'S90' and 'V90' to the Volvo model list. The V90 entries cover the V90 wagon and the V90 Cross Country (236) — how the US car was mainly sold.
// HELD, not built: S90 wiper blades (OE set numbers verified only for V90/XC90 in TRICO data, not for the S90 by name in a primary/maker source; secondary guides agree 24 in / 20 in only); V90 rear wiper blade (14 in vs 15 in conflict, no primary OE line); coolant concentrate bottle 31439721 for both cars (XC60/V60-verified only this pass — spec entries only, same discipline as the S60 hold); T8/Recharge spark plugs (not separately verified — plug entries scoped to petrol cars); Polestar Engineered brakes; support battery as its own entry (specs verified, OE number not).
// VERIFIED BUT NOT BUILT this pass (batch cap 20 — numbers ready in batch247-research.md for the next batch): V90 front rotors QUALIFIER (31423724 / Brembo 09.D251.11 322 mm; 31400568 / Brembo 09.C936.11 345 mm), V90 rear rotors QUALIFIER (31423721 / Brembo 08.D249.11 302 mm solid; 31400778 / Brembo 09.C938.11 320 mm vented), V90 front wiper set (TRICO Exact Fit data for the V90: 24 in / 20 in, OE 31349377 / 32341610).
// TRAPS AVOIDED: cabin 31407748 (XC60/XC90 multi filter) NOT copied to S90/V90 — MANN\'s own CUK 34 003 page names S90 II / V90 II for the 31407747 family; front 345 mm rotor is 31400568 / 09.C936.11, NOT the XC60\'s 31400569 / 09.C937.11; rear 320 mm rotor is 31400778 / 09.C938.11, NOT the XC60\'s 31400779 / 09.C939.11; oil filter is MANN HU 8014 z, NOT the HU 9013 z / 32257032 a secondary guide claims.
{
partId: 'oil-filter', make: 'Volvo', model: 'S90', y0: 2017, y1: 2024,
title: 'Oil Filter — 2017–2024 Volvo S90 (all engines)',
oemBrand: 'Volvo (OEM)', oemPart: '31372212 / 32140029',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 8014 z', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31372212', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cartridge element in the housing on top of the engine — every US S90 (T5, T6, B5, B6) uses this same filter. MANN-FILTER\'s applicability data fits its <b>HU 8014 z</b> to the <b>S90 II (234)</b> by name and pairs it with Volvo OE numbers <b>31372212 and 32140029</b>. <b>Oil spec:</b> Volvo requires <b>VCC RBS0-2AE 0W-20</b> full synthetic. <b>Trap:</b> a secondary guide claims a different cartridge (HU 9013 z / 32257032) for this generation — it conflicts with MANN\'s own S90 applicability and is not used here; 30788490 is the older-generation Volvo filter and does not fit. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Volvo', model: 'S90', y0: 2017, y1: 2024,
title: 'Engine Air Filter — 2017–2024 Volvo S90 (all engines)',
oemBrand: 'Volvo (OEM)', oemPart: '31370089',
rows: [
{ brand: 'MANN-FILTER', part: 'C 29 021', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31370089', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel element in the air box — one element for every S90 engine. WIX\'s own data gives its <b>WA10360</b> with original-equipment number <b>31370089</b> and fits it to the <b>S90 2.0L by name</b>; MANN\'s <b>C 29 021</b> (about 285 × 234 × 60 mm) is the element against that same OE number. <b>Trap:</b> the 1997–1998 S90 takes a completely different filter — do not order by the S90 name alone. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Volvo', model: 'S90', y0: 2017, y1: 2024,
title: 'Cabin Air Filter — 2017–2024 Volvo S90 (all engines)',
oemBrand: 'Volvo (OEM)', oemPart: '31407747',
rows: [
{ brand: 'MANN-FILTER', part: 'CUK 34 003', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31407747', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The filter sits behind the glove box. MANN-FILTER\'s own <b>CUK 34 003</b> page lists its main application as <b>S90 II / V90 II</b> alongside the other SPA cars (337 × 238 × 41 mm), and the OE family for that filter is <b>31404470 / 31407747</b> — the number headlined here. <b>Trap — do NOT copy the XC60/XC90 number:</b> <b>31407748</b> is the multi filter published for the XC60 and XC90; it appears in no S90-named OE list, so it is not published for this car. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Volvo', model: 'S90', y0: 2017, y1: 2024,
title: 'Spark Plugs — 2017–2024 Volvo S90 (petrol engines)',
oemBrand: 'Volvo (OEM)', oemPart: '32290011 (kit of 4; replaces 31673604)',
rows: [
{ brand: 'NGK', part: '95660 (ILZKAR8J8SY)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32290011 (kit of 4)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'One plug per cylinder, four total, under individual coils. NGK\'s fitment data for its <b>95660 (ILZKAR8J8SY)</b> names the <b>S90 II</b> (T4, T5 and B5 cars) by name, and NGK\'s OE cross ties 95660 to Volvo <b>31380014 / 31673604</b> — the numbers the current Genuine kit <b>32290011</b> replaces, so a box with an older number is the same plug family, not a wrong part. Torque <b>18 Nm</b>. <b>Gap note:</b> NGK lists the 95660 factory gap at 0.8 mm while the kit data in the sibling entries prints 0.7 mm — check the gap, never re-gap the fine-wire electrode. <b>Scope:</b> verified for the petrol cars; the T8 plug-in hybrid was not separately verified this pass. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Volvo', model: 'S90', y0: 2017, y1: 2024,
title: 'Coolant / Antifreeze — 2017–2024 Volvo S90 (all engines)',
oemBrand: 'Volvo spec', oemPart: 'Volvo-approved ready-mixed coolant (concentrate mixed 50/50)',
rows: [
{ brand: 'Volvo spec', part: 'Volvo-approved coolant (ready-mixed)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Volvo-approved coolant (ready-mixed)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Volvo\'s own S90 support pages prescribe <b>ready-mixed coolant approved by Volvo</b>; if you use concentrate, mix it <b>50% with water of approved quality</b>. Never mix in a universal coolant: Volvo warns non-approved coolant can impair the cooling system and damage the engine. The T8 / Recharge has more than one cooling circuit — top up only the circuit you opened. <b>Held:</b> the Genuine concentrate bottle number (31439721) was verified for the XC60/V60 but was NOT re-verified for the S90 by name this pass, so it is not printed here. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Volvo', model: 'S90', y0: 2017, y1: 2024,
title: 'Brake Fluid — 2017–2024 Volvo S90',
oemBrand: 'Volvo spec', oemPart: 'Volvo Original DOT 4 Class 6 (or equivalent)',
rows: [
{ brand: 'Volvo spec', part: 'DOT 4 Class 6 / DOT 5.1 low-viscosity', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'DOT 4 Class 6 / DOT 5.1 low-viscosity', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the S90 owner\'s manual specifies <b>Volvo Original Dot 4 class 6 or equivalent</b> — an equivalent must meet <b>DOT 4, DOT 5.1 and ISO 4925 Class 6 combined</b> (a low-viscosity fluid; plain DOT 4 off the shelf is not automatically the same thing). <b>Never DOT 5 silicone</b>, and never mix types. Volvo treats brake-fluid work as workshop work. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Volvo', model: 'S90', y0: 2017, y1: 2024,
title: '12V Battery — 2017–2024 Volvo S90 (all engines)',
oemBrand: 'Volvo spec (AGM)', oemPart: 'H7 AGM (80Ah) or H8 AGM (95Ah)',
rows: [
{ brand: 'Volvo spec', part: 'H7 / H8 AGM (match your label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'H7 / H8 AGM (match your label)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The main 12-volt battery lives in the CARGO area (jump-start posts are under the hood). Volvo\'s own S90 starter-battery page lists TWO AGM fitments by equipment: <b>H7 — 80 Ah, 800 CCA, 315 × 175 × 190 mm</b> and <b>H8 — 95 Ah, 850 CCA, 353 × 175 × 190 mm</b>. Volvo\'s own caution: replace with the <b>same size, cold-start capacity and type as the label on your current battery</b> — AGM only, never a plain flooded battery in this start/stop car. Separate part: most cars also carry a small <b>support battery</b> in the engine bay (AGM, 12V, 10 Ah, 170 CCA) — B5/B6 mild hybrids carry a 48V battery instead. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Volvo', model: 'S90', y0: 2017, y1: 2024,
title: 'Front Brake Pads — 2017–2024 Volvo S90',
oemBrand: 'Brembo (catalog)', oemPart: 'P 86 028 (322 mm) / P 86 027 (345 mm) — pick your brake size below',
rows: [
{ brand: 'Brembo', part: 'P 86 028 (322 mm discs)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 86 028 (322 mm discs)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P86028 (front axle set, 2-wheel — 322 mm discs only)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fbrembo%2Fbrp86028' }
],
qualifier: {
question: 'Which front brakes does your S90 have? (disc size)',
helpText: 'Volvo built this car with TWO different front brakes that do NOT interchange — different calipers, pad shapes and discs, fitted by equipment, not by engine: the same T5 can wear either. Measure the front disc diameter across the face: about 322 mm or about 345 mm (the common US fitment). The brake size is also on the build data a Volvo parts counter can read from your VIN.',
options: [
{ label: '322 mm discs', useEntry: true },
{ label: '345 mm discs (most US cars)', oemBrand: 'Volvo (OEM)', oemPart: '31445975 (family — FMSI D1865)',
rows: [
{ brand: 'Brembo', part: 'P 86 027', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 86 027', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31445975', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 345 mm car: pad shape <b>FMSI D1865</b>, OE family <b>31445975 / 31445976</b> — Brembo catalog data ties exactly those OE numbers to its <b>P 86 027</b> and fits it to the S90 II by name. Disc: 345 × 30 mm (see the front rotor entry).' }
]
},
companion: 'The 322 mm car: pad shape <b>FMSI D1924</b>, OE family <b>31423651 / 31423652</b> — Brembo catalog data ties those OE numbers to its <b>P 86 028</b> and fits it to the <b>S90 II</b> by name (T5 / T6 cars with 322 mm discs). <b>Not this entry:</b> the T8 Polestar Engineered car wears a larger front brake — its pads are held until a primary number verifies. The two pad families are NOT interchangeable — measure the disc first, then order. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Volvo', model: 'S90', y0: 2017, y1: 2024,
title: 'Rear Brake Pads — 2017–2024 Volvo S90 — BOTH designs',
oemBrand: 'Brembo (catalog)', oemPart: 'P 86 029 (31471265 family) / P 86 030 (31423653 family)',
rows: [
{ brand: 'Brembo', part: 'P 86 029 / P 86 030 (compare old pads)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 86 029 / P 86 030 (compare old pads)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Both designs:</b> two rear pad families are S90-verified and do NOT interchange — Brembo <b>P 86 029</b> (OE family <b>31471265 / 31471266</b>, FMSI D1821) and Brembo <b>P 86 030</b> (OE family <b>31423653 / 31423654</b>), each fit-listed for the <b>S90 II</b> by name in maker catalog data. Compare the shape against your old pads, or order by VIN, before buying. <b>Service note:</b> electric parking brake — put the rear calipers in service mode with a scan tool before pushing pistons back; never force them. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Volvo', model: 'S90', y0: 2017, y1: 2024,
title: 'Front Brake Rotors — 2017–2024 Volvo S90',
oemBrand: 'Volvo (OEM)', oemPart: '31423724 (322 mm) / 31400568 (345 mm) — pick your brake size below',
rows: [
{ brand: 'Brembo', part: '09.D251.11 (322 mm discs)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: '09.D251.11 (322 mm discs)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31423724', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which front brakes does your S90 have? (disc size)',
helpText: 'Volvo built this car with TWO different front brakes that do NOT interchange — different calipers, pad shapes and discs, fitted by equipment, not by engine. Measure the front disc diameter across the face: about 322 mm or about 345 mm (the common US fitment). The brake size is also on the build data a Volvo parts counter can read from your VIN. This is the same split as the front brake pads entry — the disc and pads must match.',
options: [
{ label: '322 mm discs', useEntry: true },
{ label: '345 mm discs (most US cars)', oemBrand: 'Volvo (OEM)', oemPart: '31400568',
rows: [
{ brand: 'Brembo', part: '09.C936.11', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: '09.C936.11', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31400568', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: '09.C936.11 (front rotor, sold each — order 2 for both sides; 345 mm discs only)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-disc%2Fbrembo%2Fbr09c93611' }
],
note: 'The 345 mm car: the <b>345 × 30 mm</b> vented front disc (minimum thickness <b>27.5 mm</b>), OE <b>31400568</b> — Brembo catalog data ties that OE number to its <b>09.C936.11</b> and fits it to the S90 II by name. <b>Warning:</b> the XC60\'s 345 mm disc (31400569 / Brembo 09.C937.11) is a DIFFERENT disc — same diameter, not the same part; do not order by diameter alone.' }
]
},
companion: 'The 322 mm car: the <b>322 × 28 mm</b> vented front disc (minimum thickness <b>25.5 mm</b>), OE <b>31423724</b> (family 31471413 / 31665446 / 32217561 / 32233185) — Brembo catalog data ties those OE numbers to its <b>09.D251.11</b> and fits it to the <b>S90 II</b> by name. <b>Not this entry:</b> the T8 Polestar Engineered car wears a larger front brake — its disc is held until a primary number verifies. Priced each — rotors are replaced in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Volvo', model: 'S90', y0: 2017, y1: 2024,
title: 'Rear Brake Rotors — 2017–2024 Volvo S90',
oemBrand: 'Volvo (OEM)', oemPart: '31423721 (302 mm) / 31400778 (320 mm) — pick your disc size below',
rows: [
{ brand: 'Brembo', part: '08.D249.11 (302 mm solid)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: '08.D249.11 (302 mm solid)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31423721', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which rear discs does your S90 have? (disc size)',
helpText: 'The S90 rear brake comes in two sizes that do NOT interchange: a 302 mm SOLID disc and a 320 mm VENTED disc. Measure the rear disc diameter across the face — about 302 mm or about 320 mm settles it; vented-vs-solid is visible through the wheel. The rear PADS come in two families either way (see the rear pads entry); the discs are not interchangeable.',
options: [
{ label: '302 mm solid disc', useEntry: true },
{ label: '320 mm vented disc', oemBrand: 'Volvo (OEM)', oemPart: '31400778',
rows: [
{ brand: 'Brembo', part: '09.C938.11', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: '09.C938.11', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31400778', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: '09.C938.11 (rear rotor, sold each — order 2 for both sides; 320 mm, 2.0L entries only)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-disc%2Fbrembo%2Fbr09c93811' }
],
note: 'The 320 × 20 mm VENTED rear disc (minimum thickness 17.5 mm), OE <b>31400778</b> (family 31471816) — Brembo catalog data ties those OE numbers to its <b>09.C938.11</b> and fits it to the S90 II by name. <b>Warning:</b> the XC60\'s 320 mm rear disc is 31400779 / Brembo 09.C939.11 — a DIFFERENT disc; do not copy the XC60 number across.' }
]
},
companion: 'The <b>302 × 12 mm SOLID</b> rear disc, OE <b>31423721</b> — Brembo catalog data heads its <b>08.D249.11</b> with exactly that OE number and fits it to the <b>S90 II</b> by name. Priced each — rotors are replaced in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Volvo', model: 'S90', y0: 2017, y1: 2024,
title: 'Transmission Fluid — 2017–2024 Volvo S90 (automatic)',
oemBrand: 'Volvo (OEM spec)', oemPart: 'AW1',
rows: [
{ brand: 'Volvo (OEM spec)', part: 'AW1 automatic transmission fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM spec)', part: 'AW1 automatic transmission fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the S90 owner\'s manual\'s specification pages prescribe exactly one fluid for the automatic transmission: <b>AW1</b> (verified in the 2018 S90 manual). Do not substitute a generic multi-vehicle ATF on the strength of a bottle label alone — if an aftermarket fluid does not name the AW1 specification, it is not verified for this gearbox. No verified specific listing yet — grey rows.'
}
], [2458,2459,2460,2461,2462,2463,2464,2465,2466,2467,2468,2515]);
