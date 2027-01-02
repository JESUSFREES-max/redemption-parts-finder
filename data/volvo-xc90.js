RPF_REGISTER("volvo|xc90", [
// Batch 214 — built 2026-12-07 (see batch214-entries.txt).
// Batch 214 (Volvo XC90 2016-2024 SPA x12 — oil filter, engine air, cabin, spark plugs, coolant spec, brake fluid spec, 12V battery, front pads, rear pads, front rotors, rear rotors, front wiper blades; research batch214-research-xc90.md — MANN-FILTER HU 8014 z OEM data naming Volvo 31372212/32140029 with XC90 II fitment, Volvo US parts catalog 31370089 air insert for XC90 2016-2025 with MANN C 29 021, dealer catalog data for cabin 31407748/31407747 on XC90 2016+, Denso 32290011KT fitment naming 2016 XC90 T5/T6 + VolvoPartsGiant supersession 32290011 replacing 31673604/31380014, Volvo Support XC90 pages + XC90 owner's manual spec tables for coolant, brake fluid and the H7/H8 AGM battery tables, Volvo's own XC90 specification sheet (front disc 345 mm / rear 320 mm for all in-scope engines, 366/340 only for B4204T35), Brembo catalog data for pads and ATE disc data for rotors naming the XC90 II, Trico catalog OE data 31349377/32341610 for the 24+20 front wipers. HELD: rear wiper blade (13 vs 14 in conflict, no primary), 366/340 mm brakes, Recharge/T8 spark plugs (not verified this pass — plug entry scoped to T5/T6/B5/B6 on its face), coolant premix bottle number, support-battery entry. ALL ROWS GREY) built 2026-12-07.
{
partId: 'oil-filter', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Oil Filter — 2016–2024 Volvo XC90 (T5 / T6 / B5 / B6)',
oemBrand: 'Volvo (OEM)', oemPart: '31372212 / 32140029',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 8014 z', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31372212', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cartridge element in the housing on top of the engine — every in-scope XC90 (T5, T6, B5, B6) uses this same filter. MANN-FILTER\'s own data pairs its <b>HU 8014 z</b> with Volvo OE numbers <b>31372212 and 32140029</b> (31372214 is in the same family) and fits it to the XC90 II. <b>Trap:</b> the 2003–2014 first-generation XC90 takes a different filter — do not order by the XC90 name alone. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Engine Air Filter — 2016–2024 Volvo XC90 (T5 / T6 / B5 / B6)',
oemBrand: 'Volvo (OEM)', oemPart: '31370089',
rows: [
{ brand: 'MANN-FILTER', part: 'C 29 021', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31370089', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel element in the air box — one element for every in-scope XC90 engine. Volvo\'s US parts catalog lists <b>31370089</b> as the air filter insert for the 2016–2025 XC90, and MANN\'s own catalog lists its <b>C 29 021</b> against that OE number for the XC90 II (about 285 × 234 × 60 mm). <b>Trap:</b> 8638600 is the FIRST-generation (2003–2014) XC90 element — it does not fit this car. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Cabin Air Filter — 2016–2024 Volvo XC90 (T5 / T6 / B5 / B6)',
oemBrand: 'Volvo (OEM)', oemPart: '31407748 (multi / activated carbon)',
rows: [
{ brand: 'Volvo (OEM)', part: '31407748 (Multi Filter)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31407748 (Multi Filter)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The filter sits under the passenger side of the dash. Volvo sells TWO filters for this same XC90 housing: the <b>multi filter 31407748</b> (activated carbon — the one headlined here; dealer sites show it superseded by <b>32462532</b>) and the standard particle filter <b>31407747</b> — either drops in, the carbon one is the better buy. <b>Trap:</b> cars equipped with Volvo\'s Advanced Air Cleaner use a DIFFERENT filter — order by VIN if your car has it. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Spark Plugs — 2016–2024 Volvo XC90 (T5 / T6 / B5 / B6)',
oemBrand: 'Volvo (OEM)', oemPart: '32290011 (kit of 4; replaces 31673604)',
rows: [
{ brand: 'NGK', part: '95660 (ILZKAR8J8SY)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32290011 (kit of 4)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'One plug per cylinder, four total, under individual coils. The current Genuine Volvo kit is <b>32290011</b> — it <b>replaces 31673604 and 31380014</b>, so a box with either older number is the same plug family, not a wrong part; Denso\'s fitment list for this kit names the XC90 T5 and T6 by name. NGK\'s <b>95660</b> cross-lists the Volvo numbers in its own OE data. Plugs come pre-gapped at <b>0.7 mm (0.028 in)</b> — check, don\'t re-gap the fine-wire electrode. <b>Torque conflict disclosed:</b> IPD/FCP list 18 Nm for this kit while a secondary XC90 spec page claims about 28 Nm (21 ft-lb) — follow the figure printed with the plugs you buy. Volvo schedules plugs at 60,000 miles. <b>Scope:</b> verified for the T5 / T6 / B5 / B6 cars — the T8 / Recharge plug-in hybrid is not covered by this entry. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Coolant / Antifreeze — 2016–2024 Volvo XC90 (T5 / T6 / B5 / B6)',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo-approved ready-mixed coolant (concentrate 31439721)',
rows: [
{ brand: 'Volvo (OEM)', part: '31439721 (Concentrate, mix 50/50)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31439721 (Concentrate, mix 50/50)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Volvo\'s own XC90 support pages and the XC90 owner\'s manual prescribe <b>ready-mixed coolant approved by Volvo</b>; if you use concentrate, mix it <b>50% with water of approved quality</b>. The Genuine concentrate is <b>31439721</b>. Never mix in a universal coolant: Volvo warns non-approved coolant can impair the cooling system and damage the engine. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Brake Fluid — 2016–2024 Volvo XC90',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo Original Brake Fluid (DOT 4 / DOT 5.1 / ISO 4925 Class 6)',
rows: [
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Volvo\'s XC90 support pages and the XC90 owner\'s manual specify <b>Volvo Original brake fluid, or an equivalent meeting DOT 4, DOT 5.1 and ISO 4925 Class 6 combined</b> (a low-viscosity fluid — plain DOT 4 off the shelf is not automatically the same thing). <b>Never DOT 5 silicone</b>, and never mix types. Volvo treats brake-fluid work as workshop work. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: '12V Battery — 2016–2024 Volvo XC90 (T5 / T6 / B5 / B6)',
oemBrand: 'Volvo spec (AGM)', oemPart: 'H7 AGM (80Ah) or H8 AGM (95Ah)',
rows: [
{ brand: 'Volvo spec', part: 'H7 AGM (12V-80Ah, 800 CCA)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'H8 AGM (12V-95Ah, 850 CCA)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The main 12-volt battery lives in the CARGO area (jump-start posts are under the hood). The XC90 owner\'s manual\'s battery table lists TWO AGM fitments by equipment: <b>H7 — 80 Ah, 800 CCA, 315 × 175 × 190 mm</b> and <b>H8 — 95 Ah, 850 CCA, 353 × 175 × 190 mm</b>. The manual\'s own caution: replace with the <b>same size, cold-start capacity and type as the label on your current battery</b> — AGM only, never a plain flooded battery in this start/stop car. Separate part: most cars also carry a small <b>support battery</b> in the engine bay (AGM, 12V, 10 Ah, 170 CCA). No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Front Brake Pads — 2016–2024 Volvo XC90 (T5 / T6 / B5 / B6, 345 mm discs)',
oemBrand: 'Volvo (OEM)', oemPart: '31445975 (family — FMSI D1865)',
rows: [
{ brand: 'Brembo', part: 'P 86 027', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 86 027', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31445975', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Pad shape <b>FMSI D1865</b>, OE family <b>31445975 / 31445976</b> (31476722 / 31476723 and 31665288 are in the same cross family) — Brembo\'s own catalog ties exactly those OE numbers to its <b>P 86 027</b> and fits it to the XC90 II. Volvo\'s own XC90 specification sheet gives a <b>345 mm front disc for every in-scope engine</b>, so these cars take this one pad — no size split to guess at. <b>Not this entry:</b> the larger 366 mm front brake fitted with engine B4204T35 (T8 / Polestar territory) takes different pads — held until a primary number verifies; if your front disc measures about 366 mm, do not order these. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Rear Brake Pads — 2016–2024 Volvo XC90 (T5 / T6 / B5 / B6)',
oemBrand: 'Volvo (OEM)', oemPart: '31471265 (family — FMSI D1821)',
rows: [
{ brand: 'Brembo', part: 'P 86 029', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 86 029', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31471265', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P86029 (rear axle set)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fbrembo%2Fbrp86029' }
],
companion: 'One rear pad serves the in-scope XC90 rear brake: shape <b>FMSI D1821</b>, OE family <b>31471265 / 31471266</b> (31400432, 31445621 / 31445622, 32233035 and 32287446 sit in the same cross list) — Brembo\'s own catalog ties them to its <b>P 86 029</b> and fits it to the XC90 II by name. <b>Service note:</b> electric parking brake — put the rear calipers in service mode with a scan tool before pushing pistons back; never force them. <b>Scope:</b> the 340 mm rear brake fitted with engine B4204T35 is not covered here. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Front Brake Rotors — 2016–2024 Volvo XC90 (T5 / T6 / B5 / B6, 345 mm)',
oemBrand: 'Volvo (OEM)', oemPart: '31400569',
rows: [
{ brand: 'Brembo', part: '09.C937.11', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: '09.C937.11', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Zimmermann', part: '610.3731.20', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31400569', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: '09.C937.11 (front rotor, sold each — order 2 for both sides; 366 mm discs only)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-disc%2Fbrembo%2Fbr09c93711' }
],
companion: 'The <b>345 × 30 mm</b> vented front disc (minimum thickness <b>27.5 mm</b>) — Volvo\'s XC90 specification sheet gives 345 mm front discs for every in-scope engine. ATE\'s disc data ties Volvo <b>31400569</b> to Brembo <b>09.C937.11</b> for the XC90 II, and Zimmermann\'s <b>610.3731.20</b> is its Coat Z disc for the same car. <b>Disclosed alternate:</b> a second 345 × 30 mm disc, Brembo 09.C936.11, also appears for XC90 II cars in catalog data, but its OE number could not be tied from a primary source — confirm by VIN if a supplier substitutes it. <b>Scope warning:</b> the 366 mm front disc (engine B4204T35) is a different part and is held. Priced each — rotors are replaced in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Rear Brake Rotors — 2016–2024 Volvo XC90 (T5 / T6 / B5 / B6, 320 mm)',
oemBrand: 'Volvo (OEM)', oemPart: '31400779',
rows: [
{ brand: 'Brembo', part: '09.C939.11', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: '09.C939.11', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Zimmermann', part: '610.3730.20', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31400779', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: '09.C939.11 (rear rotor, sold each — order 2 for both sides; 340 mm discs only)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-disc%2Fbrembo%2Fbr09c93911' }
],
companion: 'The <b>320 × 20 mm</b> VENTED rear disc (minimum thickness <b>17.5 mm</b>) — Volvo\'s XC90 specification sheet gives 320 mm rear discs for every in-scope engine. ATE\'s disc data ties Volvo <b>31400779</b> (later number 31687441) to Brembo <b>09.C939.11</b> for the XC90 II, and Zimmermann\'s <b>610.3730.20</b> is its disc for the same fitment. <b>Disclosed alternate:</b> cross lists also show a second 320 mm family, Volvo 31400778 / Brembo 09.C938.11, on XC90 II cars — same dimensions, different OE family, so confirm by VIN before ordering. <b>Scope warning:</b> the 340 mm rear disc (engine B4204T35) is a different part and is held. Priced each — rotors are replaced in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Front Wiper Blades — 2016–2024 Volvo XC90 (24″ driver / 20″ passenger)',
oemBrand: 'Volvo (OEM)', oemPart: '31349377 (front set; current number 32341610)',
rows: [
{ brand: 'Volvo (OEM)', part: '31349377 (Front set, 24in + 20in)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31349377 (Front set, 24in + 20in)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front pair only: <b>24 in driver side, 20 in passenger side</b>, 19 mm push-button arms. Trico\'s own catalog data lists its XC90 front blades against Volvo OE numbers <b>31349377 and 32341610</b> (the same set family; 32282838 also appears for this set) in exactly those two sizes, and Bosch\'s XC90 front set agrees on 24 + 20 in. <b>Washer-jet warning:</b> many XC90s spray washer fluid from nozzles ON the wiper arms — Trico\'s fitment note for this car says to check for spray-nozzle interference, so buy blades made for the XC90\'s washer-arm design, not a universal blade that blocks the jets. <b>Held:</b> the rear blade is not in this entry — published sizes conflict (13 vs 14 in) with no primary source to settle it. No verified specific listing yet — grey rows.'
},
// Batch 643: Volvo XC90 depth — built 2026-12-10.
{
partId: 'engine-oil', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2017,
title: 'Engine Oil — 2016–2017 Volvo XC90 T5/T6 (ACEA A5/B5 5W-30, 5.9 L Early Fill)',
oemBrand: 'Volvo spec', oemPart: 'Full synthetic min ACEA A5/B5, SAE 5W-30 normal — approx 5.9 L (6.2 US qt)',
rows: [
{ brand: 'Volvo spec', part: 'ACEA A5/B5 5W-30 full synthetic', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'ACEA A5/B5 5W-30 full synthetic', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo US support, 2016 XC90 Engine oil specifications: full synthetic minimum <b>ACEA A5/B5, SAE 5W-30</b> for normal use, VCC RBS0-2AE 0W-20 recommended for extreme operation, volume <b>6.2 US qt (5.9 L)</b>; the 2017 XC90 table likewise lists T5/T6 at approx 5.9 L. <b>Trap:</b> later T cars print 5.6 L and B5/B6 print 6.1 L — do not carry one era fill into another, and verify on the electronic level readout after filling. No oil additives. T8 plug-in hybrid not covered here. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Volvo', model: 'XC90', y0: 2018, y1: 2019,
title: 'Engine Oil — 2018–2019 Volvo XC90 T5/T6 (Book 5W-30 vs Volvo Car USA 0W-20 Bulletin)',
oemBrand: 'Volvo spec', oemPart: '2018 book: ACEA A5/B5 5W-30, 5.6 L (5.9 qt) — 2019+ VCUSA bulletin: Castrol V 0W-20',
rows: [
{ brand: 'Volvo spec', part: 'ACEA A5/B5 5W-30 / VCC 0W-20 by year', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'ACEA A5/B5 5W-30 / VCC 0W-20 by year', price: '—', where: 'eBay', nolisting: true },
],
companion: '2018 US XC90 manual p.644: fully synthetic at least <b>ACEA A5/B5, SAE 5W-30</b> normal, VCC RBS0-2AE 0W-20 for extreme conditions, approx <b>5.6 L (5.9 US qt)</b>. <b>Conflict disclosed:</b> Volvo Car USA Service Manager Bulletin 00-108C (2022-10-24) says 2013–2018 cars use ACEA A5/B5 5W-30 but <b>2019 and later: only Castrol synthetic V 0W-20</b> is reimbursed for engine service — so a 2019 owner book printed around the changeover may not match current Volvo Car USA practice. Follow the bulletin for 2019, the book for 2018, and confirm the 2019 fill volume by VIN before ordering by the quart; the 2019 gasoline volume table was not cleanly retrieved, so it is not asserted here. T8 excluded. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Volvo', model: 'XC90', y0: 2020, y1: 2022,
title: 'Engine Oil — 2020–2022 Volvo XC90 T5/T6 (VCC RBS0-2AE 0W-20 Must Be Used, 5.6 L)',
oemBrand: 'Volvo spec', oemPart: 'VCC RBS0-2AE 0W-20 full synthetic — approx 5.6 L (5.9 US qt) incl filter',
rows: [
{ brand: 'Volvo spec', part: 'VCC RBS0-2AE 0W-20', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'VCC RBS0-2AE 0W-20', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo US support XC90 Engine oil specifications 2020, 2021 and 2022, identical in substance: <b>engine oil of type VCC RBS0-2AE 0W-20 must be used</b>, factory synthetic, no additives, approx <b>5.6 L (5.9 US qt)</b> including filter. <b>Trap:</b> generic 0W-20 is not automatically VCC RBS0-2AE — the approval on the bottle governs, and the early 5.9 L fill and later B-engine 6.1 L fill are different cars. Secondary claims of a retroactive spec change for older years were not primary-verified and are not printed here. T8/Recharge excluded. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Volvo', model: 'XC90', y0: 2023, y1: 2024,
title: 'Engine Oil — 2023–2024 Volvo XC90 B5/B6 Mild Hybrid (VCC RBS0-2AE 0W-20, 6.1 L)',
oemBrand: 'Volvo spec', oemPart: 'VCC RBS0-2AE 0W-20 — B420T mild hybrid approx 6.1 L (6.4 US qt)',
rows: [
{ brand: 'Volvo spec', part: 'VCC RBS0-2AE 0W-20', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'VCC RBS0-2AE 0W-20', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Car USA, May 2022: for 2023 the US XC90 receives mild-hybrid engines badged B5 and B6 as standard, replacing T5/T6. 2023 XC90 manual p.862: <b>VCC RBS0-2AE 0W-20 must be used</b> (footnote allows 0W-30 or 5W-30 ACEA A5/B5 only if the VCC oil is unavailable), and Volvo XC90 engine tables put the <b>B5 B420T2 and B6 B420T at 6.1 L</b> against 5.6 L for the older B4204T. <b>Trap:</b> about half a litre more than a T5/T6 — a 5-quart jug plus one quart leaves a B car short; read the engine code label. Recharge plug-in hybrid is a separate powertrain, not covered. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2022,
title: 'Fuel — 2016–2022 Volvo XC90 T5/T6 (Premium 91 AKI Required, 93 Recommended)',
oemBrand: 'Volvo spec', oemPart: 'Premium unleaded 91 AKI or higher, 93 recommended — tank approx 71 L (18.8 gal)',
rows: [
{ brand: 'Volvo spec', part: 'Premium 91+ AKI gasoline', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Premium 91+ AKI gasoline', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo XC90 manual, Octane rating section (2018 book p.465 wording): Volvo <b>demands premium fuel, 91 octane or higher, for all T5, T6 and T8 engines</b>, AKI being (RON+MON)/2, with 93 recommended for optimal performance and economy and higher octane advised for demanding driving, hot climate, trailer or altitude. Volvo US XC90 fuel tank page: refillable volume approx <b>71 L (18.8 US gal)</b> for the gasoline car. <b>Traps:</b> secondary sites saying a T5 is fine on 87 conflict with Volvo wording and are rejected; the T8 plug-in tank is far smaller (about 50 L in the 2018 Twin Engine table) — never apply 71 L to a PHEV. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'Volvo', model: 'XC90', y0: 2023, y1: 2024,
title: 'Fuel — 2023–2024 Volvo XC90 B5/B6 (Premium 91 AKI Required, 93 Ideal)',
oemBrand: 'Volvo spec', oemPart: 'Premium unleaded 91 AKI or higher required, AKI 93 recommended',
rows: [
{ brand: 'Volvo spec', part: 'Premium 91+ AKI gasoline', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Premium 91+ AKI gasoline', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US, XC90 Fuel/Gasoline information: <b>Volvo requires premium fuel with an octane rating of 91 or higher according to AKI for all B4, B5, B6 and T8 engines, and recommends AKI 93</b> for ideal performance and fuel economy; Volvo also endorses TOP TIER detergent gasoline where available. The mild-hybrid badge did not relax the octane requirement — there is no 87 floor printed for B5/B6. Tank volume for the B cars was not separately primary-verified in this batch, so no gallon figure is asserted; the plug-in Recharge tank differs again and is excluded. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Transmission Fluid — 2016–2024 Volvo XC90 Gas/Mild Hybrid (AW-1 or AW-2 by Gearbox Code)',
oemBrand: 'Volvo spec', oemPart: 'TG-81SC: AW-1 — AWF8G45 / AWF8G55: AW-2 (identify by gearbox code)',
rows: [
{ brand: 'Volvo spec', part: 'Volvo AW-1 or AW-2 ATF by code', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Volvo AW-1 or AW-2 ATF by code', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo XC90 support, gearbox fluid table: <b>TG-81SC takes AW-1; AWF8G45 and AWF8G55 take AW-2</b>, and Volvo advises checking with a dealer if unsure of the variant. A Volvo XC90 specification sheet identifies T5/T6 automatic as AW TG-81SC and the T8 as TG-81SD. <b>Both designs shown on purpose:</b> the exact US year the code changed was not primary-verified, so this entry is code-based, not year-based — read the gearbox code or decode the VIN before buying, because AW-1 and AW-2 are not interchangeable on a guess. Volvo prints no normal-driving change interval (adverse conditions may require it); capacity, drain-fill quantity and bottle part numbers are <b>held</b>, not guessed. T8/Recharge TG-81SD excluded. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2022,
title: 'A/C Refrigerant — 2016–2022 Volvo XC90 T5/T6 (Decal Governs; 650 or 900 g R1234yf)',
oemBrand: 'Volvo spec', oemPart: 'R1234yf 650 g (900 g equipment variant) or R134a 750 g (1000 g) by market — hood decal governs',
rows: [
{ brand: 'Volvo spec', part: 'R1234yf / R134a per hood decal', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'R1234yf / R134a per hood decal', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo XC90 support, Air conditioning specifications: the system uses <b>R1234yf or R134a depending on market</b>, identified on the decal inside the hood; table charges <b>R1234yf 650 g, or 900 g for the footnoted equipment variant; R134a 750 g, or 1000 g</b>. The footnote naming that variant did not survive retrieval, so this entry does not guess which option package it is — <b>the decal on the actual car is the authority</b>, and later Volvo pages print decal-only for exactly this reason. <b>Trap:</b> Twin Engine/T8 tables run about 970–975 g R1234yf with 120 ml oil — PHEV numbers do not belong in a gasoline car. Pressurised system, authorised workshop service per Volvo. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Volvo', model: 'XC90', y0: 2023, y1: 2024,
title: 'A/C Refrigerant — 2023–2024 Volvo XC90 B5/B6 (Charge on Hood Decal, No Table Figure)',
oemBrand: 'Volvo spec', oemPart: 'Refrigerant type and amount printed on under-hood decal — read the car, not a chart',
rows: [
{ brand: 'Volvo spec', part: 'Refrigerant per hood decal', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Refrigerant per hood decal', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Later Volvo XC90 Air conditioning specifications pages stop tabulating the charge and state plainly: <b>refrigerant amount is printed on the decal located on the underside of the hood</b>, with R1234yf or R134a depending on market. That is the honest B5/B6 answer — the earlier 650/900 g gasoline table is not carried forward onto the mild-hybrid cars without XC90 B-car verification, and no gram figure is invented here. Compressor oil did change for B cars (ND12, separate entry), which is itself a warning not to service a B car from a T-car chart. Recharge plug-in excluded. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2022,
title: 'A/C Compressor Oil — 2016–2022 Volvo XC90 T5/T6 (PAG SP-A2, 60 or 80 ml)',
oemBrand: 'Volvo spec', oemPart: 'PAG SP-A2 — 60 ml (80 ml footnoted equipment variant)',
rows: [
{ brand: 'Volvo spec', part: 'PAG SP-A2 compressor oil', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'PAG SP-A2 compressor oil', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo XC90 Air conditioning specifications: compressor oil <b>PAG SP-A2, 60 ml (2.03 fl oz), or 80 ml (2.71 fl oz)</b> for the same footnoted equipment variant that takes the larger refrigerant charge; the later engine-split table keeps every non-B engine on that 60/80 ml PAG SP-A2 line. Because the footnote text was not recovered, match the oil volume to the charge printed on the hood decal rather than assuming an option package. <b>Traps:</b> B5/B6 switched to ND12 at 110 ml, and the T8/Twin Engine runs 120 ml PAG SP-A2 — three different answers under one XC90 badge. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Volvo', model: 'XC90', y0: 2023, y1: 2024,
title: 'A/C Compressor Oil — 2023–2024 Volvo XC90 B5/B6 (ND12, 110 ml — Not PAG SP-A2)',
oemBrand: 'Volvo spec', oemPart: 'ND12 — 110 ml (3.72 fl oz) for B5 B420T2 / B6 B420T',
rows: [
{ brand: 'Volvo spec', part: 'ND12 compressor oil', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'ND12 compressor oil', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo XC90 Air conditioning specifications, engine-split table: <b>B5 AWD (B420T2) and B6 AWD (B420T) take 110 ml (3.72 fl oz) of ND12</b>, while other engines stay on 60/80 ml PAG SP-A2. US B5/B6 XC90s start with the 2023 mild-hybrid changeover (Volvo Car USA, May 2022), so this is scoped 2023–2024 even though B engines appeared earlier in other markets. <b>Trap:</b> a generic PAG bottle bought for a T6 is the wrong oil for a B6 — engine code first, oil second. Recharge plug-in (120 ml PAG SP-A2 in Volvo tables) excluded. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Key Fob Battery — 2016–2024 Volvo XC90 (CR2032; Key Tag Battery Not Replaceable)',
oemBrand: 'Volvo spec', oemPart: 'CR2032 3 V, positive side up — buttonless Key Tag has no replaceable battery',
rows: [
{ brand: 'Volvo spec', part: 'CR2032 3 V coin cell', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'CR2032 3 V coin cell', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US, XC90 remote key battery section: <b>CR2032, 3 V, positive side up</b>; the car warns with a vehicle-key-battery-low message. <b>Trap:</b> the slim buttonless Key Tag battery <b>cannot be replaced</b> — Volvo procedure is to order a new key and turn in the old one, so do not pry a Key Tag open looking for a coin cell. A genuine Volvo battery part number seen in secondary sources was not dealer-catalog verified and is held; CR2032 is the spec that matters. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2022,
title: 'Tires — 2016–2022 Volvo XC90 T5/T6 US (235/60R18 to 275/35R22, 38 psi Cold)',
oemBrand: 'Volvo spec', oemPart: '235/60 R18, 235/55 R19, 275/45 R20, 275/40 R21, 275/35 R22 — 38 psi (260 kPa) cold, placard governs',
rows: [
{ brand: 'Volvo spec', part: 'Factory-size tires, 38 psi cold', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Factory-size tires, 38 psi cold', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US, XC90 approved tire pressures (updated 2021-04-26): factory sizes <b>235/60 R18, 235/55 R19, 275/45 R20, 275/40 R21 and 275/35 R22</b>, cold pressure up to seven people <b>38 psi (260 kPa) front and rear</b>, with the door placard governing the fitted tires. <b>Conflicts disclosed:</b> non-US Volvo tables print load-and-speed pressures (about 240/270 kPa, even 220 kPa rear at light load on 275/45 R20) — market tables, not the US placard answer; and the T8 table runs about 42 psi, so gasoline pressure must never be applied to the plug-in. 2023–2024 US B-car pressure table not cleanly retrieved, held rather than assumed identical. No verified specific listing yet — grey rows.'
},
{
partId: 'spare-tire', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2022,
title: 'Temporary Spare — 2016–2022 Volvo XC90 (T125/70 R19 at 60 psi; Read the Sidewall)',
oemBrand: 'Volvo spec', oemPart: 'Temporary spare T125/70 R19 — 60 psi (420 kPa) cold',
rows: [
{ brand: 'Volvo spec', part: 'T125/70 R19 temporary spare', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'T125/70 R19 temporary spare', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US XC90 pressure page: temporary spare <b>T125/70 R19 at 60 psi (420 kPa)</b>. <b>Conflict disclosed:</b> a manual-site Q and A claims T125/80 R18 for an XC90 spare — Volvo US outranks it, but spares get swapped over a car life, so read the sidewall and placard on the actual car before ordering a replacement donut or trusting a pressure. A temporary spare is a get-home tire, not a rotation tire; observe the speed and distance limits printed on it. Cars delivered without a spare, and the plug-in layout, are not asserted here. No verified specific listing yet — grey rows.'
},
{
partId: 'tpms-sensor', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'TPMS — 2016–2024 Volvo XC90 (Indirect ABS-Based System, No Wheel Sensor to Buy)',
oemBrand: 'Volvo spec', oemPart: 'Indirect tire pressure monitoring via ABS wheel speed — no TPMS sensors in the wheels',
rows: [
{ brand: 'Volvo spec', part: 'No sensor — indirect TPMS', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'No sensor — indirect TPMS', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo XC90 manual and support text: the system is <b>indirect tire pressure monitoring</b> — it infers pressure loss from differences in wheel rotational speed through the ABS, and <b>the wheels do not need TPMS sensors</b>. After correcting pressures or changing tires, store a new reference value and drive above about 22 mph (35 km/h) for several minutes for updated information. <b>Trap:</b> retailers happily list universal direct sensors for these years; a listing is not proof the car has sensors, and there is nothing in the wheel to replace or relearn with a trigger tool. If a warning persists at correct placard pressure, think tire size mismatch, a slow leak, or an ABS wheel-speed fault before buying parts. No verified specific listing yet — grey rows.'
},
{
partId: 'headlight-bulb', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Headlight Bulb — 2016–2024 Volvo XC90 (LED Unit vs Halogen H11/H9 — Identify the Lamp)',
oemBrand: 'Volvo spec', oemPart: 'LED cars: no replaceable bulb, lamp unit — halogen where fitted: H11 55 W low / H9 65 W high',
rows: [
{ brand: 'Volvo spec', part: 'LED lamp unit or H11/H9 by lamp', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'LED lamp unit or H11/H9 by lamp', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Both designs, because Volvo printed both. Later XC90 support: the car has <b>only LED lamps and no replaceable bulbs</b> — a faulty LED lamp usually means replacing the entire lamp unit. The 2018 manual bulb table (p.614) still lists halogen cars, noting halogen was <b>not available on all models or markets</b>: <b>low beam H11 55 W, high beam H9 65 W, front turn PY24W 24 W, DRL/parking W21/5W</b>, with LED work reserved to a workshop. US equipment was not proven year by year in this batch, so neither design is claimed for every US car — <b>identify the actual lamp or decode the VIN before ordering</b>; an H11 bought for an LED car fits nothing. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Wheel Bolts — 2016–2024 Volvo XC90 (Bolts, Not Lug Nuts; 140 Nm, No Grease)',
oemBrand: 'Volvo spec', oemPart: 'Wheel bolts — tighten crosswise to 140 Nm (103 ft-lb), threads dry',
rows: [
{ brand: 'Volvo spec', part: 'Volvo wheel bolts', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Volvo wheel bolts', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo XC90 manuals (2017 book p.464, agreed 2018/2019): this car uses wheel <b>bolts, not conventional lug nuts</b> — tighten <b>crosswise to 140 Nm (103 ft-lb)</b>, <b>do not grease the threads</b>, and recheck torque several days after a wheel change. <b>Trap:</b> a generic lug-nut set, or a bolt with the wrong seat or length, is a wheel-retention gamble; the OE bolt part number, thread, seat and length were not primary-catalog verified in this batch and are held rather than guessed — order by VIN. Anti-seize on threads changes clamp load at the same torque, which is why Volvo says dry. No verified specific listing yet — grey rows.'
},
{
partId: 'timing-belt-kit', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2022,
title: 'Timing Belt Kit — 2016–2022 Volvo XC90 T5/T6 2.0L (Volvo Kit 32213096, No Water Pump)',
oemBrand: 'Volvo', oemPart: '32213096 timing belt kit — belt, tensioner, idler, bolts, mounting, crank balancer washer',
rows: [
{ brand: 'Volvo', part: 'Volvo 32213096 timing belt kit', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo', part: 'Volvo 32213096 timing belt kit', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo TechTips Fall/Winter 2021, sponsored by Volvo Car USA: the Volvo 2.0L timing belt kit <b>32213096</b> includes new bolts, idler bearing, tensioner with bearing, new bearing mounting, crank balancer washer and the timing belt, with counterhold tools 999 7497 and 999 7495 and 24 Nm printed for the tensioner and idler bolts in that article. <b>Traps:</b> the kit list shows <b>no water pump and no auxiliary belt</b> — it is not a complete front-of-engine kit; a 150,000-mile/10-year interval seen in dealer and secondary material was not verified against the XC90 maintenance schedule for every year, so no interval is asserted here; and B5/B6 kit applicability is held, so this is scoped to the T-era 2.0L with VIN and engine-code confirmation before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-specs', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2022,
title: 'Engine Specs — 2016–2022 Volvo XC90 T5/T6 (2.0L Drive-E; Read the Engine Code)',
oemBrand: 'Volvo spec', oemPart: 'T5 250 hp / 258 lb-ft — T6 316 hp / 295 lb-ft (2018 US book codes B4204T23 / B4204T27)',
rows: [
{ brand: 'Volvo spec', part: 'B4204T 2.0L T5/T6', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'B4204T 2.0L T5/T6', price: '—', where: 'eBay', nolisting: true },
],
companion: '2018 US XC90 manual p.643: <b>T5/T5 AWD B4204T23, 250 hp at 5500 rpm, 258 lb-ft at 1500–4800 rpm</b>; <b>T6 AWD B4204T27, 316 hp at 5700 rpm, 295 lb-ft at 2200–5400 rpm</b>, both 2.0L four-cylinder Drive-E, the T6 turbocharged and supercharged. <b>Honest scope:</b> those codes are the 2018 book answer — Volvo tables for other years and markets show further B4204T variants, so one code is not claimed for every 2016–2022 US car; read the engine code label before ordering code-specific parts. Oil fill, A/C oil and gearbox fluid all split by era or code in this batch for the same reason. T8 plug-in is a different powertrain entirely. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-specs', make: 'Volvo', model: 'XC90', y0: 2023, y1: 2024,
title: 'Engine Specs — 2023–2024 Volvo XC90 B5/B6 Mild Hybrid (B420T, 247 / 295 hp)',
oemBrand: 'Volvo spec', oemPart: 'B5 B420T2 247 hp / 258 lb-ft — B6 B420T 295 hp / 310 lb-ft, 48 V mild hybrid',
rows: [
{ brand: 'Volvo spec', part: 'B420T 2.0L B5/B6 mild hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'B420T 2.0L B5/B6 mild hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 XC90 manual engine table (pp.860–863): <b>B5/B5 AWD B420T2, 247 hp at 5400–5700 rpm, 258 lb-ft at 1800–4800 rpm</b>; <b>B6 AWD B420T, 295 hp at 5400 rpm, 310 lb-ft at 2100–4800 rpm</b>. Volvo Car USA (May 2022) made the mild hybrids standard on the US XC90 for 2023, replacing T5/T6. <b>Traps:</b> the B6 makes less horsepower but more torque than the old T6 — do not copy T6 figures onto a B6; the same manual lists the T8 gasoline engine and its electric rear motor separately, and none of those numbers are folded in here. B cars also take 6.1 L of oil and ND12 A/C oil, separate entries. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Fuel Filler Cap — 2016–2024 Volvo XC90 Gas/Mild Hybrid (Capless Two-Flap System)',
oemBrand: 'Volvo spec', oemPart: 'No conventional cap — capless filler with two internal flaps, funnel under cargo floor',
rows: [
{ brand: 'Volvo spec', part: 'Capless filler — no cap to buy', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Capless filler — no cap to buy', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo XC90 manual (2018 gasoline book p.442): the tank has a <b>filling system without a cover</b> — two flaps inside the filler pipe that the nozzle must push fully open, a supplied funnel in the foam block under the cargo floor for filling from a container, and no topping off after the first nozzle shutoff. <b>Trap:</b> there is no screw-on cap to lose or replace, so a generic gas cap listing for this car is a dead end; an evaporative fault here points at the flap seal and filler pipe, not a missing cap. The plug-in Recharge adds a pressurised-tank refuelling procedure that is not transferred to this gasoline entry. No verified specific listing yet — grey rows.'
},
{
partId: 'washer-fluid', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Washer Fluid — 2016–2024 Volvo XC90 (pH 6–8; 5.5 L With Headlight Wash, 3.5 L Without)',
oemBrand: 'Volvo spec', oemPart: 'Volvo original or equivalent pH 6–8 — 5.5 L (5.8 qt) with headlight washing / 3.5 L (3.7 qt) without',
rows: [
{ brand: 'Volvo spec', part: 'Washer fluid pH 6–8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Washer fluid pH 6–8', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volvo Support US, XC90 washer fluid section: one blue-capped reservoir serves windshield, tailgate and headlight washing where equipped; use <b>Volvo original or equivalent, pH 6–8</b>, diluted as recommended (for example 1:1 with pH-neutral water), antifreeze grade below freezing. Volume splits by equipment: <b>5.5 L (5.8 qt) with headlight washing, 3.5 L (3.7 qt) without</b>, low message at about 1 L remaining. <b>Trap:</b> a later Volvo page showing about 10.2 L belongs to a different car and is not applied to this SPA XC90; plain water in winter and harsh off-pH mixes are exactly what the pH window warns against. No verified specific listing yet — grey rows.'
},
// Batch 821: Volvo XC90 2025 — built 2026-12-11.
{
partId: 'engine-specs', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Volvo XC90 (B5 B420T11 250 hp / 266 lb-ft; B6 295 hp / 310 lb-ft; T8 Engine B4204T56 310 hp + 145 hp Motor)',
oemBrand: 'Volvo spec', oemPart: 'B5 B420T11 — B6 (US rating) — T8 B4204T56 + ERAD electric rear motor',
rows: [
{ brand: 'Volvo spec', part: '2.0L Drive-E engine (by VIN / engine code)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: '2.0L Drive-E engine (by VIN / engine code)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC90 User Manual (mild hybrid book), printed p.407, read first-hand this run: the book\'s engine table lists ONE mild engine, <b>B420T11 — max power 184 kW / 250 hp at 5400-5700 rpm, max torque 360 Nm / 266 lb-ft at 2000-4500 rpm, 4 cylinders</b> — the B5 (US rating 247 hp / 266 lb-ft). <b>B6:</b> this UK-edition book prints no B6 table (the B6 is not sold in that market); the US figures stand on the Volvo Car USA XC90 brochure technical table (model year 2025 data): <b>B6 295 hp, 310 lb-ft</b>, turbocharged and e-supercharged. <b>T8:</b> 2025 XC90 Plug-in Hybrid User Manual, printed p.433: gasoline engine <b>B4204T56 — 228 kW / 310 hp at 6000 rpm, 400 Nm / 295 lb-ft at 3000-4800 rpm</b>, electric drive motor <b>107 kW / 145 hp, 309 Nm / 228 lb-ft</b>; combined system output 455 hp / 523 lb-ft per the same US brochure table. <b>Traps:</b> B5 torque rose for 2025 (360 Nm here vs 350 Nm / 258 lb-ft on the live 2023-2024 entry) — do not copy the old figure onto this car; and the T8 gasoline engine alone is not 455 hp, that is the combined figure. Grey rows.'
},
{
partId: 'engine-oil', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Volvo XC90 (VCC C6SP SAE 0W-20 — B5/B6 6.1 L / T8 5.6 L With Filter)',
oemBrand: 'Volvo spec', oemPart: 'VCC C6SP SAE 0W-20 — B5/B6 approx 6.1 L (6.45 US qt) / T8 approx 5.6 L, incl filter',
rows: [
{ brand: 'Volvo spec', part: 'VCC C6SP 0W-20 motor oil', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'VCC C6SP 0W-20 motor oil', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BOTH 2025 books read first-hand this run prescribe the NEW spec: mild hybrid book printed p.411 and plug-in hybrid book printed pp.439-440 both read <b>prescribed grade Castrol Edge Professional V 0W-20 or VCC C6SP SAE 0W-20</b>. <b>Volume splits by powertrain:</b> mild book <b>approx 6.1 litre incl filter</b>; plug-in book <b>approx 5.6 litre incl filter</b>. Volvo Support (Canada) states the grade floor the same way: fully synthetic, at least 0W-20 C6 (API SP), Volvo recommends VCC C6SP SAE 0W-20, 6.1 litre for the mild car. <b>Traps:</b> VCC C6SP replaced VCC RBS0-2AE for 2025 — the live 2023-2024 oil entry\'s spec does not carry forward; and a T8 filled to the B-car 6.1 L is overfilled by half a litre. No oil additives. Grey rows.'
},
{
partId: 'oil-filter', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Volvo XC90 (Volvo 31372212 / 32140029 Cartridge)',
oemBrand: 'Volvo (OEM)', oemPart: '31372212 / 32140029',
rows: [
{ brand: 'Volvo (OEM)', part: '31372212', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31372212', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo <b>31372212 / 32140029</b> cartridge element — already verified FOR THE XC90 BY NAME in this catalog (live 2016-2024 oil filter entry, MANN-FILTER HU 8014 z maker data pairing those OE numbers with the XC90 II). Disclosure: the 2025 books read this run print the oil specification and the with-filter volumes (6.1 L mild / 5.6 L T8) but no filter number, so the number stands on the catalog\'s earlier XC90-by-name verification, not on these books. Cartridge in the housing on top of the engine. <b>Trap:</b> the first-generation (2003-2014) XC90 filter does not fit this car. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 Volvo XC90 (Volvo 31370089)',
oemBrand: 'Volvo (OEM)', oemPart: '31370089',
rows: [
{ brand: 'Volvo (OEM)', part: '31370089', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31370089', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo <b>31370089</b> panel element — already verified for the XC90 by name in this catalog (live 2016-2024 entry: Volvo US parts catalog lists 31370089 as the air filter insert for the 2016-2025 XC90, MANN C 29 021 against the same OE number). Disclosure: the 2025 books print no element number, so the number stands on that catalog verification, which itself names the XC90 through 2025. <b>Trap:</b> 8638600 is the first-generation XC90 element — it does not fit this car. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 Volvo XC90 (Volvo Multi Filter 31407748)',
oemBrand: 'Volvo (OEM)', oemPart: '31407748 (multi / activated carbon)',
rows: [
{ brand: 'Volvo (OEM)', part: '31407748 (Multi Filter)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31407748 (Multi Filter)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo <b>multi filter 31407748</b> (activated carbon) — already verified for the XC90 by name in this catalog (live 2016-2024 entry, dealer catalog data on XC90 2016+; the standard particle filter for the same housing is 31407747, and dealer sites show 31407748 superseded by 32462532). Disclosure: the 2025 books print no cabin filter number, so the number stands on the catalog\'s earlier XC90-by-name verification. <b>Trap:</b> cars with Volvo\'s Advanced Air Cleaner use a DIFFERENT filter — the 2025 books describe that air-cleaning system, so order by VIN if the car has it. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Volvo XC90 B5/B6 (Volvo Kit 32290011, Gap 0.7 mm — T8 Plug HELD)',
oemBrand: 'Volvo (OEM)', oemPart: '32290011 (kit of 4; replaces 31673604) — B5/B6 only',
rows: [
{ brand: 'Volvo (OEM)', part: '32290011 (kit of 4)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32290011 (kit of 4)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo kit <b>32290011</b> — already verified for the XC90 by name in this catalog (live 2016-2024 plug entry, scoped on its face to T5/T6/B5/B6: the kit replaces 31673604 and 31380014, plugs pre-gapped at <b>0.7 mm</b>, set of 4). Disclosure: the 2025 books read this run print no plug make or number, so the number stands on the catalog\'s earlier XC90-by-name verification for the B5/B6 cars. <b>Held, as before:</b> the T8 plug-in hybrid plug was NOT verified for the T8 in the earlier pass and is not verified here either — do not assume the B-car kit is the T8 plug; confirm the T8 plug by VIN. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Coolant / Antifreeze — 2025 Volvo XC90 (Volvo-Approved Ready-Mixed Coolant, 50/50 — System Capacity HELD)',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo-approved coolant, ready-mixed (concentrate 31439721, mix 50/50) — capacity HELD',
rows: [
{ brand: 'Volvo (OEM)', part: 'Volvo-approved ready-mixed coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: 'Volvo-approved ready-mixed coolant', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC90 User Manual (mild hybrid book), section 13.5.1.1, read first-hand this run: <b>only use coolant approved by Volvo; Volvo recommends ready-mixed coolant; concentrate is mixed half and half with pure water; never refill with water only and do not mix different coolants</b>; the winter-driving section adds coolant containing <b>50 percent glycol protects against frost to approx -35 degrees C</b>. The genuine concentrate number <b>31439721</b> stands on this catalog\'s earlier XC90 verification (live 2016-2024 coolant entry, disclosed). <b>Held:</b> the 2025 books print NO total cooling-system capacity, so no litre figure is headlined rather than carried from an older book. The T8 traction battery has its OWN coolant container — see the EV system coolant entry. Grey rows.'
},
{
partId: 'ev-system-coolant', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Traction Battery Coolant — 2025 Volvo XC90 T8 Plug-in Hybrid (Separate Container, Workshop Only — Fluid HELD)',
oemBrand: 'Volvo spec', oemPart: 'Separate traction-battery cooling circuit — fluid type and capacity HELD',
rows: [
{ brand: 'Volvo spec', part: 'Traction battery coolant (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Traction battery coolant (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 XC90 Plug-in Hybrid User Manual, section 13.6.1, read first-hand this run: <b>there is a separate container in the engine compartment for the traction battery cooling system, and refilling the traction battery cooling fluid should only be done by authorised technicians</b>; section 13.6.1.2 describes the system actively regulating battery temperature while parked, charging or driving. <b>Held honestly:</b> the book prints no fluid type or capacity for this circuit, so neither is guessed and it is NOT assumed to be the engine coolant — workshop service only. T8 cars only; the mild cars have no such circuit. Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Transmission Fluid — 2025 Volvo XC90 8-Speed Geartronic (SPLIT: B5/B6 AW-2 vs T8 AW-1)',
oemBrand: 'Volvo spec', oemPart: 'B5/B6: AW-2 — T8: AW-1 (identify by powertrain, both book-printed)',
rows: [
{ brand: 'Volvo spec', part: 'Volvo AW-2 or AW-1 ATF by powertrain', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Volvo AW-2 or AW-1 ATF by powertrain', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The two 2025 books SPLIT the fluid, each read first-hand this run: mild hybrid book printed p.412 — <b>prescribed transmission fluid AW-2</b>; plug-in hybrid book printed p.440 — <b>prescribed transmission fluid AW-1</b>. Both books add that under normal driving conditions the fluid does not need to be changed during the service life of the gearbox, though adverse conditions may require it. <b>Both fluids shown on purpose:</b> AW-1 and AW-2 are not interchangeable on a guess — the powertrain on the badge decides, and the live 2016-2024 transmission entry\'s code-based warning stands. No capacity or bottle number is printed in either book, so both stay held. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'AWD Angle Gear (Bevel Gear) Fluid — 2025 Volvo XC90 AWD — HELD (2025 Books Print No Angle-Gear Fluid)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> neither 2025 book read first-hand this run prints an angle-gear (bevel gear) fluid type, grade or capacity for the AWD driveline — the fluid sections cover engine oil, gearbox fluid, brake fluid and climate only. No fluid is headlined rather than borrowed from an older XC90 book or a retailer chart. The AWD coupling and bevel gear are real service items on this car, so the slot is kept and the fluid stays HELD until a Volvo primary source for the 2025 car is read; order and fill by VIN through a Volvo workshop in the meantime. Grey rows are placeholders only.'
},
{
partId: 'rear-differential-fluid', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Rear Differential / AWD Coupling Fluid — 2025 Volvo XC90 AWD — HELD (2025 Books Print No Rear-Drive Fluid)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> neither 2025 book read first-hand this run prints a rear differential or AWD coupling (Haldex-type) fluid type, grade or capacity. On the T8 the rear axle is the electric ERAD motor drive, a different unit again — one more reason no single rear-drive fluid is asserted for 2025. No fluid is headlined rather than guessed; the slot is kept HELD until a Volvo primary source for the 2025 car is read, and service goes by VIN through a Volvo workshop. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 Volvo XC90 (Volvo Original / DOT 4 + DOT 5.1 + ISO 4925 Class 6 Combined)',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo Original or equivalent meeting DOT 4, DOT 5.1 and ISO 4925 Class 6 combined',
rows: [
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: 'Volvo Original Brake Fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BOTH 2025 books read first-hand this run print the same specification: mild hybrid book printed p.412 and plug-in hybrid book printed p.440 — <b>prescribed grade Volvo Original or equivalent brake fluid that fulfils a combination of the DOT 4, 5.1 and ISO 4925 class 6 classifications</b>, with the book recommendation that brake fluid is changed or filled by an authorised Volvo workshop. That is a low-viscosity fluid — plain DOT 4 off the shelf is not automatically the same thing. <b>Never DOT 5 silicone</b>, and never mix types. Grey rows.'
},
{
partId: 'front-brake-pads', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Front Brake Pads — 2025 Volvo XC90 B5/B6 (Volvo 31445975 Family, 345 mm Discs — T8 366 mm HELD)',
oemBrand: 'Volvo (OEM)', oemPart: '31445975 (family — FMSI D1865)',
rows: [
{ brand: 'Volvo (OEM)', part: '31445975', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31445975', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo <b>31445975</b> family (pad shape FMSI D1865) — already verified for the XC90 by name in this catalog (live 2016-2024 entry, Brembo catalog data tying those OE numbers to the XC90 II on the 345 mm front disc). Disclosure: the 2025 books print no pad number, so the number stands on the catalog\'s earlier XC90-by-name verification, scoped here to the B5/B6 cars as before. <b>Held, as before:</b> the larger 366 mm front brake (T8 territory) takes different pads and no primary number for it was verified in either pass — if the front disc measures about 366 mm, do not order these. Grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 Volvo XC90 B5/B6 (Volvo 31471265 Family)',
oemBrand: 'Volvo (OEM)', oemPart: '31471265 (family — FMSI D1821)',
rows: [
{ brand: 'Volvo (OEM)', part: '31471265', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31471265', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo <b>31471265</b> family (pad shape FMSI D1821) — already verified for the XC90 by name in this catalog (live 2016-2024 entry, Brembo catalog data for the XC90 II rear brake). Disclosure: the 2025 books print no pad number, so the number stands on the catalog\'s earlier XC90-by-name verification. <b>Service note:</b> electric parking brake — put the rear calipers in service mode with a scan tool before pushing pistons back; never force them. The 340 mm rear brake variant stays outside this entry, as in the live entry. Grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Front Brake Rotors — 2025 Volvo XC90 B5/B6 (Volvo 31400569, 345 x 30 mm)',
oemBrand: 'Volvo (OEM)', oemPart: '31400569',
rows: [
{ brand: 'Volvo (OEM)', part: '31400569', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31400569', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo <b>31400569</b>, the <b>345 x 30 mm</b> vented front disc, minimum thickness 27.5 mm — already verified for the XC90 by name in this catalog (live 2016-2024 entry, ATE disc data tying 31400569 to the XC90 II). Disclosure: the 2025 books print no rotor number; their brake section (mild book section 13.4.4) says each disc\'s minimum thickness is engraved on the disc itself — measure before ordering. <b>Scope warning:</b> the 366 mm front disc is a different part and stays held. Priced each — rotors are replaced in pairs. Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 Volvo XC90 B5/B6 (Volvo 31400779, 320 x 20 mm)',
oemBrand: 'Volvo (OEM)', oemPart: '31400779',
rows: [
{ brand: 'Volvo (OEM)', part: '31400779', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31400779', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo <b>31400779</b>, the <b>320 x 20 mm</b> vented rear disc, minimum thickness 17.5 mm — already verified for the XC90 by name in this catalog (live 2016-2024 entry, ATE disc data for the XC90 II; later number 31687441). Disclosure: the 2025 books print no rotor number; per the mild book\'s brake section the minimum thickness is engraved on the disc itself. <b>Scope warning:</b> the 340 mm rear disc variant is a different part and stays held. Priced each — rotors are replaced in pairs. Grey rows.'
},
{
partId: 'fuel', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Volvo XC90 (Premium 91 AKI or Higher Required US; Book Floor RON 95, Max E10)',
oemBrand: 'Volvo spec', oemPart: 'Premium unleaded 91 AKI or higher (US) — book floor RON 95, ethanol max E10',
rows: [
{ brand: 'Volvo spec', part: 'Premium 91+ AKI gasoline', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Premium 91+ AKI gasoline', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC90 User Manual (mild hybrid book), printed pp.191-192, read first-hand this run: <b>fuel with an octane rating lower than RON 95 cannot be used</b>, only unleaded petrol, no methanol, and <b>fuel containing up to 10 percent ethanol (E10) is allowed — higher than E10 cannot be used</b>. The US requirement stands on Volvo Support US as carried in this catalog\'s live XC90 fuel entries: <b>Volvo requires premium fuel of 91 AKI or higher for all B5, B6 and T8 engines and recommends AKI 93</b> — RON 95 and 91 AKI are the same floor stated two ways, not a conflict. Tank volume is its own entry (fuel filler / tank). Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Fuel Tank and Filler — 2025 Volvo XC90 (Approx 71 L / 18.8 gal, Capless Two-Flap Filler — Both Books)',
oemBrand: 'Volvo spec', oemPart: 'Tank approx 71 litres (18.8 US gal) — capless filler, no cap to buy',
rows: [
{ brand: 'Volvo spec', part: 'Capless filler — no cap to buy', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Capless filler — no cap to buy', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BOTH 2025 books print the same tank figure, read first-hand this run: mild hybrid book printed p.409 and plug-in hybrid book printed p.436 — <b>fuel tank volume approx 71 litres (18.8 US gallons)</b>. <b>Flagged against the old car:</b> earlier plug-in XC90 tables in this catalog ran a far smaller T8 tank (about 50 L in the 2018 Twin Engine table) — the 2025 plug-in book does NOT repeat that figure, it prints 71 litres like the mild book, so the small-tank figure must not be carried onto a 2025 T8. Filler: mild book printed p.191 — the filler pipe has <b>two opening caps the nozzle must pass</b>, a funnel lives in the foam block in the boot for container filling, and there is no screw-on cap to lose or replace. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: '12V Battery — 2025 Volvo XC90 (SPLIT: B5/B6 H7 AGM 80 Ah / 800 A vs T8 H8 AGM 95 Ah / 850 A)',
oemBrand: 'Volvo spec (AGM)', oemPart: 'Mild: H7 AGM 80 Ah, 800 A — T8: H8 AGM 95 Ah, 850 A',
rows: [
{ brand: 'Volvo spec', part: 'H7 AGM (12V-80Ah, 800 CCA) — mild hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'H8 AGM (12V-95Ah, 850 CCA) — T8 plug-in hybrid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The two 2025 books print DIFFERENT battery tables, both read first-hand this run: mild hybrid book printed p.371 — <b>H7 AGM, 12 V, 80 Ah, cold start capacity 800 A, 315 x 175 x 190 mm</b>; plug-in hybrid book printed p.396 — <b>H8 AGM, 12 V, 95 Ah, cold start capacity 850 A, 353 x 175 x 190 mm</b>. <b>Both designs shown on purpose:</b> the live 2016-2024 entry listed H7 or H8 by equipment — for 2025 the books split it cleanly by powertrain, so match the case to the car, and always confirm against the label on the battery fitted. AGM only. The mild cars also carry the small support battery in the 48 V section of the mild book (AGM, 10 Ah, 170 A, 150 x 90 x 130 mm, printed p.372) — a separate part, not this entry. Grey rows.'
},
{
partId: 'hybrid-battery-pack', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Hybrid (Traction) Battery — 2025 Volvo XC90 T8 Plug-in Hybrid (Lithium-Ion, 18.8 kWh — Pack Number HELD)',
oemBrand: 'Volvo spec', oemPart: 'Lithium-ion traction battery, total energy 18.8 kWh — pack number HELD',
rows: [
{ brand: 'Volvo spec', part: 'Hybrid battery (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Hybrid battery (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 XC90 Plug-in Hybrid User Manual, printed p.394, read first-hand this run: <b>traction battery specifications — type lithium-ion, total energy 18.8 kWh</b> (the book\'s own spelling of the chemistry is normalised here). The same section: the traction battery powers electric propulsion and starts the engine, it is a high-voltage component for authorised technicians only, and long-term parking is recommended at a 25-50 percent battery level. US combined output with this pack is 455 hp / 523 lb-ft and the Volvo Car USA brochure gives 32 miles of EPA electric range on model year 2025 data. The book prints no pack part number, so the number stays HELD, order by VIN. Dealer-level service only. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Key Fob Battery — 2025 Volvo XC90 (CR2032 3 V — Key Tag Battery Not Replaceable)',
oemBrand: 'Volvo spec', oemPart: 'CR2032 3 V — buttonless Key Tag has no replaceable battery',
rows: [
{ brand: 'Volvo spec', part: 'CR2032 3 V coin cell', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'CR2032 3 V coin cell', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 XC90 Plug-in Hybrid User Manual, section 6.1.4 (Replacing the standard key\'s battery), read first-hand this run: <b>you can replace the battery yourself — the key requires a flat 3 V CR2032 disc battery</b>; the mild hybrid book carries the same section 6.1.4. This confirms the cell already verified for the XC90 in this catalog\'s live 2016-2024 key entry (CR2032, positive side up). <b>Trap, unchanged:</b> the slim buttonless Key Tag battery cannot be replaced — Volvo\'s procedure is a new key, so do not pry a Key Tag open looking for a coin cell. Grey rows.'
},
{
partId: 'tire', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Tires — 2025 Volvo XC90 (235/55R19, 275/45R20, 275/40R21, 275/35R22 — Mild 35 psi / T8 38 psi Light Load)',
oemBrand: 'Volvo spec', oemPart: '235/55 R19, 275/45 R20, 275/40 R21, 275/35 R22 — min load index 104, min speed rating H',
rows: [
{ brand: 'Volvo spec', part: 'Factory-size tires (by doorjamb label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Factory-size tires (by doorjamb label)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 mild hybrid book, printed pp.409-410, read first-hand this run: approved sizes <b>235/55 R19 (8x19), 275/45 R20, 275/40 R21, 275/35 R22</b>, minimum load index <b>104</b> and minimum speed rating <b>H</b>; light-load (1-3 persons) pressure <b>240 kPa (35 psi)</b> front and rear, except the 275/45 R20 rear at 220 kPa (32 psi), max load 270 kPa (39 psi). <b>T8 split, stated:</b> the plug-in book (printed p.438) lists the same four sizes but at <b>260 kPa (38 psi)</b> light load and 290 kPa (42 psi) max load — never apply the mild pressure to the plug-in. <b>Changes vs the live 2016-2024 entry:</b> the 235/60 R18 size is gone from the 2025 books, and US-market pressure tables in the live entry (38 psi) match the T8 book, not the mild book — the doorjamb label on the actual car governs. Grey rows.'
},
{
partId: 'spare-tire', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Spare Tire — 2025 Volvo XC90 (Temporary Spare, 60 psi / 420 kPa, Max 80 km/h — T8 Fitment Differs)',
oemBrand: 'Volvo spec', oemPart: 'Temporary spare at 420 kPa (60 psi) — spare size HELD for 2025',
rows: [
{ brand: 'Volvo spec', part: 'Temporary spare (read the sidewall)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Temporary spare (read the sidewall)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 mild hybrid book, read first-hand this run: the tyre pressure table (printed pp.409-410) lists the <b>temporary spare tyre at 420 kPa (60 psi)</b>, and section 13.4.3.1 states the spare is a <b>Temporary Spare type stored in the well under the boot floor, temporary use only, never faster than 80 km/h (50 mph)</b>, one spare fitted at a time. <b>Held:</b> the 2025 books do not print the spare\'s size — the live 2016-2022 entry\'s T125/70 R19 stands on Volvo Support US for the earlier car and is NOT asserted for 2025; read the sidewall. <b>T8 note:</b> US T8 listings show a tire mobility kit instead of a spare on many cars — check what the actual car carries before ordering anything. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Wheel Bolts — 2025 Volvo XC90 (Bolts, Not Lug Nuts; 160 Nm / 118 lb-ft for 2025 — CHANGED from 140 Nm)',
oemBrand: 'Volvo spec', oemPart: 'Wheel bolts — tighten crosswise to 160 Nm (118 lb-ft), threads dry',
rows: [
{ brand: 'Volvo spec', part: 'Volvo wheel bolts', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Volvo wheel bolts', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Volvo XC90 User Manual (mild hybrid book), printed pp.353-354, section 13.4.3, read first-hand this run: the wheels are fastened with <b>wheel bolts</b>; fasten <b>crosswise</b> and <b>tighten to 160 Nm (118 lb-ft)</b>, check with a torque wrench, <b>never use lubricant on the threads</b>, and re-check the fasteners a few days after a wheel change. <b>CHANGE FLAGGED:</b> the live 2016-2024 XC90 wheel entry prints 140 Nm (103 ft-lb) from the earlier books — the 2025 book raises it to 160 Nm, so the old figure must not be carried onto a 2025 car. The OE bolt part number, thread, seat and length are not printed in the 2025 book and stay HELD — order by VIN. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'TPMS — 2025 Volvo XC90 (Indirect ABS-Based System, No Wheel Sensor to Buy)',
oemBrand: 'Volvo spec', oemPart: 'Indirect tire pressure monitoring via ABS wheel speed — no TPMS sensors in the wheels',
rows: [
{ brand: 'Volvo spec', part: 'No sensor — indirect TPMS', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'No sensor — indirect TPMS', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Indirect system — already verified for the XC90 in this catalog (live 2016-2024 entry, XC90 manual and support text: pressure loss is inferred from wheel rotational speed through the ABS and the wheels carry no sensors), and consistent with the 2025 books read this run, whose wheel sections end with <b>check the tyre pressure and store a new reference value in the tyre pressure monitoring system</b> after a wheel change (mild book, printed p.354). <b>Trap:</b> a universal direct sensor listing for this car is not proof the car has sensors — there is nothing in the wheel to replace. Grey rows.'
},
{
partId: 'wiper-blades', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Front Wiper Blades — 2025 Volvo XC90 (24 in Driver / 20 in Passenger, Volvo 31349377 Set)',
oemBrand: 'Volvo (OEM)', oemPart: '31349377 (front set; current number 32341610)',
rows: [
{ brand: 'Volvo (OEM)', part: '31349377 (Front set, 24in + 20in)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31349377 (Front set, 24in + 20in)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front pair <b>24 in driver / 20 in passenger</b>, Volvo set <b>31349377</b> (current number 32341610) — already verified for the XC90 by name in this catalog (live 2016-2024 entry, Trico and Bosch maker data for the XC90 II). The 2025 books confirm the design, read first-hand this run: the driver-side blade is the longer one, the washer nozzles are integrated into the wiper arms, and blades are changed in the wiper service position (mild book sections 9.3 and 13.2.8). Disclosure: the books print no blade lengths or set number, so sizes and number stand on the catalog\'s earlier XC90-by-name verification. <b>Washer-jet warning, unchanged:</b> buy blades made for the XC90\'s washer-arm design, not a universal blade that blocks the jets. Grey rows.'
},
{
partId: 'wiper-blades-rear', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Rear Wiper Blade — 2025 Volvo XC90 — HELD (Book Confirms the Blade, Prints No Size)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly, as in the live catalog:</b> the 2025 books confirm the rear blade exists and is owner-replaceable — mild book section 13.2.9 walks through replacing it, including reconnecting the blade\'s washer hose — but neither 2025 book prints a rear blade length or part number. Published sizes for the earlier car conflict (13 vs 14 in) with no primary source to settle them, and that conflict is not resolved here by guessing: the rear size and number stay HELD. Measure the blade fitted before ordering. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Headlights — 2025 Volvo XC90 (LED Lamp Units, No Replaceable Bulb — Assembly by VIN)',
oemBrand: 'Volvo spec', oemPart: 'LED headlights — no bulb number, lamp unit by VIN (HELD)',
rows: [
{ brand: 'Volvo spec', part: 'LED lamp unit (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'LED lamp unit (by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'LED lamp units with no replaceable bulb — the finding already carried in this catalog\'s live 2016-2024 XC90 headlight entry (later XC90 support text: the car has only LED lamps and a faulty lamp usually means replacing the entire lamp unit; the halogen H11/H9 table in the 2018 book was for cars and markets where halogen was fitted). Disclosure: the 2025 books read this run print no bulb table at all, consistent with LED-only service, so no bulb type is headlined rather than guessed. <b>Trap:</b> an H11 bought for an LED car fits nothing — identify the lamp or decode the VIN. Assembly numbers stay HELD, order by VIN. Grey rows are placeholders only.'
},
{
partId: 'drive-belt', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Drive Belt — 2025 Volvo XC90 — HELD (2025 Books Print No Belt Data)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> neither 2025 book read first-hand this run prints a drive belt part number, length or routing for this car — the new-format books carry no belt section at all. The three powertrains drive their accessories differently (the B6 adds an electric supercharger drive and the T8 is its own layout), so no single belt is asserted across 2025 and no earlier-car belt number is carried forward on resemblance. The slot stays HELD until a Volvo primary source for the 2025 car is read; order by VIN and engine code. Grey rows are placeholders only.'
},
{
partId: 'timing-belt-kit', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Timing Belt Kit — 2025 Volvo XC90 (Volvo Kit 32213096 Verified for the 2.0L Family — 2025 Applicability HELD)',
oemBrand: 'Volvo', oemPart: '32213096 timing belt kit — 2025 applicability HELD, see companion',
rows: [
{ brand: 'Volvo', part: '32213096 timing belt kit', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo', part: '32213096 timing belt kit', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo kit <b>32213096</b> (belt, tensioner, idler, bolts, mounting, crank balancer washer — no water pump, no auxiliary belt) stands on this catalog\'s live 2016-2022 XC90 timing entry, sourced to Volvo TechTips (Volvo Car USA) for the Volvo 2.0L. <b>Held for 2025, stated plainly:</b> that verification was scoped to the T-era 2.0L, the earlier entry itself held B5/B6 applicability, and the 2025 books print no timing data — so this kit is NOT asserted for a 2025 B5, B6 or T8 until a primary source pins it to the B420T / B4204T56 engines. Confirm by VIN and engine code before ordering; if the engine proves to be chain-driven in Volvo\'s data, this slot closes as not applicable. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 Volvo XC90 (Type and Charge on the Bonnet Label — No Table Figure in the Books)',
oemBrand: 'Volvo spec', oemPart: 'Refrigerant type and quantity printed on under-bonnet label — read the car',
rows: [
{ brand: 'Volvo spec', part: 'Refrigerant per bonnet label', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Refrigerant per bonnet label', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BOTH 2025 books take the label route, read first-hand this run: mild hybrid book printed pp.412-413 and plug-in hybrid book printed pp.440-441 — <b>the label with climate system fluid information is on the underside of the bonnet and shows the refrigerant type and refrigerant quantity</b>; neither book tabulates a gram figure. That is the honest 2025 answer: the earlier gasoline table (650 / 900 g) from the live 2016-2022 entry is NOT carried onto the 2025 cars. Pressurised system — trained and certified technicians only, per both books. Compressor oil DID stay tabulated and splits by powertrain — see the A/C compressor oil entry. Grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'A/C Compressor Oil — 2025 Volvo XC90 (SPLIT: B5/B6 ND12 110 ml vs T8 PAG SP-A2 120 ml)',
oemBrand: 'Volvo spec', oemPart: 'Mild: ND12, 110 ml (3.72 US fl oz) — T8: PAG SP-A2, 120 ml (4.06 US fl oz)',
rows: [
{ brand: 'Volvo spec', part: 'ND12 or PAG SP-A2 by powertrain', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'ND12 or PAG SP-A2 by powertrain', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The two 2025 books SPLIT the compressor oil, both read first-hand this run: mild hybrid book printed p.413 — <b>compressor oil volume 110 ml, prescribed grade ND12</b>; plug-in hybrid book printed pp.440-441 — <b>volume 120 ml, prescribed grade PAG SP-A2</b>. <b>Both designs shown on purpose:</b> a generic PAG bottle bought for the plug-in is the wrong oil for a mild car and vice versa — powertrain first, oil second. This matches the split already carried in the live entries (B cars on ND12 from 2023, T8 on 120 ml PAG SP-A2). Grey rows.'
},
{
partId: 'washer-fluid', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Washer Fluid — 2025 Volvo XC90 (pH 6-8; 2025 Books Print 10.2 L — Earlier-Car Figure Differs, Disclosed)',
oemBrand: 'Volvo spec', oemPart: 'Washer fluid pH 6-8 — reservoir 10.2 litres (approx 10.8 US qt) per the 2025 books',
rows: [
{ brand: 'Volvo spec', part: 'Washer fluid pH 6-8', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Washer fluid pH 6-8', price: '—', where: 'eBay', nolisting: true }
],
companion: 'BOTH 2025 books print the same two facts, read first-hand this run (section 13.2.6 in each): <b>use washer fluid with a pH between 6 and 8</b> (dilute concentrate per its packaging with clean pH-neutral water; Volvo recommends frost protection below freezing) and <b>the car can hold 10.2 litres (approx 10.8 US quarts) of washer fluid</b>. <b>Conflict disclosed:</b> this catalog\'s live 2016-2024 washer entry prints 5.5 L with headlight washing / 3.5 L without from Volvo Support for the earlier car, and that entry warned a 10.2 L page belonged to a different car — for 2025 the 10.2 L figure is printed in BOTH genuine XC90 books read this run, so it is headlined here for 2025 only, and the two figures must not be swapped between model years. One reservoir serves windscreen, rear window and headlight washing. Grey rows.'
},
{
partId: 'thermostat', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Thermostat — 2025 Volvo XC90 — HELD (No Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo primary source read this run — neither the 2025 books (which print no thermostat data) nor an XC90-by-name catalog line verified this run — pins a thermostat part number or opening temperature to the 2025 XC90, and the B5/B6 and T8 cooling layouts are not assumed to share one thermostat. No number is headlined rather than guessed; order by VIN and engine code. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Water Pump — 2025 Volvo XC90 — HELD (No Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo primary source read this run pins a water pump part number to the 2025 XC90 — the 2025 books mention the coolant pump only as a fused engine-compartment component, with no part data. The mild and plug-in cars are not assumed to share a pump, and no earlier-car or other-model pump number is carried forward. The slot stays HELD; order by VIN and engine code. Grey rows are placeholders only.'
},
{
partId: 'radiator', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Radiator — 2025 Volvo XC90 — HELD (No Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo primary source read this run pins a radiator part number to the 2025 XC90, and the 2025.5 refresh restyled the front of the car, so an earlier-car radiator must not be assumed to carry over on the strength of the shared platform. No number is headlined rather than guessed; confirm by VIN, and note the T8 carries additional cooling circuits (traction battery and electric drive) whose radiators are separate parts again. Grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Ignition Coils — 2025 Volvo XC90 — HELD (No Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo primary source read this run pins an ignition coil part number to the 2025 XC90 — the books confirm only the layout (one coil per cylinder, four total, as carried in the live plug entry). The B5/B6 and T8 coils are not assumed to be the same part. No number is headlined rather than guessed; order by VIN and engine code, and replace a failed coil with the same part number as the coil removed. Grey rows are placeholders only.'
},
// Batch 975: Volvo XC90 2026 first layer — built 2026-12-13.
{
partId: 'engine-specs', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Volvo XC90 (B5 247 hp / 266 lb-ft; B6 295 hp / 310 lb-ft; T8 455 hp / 523 lb-ft Combined, Verified for 2026 on Volvo Car USA\'s Own Pages)',
oemBrand: 'Volvo spec', oemPart: 'B5 AWD mild hybrid 247 hp / 266 lb-ft — B6 AWD mild hybrid 295 hp / 310 lb-ft — T8 AWD plug-in hybrid 455 hp combined / 523 lb-ft (US ratings)',
rows: [
{ brand: 'Volvo spec', part: 'B5 AWD mild hybrid 247 hp / 266 lb-ft — B6 AWD mild hybrid 295 hp / 310 lb-ft — T8 AWD plug-in hybrid 455 hp combined / 523 lb-ft (US ratings)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'B5 AWD mild hybrid 247 hp / 266 lb-ft — B6 AWD mild hybrid 295 hp / 310 lb-ft — T8 AWD plug-in hybrid 455 hp combined / 523 lb-ft (US ratings)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: Volvo Car USA\'s own XC90 specifications page (read first-hand this run) lists the 2026 car as <b>B5 AWD Gas (mild hybrid) — 247 hp, 266 lb-ft, 0-60 mph 7.3 s</b> and <b>B6 AWD Gas (mild hybrid) — 295 hp, 310 lb-ft, 0-60 mph 6.4 s</b>, and Volvo Car USA\'s own media page for the <b>2026 XC90 plug-in hybrid</b> lists the <b>T8 AWD at 455 horsepower combined, 523 lb-ft of torque, up to 32 miles electric range, 58 MPGe combined, 0-60 mph 5 sec</b>. All three are 2.0-litre four-cylinder powertrains behind the 8-speed Geartronic automatic with AWD. <b>Engine codes not asserted for 2026:</b> the 2026 US sources read this run print no engine code — the 2025 books named B420T11 (B5) and B4204T56 (T8 gasoline engine, 310 hp + 145 hp motor), and those codes stand on the 2025 record only. <b>Trap:</b> Volvo Support\'s 26w46 manual edition prints a B420T16 plug-in variant (250 hp + 177 hp motor) for other markets — that is NOT the US T8 and none of its figures are used here. Grey rows are placeholders only.'
},
{
partId: 'fuel-tank', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Fuel Tank — 2026 Volvo XC90 (18.8 US gal, Verified for 2026 on Volvo Car USA\'s Specifications Page — Tank Number HELD)',
oemBrand: 'Volvo spec', oemPart: '18.8 US gal (approx 71 litres) — tank/pump numbers HELD',
rows: [
{ brand: 'Volvo spec', part: '18.8 US gal (approx 71 litres) — tank/pump numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: '18.8 US gal (approx 71 litres) — tank/pump numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b> on capacity: Volvo Car USA\'s XC90 specifications page (read first-hand this run) prints <b>Fuel Capacity 18.8 gal</b> for the 2026 B5 and B6 — the same approx 71 litres both 2025 books printed for the mild and plug-in cars. <b>Ghost figure fenced out:</b> early plug-in XC90 tables ran a far smaller tank (about 50 L) — do not let that figure back onto a refreshed car. No Volvo tank or pump-module number was verified for 2026, so none is printed — confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'complete-transmission', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Transmission — 2026 Volvo XC90 (8-Speed Geartronic Automatic, AWD, Verified for 2026 on Volvo Car USA\'s Specifications Page)',
oemBrand: 'Volvo spec', oemPart: '8-speed Geartronic automatic, AWD (all powertrains)',
rows: [
{ brand: 'Volvo spec', part: '8-speed Geartronic automatic, AWD (all powertrains)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: '8-speed Geartronic automatic, AWD (all powertrains)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: Volvo Car USA\'s XC90 specifications page (read first-hand this run) lists <b>8-speed Geartronic automatic, AWD</b> in the 2026 car\'s Performance features, across the B5, B6 and T8 powertrains (the T8 drives its rear axle electrically — eAWD — with the same 8-speed gearbox on the gasoline engine). Fluid specification is its own entry — the AW-1 / AW-2 split matters and is not guessed here. Grey rows are placeholders only.'
},
{
partId: 'wheel-rim', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Wheels — 2026 Volvo XC90 (20 / 21 / 22-Inch Alloy Designs Listed for 2026 by Volvo Car USA — Rim Numbers HELD)',
oemBrand: 'Volvo spec', oemPart: '20-in, 21-in and 22-in alloy wheel designs listed for 2026 — rim part numbers HELD',
rows: [
{ brand: 'Volvo spec', part: '20-in, 21-in and 22-in alloy wheel designs listed for 2026 — rim part numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: '20-in, 21-in and 22-in alloy wheel designs listed for 2026 — rim part numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b> on sizes: Volvo Car USA\'s XC90 specifications page (read first-hand this run) lists <b>20-inch, 21-inch and 22-inch alloy wheel designs</b> for the 2026 car. No rim part number, width or offset was printed in the 2026 sources read this run, so none is asserted — match the wheel to the tire size on the car\'s door-jamb label and order by VIN. Tire sizes themselves are carried from the 2025 books — see the tire entry. Grey rows are placeholders only.'
},
{
partId: 'spare-tire', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Spare Tire — 2026 Volvo XC90 (Temporary Spare Wheel Listed for 2026 by Volvo Car USA — Size HELD)',
oemBrand: 'Volvo spec', oemPart: 'Temporary spare wheel listed for 2026 — spare size HELD',
rows: [
{ brand: 'Volvo spec', part: 'Temporary spare wheel listed for 2026 — spare size HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Temporary spare wheel listed for 2026 — spare size HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b> on provision: Volvo Car USA\'s XC90 specifications page (read first-hand this run) lists a <b>Temporary spare wheel</b> among the 2026 car\'s safety equipment. <b>Held:</b> no 2026 source read this run prints the spare\'s size or pressure — the 2025 book printed the temporary spare at 420 kPa (60 psi), max 80 km/h (50 mph), stored in the well under the boot floor, and the earlier car\'s T125/70 R19 size was never asserted for the refreshed car; read the sidewall of the spare fitted. <b>T8 note:</b> US T8 listings have shown a tire mobility kit instead of a spare on many cars — check what the actual car carries before ordering anything. Grey rows are placeholders only.'
},
{
partId: 'engine-oil', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Volvo XC90 (VCC C6SP SAE 0W-20 — B5/B6 6.1 L / T8 5.6 L With Filter, Carried from the Verified 2025 Record)',
oemBrand: 'Volvo spec', oemPart: 'VCC C6SP SAE 0W-20 — B5/B6 approx 6.1 L / T8 approx 5.6 L, incl filter (carried)',
rows: [
{ brand: 'Volvo spec', part: 'VCC C6SP SAE 0W-20 — B5/B6 approx 6.1 L / T8 approx 5.6 L, incl filter (carried)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'VCC C6SP SAE 0W-20 — B5/B6 approx 6.1 L / T8 approx 5.6 L, incl filter (carried)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried — labelled honestly</b>: the grade and volumes stand on this catalog\'s verified 2025 XC90 record (both 2025 books prescribe <b>Castrol Edge Professional V 0W-20 or VCC C6SP SAE 0W-20</b>; mild book <b>approx 6.1 litre incl filter</b>, plug-in book <b>approx 5.6 litre incl filter</b>), and Volvo Support\'s current XC90 oil pages still print the same specification. No 2026-scoped book was read this run, so this is NOT claimed as 2026-verified. <b>Traps:</b> VCC C6SP replaced VCC RBS0-2AE for 2025 — the older spec does not carry forward; and a T8 filled to the B-car 6.1 L is overfilled by half a litre. No oil additives. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Volvo XC90 (Volvo 31372212 / 32140029 Cartridge, Carried from the Verified XC90 Record)',
oemBrand: 'Volvo (OEM)', oemPart: '31372212 / 32140029 (carried)',
rows: [
{ brand: 'Volvo (OEM)', part: '31372212 / 32140029 (carried)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31372212 / 32140029 (carried)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo <b>31372212 / 32140029</b> cartridge element — <b>carried</b>: already verified FOR THE XC90 BY NAME in this catalog (live 2016-2024 oil filter entry, MANN-FILTER HU 8014 z maker data pairing those OE numbers with the XC90 II), and carried through the verified 2025 layer. Disclosure: no 2026-scoped Volvo source read this run prints a filter number, so the number stands on the catalog\'s XC90-by-name verification, not on a 2026 book. Cartridge in the housing on top of the engine. <b>Trap:</b> the first-generation (2003-2014) XC90 filter does not fit this car. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Volvo XC90 (Volvo 31370089, Carried from the Verified XC90 Record)',
oemBrand: 'Volvo (OEM)', oemPart: '31370089 (carried)',
rows: [
{ brand: 'Volvo (OEM)', part: '31370089 (carried)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31370089 (carried)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo <b>31370089</b> panel element — <b>carried</b>: already verified for the XC90 by name in this catalog (live 2016-2024 entry: Volvo US parts catalog lists 31370089 as the air filter insert for the 2016-2025 XC90, MANN C 29 021 against the same OE number), and carried through the verified 2025 layer. Disclosure: no 2026-scoped source read this run prints an element number. <b>Trap:</b> 8638600 is the first-generation XC90 element — it does not fit this car. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Volvo XC90 (Volvo Multi Filter 31407748, Carried from the Verified XC90 Record)',
oemBrand: 'Volvo (OEM)', oemPart: '31407748 (multi / activated carbon, carried)',
rows: [
{ brand: 'Volvo (OEM)', part: '31407748 (multi / activated carbon, carried)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31407748 (multi / activated carbon, carried)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo <b>multi filter 31407748</b> (activated carbon) — <b>carried</b>: already verified for the XC90 by name in this catalog (live 2016-2024 entry, dealer catalog data on XC90 2016+; the standard particle filter for the same housing is 31407747, and dealer sites show 31407748 superseded by 32462532), and carried through the verified 2025 layer. Disclosure: no 2026-scoped source read this run prints a cabin filter number. <b>Trap:</b> cars with Volvo\'s Advanced Air Cleaner use a DIFFERENT filter — the 2025 books describe that air-cleaning system, so order by VIN if the car has it. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Volvo XC90 B5/B6 (Volvo Kit 32290011, Gap 0.7 mm, Carried from the Verified XC90 Record — T8 Plug HELD)',
oemBrand: 'Volvo (OEM)', oemPart: '32290011 (kit of 4; replaces 31673604) — B5/B6 only, carried; T8 plug HELD',
rows: [
{ brand: 'Volvo (OEM)', part: '32290011 (kit of 4; replaces 31673604) — B5/B6 only, carried; T8 plug HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '32290011 (kit of 4; replaces 31673604) — B5/B6 only, carried; T8 plug HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo kit <b>32290011</b> — <b>carried</b>: already verified for the XC90 by name in this catalog (live 2016-2024 plug entry, scoped on its face to T5/T6/B5/B6: the kit replaces 31673604 and 31380014, plugs pre-gapped at <b>0.7 mm</b>, set of 4), and carried through the verified 2025 layer. Disclosure: no 2026-scoped source read this run prints a plug make or number. <b>Held, as before:</b> the T8 plug-in hybrid plug was NOT verified for the T8 in the earlier passes and is not verified here either — do not assume the B-car kit is the T8 plug; confirm the T8 plug by VIN. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Volvo XC90 (Volvo-Approved Ready-Mixed Coolant, 50/50, Carried from the Verified 2025 Record — System Capacity HELD)',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo-approved coolant, ready-mixed (concentrate 31439721, mix 50/50) — capacity HELD (carried spec)',
rows: [
{ brand: 'Volvo (OEM spec)', part: 'Volvo-approved coolant, ready-mixed (concentrate 31439721, mix 50/50) — capacity HELD (carried spec)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM spec)', part: 'Volvo-approved coolant, ready-mixed (concentrate 31439721, mix 50/50) — capacity HELD (carried spec)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b>: the 2025 XC90 User Manual (mild hybrid book, section 13.5.1.1, in this catalog\'s verified 2025 record) states <b>only use coolant approved by Volvo; Volvo recommends ready-mixed coolant; concentrate is mixed half and half with pure water; never refill with water only and do not mix different coolants</b>, with <b>50 percent glycol protecting against frost to approx -35 degrees C</b>. The genuine concentrate number <b>31439721</b> stands on this catalog\'s earlier XC90 verification. <b>Held:</b> the 2025 books print NO total cooling-system capacity and no 2026 book was read this run, so no litre figure is headlined. The T8 traction battery has its OWN coolant container — see the EV system coolant entry. Grey rows are placeholders only.'
},
{
partId: 'ev-system-coolant', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Traction Battery Coolant — 2026 Volvo XC90 T8 Plug-in Hybrid (Separate Container, Workshop Only, Carried from the Verified 2025 Record — Fluid HELD)',
oemBrand: 'Volvo spec', oemPart: 'Separate traction-battery cooling circuit — fluid type and capacity HELD (carried finding)',
rows: [
{ brand: 'Volvo spec', part: 'Separate traction-battery cooling circuit — fluid type and capacity HELD (carried finding)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Separate traction-battery cooling circuit — fluid type and capacity HELD (carried finding)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Carried finding:</b> the 2025 XC90 Plug-in Hybrid User Manual (section 13.6.1, in this catalog\'s verified 2025 record) states <b>there is a separate container in the engine compartment for the traction battery cooling system, and refilling the traction battery cooling fluid should only be done by authorised technicians</b>. <b>Held honestly:</b> the book prints no fluid type or capacity for this circuit, so neither is guessed and it is NOT assumed to be the engine coolant — workshop service only. T8 cars only; the mild cars have no such circuit. Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Volvo XC90 8-Speed Geartronic (SPLIT: B5/B6 AW-2 vs T8 AW-1, Carried from the Verified 2025 Books)',
oemBrand: 'Volvo spec', oemPart: 'B5/B6: AW-2 — T8: AW-1 (identify by powertrain, carried from the verified 2025 books)',
rows: [
{ brand: 'Volvo spec', part: 'B5/B6: AW-2 — T8: AW-1 (identify by powertrain, carried from the verified 2025 books)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'B5/B6: AW-2 — T8: AW-1 (identify by powertrain, carried from the verified 2025 books)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b>: the two 2025 books SPLIT the fluid, both in this catalog\'s verified 2025 record — mild hybrid book: <b>prescribed transmission fluid AW-2</b>; plug-in hybrid book: <b>prescribed transmission fluid AW-1</b>. Both books add that under normal driving conditions the fluid does not need to be changed during the service life of the gearbox, though adverse conditions may require it. No 2026 book was read this run, so the split is labelled carried, not 2026-verified. <b>Both fluids shown on purpose:</b> AW-1 and AW-2 are not interchangeable on a guess — the powertrain on the badge decides. No capacity or bottle number is printed in either book, so both stay held. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Volvo XC90 (Volvo Original / DOT 4 + DOT 5.1 + ISO 4925 Class 6 Combined, Carried from the Verified 2025 Books)',
oemBrand: 'Volvo (OEM spec)', oemPart: 'Volvo Original or equivalent meeting DOT 4, DOT 5.1 and ISO 4925 Class 6 combined (carried)',
rows: [
{ brand: 'Volvo (OEM spec)', part: 'Volvo Original or equivalent meeting DOT 4, DOT 5.1 and ISO 4925 Class 6 combined (carried)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM spec)', part: 'Volvo Original or equivalent meeting DOT 4, DOT 5.1 and ISO 4925 Class 6 combined (carried)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b>: BOTH 2025 books in this catalog\'s verified 2025 record print the same specification — <b>prescribed grade Volvo Original or equivalent brake fluid that fulfils a combination of the DOT 4, 5.1 and ISO 4925 class 6 classifications</b>, with the book recommendation that brake fluid is changed or filled by an authorised Volvo workshop. That is a low-viscosity fluid — plain DOT 4 off the shelf is not automatically the same thing. No 2026 book was read this run, so this is labelled carried. <b>Never DOT 5 silicone</b>, and never mix types. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 Volvo XC90 B5/B6 (Volvo 31445975 Family, 345 mm Discs, Carried from the Verified XC90 Record — T8 366 mm HELD)',
oemBrand: 'Volvo (OEM)', oemPart: '31445975 (family — FMSI D1865, carried)',
rows: [
{ brand: 'Volvo (OEM)', part: '31445975 (family — FMSI D1865, carried)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31445975 (family — FMSI D1865, carried)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo <b>31445975</b> family (pad shape FMSI D1865) — <b>carried</b>: already verified for the XC90 by name in this catalog (live 2016-2024 entry, Brembo catalog data tying those OE numbers to the XC90 II on the 345 mm front disc), and carried through the verified 2025 layer. Disclosure: no 2026-scoped source read this run prints a pad number. <b>Held, as before:</b> the larger 366 mm front brake (T8 territory) takes different pads and no primary number for it was verified in any pass — if the front disc measures about 366 mm, do not order these. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 Volvo XC90 B5/B6 (Volvo 31471265 Family, Carried from the Verified XC90 Record)',
oemBrand: 'Volvo (OEM)', oemPart: '31471265 (family — FMSI D1821, carried)',
rows: [
{ brand: 'Volvo (OEM)', part: '31471265 (family — FMSI D1821, carried)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31471265 (family — FMSI D1821, carried)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo <b>31471265</b> family (pad shape FMSI D1821) — <b>carried</b>: already verified for the XC90 by name in this catalog (live 2016-2024 entry, Brembo catalog data for the XC90 II rear brake), and carried through the verified 2025 layer. Disclosure: no 2026-scoped source read this run prints a pad number. <b>Service note:</b> electric parking brake — put the rear calipers in service mode with a scan tool before pushing pistons back; never force them. The 340 mm rear brake variant stays outside this entry, as in the live entry. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 Volvo XC90 B5/B6 (Volvo 31400569, 345 x 30 mm, Carried from the Verified XC90 Record)',
oemBrand: 'Volvo (OEM)', oemPart: '31400569 (carried)',
rows: [
{ brand: 'Volvo (OEM)', part: '31400569 (carried)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31400569 (carried)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo <b>31400569</b>, the <b>345 x 30 mm</b> vented front disc, minimum thickness 27.5 mm — <b>carried</b>: already verified for the XC90 by name in this catalog (live 2016-2024 entry, ATE disc data tying 31400569 to the XC90 II), and carried through the verified 2025 layer. Disclosure: no 2026-scoped source read this run prints a rotor number; the 2025 book\'s brake section says each disc\'s minimum thickness is engraved on the disc itself — measure before ordering. <b>Scope warning:</b> the 366 mm front disc is a different part and stays held. Priced each — rotors are replaced in pairs. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Volvo XC90 B5/B6 (Volvo 31400779, 320 x 20 mm, Carried from the Verified XC90 Record)',
oemBrand: 'Volvo (OEM)', oemPart: '31400779 (carried)',
rows: [
{ brand: 'Volvo (OEM)', part: '31400779 (carried)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31400779 (carried)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo <b>31400779</b>, the <b>320 x 20 mm</b> vented rear disc, minimum thickness 17.5 mm — <b>carried</b>: already verified for the XC90 by name in this catalog (live 2016-2024 entry, ATE disc data for the XC90 II; later number 31687441), and carried through the verified 2025 layer. Disclosure: no 2026-scoped source read this run prints a rotor number; per the 2025 book\'s brake section the minimum thickness is engraved on the disc itself. <b>Scope warning:</b> the 340 mm rear disc variant is a different part and stays held. Priced each — rotors are replaced in pairs. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Volvo XC90 (Premium 91 AKI or Higher Required US; Book Floor RON 95, Max E10, Carried from the Verified 2025 Record)',
oemBrand: 'Volvo spec', oemPart: 'Premium unleaded 91 AKI or higher (US) — book floor RON 95, ethanol max E10 (carried)',
rows: [
{ brand: 'Volvo spec', part: 'Premium unleaded 91 AKI or higher (US) — book floor RON 95, ethanol max E10 (carried)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Premium unleaded 91 AKI or higher (US) — book floor RON 95, ethanol max E10 (carried)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b>: the 2025 XC90 User Manual (mild hybrid book, in this catalog\'s verified 2025 record) states <b>fuel with an octane rating lower than RON 95 cannot be used</b>, only unleaded petrol, no methanol, and <b>fuel containing up to 10 percent ethanol (E10) is allowed — higher than E10 cannot be used</b>. The US requirement stands on Volvo Support US as carried in this catalog\'s live XC90 fuel entries: <b>Volvo requires premium fuel of 91 AKI or higher for all B5, B6 and T8 engines and recommends AKI 93</b> — RON 95 and 91 AKI are the same floor stated two ways, not a conflict. Volvo Car USA\'s 2026 page confirms gasoline fuel and the 18.8 gal tank but prints no octane figure, so the octane spec is labelled carried. Tank volume is its own entry. Grey rows are placeholders only.'
},
{
partId: 'fuel-filler-cap', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Fuel Filler — 2026 Volvo XC90 (Capless Two-Flap Filler, No Cap to Buy, Carried from the Verified 2025 Books)',
oemBrand: 'Volvo spec', oemPart: 'Capless two-flap filler, no cap to buy — tank approx 71 litres (18.8 US gal) (carried finding)',
rows: [
{ brand: 'Volvo spec', part: 'Capless two-flap filler, no cap to buy — tank approx 71 litres (18.8 US gal) (carried finding)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Capless two-flap filler, no cap to buy — tank approx 71 litres (18.8 US gal) (carried finding)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Carried finding:</b> both 2025 books in this catalog\'s verified 2025 record describe the same filler — the filler pipe has <b>two opening caps the nozzle must pass</b>, a funnel lives in the foam block in the boot for container filling, and there is no screw-on cap to buy or lose. The tank figure itself (18.8 gal) IS verified for 2026 on Volvo Car USA\'s own page — see the fuel tank entry. <b>Flagged against the old car:</b> earlier plug-in XC90 tables ran a far smaller T8 tank (about 50 L) — that figure must not be carried onto a refreshed car. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: '12V Battery — 2026 Volvo XC90 (SPLIT: B5/B6 H7 AGM 80 Ah / 800 A vs T8 H8 AGM 95 Ah / 850 A, Carried from the Verified 2025 Books)',
oemBrand: 'Volvo spec (AGM)', oemPart: 'Mild: H7 AGM 80 Ah, 800 A — T8: H8 AGM 95 Ah, 850 A (carried split)',
rows: [
{ brand: 'Volvo spec (AGM)', part: 'Mild: H7 AGM 80 Ah, 800 A — T8: H8 AGM 95 Ah, 850 A (carried split)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec (AGM)', part: 'Mild: H7 AGM 80 Ah, 800 A — T8: H8 AGM 95 Ah, 850 A (carried split)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b>: the two 2025 books in this catalog\'s verified 2025 record print DIFFERENT battery tables — mild hybrid book: <b>H7 AGM, 12 V, 80 Ah, cold start capacity 800 A, 315 x 175 x 190 mm</b>; plug-in hybrid book: <b>H8 AGM, 12 V, 95 Ah, cold start capacity 850 A, 353 x 175 x 190 mm</b>. No 2026 book was read this run, so the split is labelled carried. <b>Both designs shown on purpose:</b> match the case to the car, and always confirm against the label on the battery fitted. AGM only. The mild cars also carry a small 48 V support battery (AGM, 10 Ah, 170 A, per the 2025 mild book) — a separate part, not this entry. Grey rows are placeholders only.'
},
{
partId: 'hybrid-battery-pack', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Hybrid (Traction) Battery — 2026 Volvo XC90 T8 Plug-in Hybrid (Lithium-Ion, 18.8 kWh Carried from the Verified 2025 Book — Pack Number HELD)',
oemBrand: 'Volvo spec', oemPart: 'Lithium-ion traction battery, total energy 18.8 kWh — pack number HELD (carried capacity)',
rows: [
{ brand: 'Volvo spec', part: 'Lithium-ion traction battery, total energy 18.8 kWh — pack number HELD (carried capacity)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Lithium-ion traction battery, total energy 18.8 kWh — pack number HELD (carried capacity)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b> on capacity: the 2025 XC90 Plug-in Hybrid User Manual (in this catalog\'s verified 2025 record) prints <b>traction battery — type lithium-ion, total energy 18.8 kWh</b>; the same section notes the traction battery powers electric propulsion and starts the engine, is a high-voltage component for authorised technicians only, and long-term parking is recommended at a 25-50 percent battery level. For 2026, Volvo Car USA\'s own media page confirms the T8 with <b>up to 32 miles of EPA electric range and 58 MPGe combined</b> but prints no kWh figure, so the capacity is labelled carried. The book prints no pack part number, so the number stays HELD, order by VIN. Dealer-level service only. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Volvo XC90 (CR2032 3 V, Carried from the Verified 2025 Books — Key Tag Battery Not Replaceable)',
oemBrand: 'Volvo spec', oemPart: 'CR2032 3 V — buttonless Key Tag has no replaceable battery (carried)',
rows: [
{ brand: 'Volvo spec', part: 'CR2032 3 V — buttonless Key Tag has no replaceable battery (carried)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'CR2032 3 V — buttonless Key Tag has no replaceable battery (carried)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b>: the 2025 XC90 books (section 6.1.4 in each, in this catalog\'s verified 2025 record) state <b>you can replace the battery yourself — the key requires a flat 3 V CR2032 disc battery</b>, confirming the cell already verified for the XC90 in this catalog\'s live 2016-2024 key entry (CR2032, positive side up). No 2026 book was read this run, so this is labelled carried. <b>Trap, unchanged:</b> the slim buttonless Key Tag battery cannot be replaced — Volvo\'s procedure is a new key, so do not pry a Key Tag open looking for a coin cell. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Tires — 2026 Volvo XC90 (235/55R19, 275/45R20, 275/40R21, 275/35R22 — Mild 35 psi / T8 38 psi Light Load, Carried from the Verified 2025 Books)',
oemBrand: 'Volvo spec', oemPart: '235/55 R19, 275/45 R20, 275/40 R21, 275/35 R22 — min load index 104, min speed rating H (carried)',
rows: [
{ brand: 'Volvo spec', part: '235/55 R19, 275/45 R20, 275/40 R21, 275/35 R22 — min load index 104, min speed rating H (carried)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: '235/55 R19, 275/45 R20, 275/40 R21, 275/35 R22 — min load index 104, min speed rating H (carried)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b>: the 2025 mild hybrid book (in this catalog\'s verified 2025 record) lists approved sizes <b>235/55 R19 (8x19), 275/45 R20, 275/40 R21, 275/35 R22</b>, minimum load index <b>104</b> and minimum speed rating <b>H</b>; light-load (1-3 persons) pressure <b>240 kPa (35 psi)</b> front and rear, except the 275/45 R20 rear at 220 kPa (32 psi), max load 270 kPa (39 psi). <b>T8 split, stated:</b> the plug-in book lists the same four sizes but at <b>260 kPa (38 psi)</b> light load and 290 kPa (42 psi) max load — never apply the mild pressure to the plug-in. Volvo Car USA\'s 2026 page lists 20/21/22-in wheels but prints no tire sizes, so sizes and pressures are labelled carried. <b>Fenced out:</b> the pre-refresh 235/60 R18 size is gone from the refreshed car\'s books and is not carried onto 2026. Grey rows are placeholders only.'
},
{
partId: 'lug-nuts', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Wheel Bolts — 2026 Volvo XC90 (Bolts, Not Lug Nuts; 160 Nm / 118 lb-ft, Carried from the Verified 2025 Book — CHANGED from 140 Nm)',
oemBrand: 'Volvo spec', oemPart: 'Wheel bolts — tighten crosswise to 160 Nm (118 lb-ft), threads dry (carried; CHANGED from 140 Nm)',
rows: [
{ brand: 'Volvo spec', part: 'Wheel bolts — tighten crosswise to 160 Nm (118 lb-ft), threads dry (carried; CHANGED from 140 Nm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Wheel bolts — tighten crosswise to 160 Nm (118 lb-ft), threads dry (carried; CHANGED from 140 Nm)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b>: the 2025 XC90 User Manual (mild hybrid book, section 13.4.3, in this catalog\'s verified 2025 record) states the wheels are fastened with <b>wheel bolts</b>; fasten <b>crosswise</b> and <b>tighten to 160 Nm (118 lb-ft)</b>, check with a torque wrench, <b>never use lubricant on the threads</b>, and re-check the fasteners a few days after a wheel change. No 2026 book was read this run, so the figure is labelled carried. <b>CHANGE FLAGGED:</b> the live 2016-2024 XC90 wheel entry prints 140 Nm (103 lb-ft) from the earlier books — the refreshed car\'s book raises it to 160 Nm, so the old figure must not be carried onto a 2026 car. The OE bolt part number, thread, seat and length are not printed in the 2025 book and stay HELD — order by VIN. Grey rows are placeholders only.'
},
{
partId: 'tpms-sensor', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'TPMS — 2026 Volvo XC90 (Indirect ABS-Based System, No Wheel Sensor to Buy, Carried from the Verified XC90 Record)',
oemBrand: 'Volvo spec', oemPart: 'Indirect tire pressure monitoring via ABS wheel speed — no TPMS sensors in the wheels (carried)',
rows: [
{ brand: 'Volvo spec', part: 'Indirect tire pressure monitoring via ABS wheel speed — no TPMS sensors in the wheels (carried)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Indirect tire pressure monitoring via ABS wheel speed — no TPMS sensors in the wheels (carried)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b>: indirect system — already verified for the XC90 in this catalog (live 2016-2024 entry, XC90 manual and support text: pressure loss is inferred from wheel rotational speed through the ABS and the wheels carry no sensors), and consistent with the 2025 books, whose wheel sections end with <b>check the tyre pressure and store a new reference value in the tyre pressure monitoring system</b> after a wheel change. No 2026 book was read this run, so this is labelled carried. <b>Trap:</b> a universal direct sensor listing for this car is not proof the car has sensors — there is nothing in the wheel to replace. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Front Wiper Blades — 2026 Volvo XC90 (24 in Driver / 20 in Passenger, Volvo 31349377 Set, Carried from the Verified XC90 Record)',
oemBrand: 'Volvo (OEM)', oemPart: '31349377 (front set; current number 32341610, carried)',
rows: [
{ brand: 'Volvo (OEM)', part: '31349377 (front set; current number 32341610, carried)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31349377 (front set; current number 32341610, carried)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front pair <b>24 in driver / 20 in passenger</b>, Volvo set <b>31349377</b> (current number 32341610) — <b>carried</b>: already verified for the XC90 by name in this catalog (live 2016-2024 entry, Trico and Bosch maker data for the XC90 II), and carried through the verified 2025 layer, whose books confirm the design (driver-side blade longer, washer nozzles integrated into the wiper arms, blades changed in the wiper service position). Volvo Car USA\'s 2026 page likewise lists <b>wiper blades with integrated washers</b> among the car\'s features, but prints no lengths or set number, so sizes and number are labelled carried. <b>Washer-jet warning, unchanged:</b> buy blades made for the XC90\'s washer-arm design, not generic refills. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Headlights — 2026 Volvo XC90 (LED Lamp Units, No Replaceable Bulb — Assembly by VIN, Carried Finding)',
oemBrand: 'Volvo spec', oemPart: 'LED headlights — no bulb number, lamp unit by VIN (HELD) (carried finding)',
rows: [
{ brand: 'Volvo spec', part: 'LED headlights — no bulb number, lamp unit by VIN (HELD) (carried finding)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'LED headlights — no bulb number, lamp unit by VIN (HELD) (carried finding)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Carried finding:</b> LED lamp units with no replaceable bulb — the finding already carried in this catalog\'s live XC90 headlight entries (later XC90 support text: the car has only LED lamps and a faulty lamp usually means replacing the entire lamp unit; the halogen H11/H9 table in the 2018 book was for cars and markets where halogen was fitted). The refreshed car\'s revised Thor\'s Hammer headlights are LED units. <b>Trap:</b> an H11 bought for an LED car fits nothing — identify the lamp or decode the VIN. Assembly numbers stay HELD, order by VIN. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 Volvo XC90 (Type and Charge on the Bonnet Label — No Table Figure, Carried from the Verified 2025 Books)',
oemBrand: 'Volvo spec', oemPart: 'Refrigerant type and quantity printed on under-bonnet label — read the car (carried route)',
rows: [
{ brand: 'Volvo spec', part: 'Refrigerant type and quantity printed on under-bonnet label — read the car (carried route)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Refrigerant type and quantity printed on under-bonnet label — read the car (carried route)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b>: BOTH 2025 books in this catalog\'s verified 2025 record take the label route — <b>the label with climate system fluid information is on the underside of the bonnet and shows the refrigerant type and refrigerant quantity</b>; neither book tabulates a gram figure. No 2026 book was read this run, so the label route is labelled carried. The earlier gasoline table (650 / 900 g) from the live 2016-2022 entry is NOT carried onto the refreshed cars. Pressurised system — trained and certified technicians only, per both books. Compressor oil DID stay tabulated and splits by powertrain — see the A/C compressor oil entry. Grey rows are placeholders only.'
},
{
partId: 'ac-compressor-oil', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'A/C Compressor Oil — 2026 Volvo XC90 (SPLIT: B5/B6 ND12 110 ml vs T8 PAG SP-A2 120 ml, Carried from the Verified 2025 Books)',
oemBrand: 'Volvo spec', oemPart: 'Mild: ND12, 110 ml (3.72 US fl oz) — T8: PAG SP-A2, 120 ml (4.06 US fl oz) (carried split)',
rows: [
{ brand: 'Volvo spec', part: 'Mild: ND12, 110 ml (3.72 US fl oz) — T8: PAG SP-A2, 120 ml (4.06 US fl oz) (carried split)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Mild: ND12, 110 ml (3.72 US fl oz) — T8: PAG SP-A2, 120 ml (4.06 US fl oz) (carried split)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b>: the two 2025 books in this catalog\'s verified 2025 record SPLIT the compressor oil — mild hybrid book: <b>compressor oil volume 110 ml, prescribed grade ND12</b>; plug-in hybrid book: <b>volume 120 ml, prescribed grade PAG SP-A2</b>. No 2026 book was read this run, so the split is labelled carried. <b>Both designs shown on purpose:</b> a generic PAG bottle bought for the plug-in is the wrong oil for a mild car and vice versa — powertrain first, oil second. Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Washer Fluid — 2026 Volvo XC90 (pH 6-8; 2025 Books Print 10.2 L — Earlier-Car Figure Differs, Disclosed; Carried)',
oemBrand: 'Volvo spec', oemPart: 'Washer fluid pH 6-8 — reservoir 10.2 litres (approx 10.8 US qt) per the 2025 books (carried)',
rows: [
{ brand: 'Volvo spec', part: 'Washer fluid pH 6-8 — reservoir 10.2 litres (approx 10.8 US qt) per the 2025 books (carried)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Washer fluid pH 6-8 — reservoir 10.2 litres (approx 10.8 US qt) per the 2025 books (carried)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b>: BOTH 2025 books in this catalog\'s verified 2025 record print the same two facts (section 13.2.6 in each): <b>use washer fluid with a pH between 6 and 8</b> (dilute concentrate per its packaging with clean pH-neutral water; Volvo recommends frost protection below freezing) and <b>the car can hold 10.2 litres (approx 10.8 US quarts) of washer fluid</b>. No 2026 book was read this run, so both facts are labelled carried. <b>Conflict disclosed:</b> this catalog\'s live 2016-2024 washer entry prints 5.5 L with headlight washing / 3.5 L without from Volvo Support for the earlier car — for the refreshed car the 10.2 L figure is printed in BOTH genuine 2025 XC90 books, so it is the figure carried here, for the refreshed car only. Grey rows are placeholders only.'
},
{
partId: 'drive-belt', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Drive Belt — 2026 Volvo XC90 — HELD (No 2026 Primary Source Prints Belt Data)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo primary source read this run prints a drive belt part number, length or routing for the 2026 car, and the 2025 books in this catalog\'s record carry no belt section at all. The three powertrains drive their accessories differently (the B6 adds an electric supercharger drive and the T8 is its own layout), so no single belt is asserted across 2026 and no earlier-car belt number is carried forward on resemblance. The slot stays HELD until a Volvo primary source for the 2026 car is read; order by VIN and engine code. Grey rows are placeholders only.'
},
{
partId: 'timing-belt-kit', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Timing Belt Kit — 2026 Volvo XC90 (Volvo Kit 32213096 Verified for the 2.0L Family — 2026 Applicability HELD)',
oemBrand: 'Volvo', oemPart: '32213096 timing belt kit — 2026 applicability HELD, see companion',
rows: [
{ brand: 'Volvo', part: '32213096 timing belt kit — 2026 applicability HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo', part: '32213096 timing belt kit — 2026 applicability HELD, see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Volvo kit <b>32213096</b> (belt, tensioner, idler, bolts, mounting, crank balancer washer — no water pump, no auxiliary belt) stands on this catalog\'s live 2016-2022 XC90 timing entry, sourced to Volvo TechTips (Volvo Car USA) for the Volvo 2.0L. <b>Held for 2026, stated plainly:</b> that verification was scoped to the T-era 2.0L, the earlier entry itself held B5/B6 applicability, and no 2026 source read this run pins the kit to the refreshed car\'s engines — so this kit is NOT asserted for a 2026 B5, B6 or T8 until a primary source pins it. Confirm by VIN and engine code before ordering; if the engine proves to be chain-driven in Volvo\'s data, this slot closes as not applicable. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Thermostat — 2026 Volvo XC90 — HELD (No Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo primary source read this run — neither the 2025 books (which print no thermostat data) nor a 2026 source — pins a thermostat part number or opening temperature to the XC90, and the B5/B6 and T8 cooling layouts are not assumed to share one thermostat. No number is headlined rather than guessed; order by VIN and engine code. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Water Pump — 2026 Volvo XC90 — HELD (No Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo primary source read this run pins a water pump part number to the 2026 XC90 — the 2025 books mention the coolant pump only as a fused engine-compartment component, with no part data. The mild and plug-in cars are not assumed to share a pump, and no earlier-car or other-model pump number is carried forward. The slot stays HELD; order by VIN and engine code. Grey rows are placeholders only.'
},
{
partId: 'radiator', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Radiator — 2026 Volvo XC90 — HELD (No Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo primary source read this run pins a radiator part number to the 2026 XC90, and the 2025.5 refresh restyled the front of the car, so an earlier-car radiator must not be assumed to carry over on the strength of the shared platform. No number is headlined rather than guessed; confirm by VIN, and note the T8 carries additional cooling circuits (traction battery and electric drive) whose radiators are separate parts again. Grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Ignition Coils — 2026 Volvo XC90 — HELD (No Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo primary source read this run pins an ignition coil part number to the 2026 XC90 — the books confirm only the layout (one coil per cylinder, four total, as carried in the live plug entry). The B5/B6 and T8 coils are not assumed to be the same part. No number is headlined rather than guessed; order by VIN and engine code, and replace a failed coil with the same part number as the coil removed. Grey rows are placeholders only.'
},
{
partId: 'transfer-case-fluid', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'AWD Angle Gear (Bevel Gear) Fluid — 2026 Volvo XC90 AWD — HELD (No Primary Source Prints an Angle-Gear Fluid)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> neither 2025 book in this catalog\'s record prints an angle-gear (bevel gear) fluid type, grade or capacity for the AWD driveline — the fluid sections cover engine oil, gearbox fluid, brake fluid and climate only — and no 2026 source read this run adds one. No fluid is headlined rather than borrowed from an older XC90 book or a retailer chart. The AWD coupling and bevel gear are real service items on this car, so the slot is kept and the fluid stays HELD until a Volvo primary source for the refreshed car is read; order and fill by VIN through a Volvo workshop in the meantime. Grey rows are placeholders only.'
},
{
partId: 'rear-differential-fluid', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Rear Differential / AWD Coupling Fluid — 2026 Volvo XC90 AWD — HELD (No Primary Source Prints a Rear-Drive Fluid)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> neither 2025 book in this catalog\'s record prints a rear differential or AWD coupling (Haldex-type) fluid type, grade or capacity, and no 2026 source read this run adds one. On the T8 the rear axle is the electric ERAD motor drive, a different unit again — one more reason no single rear-drive fluid is asserted for 2026. No fluid is headlined rather than guessed; the slot is kept HELD until a Volvo primary source for the refreshed car is read, and service goes by VIN through a Volvo workshop. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades-rear', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Rear Wiper Blade — 2026 Volvo XC90 — HELD (Books Confirm the Blade, Print No Size)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly, as in the live catalog:</b> the 2025 books confirm the rear blade exists and is owner-replaceable — the mild book walks through replacing it, including reconnecting the blade\'s washer hose — but neither book prints a rear blade length or part number, and no 2026 source read this run adds one. Published sizes for the earlier car conflict (13 vs 14 in) with no primary source to settle them, and that conflict is not resolved here by guessing: the rear size and number stay HELD. Measure the blade fitted before ordering. Grey rows are placeholders only.'
},
{
partId: 'power-steering-fluid', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Power Steering Fluid — 2026 Volvo XC90 — HELD (No 2026 Source Read States the Steering System Fluid)',
oemBrand: 'Volvo spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Volvo primary source read this run states a power steering fluid — or confirms the steering hardware — for the 2026 XC90. The XC90 line has used electric power steering with no owner-serviceable fluid reservoir, but that finding stands on the earlier cars\' record and is NOT asserted for 2026 here; Volvo Car USA\'s 2026 page lists only \'Adaptive power steering\' among features. The slot stays HELD until a Volvo primary source for the 2026 car is read. Grey rows are placeholders only.'
},
// Batch 2635: Volvo XC90 2026 engine/transmission assemblies (340-tree reopen, 41 part types) - 2026-12-29
{
partId: 'engine-assembly', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 Volvo XC90',
oemBrand: 'Volvo (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Volvo (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Volvo source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2631-2635). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV takes the 2.0L turbocharged I4 GAS in B5 mild-hybrid or B6 mild-hybrid form, or the T8 GAS plug-in hybrid version of the same engine family - the T8 assembly and its hybrid hardware do NOT interchange with the B5/B6 assemblies. There is no diesel XC90 for the US in 2026. Order by the VIN engine code, badge (B5/B6/T8) and trim; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Volvo', model: 'XC90', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 Volvo XC90',
oemBrand: 'Volvo (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Volvo (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Volvo source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2631-2635). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: an 8-speed automatic only, AWD only - the T8 plug-in hybrid unit differs from the B5/B6 unit and they do NOT interchange. Order by the unit actually fitted and powertrain; TCM programming and adaptation relearn with capable Volvo tooling after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2661: Volvo XC90 2025 engine/transmission assemblies (340-tree reopen, 37 part types) - 2026-12-29
{
partId: 'engine-assembly', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 Volvo XC90',
oemBrand: 'Volvo (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Volvo (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Volvo source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2657-2661). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This SUV takes the 2.0L turbo I4 GAS mild-hybrid (B5/B6) or the 2.0L turbo I4 GAS plug-in hybrid (T8) for 2025 depending on trim - the assemblies do NOT interchange, and there is no diesel US XC90 on this generation; the 2026 pick carries its own separate assembly entries. Order by the VIN engine code and trim; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Volvo', model: 'XC90', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 Volvo XC90',
oemBrand: 'Volvo (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Volvo (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Volvo source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2657-2661). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: an 8-speed automatic only, AWD - units differ by B5/B6 vs T8 and they do NOT interchange. Order by the unit actually fitted and drivetrain; TCM programming and adaptation relearn with capable Volvo tooling after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 3051: engine/transmission assemblies (340-tree reopen) - 2027-01-02
{
partId: 'engine-assembly', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Engine Assembly (Complete / Long Block) \u2014 2016-2024 Volvo XC90',
oemBrand: 'Volvo (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Volvo (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Volvo source read in this build (2027-01-02 engine/transmission assembly stocking, batches 3047-3051). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. The in-scope XC90 engines in this catalog\'s verified entries (T5, T6, B5, B6) share the cartridge filter 31372212 / 32140029 and the plug kit 32290011 (kit of 4, replacing 31673604) - but the engines themselves, their forced induction and their hybrid assistance differ by badge and do NOT interchange on a shared filter and plugs. Trap: the 2003-2014 first-generation XC90 takes a different filter and is a different vehicle family. Order by the VIN and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 3051: engine/transmission assemblies (340-tree reopen) - 2027-01-02
{
partId: 'transmission-assembly', make: 'Volvo', model: 'XC90', y0: 2016, y1: 2024,
title: 'Transmission Assembly (Complete) \u2014 2016-2024 Volvo XC90',
oemBrand: 'Volvo (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Volvo (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Volvo source read in this build (2027-01-02 engine/transmission assembly stocking, batches 3047-3051). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission types split by gearbox code and do NOT interchange on fluid or unit: the TG-81SC 8-speed automatic takes AW-1, while the AWF8G45 / AWF8G55 take AW-2, and Volvo advises checking the variant if unsure; a Volvo specification sheet identifies the T5/T6 automatic as AW TG-81SC and the T8 as TG-81SD. The exact US year the code changed was not primary-verified in this catalog, so it is not printed. Order by VIN and gearbox code; TCM programming / adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,10268,10269,10270,10271,10272,10273,10274,10275,10276,10277,10278,10279,10280,10281,10282,10283,10284,10285,10286,10287,10288,10289,15363,15364,15365,15366,15367,15368,15369,15370,15371,15372,15373,15374,15375,15376,15377,15378,15379,15380,15381,15382,15383,15384,15385,15386,15387,15388,15389,15390,15391,15392,15393,15394,15395,15396,15397,15398,15399,21451,21452,21453,21454,21455,21456,21457,21458,21459,21460,21461,21462,21463,21464,21465,21466,21467,21468,21469,21470,21471,21472,21473,21474,21475,21476,21477,21478,21479,21480,21481,21482,21483,21484,21485,21486,21487,21488,21489,21490,21491,54149,54150,54199,54200,54979,54980]);
