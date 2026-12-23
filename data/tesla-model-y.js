RPF_REGISTER("tesla|model y", [
{
partId: 'cabin-air-filter', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Cabin Air Filter (pair) — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM)', oemPart: '1107681-00-A (pair; -00-B / -00-C revisions)',
rows: [
{ brand: 'MANN-FILTER', part: 'FP 25 015 (set of 2)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MANN-FILTER', part: 'FP 25 015 (set of 2)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CF12774', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1107681-00-A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The in-cabin filter is a PAIR — two stacked elements (Tesla <b>1107681-00-A</b>, revisions -00-B/-00-C) in the passenger-footwell HVAC module; ordering one filter is half a job. MANN/FRAM cross data names the Model Y AND Model 3 together against this number (MANN FP 25 015 / CUK 25015/1-2, FRAM CF12774, WIX WP10016). Replace every 2 years per Tesla\'s DIY guide. <b>Warning:</b> orange high-voltage cables sit on the filter cover — Tesla\'s own procedure carries an injury warning. <b>Highland note:</b> a distinct 2024 filter number is hinted in maker data but was NOT verified from a Tesla source — check the number on the old filters. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'HEPA + Carbon Filter Set — 2020–2024 Tesla Model Y (factory HEPA cars only)',
oemBrand: 'Tesla (OEM)', oemPart: '1658375-00-A (HEPA) + 1658376-00-A (carbon); Tesla Shop kit 1896189-00-A',
rows: [
{ brand: 'Tesla (OEM)', part: '1896189-00-A (HEPA + carbon kit)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1896189-00-A (HEPA + carbon kit)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Febi', part: '182566', price: '—', where: 'eBay', nolisting: true }
],
companion: 'For Model Ys WITH the factory HEPA / Bioweapon Defense Mode housing ONLY (factory-fit from ~2021; retrofit kits exist for earlier cars): the under-frunk set is HEPA <b>1658375-00-A/-B</b> plus carbon pre-filter <b>1658376-00-A</b>; Tesla Shop sells the service kit <b>1896189-00-A</b> (2x HEPA + 2x carbon, 3-year interval). This is a DIFFERENT service from the in-cabin pair — neither replaces the other. <b>Model 3 has NO factory HEPA system</b> — do not order this for a Model 3. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Wiper Blades — 2020–2024 Tesla Model Y (26″ / 20″ — OEM number held)',
oemBrand: 'Tesla spec', oemPart: '26 in driver / 20 in passenger (blade number held)',
rows: [
{ brand: 'Tesla spec', part: '26 in (driver)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: '20 in (passenger)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — driver blade <b>26 in / 650 mm</b>, passenger <b>20 in / 500 mm</b> per Tesla\'s Model Y service documentation. <b>Trap:</b> the passenger side DIFFERS from the Model 3 (19 in) — a \'Model 3/Y wiper set\' sold as one pairing is wrong for one of the two cars. <b>Held:</b> the Tesla blade part number (not verified from a Tesla catalog page this pass). Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2021,
title: '12V Battery (lead-acid cars) — 2020–2021 Tesla Model Y',
oemBrand: 'Tesla (OEM)', oemPart: '1129182-00-B (AtlasBX 85B24LS, 45 Ah)',
rows: [
{ brand: 'Tesla (OEM)', part: '1129182-00-B (85B24LS, 45 Ah)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1129182-00-B (85B24LS, 45 Ah)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'For LEAD-ACID cars only (built through ~2021): Tesla <b>1129182-00-B</b> — an AtlasBX (Hankook) <b>85B24LS</b>, 12V, 45 Ah flooded battery (Clarios/Varta supplied the same spec as the alternate factory source). Tesla\'s Service Manual names both suppliers and warns: swapping AtlasBX for Clarios (or back) requires software 2023.32+ AND a configuration update. <b>Trap:</b> cars built from ~late 2021 take a completely different LITHIUM low-voltage battery (separate entry) — a 12V lead-acid battery will not work in them. Check Controls > Software > Additional Vehicle Information before ordering. A later lead-acid number (1585792-00-B) appears in supplier listings only — held, not published. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2022, y1: 2024,
title: 'Low-Voltage Battery (lithium cars) — 2022–2024 Tesla Model Y (spec — OEM number held)',
oemBrand: 'Tesla spec', oemPart: 'Lithium-ion 15.5-16V, 6.9 Ah (part number held)',
rows: [
{ brand: 'Tesla spec', part: 'Lithium LV battery (16V)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Lithium LV battery (16V)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — cars built from ~late 2021 use a proprietary LITHIUM-ION low-voltage battery: <b>15.5–16V, 6.9 Ah</b> per Tesla\'s manuals (some 2024 HW4 cars: 14.4V / 12 Ah LFP — an LFP car can take the NMC unit, not the reverse). It is NOT interchangeable with the 12V lead-acid battery, and Tesla publishes no owner DIY procedure for it — Tesla says attempt LV battery recovery (Toolbox) before replacing. <b>Held:</b> the lithium unit\'s Tesla part number — no Tesla source retrieved this pass publishes it, and the lead-acid number 1129182-00-B must NOT be used for it (one secondary source mislabels it — rejected). Grey rows.'
},
{
partId: 'brake-fluid', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Brake Fluid — 2020–2024 Tesla Model Y (DOT 4)',
oemBrand: 'Tesla (OEM)', oemPart: '1012041-10-C',
rows: [
{ brand: 'Tesla (OEM)', part: '1012041-10-C', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1012041-10-C', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla <b>1012041-10-C</b> — DOT 4, BASF Hydraulan 404, the APPROVED fluid in Tesla\'s Service Manual Fluids table. <b>The cap lies by omission:</b> the filler cap is marked \'DOT 3\' — Tesla\'s manual says that is only the MINIMUM requirement. Never DOT 5 (silicone). About 750 mL–1 L for a flush (approximate). No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Coolant — 2020–2024 Tesla Model Y (G-48)',
oemBrand: 'Tesla (OEM)', oemPart: '1029320-00-A',
rows: [
{ brand: 'Tesla (OEM)', part: '1029320-00-A (G-48, 1 gal)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1029320-00-A (G-48, 1 gal)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Valvoline Zerex', part: 'G48 (861583 concentrate)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Battery/drive coolant <b>1029320-00-A</b> — <b>G-48</b> ethylene-glycol HOAT, blue, 50/50 premix (\'do not add water\'; concentration must stay 50–60%). Valvoline\'s Zerex G48 states it meets Tesla\'s spec (its concentrate 861583 must be mixed 50/50 — the premix jug is a different SKU). <b>Warnings:</b> Tesla\'s manual says do NOT remove the filler cap or top up — low coolant means contact Tesla; this is a spec entry, not a top-up invitation. Texas-built Model Ys from Oct 2024 use ORANGE HTF-LS instead — never mix the two. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Key Fob Battery — 2020–2024 Tesla Model Y (CR2032)',
oemBrand: 'Tesla spec', oemPart: 'CR2032 3V',
rows: [
{ brand: 'Tesla spec', part: 'CR2032 3V', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'CR2032 3V', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The accessory key fob takes ONE <b>CR2032 3V</b> cell, \'+\' side up — Tesla Shop\'s Model 3/Y Key Fob page and both Owner\'s Manuals verify it for both models by name. Battery life ~1 year. <b>Traps:</b> Model X fob = CR2354, 2021+ Model S fob = CR2330 — do not import other Teslas\' cells. (Most cars use key cards + phone key; the fob is an accessory.) No verified specific listing yet — grey rows.'
},
// Batch 265: Tesla Model Y 2020-25 depth (20) — built 2026-12-07.
{
partId: 'front-brake-pads', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Front Brake Pads (Base brakes) — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM)', oemPart: '8008240-00-A (revisions -00-B / -00-C)',
rows: [
{ brand: 'Brembo', part: 'P 09 028', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 09 028', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '8008240-00-A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front BASE-caliper pad kit <b>8008240-00-A / -00-B / -00-C</b> — an EPC-derived Model Y parts listing pairs this kit with the Model Y\'s 1188611 front rotors and double-piston calipers, a Tesla OE index names 8008240-00-C \'Brake Pad Kit, Service, Front Caliper, Base\' for Model 3 AND Model Y, and Brembo\'s cross data (P 09 028) lists the 800824000A/B/C family. Pad thickness new 10 mm, service limit 2.15 mm (US AWD/RWD) per Tesla\'s manual. <b>Trap:</b> the Performance/Sport front kit is a different part — its Model Y number was NOT verified this pass and is held, not guessed; the Model 3\'s 8008242 family must not be assumed to fit. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Rear Brake Pads (Base brakes) — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM)', oemPart: '8008244-00-B',
rows: [
{ brand: 'Tesla (OEM)', part: '8008244-00-B', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '8008244-00-B', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Rear BASE pad kit <b>8008244-00-B</b> — specialist brake data (Winmax/Paragon fitment) names the 2020+ Model Y Long Range AWD (non-Performance, grey rear calipers) as the replacement application for exactly this Tesla number. Pad thickness new 9 mm, service limit ~2 mm per Tesla\'s manual; the parking brake is integrated into the rear caliper — put the car in service mode before winding the pistons back. <b>Trap:</b> Performance cars take the Sport rear kit (next entry). No maker cross was verified to standard this pass — OEM rows only. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Rear Brake Pads (Sport / Performance brakes) — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM)', oemPart: '8008246-00-C (also -00-A / -00-D)',
rows: [
{ brand: 'Brembo', part: 'P 09 030', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: 'P 09 030', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '8008246-00-C', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Rear SPORT pad kit family <b>8008246-00-A / -00-C / -00-D</b> — Brembo\'s cross data for its <b>P 09 030</b> rear set lists that Tesla family with Model 3 AND Model Y fitment, and independent cross lists (SWAG rear-axle set) carry the same numbers for both cars. Performance rear rotors are thicker (22 mm new with Brembo calipers vs 20 mm base) — confirm which rear caliper (Brembo vs Mando) the car has before ordering. <b>Base cars take 8008244-00-B, not this kit.</b> No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Front Brake Rotors — 2020–2024 Tesla Model Y (355 mm)',
oemBrand: 'Tesla (OEM)', oemPart: '1188611-00-A',
rows: [
{ brand: 'Tesla (OEM)', part: '1188611-00-A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1188611-00-A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front rotor <b>1188611-00-A</b> — reported from Tesla\'s own EPC direct-order programme (the Model Y rotor Tesla sells to owners under this number) and an EPC-derived Model Y parts listing. Size <b>355 × 25 mm</b>, service limit 23 mm, per Tesla\'s Service Manual brake table — Performance cars use the SAME 355 mm diameter. <b>Trap:</b> the Model 3 base front rotor (1044611-00-D) is 320 mm and does NOT fit a Model Y, even though the cars share pad kits. Priced each — replaced in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Rear Brake Rotors — 2020–2024 Tesla Model Y (335 mm — OEM number held)',
oemBrand: 'Tesla spec', oemPart: '335 mm rear rotor (part number held — conflicting leads)',
rows: [
{ brand: 'Tesla spec', part: '335 mm rear rotor', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: '335 mm rear rotor', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — rear rotor <b>335 mm</b> diameter per Tesla\'s Service Manual: base/Mando cars <b>20 mm</b> thick new, service limit 18 mm; Performance Brembo-caliper cars <b>22 mm</b> new, limit 20 mm. <b>Held:</b> the Tesla rotor number — an EPC-derived listing gives 1188631-00 while an upgrade maker calls the shared Model 3 number 1044631-00-D the Model Y AWD rear replacement; the two leads conflict, so NO number is published until a Tesla source settles it. Measure thickness AND check the number on the old rotor before ordering. Priced each — replaced in pairs. Grey rows.'
},
{
partId: 'reduction-gear-fluid', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Drive Unit Gearbox Fluid — 2020–2024 Tesla Model Y (KAF1 / ATF-9 / EDF2 by year)',
oemBrand: 'Tesla (OEM)', oemPart: 'KAF1 1646886-02-A (2024+) — earlier cars ATF-9 1135241-00-A / EDF2 1616951-00-A',
rows: [
{ brand: 'Tesla (OEM)', part: '1646886-02-A (KAF1)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1646886-02-A (KAF1)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'From Tesla\'s Model Y Service Manual Fluids table: 3DU drive units <b>up to MY2023</b> take <b>ATF-9 (1135241-00-A)</b> or <b>EDF2 (1616951-00-A)</b>; <b>MY2024+ 3DU</b> takes <b>KAF1 (1646886-02-A / -04-A)</b>; 4DU takes KAF1 (V1.2) 1646886-02-B / -04-B. Tesla directs service to transition everything to KAF1 — it is fully backwards compatible and incidental mixing with the older fluids is permitted, but <b>never mix SK 212-B, ATF-9 and EDF2 with each other</b>. Refill capacities: front 3DU <b>1,300 mL</b>, rear 3DU <b>2,100 mL</b>, rear 4DU <b>2,300 mL</b>. Tesla publishes no owner service interval for this fluid. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Drive Unit Oil Filter — 2020–2024 Tesla Model Y (gearbox filter, front/rear drive units)',
oemBrand: 'Tesla (OEM)', oemPart: '1095038-00-B',
rows: [
{ brand: 'Tesla (OEM)', part: '1095038-00-B', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1095038-00-B', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Model Y has NO engine oil filter — this is the DRIVE UNIT gearbox oil filter <b>1095038-00-B</b>, named in Tesla\'s own Service Manual procedure for the front drive unit (torque table lists the oil filter as a REPLACE item under this number; the rear 3DU procedure uses the same filter socket). Changed with a gearbox fluid service, not on an engine-oil schedule. Coat the new filter\'s O-ring with fresh KAF1 fluid; Tesla\'s torque is 3 Nm + 135 degrees. No verified specific listing yet — grey rows.'
},
{
partId: 'control-arm', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Front Upper Control Arm — 2020–2024 Tesla Model Y (LH / RH — pick your side)',
oemBrand: 'Tesla (OEM)', oemPart: '1044321-00-J (LH) — pick your side below',
rows: [
{ brand: 'MEYLE-HD', part: '70-16 050 0009/HD (LH)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MEYLE-HD', part: '70-16 050 0009/HD (LH)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1044321-00-J (LH)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which side do you need? (front upper control arm)',
helpText: 'The front upper arms are handed. LH (driver side on US cars) is 1044321-00-J; RH is 1044326-00-J. Revisions -00-E through -00-J exist — match the number stamped on your old arm where possible. MEYLE\'s fitment is for the pre-Juniper Model Y (2020–2024) only.',
options: [
{ label: 'Left (LH)', useEntry: true },
{ label: 'Right (RH)', oemBrand: 'Tesla (OEM)', oemPart: '1044326-00-J (RH)',
rows: [
{ brand: 'MEYLE-HD', part: '70-16 050 0010/HD (RH)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MEYLE-HD', part: '70-16 050 0010/HD (RH)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1044326-00-J (RH)', price: '—', where: 'eBay', nolisting: true }
],
note: 'The RH arm: <b>1044326-00-J</b>, MEYLE-HD 70-16 050 0010/HD, per MEYLE\'s Model Y cross data.' }
]
},
companion: 'Front upper control arms <b>1044321-00-J (LH) / 1044326-00-J (RH)</b> — MEYLE\'s own Model Y 2020–2024 kit data crosses its HD arms to these Tesla numbers, and a Tesla service invoice for a 2020 Model Y shows both numbers fitted. This is the famous squeak/creak arm: water enters the ball-joint seal (Tesla SB-20-31-006 covers resealing or replacement). <b>Does NOT fit the 2025+ Juniper</b> — MEYLE excludes it and no Juniper number was verified. Alignment check after replacement. No verified specific listing yet — grey rows.'
},
{
partId: 'control-arm', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Front Lower Lateral Link — 2020–2024 Tesla Model Y (1188341-00-C, both sides)',
oemBrand: 'Tesla (OEM)', oemPart: '1188341-00-C',
rows: [
{ brand: 'Tesla (OEM)', part: '1188341-00-C', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1188341-00-C', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front lower LATERAL link <b>1188341-00-C</b> — the same part serves LH and RH (two per car); MEYLE\'s Model Y kit data names this as the Model Y OE reference for its front lower front-position arm, and a Tesla OE index lists it as \'front lower lateral link assembly — Model Y (2020–2024)\'. <b>Trap:</b> the Model 3\'s lateral link is 1044341-00-D/-E — a different part; do not carry it across. This link is safety-critical (it locates the knuckle under braking) — replace on any bend, torn bush or play, and align afterwards. No verified specific listing yet — grey rows.'
},
{
partId: 'control-arm', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Front Lower Compliance Link — 2020–2024 Tesla Model Y (LH / RH — pick your side)',
oemBrand: 'Tesla (OEM)', oemPart: '1044354-00-A (LH) — pick your side below',
rows: [
{ brand: 'MEYLE-HD', part: '70-16 050 0007/HD (LH)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MEYLE-HD', part: '70-16 050 0007/HD (LH)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1044354-00-A (LH)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which side do you need? (front lower compliance link)',
helpText: 'The compliance (rear-position lower) links are handed: LH 1044354-00-A, RH 1044359-00-A. Tesla records a tuned bush rate (0.975 kN/mm) in this part\'s name — a link quoted without the correct OE number is not confirmed to be the same part.',
options: [
{ label: 'Left (LH)', useEntry: true },
{ label: 'Right (RH)', oemBrand: 'Tesla (OEM)', oemPart: '1044359-00-A (RH)',
rows: [
{ brand: 'MEYLE-HD', part: '70-16 050 0006/HD (RH)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MEYLE-HD', part: '70-16 050 0006/HD (RH)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1044359-00-A (RH)', price: '—', where: 'eBay', nolisting: true }
],
note: 'The RH compliance link: <b>1044359-00-A</b>, MEYLE-HD 70-16 050 0006/HD, per MEYLE\'s Model Y cross data.' }
]
},
companion: 'Front lower compliance links <b>1044354-00-A (LH) / 1044359-00-A (RH)</b> — MEYLE\'s Model Y 2020–2024 kit data crosses its HD links to these Tesla numbers; a Tesla OE index confirms both for Model 3 and Model Y with the 0.975 kN/mm rate in the part name. Worn compliance-link bushes are a common Model Y clunk / vague-steering cause. Alignment after replacement. <b>Pre-Juniper only.</b> No verified specific listing yet — grey rows.'
},
{
partId: 'sway-bar-link', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Front Sway Bar Links — 2020–2024 Tesla Model Y (LH / RH — pick your side)',
oemBrand: 'Tesla (OEM)', oemPart: '1188391-00-B (LH) — pick your side below',
rows: [
{ brand: 'MEYLE-HD', part: '70-16 060 0008/HD (LH)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MEYLE-HD', part: '70-16 060 0008/HD (LH)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1188391-00-B (LH)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which side do you need? (front sway bar link)',
helpText: 'Front stabilizer links are handed on the Model Y: LH 1188391-00-B, RH 1188396-00-B per MEYLE\'s Model Y kit data. An earlier Tesla number (1044391-00-D LH) appears in OE indexes for Model 3/Model Y — match the number on your old link before ordering.',
options: [
{ label: 'Left (LH)', useEntry: true },
{ label: 'Right (RH)', oemBrand: 'Tesla (OEM)', oemPart: '1188396-00-B (RH)',
rows: [
{ brand: 'MEYLE-HD', part: '70-16 060 0009/HD (RH)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MEYLE-HD', part: '70-16 060 0009/HD (RH)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1188396-00-B (RH)', price: '—', where: 'eBay', nolisting: true }
],
note: 'The RH front link: <b>1188396-00-B</b>, MEYLE-HD 70-16 060 0009/HD, per MEYLE\'s Model Y cross data.' }
]
},
companion: 'Front stabilizer links <b>1188391-00-B (LH) / 1188396-00-B (RH)</b> from MEYLE\'s Model Y 2020–2024 kit cross data. <b>Conflict disclosed:</b> a Tesla OE index lists the earlier 1044391-00-D / 1044396-00-A pair for Model 3 and Model Y — Tesla revised these links, so the number on the car decides. A rattling link is annoying, not dangerous — but replace in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'control-arm', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Rear Toe Link — 2020–2024 Tesla Model Y (1044431-00-G, both sides)',
oemBrand: 'Tesla (OEM)', oemPart: '1044431-00-G',
rows: [
{ brand: 'MEYLE', part: '70-16 035 0004', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MEYLE', part: '70-16 035 0004', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1044431-00-G', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Rear toe link <b>1044431-00-G</b> — the same link serves LH and RH (two per car); MEYLE\'s Model Y 24-piece kit data crosses its 70-16 035 0004 to this Tesla number for the 2020–2024 Model Y. This link sets rear toe — ANY replacement needs a rear alignment afterwards, and a bent or worn one shows up as rapid inner rear tyre wear. <b>Trap:</b> the -00-H revision is listed for the Model 3 only in OE index data — order the -00-G for a Model Y. No verified specific listing yet — grey rows.'
},
{
partId: 'control-arm', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Rear Lower Fore Link — 2020–2024 Tesla Model Y (1044441-00-F, both sides)',
oemBrand: 'Tesla (OEM)', oemPart: '1044441-00-F',
rows: [
{ brand: 'MEYLE', part: '70-16 035 0003', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MEYLE', part: '70-16 035 0003', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1044441-00-F', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Rear lower FORE link <b>1044441-00-F</b> — same part LH and RH (two per car); MEYLE\'s Model Y kit data crosses its 70-16 035 0003 to this Tesla number for the 2020–2024 car. <b>Do not confuse</b> with the rear lower AFT link (1044451-00-F) — fore and aft links are different parts in the Model Y\'s five-link rear suspension. Alignment after replacement. No verified specific listing yet — grey rows.'
},
{
partId: 'sway-bar-link', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Rear Sway Bar Links — 2020–2024 Tesla Model Y (LH / RH — pick your side)',
oemBrand: 'Tesla (OEM)', oemPart: '1044491-00-F (LH) — pick your side below',
rows: [
{ brand: 'MEYLE-HD', part: '70-16 060 0010/HD (LH)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MEYLE-HD', part: '70-16 060 0010/HD (LH)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1044491-00-F (LH)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which side do you need? (rear sway bar link)',
helpText: 'Rear stabilizer links are handed: LH 1044491-00-F, RH 1044496-00-F, per MEYLE\'s Model Y kit data.',
options: [
{ label: 'Left (LH)', useEntry: true },
{ label: 'Right (RH)', oemBrand: 'Tesla (OEM)', oemPart: '1044496-00-F (RH)',
rows: [
{ brand: 'MEYLE-HD', part: '70-16 060 0011/HD (RH)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MEYLE-HD', part: '70-16 060 0011/HD (RH)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1044496-00-F (RH)', price: '—', where: 'eBay', nolisting: true }
],
note: 'The RH rear link: <b>1044496-00-F</b>, MEYLE-HD 70-16 060 0011/HD, per MEYLE\'s Model Y cross data.' }
]
},
companion: 'Rear stabilizer links <b>1044491-00-F (LH) / 1044496-00-F (RH)</b> from MEYLE\'s Model Y 2020–2024 kit cross data. Replace in pairs; a worn rear link knocks over low-speed bumps. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2025,
title: 'Tires — 2020–2025 Tesla Model Y (factory sizes by wheel — pick your wheel size)',
oemBrand: 'Tesla spec', oemPart: '255/45R19 104 XL (19 in) — pick your wheel size below',
rows: [
{ brand: 'Tesla spec', part: '255/45R19 104 XL', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: '255/45R19 104 XL', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'What wheel size is fitted? (factory tire size)',
helpText: 'Factory sizes from Tesla\'s Model Y Owner\'s Manual. Every factory fitment is XL (extra load) — a standard-load tire in the right size is still the wrong tire for this car\'s weight. Check pressures on the driver door-pillar Tire Information label, not the tire sidewall maximum.',
options: [
{ label: '19 in wheels', useEntry: true },
{ label: '20 in wheels', oemBrand: 'Tesla spec', oemPart: '255/40R20 101 XL or 104 XL',
rows: [
{ brand: 'Tesla spec', part: '255/40R20 XL', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: '255/40R20 XL', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 20-inch car: <b>255/40R20</b>, minimum load index 101 XL (104 XL also listed), speed index H minimum, front and rear.' },
{ label: '21 in Performance (staggered)', oemBrand: 'Tesla spec', oemPart: '255/35R21 front / 275/35R21 rear',
rows: [
{ brand: 'Tesla spec', part: '255/35R21 98 XL (front)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: '275/35R21 103 XL (rear)', price: '—', where: 'eBay', nolisting: true }
],
note: 'The Performance car is STAGGERED: <b>255/35R21</b> front (98 XL, W speed minimum) and <b>275/35R21</b> rear (103 XL, W) — front and rear tires are NOT interchangeable and cannot be rotated front-to-back.' }
]
},
companion: 'Spec entry — factory tire sizes from Tesla\'s Model Y Owner\'s Manual: 19 in = <b>255/45R19 104 XL</b>, 20 in = <b>255/40R20 XL</b>, 21 in Performance = staggered 255/35R21 front / 275/35R21 rear, all XL extra-load with H (W on Performance) minimum speed index. Rotate square fitments every 6,250 miles per Tesla. Lug nut torque 175 Nm (129 lb-ft), 21 mm socket. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Lug Nuts — 2020–2024 Tesla Model Y (M14×1.5 — torque 175 Nm)',
oemBrand: 'Tesla (OEM)', oemPart: '1027002-00-B (M14x1.5)',
rows: [
{ brand: 'Tesla (OEM)', part: '1027002-00-B', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1027002-00-B', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Lug nut <b>1027002-00-B</b>, thread <b>M14×1.5</b> — from a Tesla OE reference index (specialist index data, not a Tesla catalog page — flagged honestly). The fitment-critical specs ARE Tesla-published: torque <b>175 Nm (129 lb-ft)</b>, 21 mm socket, from the Model Y Owner\'s Manual. Five per wheel, twenty per car. Re-torque after 25–50 miles on a refitted wheel. No verified specific listing yet — grey rows.'
},
{
partId: 'tpms-sensor', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2021, y1: 2024,
title: 'TPMS Sensor (Bluetooth / BLE) — 2021–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM)', oemPart: '1490701-01-B (BLE, 2.4 GHz)',
rows: [
{ brand: 'Schrader', part: '3309B (BLE)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Schrader', part: '3309B (BLE)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1490701-01-B', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cars built from ~October 2020 use a BLUETOOTH (BLE, 2.4 GHz) TPMS sensor <b>1490701-01-B</b> (valve colour variants -01-A silver / -01-B black family; Schrader\'s own OE-replacement data lists OE numbers 1490701-00-C / 1490701-01-B for its 3309B and names the Model Y from 2021). BLE sensors pair automatically after fitting and driving — no programming tool. <b>Trap:</b> the earliest 2020 cars use the older 433 MHz system — a BLE sensor will never pair with one; check the number on the old sensor. No verified specific listing yet — grey rows.'
},
{
partId: 'wheel-hub-assembly', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'Front Wheel Hub Assembly (Dual Motor / AWD) — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM)', oemPart: '1044121-00-E',
rows: [
{ brand: 'Tesla (OEM)', part: '1044121-00-E', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1044121-00-E', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front driven hub assembly <b>1044121-00-E</b> — shown on an actual Tesla service invoice for a 2020 Model Y Dual Motor (\'HUB ASSY, DRIVEN 1044121-00-E\', LH and RH both fitted). Tesla\'s Service Manual torque for the front hub bolts is 85 Nm. Same hub LH and RH. <b>Scope:</b> verified for the AWD front axle; the RWD front hub procedure exists separately in Tesla\'s manual and its number was not verified this pass — check by VIN on a RWD car. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2020, y1: 2024,
title: 'A/C Refrigerant — 2020–2024 Tesla Model Y (R1234yf or R134a by market — 1,020 g)',
oemBrand: 'Tesla (OEM)', oemPart: '2006643-00-A (R1234yf) / 1012403-00-B (R134a)',
rows: [
{ brand: 'Tesla (OEM)', part: '2006643-00-A (R1234yf)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '2006643-00-A (R1234yf)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Tesla\'s Model Y Service Manual Fluids table: the A/C system is filled with <b>R134a or R1234yf depending on sales region</b> (Tesla refrigerant numbers <b>1012403-00-B</b> R134a / <b>2006643-00-A</b> R1234yf); full charge <b>1,020 g</b> (1,000–1,040 g), A/C oil 256 g. Compressor oil depends on compressor make — Sanden: RB100EV; Denso: ND-11 — and the two oils must not be mixed. <b>Read the under-hood label for YOUR car\'s refrigerant before buying anything</b> — the two refrigerants are not interchangeable, and a secondary source quoting 630 g conflicts with Tesla\'s own table, which governs. Professional recovery/recharge equipment only. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Wiper Blades — 2025 Tesla Model Y (Juniper — 26″ / 20″, NEW connector)',
oemBrand: 'Tesla spec', oemPart: '26 in driver / 20 in passenger (2025+ connector; blade number held)',
rows: [
{ brand: 'Tesla spec', part: '26 in (driver, 2025+)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: '20 in (passenger, 2025+)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Tesla\'s Model Y DIY guide gives the SAME lengths for the refreshed car (driver <b>26 in / 650 mm</b>, passenger <b>20 in / 500 mm</b>) BUT shows a different locking tab for cars built from approximately <b>February 2025</b>, and Tesla Shop sells the 2025+ Model Y blade as a SEPARATE part from the 2020–2024 blade. <b>Trap:</b> same size, different clip — a pre-2025 blade set will not lock onto a Juniper arm. Check the build month on the door-jamb label. <b>Held:</b> the Tesla blade part number (not published on a Tesla catalog page retrieved this pass). Grey rows.'
},
// Batch 968: Tesla Model Y 2026 first layer — built 2026-12-13.
{
partId: 'cabin-air-filter', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Cabin Air Filter (pair) — 2026 Tesla Model Y (OE 1107681-00-A — Carried from 2020–2024 Verification, Juniper Caution)',
oemBrand: 'Tesla (OEM)', oemPart: '1107681-00-A (pair; -00-B / -00-C revisions)',
rows: [
{ brand: 'Tesla (OEM)', part: '1107681-00-A (pair; -00-B / -00-C revisions)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1107681-00-A (pair; -00-B / -00-C revisions)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The in-cabin filter is a PAIR — two stacked elements (Tesla <b>1107681-00-A</b>, revisions -00-B/-00-C) in the passenger-footwell HVAC module; ordering one filter is half a job. Number <b>carried</b> from the verified 2020–2024 Model Y layer (MANN FP 25 015 / FRAM CF12774 cross data names Model 3 AND Model Y). Tesla\'s own Model Y Do It Yourself guide, read first-hand this run, still prescribes <b>cabin air filter replacement every 2 years</b> and the two-filter footwell procedure for the current car. <b>Juniper caution:</b> the refreshed car\'s HVAC trim changed — read the number on the filters removed before ordering; a distinct refreshed-car filter number was hinted in maker data for the sedan sibling but never verified from a Tesla source. <b>Warning:</b> orange high-voltage cables sit on the filter cover — Tesla\'s own procedure carries an injury warning. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'HEPA + Carbon Filter Set — 2026 Tesla Model Y (factory HEPA cars only — Carried)',
oemBrand: 'Tesla (OEM)', oemPart: '1658375-00-A (HEPA) + 1658376-00-A (carbon); Tesla Shop kit 1896189-00-A',
rows: [
{ brand: 'Tesla (OEM)', part: '1658375-00-A (HEPA) + 1658376-00-A (carbon); Tesla Shop kit 1896189-00-A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1658375-00-A (HEPA) + 1658376-00-A (carbon); Tesla Shop kit 1896189-00-A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'For Model Ys WITH the factory HEPA / Bioweapon Defense Mode housing ONLY: the under-frunk set is HEPA <b>1658375-00-A/-B</b> plus carbon pre-filter <b>1658376-00-A</b>; Tesla Shop service kit <b>1896189-00-A</b> (2x HEPA + 2x carbon). Numbers <b>carried</b> from the verified 2020–2024 layer. Tesla\'s current DIY guide, read first-hand this run, still lists <b>HEPA (x2) and carbon (x2) replacement every 3 years</b>. This is a DIFFERENT service from the in-cabin pair — neither replaces the other. <b>Juniper caution:</b> the base 2026 Model Y Standard trim deletes features — confirm the HEPA housing is actually fitted before ordering; if the car has no HEPA housing, this set has nowhere to go. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'wiper-blades', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Wiper Blades — 2026 Tesla Model Y (Juniper — 26 in / 20 in, NEW connector — Carried Sizes)',
oemBrand: 'Tesla spec', oemPart: '26 in driver / 20 in passenger (2025+ Juniper connector; blade number held)',
rows: [
{ brand: 'Tesla spec', part: '26 in driver / 20 in passenger (2025+ Juniper connector; blade number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: '26 in driver / 20 in passenger (2025+ Juniper connector; blade number held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — Tesla\'s Model Y DIY guidance gives driver <b>26 in / 650 mm</b>, passenger <b>20 in / 500 mm</b>, and Tesla\'s current DIY guide (read first-hand this run) prescribes <b>wiper blade replacement every year</b>. The 2025 Juniper layer of this catalog verified the trap that governs 2026: cars built from approximately <b>February 2025</b> use a <b>different locking tab / connector</b>, and Tesla Shop sells the 2025+ blade as a SEPARATE part from the 2020–2024 blade — same lengths, different clip, so a pre-refresh set will not lock onto a 2026 arm. <b>Trap:</b> the Model 3 passenger blade is 19 in — a combined Model 3/Y set is wrong for one of the two cars. <b>Held:</b> the Tesla blade part number (never published on a Tesla catalog page read for this car). Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Low-Voltage Battery (lithium cars) — 2026 Tesla Model Y (Spec Carried — OEM Number Held)',
oemBrand: 'Tesla spec', oemPart: 'Low-voltage battery — lithium-ion 15.5-16V, 6.9 Ah (spec carried from 2022–2024 verification; part number HELD)',
rows: [
{ brand: 'Tesla spec', part: 'Low-voltage battery — lithium-ion 15.5-16V, 6.9 Ah (spec carried from 2022–2024 verification; part number HELD)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Low-voltage battery — lithium-ion 15.5-16V, 6.9 Ah (spec carried from 2022–2024 verification; part number HELD)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The small low-voltage battery — NOT the high-voltage drive battery. <b>Carried spec</b> from the verified 2022–2024 Model Y layer: a <b>lithium-ion 15.5–16V, 6.9 Ah</b> unit; Tesla\'s current DIY guide (read first-hand this run) carries a low-voltage battery replacement procedure and notes some cars are owner-replaceable. The Tesla part number stays HELD — it was never verified from a Tesla catalog page in any year. <b>Traps:</b> the lead-acid 1129182-00-B (AtlasBX 45 Ah) belongs to 2020–2021 cars only — a 2026 car is lithium; never fit a 12V lead-acid battery or a conventional charger routine to the 16V lithium system. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Tesla Model Y (DOT 4 — OE 1012041-10-C Carried)',
oemBrand: 'Tesla (OEM)', oemPart: '1012041-10-C',
rows: [
{ brand: 'Tesla (OEM)', part: '1012041-10-C', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1012041-10-C', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Tesla bottle <b>1012041-10-C</b>, DOT 4 — number and spec <b>carried</b> from the verified 2020–2024 Model Y layer. Tesla\'s current DIY guide, read first-hand this run: <b>brake fluid health check every 4 years (replace if necessary)</b>, and <b>do NOT top up brake fluid</b> — levels are checked by Tesla or a professional shop. Heavy brake use (towing, mountain descents, performance driving, hot/humid climates) may need more frequent checks. Never DOT 5 silicone. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Coolant — 2026 Tesla Model Y (G-48 — OE 1029320-00-A Carried, HTF-LS Trap)',
oemBrand: 'Tesla (OEM)', oemPart: '1029320-00-A',
rows: [
{ brand: 'Tesla (OEM)', part: '1029320-00-A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1029320-00-A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Battery/drive coolant <b>1029320-00-A</b> — <b>G-48</b> ethylene-glycol HOAT, blue, 50/50 premix (do not add water; concentration must stay 50–60%), <b>carried</b> from the verified 2020–2024 layer. Tesla\'s current DIY guide, read first-hand this run: battery coolant <b>does not need replacement for the life of the vehicle under most circumstances</b>, and damage from opening the coolant reservoir is excluded from warranty — low coolant means contact Tesla; this is a spec entry, not a top-up invitation. <b>Traps carried:</b> Texas-built Model Ys from Oct 2024 use ORANGE HTF-LS instead — never mix the two; whether a given 2026 car is G-48 or HTF-LS is decided by the reservoir label / build plant, so the colour in YOUR car governs. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Tesla Model Y (CR2032 — Carried)',
oemBrand: 'Tesla spec', oemPart: 'CR2032 3V',
rows: [
{ brand: 'Tesla spec', part: 'CR2032 3V', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'CR2032 3V', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cell <b>carried</b> from the verified 2020–2024 layer: the optional Tesla key fob takes a <b>CR2032</b> 3V lithium cell. Most Model Y access is by phone key or key card, which have no battery to change — this entry is for the accessory fob only. No reprogramming is needed after a cell swap. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Brake Pads (Base brakes) — 2026 Tesla Model Y (OE 8008240-00-A Family — Carried from 2020–2024 Verification)',
oemBrand: 'Tesla (OEM)', oemPart: '8008240-00-A (revisions -00-B / -00-C)',
rows: [
{ brand: 'Tesla (OEM)', part: '8008240-00-A (revisions -00-B / -00-C)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '8008240-00-A (revisions -00-B / -00-C)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front BASE-caliper pad kit <b>8008240-00-A / -00-B / -00-C</b> — <b>carried</b> from the verified 2020–2024 layer (EPC-derived Model Y listing, Tesla OE index naming 8008240-00-C for Model 3 AND Model Y, Brembo P 09 028 cross data). Pad thickness new 10 mm, service limit 2.15 mm per Tesla\'s manual for the earlier car. Tesla\'s current DIY guide notes regenerative braking means pads are used less than on a gas car, and recommends periodically applying the mechanical brakes to dry pads and rotors. <b>Juniper caution:</b> no Tesla source read this run pins a pad number to the 2026 car specifically — carried, never 2026-verified; match the number on the old pads. <b>Trap:</b> the Performance/Sport front kit is a different part (held — see the Sport entry); the Model 3\'s 8008242 family must not be assumed to fit. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Brake Pads (Sport / Performance brakes) — 2026 Tesla Model Y — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Front brake pads, Sport / Performance (set, by VIN) — number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Front brake pads, Sport / Performance (set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Front brake pads, Sport / Performance (set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the earlier Model Y layer verified the Base front kit (8008240 family) but the Performance/Sport front kit number for the Model Y was NOT verified in any year, and no 2026 Performance pad number was verified this run — so none is printed. Performance cars run larger front rotors (see the rotor entry) and a different caliper — never order the Base kit for a Performance car on diameter resemblance. Confirm by VIN and by the number on the old pads. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Brake Pads (Base brakes) — 2026 Tesla Model Y (OE 8008244-00-B — Carried from 2020–2024 Verification)',
oemBrand: 'Tesla (OEM)', oemPart: '8008244-00-B',
rows: [
{ brand: 'Tesla (OEM)', part: '8008244-00-B', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '8008244-00-B', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Rear BASE pad kit <b>8008244-00-B</b> — <b>carried</b> from the verified 2020–2024 layer (specialist brake data names the 2020+ Model Y Long Range AWD, non-Performance, for exactly this number). Pad thickness new 9 mm, service limit ~2 mm per Tesla\'s manual for the earlier car; the parking brake is integrated into the rear caliper — put the car in service mode before winding the pistons back. <b>Juniper caution:</b> carried, not 2026-verified — match the old pads. <b>Trap:</b> Performance cars take the Sport rear kit (next entry), not this one. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Brake Pads (Sport / Performance brakes) — 2026 Tesla Model Y (OE 8008246 Family — Carried from 2020–2024 Verification)',
oemBrand: 'Tesla (OEM)', oemPart: '8008246-00-C (also -00-A / -00-D)',
rows: [
{ brand: 'Tesla (OEM)', part: '8008246-00-C (also -00-A / -00-D)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '8008246-00-C (also -00-A / -00-D)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Rear SPORT pad kit family <b>8008246-00-A / -00-C / -00-D</b> — <b>carried</b> from the verified 2020–2024 layer (Brembo P 09 030 cross data lists that family with Model 3 AND Model Y fitment). Performance rear rotors are thicker (22 mm new with Brembo calipers vs 20 mm base) — confirm which rear caliper (Brembo vs Mando) the car has before ordering. <b>Base cars take 8008244-00-B, not this kit.</b> Carried, not 2026-verified. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 Tesla Model Y (355 mm — OE 1188611-00-A Carried)',
oemBrand: 'Tesla (OEM)', oemPart: '1188611-00-A',
rows: [
{ brand: 'Tesla (OEM)', part: '1188611-00-A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1188611-00-A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front rotor <b>1188611-00-A</b>, <b>355 x 25 mm</b>, service limit 23 mm — <b>carried</b> from the verified 2020–2024 layer (Tesla EPC direct-order programme number; Tesla Service Manual brake table; Performance cars use the SAME 355 mm diameter on the earlier car). <b>Juniper caution:</b> carried, not 2026-verified — measure the rotor coming off. <b>Trap:</b> the Model 3 base front rotor (1044611-00-D) is 320 mm and does NOT fit a Model Y. Priced each — replaced in pairs. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Tesla Model Y (335 mm — OEM Number HELD, Carried Spec)',
oemBrand: 'Tesla spec', oemPart: '335 mm rear rotor (part number held — conflicting leads)',
rows: [
{ brand: 'Tesla spec', part: '335 mm rear rotor (part number held — conflicting leads)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: '335 mm rear rotor (part number held — conflicting leads)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly, spec carried:</b> rear rotor <b>335 mm</b> diameter per Tesla\'s Service Manual for the earlier car: base/Mando cars <b>20 mm</b> thick new, service limit 18 mm; Performance Brembo-caliper cars <b>22 mm</b> new, limit 20 mm. The Tesla rotor NUMBER stays held — the earlier layer found conflicting leads (an EPC-derived 1188631-00 vs an upgrade maker\'s shared Model 3 number 1044631-00-D) and no Tesla source read this run settles it for 2026 either. Measure thickness AND check the number on the old rotor before ordering. Priced each — replaced in pairs. Grey rows are placeholders only.'
},
{
partId: 'reduction-gear-fluid', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Drive Unit Gearbox Fluid — 2026 Tesla Model Y (KAF1 — Carried from 2024+ Verification)',
oemBrand: 'Tesla (OEM)', oemPart: 'KAF1 1646886-02-A (2024+) — earlier cars ATF-9 1135241-00-A / EDF2 1616951-00-A',
rows: [
{ brand: 'Tesla (OEM)', part: 'KAF1 1646886-02-A (2024+) — earlier cars ATF-9 1135241-00-A / EDF2 1616951-00-A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'KAF1 1646886-02-A (2024+) — earlier cars ATF-9 1135241-00-A / EDF2 1616951-00-A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'From Tesla\'s Model Y Service Manual Fluids table, <b>carried</b> from the verified layer: MY2024+ 3DU drive units take <b>KAF1 (1646886-02-A / -04-A)</b>; 4DU takes KAF1 (V1.2) 1646886-02-B / -04-B. Tesla directs service to transition everything to KAF1 — fully backwards compatible, incidental mixing with the older fluids permitted, but <b>never mix SK 212-B, ATF-9 and EDF2 with each other</b>. Refill capacities (earlier car): front 3DU <b>1,300 mL</b>, rear 3DU <b>2,100 mL</b>, rear 4DU <b>2,300 mL</b>. A 2026 car is a KAF1 car on this record — but no 2026-pinned fluids table was read this run, so the entry is labelled carried. Tesla publishes no owner service interval for this fluid. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'control-arm', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Upper Control Arm — 2026 Tesla Model Y (Juniper) — HELD (Pre-Refresh Numbers Do NOT Carry)',
oemBrand: 'Tesla (OEM)', oemPart: 'Front upper control arm (each, by side/VIN) — Juniper number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Front upper control arm (each, by side/VIN) — Juniper number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Front upper control arm (each, by side/VIN) — Juniper number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly — the Juniper trap in full:</b> the pre-refresh arms 1044321-00-J (LH) / 1044326-00-J (RH) are verified for 2020–2024 ONLY; the earlier layer\'s maker data (MEYLE) states they do <b>NOT fit the 2025+ Juniper</b>, and the 2026 car\'s retuned suspension is widely reported. No Juniper upper-arm number was verified from a Tesla source this run, so NO number is printed — printing the pre-refresh number here would sell a part the maker says does not fit. Confirm by VIN in Tesla EPC data and match the number stamped on the old arm. Grey rows are placeholders only.'
},
{
partId: 'control-arm', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Lower Lateral Link — 2026 Tesla Model Y (Juniper) — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Front lower lateral link (each, by VIN) — Juniper number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Front lower lateral link (each, by VIN) — Juniper number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Front lower lateral link (each, by VIN) — Juniper number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the pre-refresh lateral link 1188341-00-C is verified for 2020–2024 only and is NOT carried onto the retuned Juniper suspension; no 2026 number was verified this run. <b>Trap carried:</b> the Model 3\'s lateral link (1044341-00-D/-E) is a different part in every year. This link is safety-critical — align after any replacement. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'control-arm', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Lower Compliance Link — 2026 Tesla Model Y (Juniper) — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Front lower compliance link (each, by side/VIN) — Juniper number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Front lower compliance link (each, by side/VIN) — Juniper number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Front lower compliance link (each, by side/VIN) — Juniper number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the pre-refresh compliance links 1044354-00-A (LH) / 1044359-00-A (RH) are verified for 2020–2024 only (the earlier layer labels them pre-Juniper only) and no 2026 number was verified this run, so none is printed. Worn compliance-link bushes are a common Model Y clunk / vague-steering cause — but the fix must be the Juniper part, by VIN. Alignment after replacement. Grey rows are placeholders only.'
},
{
partId: 'control-arm', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Toe Link — 2026 Tesla Model Y (Juniper) — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Rear toe link (each, by VIN) — Juniper number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Rear toe link (each, by VIN) — Juniper number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Rear toe link (each, by VIN) — Juniper number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the pre-refresh rear toe link 1044431-00-G is verified for 2020–2024 only; the Juniper car\'s revised rear suspension means it is NOT carried, and no 2026 number was verified this run. This link sets rear toe — ANY replacement needs a rear alignment afterwards. <b>Trap carried:</b> the -00-H revision is a Model 3 listing, not a Model Y one. Grey rows are placeholders only.'
},
{
partId: 'control-arm', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Lower Fore Link — 2026 Tesla Model Y (Juniper) — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Rear lower fore link (each, by VIN) — Juniper number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Rear lower fore link (each, by VIN) — Juniper number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Rear lower fore link (each, by VIN) — Juniper number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the pre-refresh rear lower FORE link 1044441-00-F is verified for 2020–2024 only and is not carried onto the Juniper car; no 2026 number was verified this run. <b>Do not confuse</b> fore and aft links — they are different parts in the five-link rear suspension in every year. Alignment after replacement. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'sway-bar-link', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Sway Bar Links — 2026 Tesla Model Y (Juniper) — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Front stabilizer link (each, by side/VIN) — Juniper number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Front stabilizer link (each, by side/VIN) — Juniper number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Front stabilizer link (each, by side/VIN) — Juniper number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the pre-refresh front links 1188391-00-B (LH) / 1188396-00-B (RH) — and the earlier 1044391-00-D / 1044396-00-A pair — are verified for 2020–2024 only and are not carried onto the retuned Juniper suspension; no 2026 number was verified this run. Replace in pairs; match the number on the old link. Confirm by side and VIN. Grey rows are placeholders only.'
},
{
partId: 'sway-bar-link', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Sway Bar Links — 2026 Tesla Model Y (Juniper) — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Rear stabilizer link (each, by side/VIN) — Juniper number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Rear stabilizer link (each, by side/VIN) — Juniper number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Rear stabilizer link (each, by side/VIN) — Juniper number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the pre-refresh rear links 1044491-00-F (LH) / 1044496-00-F (RH) are verified for 2020–2024 only and are not carried; no 2026 Juniper number was verified this run. A worn rear link knocks over low-speed bumps — annoying, not dangerous — but order the Juniper part by side and VIN, never the pre-refresh number. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Tires — 2026 Tesla Model Y (Factory Sizes by Wheel incl. NEW 18 in Base — Pick Your Wheel Size)',
oemBrand: 'Tesla spec', oemPart: 'Tires — 235/55R18 (18 in, new base trim) / 255/45R19 104 XL (19 in) / 255/40R20 XL (20 in) / 255/35R21 front + 275/35R21 rear (21 in Performance) — by wheel, XL extra-load',
rows: [
{ brand: 'Tesla spec', part: 'Tires — 235/55R18 (18 in, new base trim) / 255/45R19 104 XL (19 in) / 255/40R20 XL (20 in) / 255/35R21 front + 275/35R21 rear (21 in Performance) — by wheel, XL extra-load', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Tires — 235/55R18 (18 in, new base trim) / 255/45R19 104 XL (19 in) / 255/40R20 XL (20 in) / 255/35R21 front + 275/35R21 rear (21 in Performance) — by wheel, XL extra-load', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry. Sizes <b>carried</b> from Tesla\'s Model Y Owner\'s Manual via the verified 2020–2025 layer — 19 in = <b>255/45R19 104 XL</b>, 20 in = <b>255/40R20 XL</b>, 21 in Performance = staggered <b>255/35R21 front / 275/35R21 rear</b>, all XL extra-load — PLUS the 2026 change corroborated this run across multiple independent 2026 spec sources: the new base Model Y Standard trim adds an <b>18 in fitment, 235/55R18</b>, a size no earlier Model Y wore. The door-pillar Tire Information label on YOUR car decides. Rotate square fitments every <b>6,250 miles</b> per Tesla (current DIY guide, read first-hand this run); staggered Performance fitments do not rotate front-to-rear. Lug torque 175 Nm (129 lb-ft), 21 mm socket. A standard-load tire in the right size is still the wrong tire for this car\'s weight. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'lug-nuts', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Lug Nuts — 2026 Tesla Model Y (M14x1.5 — Torque 175 Nm — Carried)',
oemBrand: 'Tesla (OEM)', oemPart: '1027002-00-B (M14x1.5)',
rows: [
{ brand: 'Tesla (OEM)', part: '1027002-00-B (M14x1.5)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1027002-00-B (M14x1.5)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Lug nut <b>1027002-00-B</b>, thread <b>M14x1.5</b> — <b>carried</b> from the verified 2020–2024 layer (Tesla OE reference index; flagged there as specialist index data). The fitment-critical specs ARE Tesla-published and are corroborated for the 2026 car this run: torque <b>175 Nm (129 lb-ft)</b>, 21 mm socket, 5x114.3 bolt pattern. Five per wheel, twenty per car. Re-torque after 25–50 miles on a refitted wheel. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'tpms-sensor', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'TPMS Sensor (Bluetooth / BLE) — 2026 Tesla Model Y (OE 1490701-01-B — Carried)',
oemBrand: 'Tesla (OEM)', oemPart: '1490701-01-B (BLE, 2.4 GHz)',
rows: [
{ brand: 'Tesla (OEM)', part: '1490701-01-B (BLE, 2.4 GHz)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1490701-01-B (BLE, 2.4 GHz)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Bluetooth (BLE, 2.4 GHz) TPMS sensor <b>1490701-01-B</b> (valve colour variants -01-A silver / -01-B black family) — <b>carried</b> from the verified 2021–2024 layer (Schrader OE-replacement data lists 1490701-00-C / 1490701-01-B for the Model Y from 2021). BLE sensors pair automatically after fitting and driving — no programming tool. <b>Trap:</b> the earliest 2020 cars use the older 433 MHz system — irrelevant to a 2026 car, which is BLE; never fit a 433 MHz sensor to it. Carried, not 2026-verified — read the number on the sensor coming out. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'wheel-hub-assembly', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Front Wheel Hub Assembly — 2026 Tesla Model Y (Juniper) — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Front wheel hub assembly (each, by VIN) — Juniper number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Front wheel hub assembly (each, by VIN) — Juniper number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Front wheel hub assembly (each, by VIN) — Juniper number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the pre-refresh front driven hub 1044121-00-E is verified on a 2020 Model Y Dual Motor service invoice for the earlier car only; the Juniper suspension revision means it is NOT carried to 2026, and no 2026 hub number was verified this run. Tesla\'s earlier manual torque for the front hub bolts is 85 Nm — treat as earlier-car context only. Confirm by VIN and drivetrain (AWD front hubs are driven; RWD front hubs differ). Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 Tesla Model Y (R1234yf or R134a by Market — 1,020 g — Carried)',
oemBrand: 'Tesla (OEM)', oemPart: '2006643-00-A (R1234yf) / 1012403-00-B (R134a)',
rows: [
{ brand: 'Tesla (OEM)', part: '2006643-00-A (R1234yf) / 1012403-00-B (R134a)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '2006643-00-A (R1234yf) / 1012403-00-B (R134a)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b> from Tesla\'s Model Y Service Manual Fluids table via the verified 2020–2024 layer: the A/C system is filled with <b>R134a or R1234yf depending on sales region</b> (Tesla numbers <b>1012403-00-B</b> R134a / <b>2006643-00-A</b> R1234yf); full charge <b>1,020 g</b> (1,000–1,040 g), A/C oil 256 g; compressor oil depends on compressor make (Sanden RB100EV / Denso ND-11 — never mix). <b>Read the under-hood label for YOUR car\'s refrigerant before buying anything</b> — the two refrigerants are not interchangeable, and a secondary source quoting 630 g conflicts with Tesla\'s own table, which governs. The A/C compressor also cools the Battery (Tesla DIY guide, read first-hand this run). Professional recovery/recharge equipment only. Carried, not 2026-verified. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Windshield Washer Fluid — 2026 Tesla Model Y (Capacity HELD)',
oemBrand: 'Tesla spec', oemPart: 'Windshield washer fluid — appropriate washer fluid (capacity HELD: no Tesla figure verified)',
rows: [
{ brand: 'Tesla spec', part: 'Windshield washer fluid — appropriate washer fluid (capacity HELD: no Tesla figure verified)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Windshield washer fluid — appropriate washer fluid (capacity HELD: no Tesla figure verified)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held on the capacity:</b> Tesla\'s current DIY guide (read first-hand this run) lists washer fluid as a <b>monthly check — top up if necessary</b> — but no Tesla source read in any year prints a reservoir capacity for the Model Y, so none is published. Use a quality windshield washer fluid (freeze-rated for your climate); never run the pump dry. This entry is new to the Model Y in this catalog. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades-rear', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Wiper Blade — 2026 Tesla Model Y (NONE: No Rear Wiper Fitted — Carried Fact)',
oemBrand: 'Tesla spec', oemPart: 'Rear wiper blade — NONE (no rear wiper fitted)',
rows: [
{ brand: 'Tesla spec', part: 'Rear wiper blade — NONE (no rear wiper fitted)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Rear wiper blade — NONE (no rear wiper fitted)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry: the Model Y has <b>no rear wiper</b> in any year — the sloping rear glass carries no wiper motor or blade, and the Juniper redesign did not add one. There is no rear blade to buy; any catalog selling a Model Y rear wiper blade is selling a part for hardware the car does not have. Rear visibility is kept by the rear camera (the Juniper car adds camera washing at the front; keep the rear camera lens clean). This entry is new to the Model Y in this catalog. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'exterior-light-bulbs', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Exterior Light Bulbs — 2026 Tesla Model Y (NONE: All-LED, Juniper Light Bar — Carried Fact, New Design)',
oemBrand: 'Tesla spec', oemPart: 'Exterior lamps — all LED, no replaceable bulbs (Juniper light-bar design)',
rows: [
{ brand: 'Tesla spec', part: 'Exterior lamps — all LED, no replaceable bulbs (Juniper light-bar design)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Exterior lamps — all LED, no replaceable bulbs (Juniper light-bar design)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry: there is <b>no replaceable exterior bulb to buy</b> — every exterior lamp is an LED module. The Juniper car makes this MORE true, not less: the front gains a full-width light bar with slim LED headlights below it and the rear gains a full-width indirect-reflective LED light bar (widely reported this run; the base Standard trim\'s lamps are downgraded in output, still LED modules). A dead lamp is a lamp-assembly / module diagnosis, by VIN — pre-refresh lamp assemblies do NOT fit the Juniper front or rear. This entry is new to the Model Y in this catalog. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'power-steering-fluid', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Power Steering Fluid — 2026 Tesla Model Y (NONE: Electric Power Steering — Carried Fact)',
oemBrand: 'Tesla spec', oemPart: 'Power steering fluid — NONE (electric power steering)',
rows: [
{ brand: 'Tesla spec', part: 'Power steering fluid — NONE (electric power steering)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Power steering fluid — NONE (electric power steering)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'There is <b>no power steering fluid to buy or top up</b>: steering is electric power-assist and there is no hydraulic reservoir. Carried fact from every prior Model Y year; the Juniper car changes the tuning, not the principle. Heavy steering or a steering warning is an electrical / steering-rack diagnosis (see the steering-rack entry), never a fluid top-up. This entry is new to the Model Y in this catalog. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'spare-tire-kit', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Spare Tire Kit — 2026 Tesla Model Y (NONE Fitted: Mobility Kit Instead — Carried Fact)',
oemBrand: 'Tesla spec', oemPart: 'Spare — NONE fitted; tire mobility / repair kit instead (kit number HELD)',
rows: [
{ brand: 'Tesla spec', part: 'Spare — NONE fitted; tire mobility / repair kit instead (kit number HELD)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Spare — NONE fitted; tire mobility / repair kit instead (kit number HELD)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry: the Model Y carries <b>no spare tire and no jack</b> in any year — flat-tire provision is a tire mobility / repair kit (sealant + compressor), and 2026 spec sources read this run likewise list no spare. Check the sealant expiry at every rotation. <b>Trap:</b> do not assume a Model 3 or aftermarket temporary spare fits the Juniper wheels — bolt pattern is shared (5x114.3) but load rating and clearance are the car\'s own. No Tesla kit number was verified, so none is printed. This entry is new to the Model Y in this catalog. Carried from the verified 2020–2025 layer of this same vehicle (labelled carried, not dressed as 2026-verified). Grey rows are placeholders only.'
},
{
partId: 'wheel-rim', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Wheels / Rims — 2026 Tesla Model Y (18 / 19 / 20 / 21 in — Numbers HELD)',
oemBrand: 'Tesla spec', oemPart: 'Wheels — 18 in (base) / 19 in / 20 in / 21 in Performance (sizes carried + 2026-corroborated; Tesla wheel numbers HELD)',
rows: [
{ brand: 'Tesla spec', part: 'Wheels — 18 in (base) / 19 in / 20 in / 21 in Performance (sizes carried + 2026-corroborated; Tesla wheel numbers HELD)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Wheels — 18 in (base) / 19 in / 20 in / 21 in Performance (sizes carried + 2026-corroborated; Tesla wheel numbers HELD)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Fitment entry: bolt pattern <b>5x114.3</b>, centre bore <b>64.1 mm</b>, M14x1.5 lugs at 175 Nm — carried from Tesla-published data and corroborated for 2026 this run. Juniper wheels are NEW designs (19 in Crossflow, 20 in Helix 2.0 class, 21 in Performance) and the base car adds <b>18 in</b> wheels — pre-refresh wheel designs are not the 2026 fitment record. No Tesla wheel part number was verified in any year, so none is printed — confirm by VIN and match the size/offset stamped on the wheel coming off. This entry is new to the Model Y in this catalog. Grey rows are placeholders only.'
},
{
partId: 'ac-compressor', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'A/C Compressor — 2026 Tesla Model Y (Electric Compressor) — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'A/C compressor (each, by VIN) — number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'A/C compressor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'A/C compressor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Tesla catalog line pinning an A/C compressor number to the Model Y was verified in any year, and none for 2026 this run — this entry is new to the Model Y in this catalog. System facts carried: an <b>electric</b> (high-voltage, not belt-driven) compressor on the refrigerant system in the A/C refrigerant entry (oil by compressor make — Sanden RB100EV / Denso ND-11, never mixed), and it also cools the Battery. Certified-technician, high-voltage work. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'ac-condenser', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'A/C Condenser — 2026 Tesla Model Y — HELD (No Number Verified)',
oemBrand: 'Tesla (OEM)', oemPart: 'A/C condenser (each, by VIN) — number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'A/C condenser (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'A/C condenser (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no condenser number naming the Model Y was verified in a primary source in any year, and the Juniper car\'s new front fascia makes pre-refresh condenser assumptions unsafe — this entry is new to the Model Y in this catalog. Condenser work opens the refrigerant system (see the refrigerant entry) — plan desiccant and seals with the job, all by VIN. Certified-technician A/C work. Grey rows are placeholders only.'
},
{
partId: 'brake-caliper', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Brake Calipers — 2026 Tesla Model Y — HELD (No Numbers Verified)',
oemBrand: 'Tesla (OEM)', oemPart: 'Brake caliper (each, by corner/VIN) — numbers HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Brake caliper (each, by corner/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Brake caliper (each, by corner/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Tesla catalog line pinning a front or rear caliper number to the Model Y was verified in any year — this entry is new to the Model Y in this catalog. Tesla\'s current DIY guide (read first-hand this run) prescribes <b>cleaning and lubricating brake calipers every year or 12,500 miles in salted-road areas</b>; a secondary schedule source read this run reports cars built after February 2025 are exempt from that item — treat the exemption as unconfirmed until your car\'s manual says so. Rear calipers integrate the electric parking brake. Confirm by VIN, corner and caliper make (Brembo vs Mando). Grey rows are placeholders only.'
},
{
partId: 'cv-axle', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Drive Shafts / CV Axles — 2026 Tesla Model Y (RWD Rear / AWD Front + Rear) — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Drive shaft / CV axle (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Drive shaft / CV axle (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Drive shaft / CV axle (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no Tesla catalog line pinning a drive shaft / half-shaft number to the Model Y was verified in any year — this entry is new to the Model Y in this catalog. Layout: RWD cars drive the REAR wheels only; Dual Motor cars add front shafts — a front CV axle order for an RWD car is a part for hardware the car does not have. Shafts mate to the drive units (KAF1 fluid — see the gearbox-fluid entry). Confirm by VIN, drivetrain and side. Grey rows are placeholders only.'
},
{
partId: 'ball-joint', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Ball Joints — 2026 Tesla Model Y — HELD (No Numbers Verified)',
oemBrand: 'Tesla (OEM)', oemPart: 'Ball joint (each, by position/VIN) — numbers HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Ball joint (each, by position/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Ball joint (each, by position/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no ball joint number naming the Model Y was verified in any year, and whether a Juniper joint is serviced separately or only with its arm is <b>not asserted</b> — the pre-refresh upper-arm ball-joint seal is the famous squeak item (Tesla SB-20-31-006, earlier cars), which does not verify a 2026 part. This entry is new to the Model Y in this catalog. Confirm by position and VIN in Tesla EPC data. Grey rows are placeholders only.'
},
{
partId: 'tie-rod-end', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Tie Rod Ends — 2026 Tesla Model Y — HELD (No Numbers Verified)',
oemBrand: 'Tesla (OEM)', oemPart: 'Tie rod end (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Tie rod end (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Tie rod end (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no tie rod end number for the Model Y was verified in any year — this entry is new to the Model Y in this catalog. Inner and outer are separate parts; steering is electric, so no hydraulic parts belong here. Confirm by side and VIN and align after replacement. Grey rows are placeholders only.'
},
{
partId: 'sway-bar-bushing', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Sway Bar Bushings — 2026 Tesla Model Y — HELD (No Numbers Verified)',
oemBrand: 'Tesla (OEM)', oemPart: 'Stabilizer bushings (pair, by position/VIN) — numbers HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Stabilizer bushings (pair, by position/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Stabilizer bushings (pair, by position/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no stabilizer bushing number or bar diameter for the Model Y was verified in any year — this entry is new to the Model Y in this catalog, and the Juniper retune makes pre-refresh bar diameters unusable as a guess. Bushings are sized to the bar — measure the bar on the car and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'shock-absorber', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Shock Absorbers / Dampers — 2026 Tesla Model Y (Juniper Retuned Suspension) — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Shock absorber / damper (each / pair, by VIN/trim) — numbers HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Shock absorber / damper (each / pair, by VIN/trim) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Shock absorber / damper (each / pair, by VIN/trim) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no damper number naming the Model Y was verified in any year — this entry is new to the Model Y in this catalog. The Juniper car\'s headline chassis change is a <b>retuned suspension</b> (frequency-selective damping reported this run) — pre-refresh dampers are definitionally the wrong record for a 2026 car even where they might physically bolt up. Confirm by VIN and trim; replace in axle pairs and align afterwards. Grey rows are placeholders only.'
},
{
partId: 'steering-rack', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Steering Rack — 2026 Tesla Model Y (Electric Power Steering) — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Steering rack / gear (each, by VIN) — number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Steering rack / gear (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Steering rack / gear (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no steering rack number naming the Model Y was verified in any year — this entry is new to the Model Y in this catalog. Steering is fully electric (see the power-steering-fluid entry: there is no fluid); the Juniper car also deletes the indicator/gear stalks for wheel buttons and screen shifting, so column-side hardware differs from pre-refresh cars too. Rack work is alignment- and calibration-critical. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'Tesla', model: 'Model Y', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Coolant Pump (Electric Water Pump) — 2026 Tesla Model Y — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Electric coolant pump (each, by VIN) — number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Electric coolant pump (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Electric coolant pump (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> the Model Y has no belt-driven water pump — coolant is moved by electric pump(s) in the thermal system — but no Tesla catalog line pinning an electric coolant pump number to the Model Y was verified in any year. This entry is new to the Model Y in this catalog. Carried system context: one G-48 / HTF-LS coolant spec serves the thermal system (coolant entry); Tesla directs owners not to open the coolant reservoir — pump diagnosis is scan-tool, professional work. Confirm any pump number by VIN. Grey rows are placeholders only.'
},
// Batch 1257: Tesla Model Y 2025 layer — built 2026-12-16.
{
partId: 'cabin-air-filter', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Cabin Air Filter (pair) — 2025 Tesla Model Y (OE 1107681-00-A — Carried from 2020–2024 Verification, Pre/Post-Refresh Caution)',
oemBrand: 'Tesla (OEM)', oemPart: '1107681-00-A (pair; -00-B / -00-C revisions)',
rows: [
{ brand: 'Tesla (OEM)', part: '1107681-00-A (pair; -00-B / -00-C revisions)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1107681-00-A (pair; -00-B / -00-C revisions)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The in-cabin filter is a PAIR — two stacked elements (Tesla <b>1107681-00-A</b>, revisions -00-B/-00-C) in the passenger-footwell HVAC module; ordering one filter is half a job. Number <b>carried</b> from the verified 2020–2024 Model Y layer (MANN FP 25 015 / FRAM CF12774 cross data names Model 3 AND Model Y). Tesla\'s own Model Y Do It Yourself guide, read first-hand this run, still prescribes <b>cabin air filter replacement every 2 years</b> and the two-filter footwell procedure for the current car. <b>2025 caution:</b> the 2025 model year spans the pre-refresh car and the refreshed car built from about February 2025, whose HVAC trim changed — read the number on the filters removed before ordering. <b>Warning:</b> orange high-voltage cables sit on the filter cover — Tesla\'s own procedure carries an injury warning. Carried, labelled carried, not dressed as 2025-verified. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'HEPA + Carbon Filter Set — 2025 Tesla Model Y (factory HEPA cars only — Carried)',
oemBrand: 'Tesla (OEM)', oemPart: '1658375-00-A (HEPA) + 1658376-00-A (carbon); Tesla Shop kit 1896189-00-A',
rows: [
{ brand: 'Tesla (OEM)', part: '1658375-00-A (HEPA) + 1658376-00-A (carbon); Tesla Shop kit 1896189-00-A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1658375-00-A (HEPA) + 1658376-00-A (carbon); Tesla Shop kit 1896189-00-A', price: '—', where: 'eBay', nolisting: true },
],
companion: 'For Model Ys WITH the factory HEPA / Bioweapon Defense Mode housing ONLY: the under-frunk set is HEPA <b>1658375-00-A/-B</b> plus carbon pre-filter <b>1658376-00-A</b>; Tesla Shop service kit <b>1896189-00-A</b> (2x HEPA + 2x carbon). Numbers <b>carried</b> from the verified 2020–2024 layer. Tesla\'s current DIY guide, read first-hand this run, still lists <b>HEPA (x2) and carbon (x2) replacement every 3 years</b>. This is a DIFFERENT service from the in-cabin pair — neither replaces the other. <b>2025 caution:</b> confirm the HEPA housing is actually fitted to your car before ordering; if the car has no HEPA housing, this set has nowhere to go. Carried, labelled carried, not dressed as 2025-verified. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Low-Voltage Battery (lithium cars) — 2025 Tesla Model Y (Spec Carried — OEM Number Held)',
oemBrand: 'Tesla spec', oemPart: 'Low-voltage battery — lithium-ion 15.5-16V, 6.9 Ah (spec carried from 2022–2024 verification; part number HELD)',
rows: [
{ brand: 'Tesla spec', part: 'Low-voltage battery — lithium-ion 15.5-16V, 6.9 Ah (spec carried from 2022–2024 verification; part number HELD)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Low-voltage battery — lithium-ion 15.5-16V, 6.9 Ah (spec carried from 2022–2024 verification; part number HELD)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The small low-voltage battery — NOT the high-voltage drive battery. <b>Carried spec</b> from the verified 2022–2024 Model Y layer: a <b>lithium-ion 15.5–16V, 6.9 Ah</b> unit; Tesla\'s current DIY guide (read first-hand this run) carries a low-voltage battery replacement procedure and notes some cars are owner-replaceable. The Tesla part number stays HELD — it was never verified from a Tesla catalog page in any year. <b>Traps:</b> the lead-acid 1129182-00-B (AtlasBX 45 Ah) belongs to 2020–2021 cars only — a 2025 car is lithium; never fit a 12V lead-acid battery or a conventional charger routine to the 16V lithium system. Carried, labelled carried, not dressed as 2025-verified. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Coolant — 2025 Tesla Model Y (G-48 OE 1029320-00-A / Texas-Built HTF-LS OE 1734463-00-A — Verified For 2025 From Tesla\'s 2025 Service Manual)',
oemBrand: 'Tesla (OEM)', oemPart: '1029320-00-A',
rows: [
{ brand: 'Tesla (OEM)', part: '1029320-00-A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1029320-00-A', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2025 from Tesla\'s own book, read first-hand this run: the <b>2025 Model Y Service Manual, Fluids and Capacities</b> names the cooling-system fill as an <b>ethylene-glycol (phosphate and nitrate free)</b> coolant — <b>1029320-00-A, 50/50 mix, 1 Gallon (the G-48 fill, blue)</b> — and, NA only, <b>1734463-00-A HTF-LS 50/50 OAT (orange)</b>, with Tesla\'s own note: <b>Model Y vehicles manufactured in Gigafactory Texas starting October 2024 were filled with HTF-LS</b> — so a 2025 car can carry EITHER fluid and the build plant, not the model year, decides. <b>Do not mix G-48 and HTF-LS</b>; top off only with the fluid already in the car; concentration must stay <b>50–60%</b>; both are pre-mixed — <b>do not add water</b>. Filled-from-dry cooling-system capacities in the same 2025 table: <b>14.6 L (RWD SR LFP60), 16.3 L (RWD 2170 E1), 16.7 L (AWD 2170 E1), 18.4 L (AWD 2170 E3)</b>; structural pack 13.5 L RWD / 16.6 L AWD — factory fills, not service top-up quantities. Tesla\'s DIY guide adds: battery coolant <b>does not need replacement for the life of the vehicle under most circumstances</b>, levels are checked only by Tesla or a professional shop, and damage from opening the coolant reservoir is excluded from warranty — low coolant means contact Tesla; this is a spec entry, not a top-up invitation. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Brake Fluid — 2025 Tesla Model Y (DOT 4 — OE 1012041-10-C, Verified For 2025 From Tesla\'s 2025 Service Manual)',
oemBrand: 'Tesla (OEM)', oemPart: '1012041-10-C',
rows: [
{ brand: 'Tesla (OEM)', part: '1012041-10-C', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1012041-10-C', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2025 from Tesla\'s own book, read first-hand this run: the <b>2025 Model Y Service Manual, Fluids and Capacities</b> states <b>DOT 4 BASF Hydraulan 404 (part number 1012041-10-C) is the approved brake fluid</b>, and warns the trap in Tesla\'s own words — the filler cap is marked \'DOT 3\', which is the <b>minimum requirement</b> and does not state to only use DOT 3. The same table gives the brake-fluid capacity as <b>1,000 mL</b>. Only use new fluid from sealed containers. Tesla\'s DIY guide, read first-hand this run: <b>brake fluid health check every 4 years (replace if necessary)</b> — heavy brake use (towing, mountain descents, performance driving, hot/humid climates) may need more frequent checks — and <b>do NOT top up brake fluid</b>; levels are checked by Tesla or a professional shop. Never DOT 5 silicone. Grey rows are placeholders only.'
},
{
partId: 'reduction-gear-fluid', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Drive Unit Gearbox Fluid — 2025 Tesla Model Y (KAF1 Transition — Verified For 2025 From Tesla\'s 2025 Service Manual; KAF1 Bottle Number Carried)',
oemBrand: 'Tesla (OEM)', oemPart: 'KAF1 1646886-02-A (2024+) — earlier cars ATF-9 1135241-00-A / EDF2 1616951-00-A',
rows: [
{ brand: 'Tesla (OEM)', part: 'KAF1 1646886-02-A (2024+) — earlier cars ATF-9 1135241-00-A / EDF2 1616951-00-A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'KAF1 1646886-02-A (2024+) — earlier cars ATF-9 1135241-00-A / EDF2 1616951-00-A', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2025 from Tesla\'s own book, read first-hand this run: the <b>2025 Model Y Service Manual, Fluids and Capacities</b> directs service to <b>transition to KAF1 / KAF1 (V1.2) gearbox fluid for all vehicle drive units</b> — KAF1 is <b>fully backwards compatible</b> with SK 212-B, ATF-9 and EDF2 and incidental mixing with KAF1 is permitted, but <b>SK 212-B, ATF-9 and EDF2 must never be mixed with each other</b>; if the fluid in the unit cannot be identified, refill with KAF1 only (colours: SK 212-B reddish, ATF-9/EDF2 dark purple, KAF1 amber). The same 2025 table gives the refill capacities: <b>front 3DU 1,300 mL, rear 3DU 2,100 mL, rear 4DU 2,300 mL</b>. The KAF1 bottle number in the headline (<b>1646886-02-A</b>) is <b>carried</b> from the verified 2020–2024 layer\'s service-manual fluids record — the 2025 page read this run names the KAF1 transition without printing the bottle number, and that split is disclosed here rather than dressed up. Tesla publishes no owner service interval for this fluid. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Key Fob Battery — 2025 Tesla Model Y (CR2032 — Carried)',
oemBrand: 'Tesla spec', oemPart: 'CR2032 3V',
rows: [
{ brand: 'Tesla spec', part: 'CR2032 3V', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'CR2032 3V', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Cell <b>carried</b> from the verified 2020–2024 layer: the optional Tesla key fob takes ONE <b>CR2032</b> 3V lithium cell, \'+\' side up (Tesla Shop\'s Model 3/Y Key Fob page and the owner\'s manuals verify it for both models by name; battery life about 1 year). Most Model Y access is by phone key or key card, which have no battery to change — this entry is for the accessory fob only, and no reprogramming is needed after a cell swap. <b>Traps:</b> Model X fob = CR2354, 2021+ Model S fob = CR2330 — do not import other Teslas\' cells. Carried, labelled carried, not dressed as 2025-verified. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Front Brake Pads (Base brakes) — 2025 Tesla Model Y (OE 8008240-00-A Family — Carried from 2020–2024 Verification)',
oemBrand: 'Tesla (OEM)', oemPart: '8008240-00-A (revisions -00-B / -00-C)',
rows: [
{ brand: 'Tesla (OEM)', part: '8008240-00-A (revisions -00-B / -00-C)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '8008240-00-A (revisions -00-B / -00-C)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Front BASE-caliper pad kit <b>8008240-00-A / -00-B / -00-C</b> — <b>carried</b> from the verified 2020–2024 layer (an EPC-derived Model Y parts listing pairs this kit with the Model Y\'s 1188611 front rotors and double-piston calipers; a Tesla OE index names 8008240-00-C \'Brake Pad Kit, Service, Front Caliper, Base\' for Model 3 AND Model Y; Brembo cross data P 09 028 lists the 800824000A/B/C family). Pad thickness new 10 mm, service limit 2.15 mm per Tesla\'s manual for the earlier car. Tesla\'s DIY guide notes regenerative braking means pads are used less than on a gas car, and Tesla recommends cleaning and lubricating brake calipers every year or 12,500 miles where roads are salted in winter. <b>2025 caution:</b> no Tesla source read this run pins a pad number to the 2025 car specifically — match the number on the pads removed, and check the build date (the refreshed car runs from about February 2025). <b>Trap / HELD:</b> the Performance/Sport FRONT kit is a different part — its Model Y number was NOT verified in any year, so no object is built for it here and none is guessed; never order the Base kit for a Performance car. Carried, labelled carried. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Rear Brake Pads (Base brakes) — 2025 Tesla Model Y (OE 8008244-00-B — Carried from 2020–2024 Verification)',
oemBrand: 'Tesla (OEM)', oemPart: '8008244-00-B',
rows: [
{ brand: 'Tesla (OEM)', part: '8008244-00-B', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '8008244-00-B', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Rear BASE pad kit <b>8008244-00-B</b> — <b>carried</b> from the verified 2020–2024 layer (specialist brake data names the 2020+ Model Y Long Range AWD, non-Performance, grey rear calipers, for exactly this number). Pad thickness new 9 mm, service limit ~2 mm per Tesla\'s manual for the earlier car; the parking brake is integrated into the rear caliper — put the car in service mode before winding the pistons back. <b>2025 caution:</b> carried, not 2025-verified — match the old pads. <b>Trap:</b> Performance cars take the Sport rear kit (next entry), not this one. Carried, labelled carried. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Rear Brake Pads (Sport / Performance brakes) — 2025 Tesla Model Y (OE 8008246 Family — Carried from 2020–2024 Verification)',
oemBrand: 'Tesla (OEM)', oemPart: '8008246-00-C (also -00-A / -00-D)',
rows: [
{ brand: 'Tesla (OEM)', part: '8008246-00-C (also -00-A / -00-D)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '8008246-00-C (also -00-A / -00-D)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Rear SPORT pad kit family <b>8008246-00-A / -00-C / -00-D</b> — <b>carried</b> from the verified 2020–2024 layer (Brembo cross data for its P 09 030 rear set lists that Tesla family with Model 3 AND Model Y fitment, and independent cross lists carry the same numbers for both cars). Performance rear rotors are thicker (22 mm new with Brembo calipers vs 20 mm base) — confirm which rear caliper (Brembo vs Mando) the car has before ordering. <b>Base cars take 8008244-00-B, not this kit.</b> Carried, not 2025-verified — match the old pads. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Front Brake Rotors — 2025 Tesla Model Y (355 mm — OE 1188611-00-A Carried)',
oemBrand: 'Tesla (OEM)', oemPart: '1188611-00-A',
rows: [
{ brand: 'Tesla (OEM)', part: '1188611-00-A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1188611-00-A', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Front rotor <b>1188611-00-A</b>, <b>355 x 25 mm</b>, service limit 23 mm — <b>carried</b> from the verified 2020–2024 layer (reported from Tesla\'s own EPC direct-order programme — the Model Y rotor Tesla sells to owners under this number — and Tesla\'s Service Manual brake table; Performance cars use the SAME 355 mm diameter on the earlier car). <b>2025 caution:</b> carried, not 2025-verified — measure the rotor coming off. <b>Trap:</b> the Model 3 base front rotor (1044611-00-D) is 320 mm and does NOT fit a Model Y, even though the cars share pad kits. Priced each — replaced in pairs. Carried, labelled carried. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Rear Brake Rotors — 2025 Tesla Model Y (335 mm — OEM Number HELD, Carried Spec)',
oemBrand: 'Tesla spec', oemPart: '335 mm rear rotor (part number held — conflicting leads)',
rows: [
{ brand: 'Tesla spec', part: '335 mm rear rotor (part number held — conflicting leads)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: '335 mm rear rotor (part number held — conflicting leads)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly, spec carried:</b> rear rotor <b>335 mm</b> diameter per Tesla\'s Service Manual for the earlier car: base/Mando cars <b>20 mm</b> thick new, service limit 18 mm; Performance Brembo-caliper cars <b>22 mm</b> new, limit 20 mm. The Tesla rotor NUMBER stays held — the verified 2020–2024 layer found conflicting leads (an EPC-derived 1188631-00 vs an upgrade maker\'s shared Model 3 number 1044631-00-D) and no Tesla source read this run settles it for 2025 either. Measure thickness AND check the number on the old rotor before ordering. Priced each — replaced in pairs. Grey rows are placeholders only.'
},
// Batch 1259: Tesla Model Y 2025 omissions layer — built 2026-12-16.
{
partId: 'ac-refrigerant', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'A/C Refrigerant — 2025 Tesla Model Y (R1234yf or R134a by Market — 1,020 g — Verified For 2025 From Tesla\'s 2025 Service Manual)',
oemBrand: 'Tesla (OEM)', oemPart: '2006643-00-A (R1234yf) / 1012403-00-B (R134a)',
rows: [
{ brand: 'Tesla (OEM)', part: '2006643-00-A (R1234yf) / 1012403-00-B (R134a)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '2006643-00-A (R1234yf) / 1012403-00-B (R134a)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — verified for 2025 from Tesla\'s own book, read first-hand this run: the <b>2025 Model Y Service Manual, Fluids and Capacities</b> states the air conditioning system is filled with <b>R134a or R1234yf depending on sales region</b> (Tesla refrigerant numbers <b>1012403-00-B</b> R134a / <b>2006643-00-A</b> R1234yf), and its capacities table gives the full charge as <b>1,020 g (1,000 g minimum, 1,040 g maximum)</b> with A/C oil <b>256 g</b>. Compressor oil depends on compressor make — Sanden: RB100EV; Denso: ND-11 — and the two oils must not be mixed. <b>Read the under-hood label for YOUR car\'s refrigerant before buying anything</b> — the two refrigerants are not interchangeable, and a secondary source quoting 630 g conflicts with Tesla\'s own table, which governs. The same numbers and charge are carried in the verified 2020–2024 layer and the 2026 layer, so the refrigerant spec does not split on the 2025 pre-refresh / Juniper build split. Professional recovery/recharge equipment only. Grey rows are placeholders only.'
},
{
partId: 'control-arm', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Control Arms & Suspension Links — 2025 Tesla Model Y — HELD (2025 Spans Pre-Refresh + Juniper; No Single Number Fits The Year)',
oemBrand: 'Tesla (OEM)', oemPart: 'Control arms / suspension links (each, by position, side and VIN) — 2025 number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Control arms / suspension links (each, by position, side and VIN) — 2025 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Control arms / suspension links (each, by position, side and VIN) — 2025 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly — the Juniper trap in full:</b> the 2025 model year spans the pre-refresh car AND the refreshed (Juniper) car built from about February 2025, and the suspension was retuned for the refresh, so NO single set of link numbers covers the year and none is printed as the 2025 headline. <b>Pre-refresh 2025 cars ONLY</b> (build before the refresh — confirm by build date and the number on the old part): the verified 2020–2024 numbers are front upper <b>1044321-00-J (LH) / 1044326-00-J (RH)</b>, front lower lateral <b>1188341-00-C</b> (both sides), front lower compliance <b>1044354-00-A (LH) / 1044359-00-A (RH)</b>, rear toe <b>1044431-00-G</b> (both sides; the -00-H revision is a Model 3 listing) and rear lower fore <b>1044441-00-F</b> (both sides; do not confuse with the rear lower AFT link 1044451-00-F). Maker data in the verified layer states the upper arms do <b>NOT fit the 2025+ Juniper</b>. <b>Juniper 2025 cars:</b> no link number was verified from a Tesla source in any year — confirm every link by VIN in Tesla EPC data and match the number stamped on the old part. Alignment check after any link replacement. This consolidated object covers all five link positions the neighbouring layers split across five objects. Grey rows are placeholders only.'
},
{
partId: 'lug-nuts', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Lug Nuts — 2025 Tesla Model Y (M14x1.5 — Torque 175 Nm — Carried)',
oemBrand: 'Tesla (OEM)', oemPart: '1027002-00-B (M14x1.5)',
rows: [
{ brand: 'Tesla (OEM)', part: '1027002-00-B (M14x1.5)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1027002-00-B (M14x1.5)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Lug nut <b>1027002-00-B</b>, thread <b>M14×1.5</b> — <b>carried</b> from the verified 2020–2024 layer (from a Tesla OE reference index — specialist index data, not a Tesla catalog page, flagged honestly there and here) and carried the same way by the live 2026 layer, so the wheel hardware does not split on the 2025 pre-refresh / Juniper build split on any evidence in either neighbour. The fitment-critical specs ARE Tesla-published: torque <b>175 Nm (129 lb-ft)</b>, 21 mm socket, from the Model Y Owner\'s Manual (the 2026 layer also records the 5x114.3 bolt pattern). Five per wheel, twenty per car. Re-torque after 25–50 miles on a refitted wheel. Carried, labelled carried, not dressed as 2025-verified. Grey rows are placeholders only.'
},
{
partId: 'sway-bar-link', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Sway Bar Links (Front + Rear) — 2025 Tesla Model Y — HELD (Pre-Refresh Numbers Do NOT Carry To Juniper Cars)',
oemBrand: 'Tesla (OEM)', oemPart: 'Stabilizer links (each, by axle, side and VIN) — 2025 number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Stabilizer links (each, by axle, side and VIN) — 2025 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Stabilizer links (each, by axle, side and VIN) — 2025 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the live 2026 layer held both sway-bar link numbers for the retuned Juniper suspension, and 2025 spans BOTH cars, so no link number is printed as the 2025 headline. <b>Pre-refresh 2025 cars ONLY</b> (confirm by build date — refresh cars run from about February 2025 — and the number on the old link): the verified 2020–2024 numbers are front <b>1188391-00-B (LH) / 1188396-00-B (RH)</b> and rear <b>1044491-00-F (LH) / 1044496-00-F (RH)</b>, from MEYLE\'s Model Y kit cross data in that layer. <b>Conflict disclosed in that layer and carried here:</b> a Tesla OE index lists the earlier front pair 1044391-00-D / 1044396-00-A — Tesla revised these links, so the number on the car decides even on a pre-refresh car. <b>Juniper 2025 cars:</b> no number verified — order by side and VIN only. Replace in pairs; a worn link knocks over low-speed bumps — annoying, not dangerous. This consolidated object covers the front and rear objects the neighbouring layers split. Grey rows are placeholders only.'
},
{
partId: 'tpms-sensor', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'TPMS Sensor (Bluetooth / BLE) — 2025 Tesla Model Y (OE 1490701-01-B — Carried)',
oemBrand: 'Tesla (OEM)', oemPart: '1490701-01-B (BLE, 2.4 GHz)',
rows: [
{ brand: 'Tesla (OEM)', part: '1490701-01-B (BLE, 2.4 GHz)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1490701-01-B (BLE, 2.4 GHz)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Bluetooth (BLE, 2.4 GHz) TPMS sensor <b>1490701-01-B</b> (valve colour variants -01-A silver / -01-B black family) — <b>carried</b> from the verified 2021–2024 layer (Schrader\'s own OE-replacement data lists OE numbers 1490701-00-C / 1490701-01-B for its 3309B and names the Model Y from 2021) and carried the same way by the live 2026 layer, so the sensor does not split on the 2025 pre-refresh / Juniper build split on any evidence in either neighbour. BLE sensors pair automatically after fitting and driving — no programming tool. <b>Trap:</b> the earliest 2020 cars use the older 433 MHz system — irrelevant to a 2025 car, which is BLE; never fit a 433 MHz sensor to it. Carried, labelled carried, not dressed as 2025-verified — read the number on the sensor coming out. Grey rows are placeholders only.'
},
{
partId: 'wheel-hub-assembly', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Front Wheel Hub Assembly — 2025 Tesla Model Y — HELD (Pre-Refresh Number Does NOT Carry To Juniper Cars)',
oemBrand: 'Tesla (OEM)', oemPart: 'Front wheel hub assembly (each, by VIN) — 2025 number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Front wheel hub assembly (each, by VIN) — 2025 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Front wheel hub assembly (each, by VIN) — 2025 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the live 2026 layer held the hub number for the Juniper suspension revision, and 2025 spans BOTH cars, so no hub number is printed as the 2025 headline. <b>Pre-refresh 2025 cars ONLY</b> (confirm by build date and VIN): the front driven hub <b>1044121-00-E</b> is verified in the 2020–2024 layer on an actual Tesla service invoice for a 2020 Model Y Dual Motor (same hub LH and RH; Tesla\'s earlier-manual torque for the front hub bolts is 85 Nm — earlier-car context). That layer\'s scope caution carries too: verified for the AWD front axle; the RWD front hub number was not verified in any pass — check by VIN on a RWD car. <b>Juniper 2025 cars:</b> no hub number verified from a Tesla source — confirm by VIN and drivetrain (AWD front hubs are driven; RWD front hubs differ). Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Drive Unit Oil Filter — 2025 Tesla Model Y (Gearbox Filter, Front/Rear Drive Units — OE 1095038-00-B Carried from 2020–2024 Verification)',
oemBrand: 'Tesla (OEM)', oemPart: '1095038-00-B',
rows: [
{ brand: 'Tesla (OEM)', part: '1095038-00-B', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: '1095038-00-B', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The Model Y has NO engine oil filter — this is the DRIVE UNIT gearbox oil filter <b>1095038-00-B</b>, <b>carried</b> from the verified 2020–2024 layer, where Tesla\'s own Service Manual procedure for the front drive unit names it (torque table lists the oil filter as a REPLACE item under this number; the rear 3DU procedure uses the same filter socket; Tesla torque 3 Nm + 135 degrees; coat the new filter\'s O-ring with fresh gearbox fluid). Changed with a gearbox fluid service, not on an engine-oil schedule — and batch 1257 verified from Tesla\'s 2025 service manual that the 2025 car\'s drive units and their KAF1 fluid service carry over, which is the system this filter serves. <b>Disclosed:</b> the live 2026 layer drops this partId entirely — that omission is recorded here, not treated as evidence the part changed — and no Tesla page read this run pins this filter number to the 2025 car specifically, hence the carried label: match the number on the filter removed. Carried, labelled carried, not dressed as 2025-verified. Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Windshield Washer Fluid — 2025 Tesla Model Y (Capacity HELD)',
oemBrand: 'Tesla spec', oemPart: 'Windshield washer fluid — appropriate washer fluid (capacity HELD: no Tesla figure verified)',
rows: [
{ brand: 'Tesla spec', part: 'Windshield washer fluid — appropriate washer fluid (capacity HELD: no Tesla figure verified)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Windshield washer fluid — appropriate washer fluid (capacity HELD: no Tesla figure verified)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held on the capacity:</b> Tesla\'s current Model Y Do It Yourself guide lists washer fluid as a <b>monthly check — top up if necessary</b> (recorded first-hand in the live 2026 layer, whose wording this entry follows) — but no Tesla source read in any year prints a reservoir capacity for the Model Y, so none is published here either; secondary figures circulating for the reservoir were not adopted, because no primary Tesla source names them. Use a quality windshield washer fluid (freeze-rated for your climate); never run the pump dry. This partId is new to the 2025 Model Y layer in this catalog (it exists previously only in the 2026 layer). Grey rows are placeholders only.'
},
{
partId: 'exterior-light-bulbs', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Exterior Light Bulbs — 2025 Tesla Model Y (NONE: All-LED, No Replaceable Bulbs — Carried Fact, Both 2025 Designs)',
oemBrand: 'Tesla spec', oemPart: 'Exterior lamps — all LED, no replaceable bulbs (pre-refresh and Juniper light-bar designs)',
rows: [
{ brand: 'Tesla spec', part: 'Exterior lamps — all LED, no replaceable bulbs (pre-refresh and Juniper light-bar designs)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Exterior lamps — all LED, no replaceable bulbs (pre-refresh and Juniper light-bar designs)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry: there is <b>no replaceable exterior bulb to buy</b> — every exterior lamp is an LED module. That fact is <b>carried</b> from the live 2026 layer and holds for BOTH cars inside the 2025 model year: the pre-refresh car\'s lamps are LED modules, and the Juniper car (from about February 2025) makes it more true, not less — a full-width front light bar with slim LED headlights below it and a full-width indirect-reflective LED rear light bar (design detail as recorded in the 2026 layer). A dead lamp is a lamp-assembly / module diagnosis, by VIN — and pre-refresh lamp assemblies do NOT fit the Juniper front or rear, so the build date decides the assembly even though neither car takes a bulb. This partId is new to the 2025 Model Y layer in this catalog (it exists previously only in the 2026 layer). Carried, labelled carried. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Coolant Pump (Electric Water Pump) — 2025 Tesla Model Y — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Electric coolant pump (each, by VIN) — number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Electric coolant pump (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Electric coolant pump (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the Model Y has no belt-driven water pump — coolant is moved by electric pump(s) in the thermal system — but no Tesla catalog line pinning an electric coolant pump number to the Model Y was verified in any year, in either neighbouring layer or this run, so no number is printed. This partId is new to the 2025 Model Y layer in this catalog (it exists previously only in the 2026 layer, held the same way). System context verified for 2025 in batch 1257: one G-48 / HTF-LS coolant spec serves the thermal system (see the coolant entry — never mix the two, and the build plant decides which is in the car); Tesla directs owners not to open the coolant reservoir — pump diagnosis is scan-tool, professional work. Confirm any pump number by VIN. Grey rows are placeholders only.'
},
// Batch 1263: Tesla Model Y 2025 engine-specs/charging layer — built 2026-12-16.
{
partId: 'engine-specs', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Electric Motors / Drivetrain — 2025 Tesla Model Y (EPA 2025 Motor Data: LR RWD 221 kW ACPM; LR AWD 91 + 183 kW ACPM — Single-Speed Drive, Verified For 2025 From EPA)',
oemBrand: 'Tesla spec', oemPart: 'Electric motors by trim (EPA FuelEconomy.gov 2025 detail pages): Long Range RWD — 221 kW ACPM 3-Phase, rear-drive; Long Range AWD — 91 and 183 kW ACPM 3-Phase; single-speed drive, Automatic (A1) in EPA listings',
rows: [
{ brand: 'Tesla spec', part: 'Electric motors by trim (EPA FuelEconomy.gov 2025 detail pages): Long Range RWD — 221 kW ACPM 3-Phase, rear-drive; Long Range AWD — 91 and 183 kW ACPM 3-Phase; single-speed drive, Automatic (A1) in EPA listings', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Electric motors by trim (EPA FuelEconomy.gov 2025 detail pages): Long Range RWD — 221 kW ACPM 3-Phase, rear-drive; Long Range AWD — 91 and 183 kW ACPM 3-Phase; single-speed drive, Automatic (A1) in EPA listings', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — verified for 2025 from a primary source read first-hand this run. EPA FuelEconomy.gov certifies <b>exactly THREE 2025 Model Y configurations, all Automatic (A1) on Electricity, 0 grams/mile tailpipe</b>: the <b>Long Range RWD — 125 MPGe combined (134 city / 117 hwy), 27 kWh/100 mi, 337 miles total range, $600/yr, electric motor/battery \'221 kW ACPM 3-Phase\', time to charge 12 hrs at 240V</b> (EPA detail page id 48771, opened in full); the <b>Long Range AWD — 117 MPGe (123 / 111), 29 kWh/100 mi, 311 miles, $650/yr, electric motor/battery \'91 and 183 kW ACPM 3-Phase\', time to charge 12 hrs at 240V</b> (EPA id 48770, opened in full); and the <b>Performance AWD — 104 MPGe (110 / 97), 32 kWh/100 mi, 277 miles, $750/yr</b> (EPA PowerSearch listing and mobile page id 48772, read first-hand). <b>Performance motor line, provenance stated:</b> EPA record 48772\'s motor descriptor \'135 and 200 kW ACPM 3-Phase\' and its 11.8 hrs at 240V charge time come from the EPA vehicles file as reproduced by independent mirrors read this run — the EPA detail page\'s text fetch does not render those two fields, so they sit here in the companion only and in no headline. The EPA listings name every configuration <b>Automatic (A1)</b> — a single-speed drive; there is no multi-speed gearbox and no engine of any kind, so any engine, engine-oil or spark-plug listing matched to this car is a catalog error. RWD cars have the rear motor only. <b>2025 caution:</b> these EPA ratings are the pre-refresh rating pattern — the 2025 model year also contains refreshed (Juniper) cars built from about February 2025, whose ratings sit under the 2026 record in EPA data (see batch 1257\'s research record); do not quote a Juniper car\'s range from this entry. This partId is new to the Model Y in this catalog (it exists for Model 3, Model S, Model X and Cybertruck, never Model Y). Grey rows are placeholders only.'
},
{
partId: 'battery-charger', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Charging Specifications — 2025 Tesla Model Y (The Charge-Port Pass: NACS Port At The Left Rear, Up To 48A AC Onboard, EPA 12 Hrs At 240V — DC Peak HELD)',
oemBrand: 'Tesla spec', oemPart: 'NACS inlet (left rear, in the tail light assembly); onboard AC up to 48A with the Long Range battery (Tesla 2025 Service Manual); EPA full charge 12 hrs at 240V (Long Range cars); DC peak HELD, see companion',
rows: [
{ brand: 'Tesla spec', part: 'NACS inlet (left rear, in the tail light assembly); onboard AC up to 48A with the Long Range battery (Tesla 2025 Service Manual); EPA full charge 12 hrs at 240V (Long Range cars); DC peak HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'NACS inlet (left rear, in the tail light assembly); onboard AC up to 48A with the Long Range battery (Tesla 2025 Service Manual); EPA full charge 12 hrs at 240V (Long Range cars); DC peak HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — this is the Model Y charge-port pass, built under this catalog\'s charging partId <b>\'battery-charger\'</b>: no \'charge-port\' partId exists in the catalog\'s part list, and every other Tesla charging entry (Model 3, Cybertruck) uses \'battery-charger\'. Verified for 2025 from primary sources read first-hand this run. <b>The port:</b> Tesla\'s Model Y Owner\'s Manual places the charge port <b>on the left side of the car, behind a door that is part of the rear tail light assembly</b>, and states all Tesla vehicles have a <b>North American Charging Standard (NACS)</b> charge port (with market/manufacture caveats in the book). <b>AC charging:</b> Tesla\'s 2025 Model Y Service Manual states the <b>Mobile Connector charges at a maximum of 32A, about 7.7 kW, on 240V</b>, and that with a <b>Wall Connector, Model Y accepts up to 48A when equipped with the Long Range Battery, about 11 kW</b> of charge power. <b>EPA charge times:</b> a full charge takes <b>12 hrs at 240V</b> on both Long Range cars (EPA detail pages 48771 / 48770, opened in full this run). <b>Held honestly:</b> the DC Supercharging peak — 250 kW is published everywhere in secondary coverage of this car, but no 2025-scoped Tesla primary source read this run prints it, so it is NOT headlined; Tesla Support\'s own generic figure is up to 200 miles added in 15 minutes at a Supercharger. Read your car\'s own charging screen for its peak rate. <b>Traps:</b> NACS is not a universal key — the owner\'s manual warns some cars lack the CCS communication protocol some third-party NACS DC stations require, and CCS-connector stations need an adapter and possibly a CCS retrofit; and 48A is the Long Range battery car\'s ceiling, not every Model Y\'s. Charge port door and inlet are serviced by VIN; a charge port fault is a diagnosis, not a guess-and-swap. Grey rows are placeholders only.'
},
{
partId: 'ac-compressor', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'A/C Compressor — 2025 Tesla Model Y (Electric Compressor) — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'A/C compressor (each, by VIN) — number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'A/C compressor (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'A/C compressor (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Tesla catalog line pinning an A/C compressor number to the Model Y was verified in any year, and none for 2025 this run — the same hold the live 2026 layer carries, followed here for the same reason. System facts verified for 2025 in batch 1259: an <b>electric</b> (high-voltage, not belt-driven) compressor on the refrigerant system in the A/C refrigerant entry (1,020 g charge; oil by compressor make — Sanden RB100EV / Denso ND-11, never mixed), and it also cools the Battery. Nothing about the compressor splits on the 2025 pre-refresh / Juniper build split on any evidence read — but no number is printed for either car. Certified-technician, high-voltage work. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'ac-condenser', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'A/C Condenser — 2025 Tesla Model Y — HELD (No Number Verified)',
oemBrand: 'Tesla (OEM)', oemPart: 'A/C condenser (each, by VIN) — number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'A/C condenser (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'A/C condenser (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no condenser number naming the Model Y was verified in a primary source in any year, and none for 2025 this run — the same hold the live 2026 layer carries. The 2025 split bites here in reverse: the pre-refresh car and the Juniper car (from about February 2025) wear different front fascias, so a condenser assumption carried from either design to the other is unsafe — confirm by build date and VIN, and match the number on the old part. Condenser work opens the refrigerant system (see the refrigerant entry — R1234yf or R134a by market label, 1,020 g) — plan desiccant and seals with the job, all by VIN. Certified-technician A/C work. Grey rows are placeholders only.'
},
{
partId: 'brake-caliper', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Brake Calipers — 2025 Tesla Model Y — HELD (No Numbers Verified)',
oemBrand: 'Tesla (OEM)', oemPart: 'Brake caliper (each, by corner/VIN) — numbers HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Brake caliper (each, by corner/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Brake caliper (each, by corner/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Tesla catalog line pinning a front or rear caliper number to the Model Y was verified in any year, and none for 2025 this run — the same hold the live 2026 layer carries. Service context carried from that layer\'s first-hand record: Tesla\'s current DIY guide prescribes <b>cleaning and lubricating brake calipers every year or 12,500 miles in salted-road areas</b>; a secondary schedule source reports cars built after February 2025 are exempt from that item — treat the exemption as unconfirmed until your car\'s manual says so (on a 2025 car that build line is exactly the pre-refresh / Juniper split, so check the door-jamb label). Base and Performance cars use different calipers (the rear pad entries split Base vs Sport for the same reason) and rear calipers integrate the electric parking brake. Confirm by VIN, corner and caliper make before ordering. Grey rows are placeholders only.'
},
{
partId: 'cv-axle', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Drive Shafts / CV Axles — 2025 Tesla Model Y (RWD Rear / AWD Front + Rear) — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Drive shaft / CV axle (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Drive shaft / CV axle (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Drive shaft / CV axle (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Tesla catalog line pinning a drive shaft / half-shaft number to the Model Y was verified in any year, and none for 2025 this run — the same hold the live 2026 layer carries. Layout, verified by the EPA 2025 record in the engine-specs entry: the Long Range RWD car drives the REAR wheels only (single 221 kW ACPM motor); Dual Motor cars add front shafts — a front CV axle order for an RWD car is a part for hardware the car does not have. Shafts mate to the drive units (KAF1 fluid — see the gearbox-fluid entry, verified for 2025 in batch 1257). Confirm by VIN, drivetrain and side. Grey rows are placeholders only.'
},
{
partId: 'power-steering-fluid', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Power Steering Fluid — 2025 Tesla Model Y (NONE: Electric Power Steering — Carried Fact)',
oemBrand: 'Tesla spec', oemPart: 'Power steering fluid — NONE (electric power steering)',
rows: [
{ brand: 'Tesla spec', part: 'Power steering fluid — NONE (electric power steering)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Power steering fluid — NONE (electric power steering)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'There is <b>no power steering fluid to buy or top up</b>: steering is electric power-assist and there is no hydraulic reservoir. <b>Carried fact</b> from every prior Model Y year and carried the same way by the live 2026 layer — neither 2025 design changes the principle (the Juniper car changes the tuning, not the system). Heavy steering or a steering warning is an electrical / steering-rack diagnosis, never a fluid top-up. Carried, labelled carried, not dressed as 2025-verified. Grey rows are placeholders only.'
},
{
partId: 'spare-tire-kit', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Spare Tire Kit — 2025 Tesla Model Y (NONE Fitted: Mobility Kit Instead — Carried Fact)',
oemBrand: 'Tesla spec', oemPart: 'Spare — NONE fitted; tire mobility / repair kit instead (kit number HELD)',
rows: [
{ brand: 'Tesla spec', part: 'Spare — NONE fitted; tire mobility / repair kit instead (kit number HELD)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Spare — NONE fitted; tire mobility / repair kit instead (kit number HELD)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry: the Model Y carries <b>no spare tire and no jack</b> in any year — flat-tire provision is a tire mobility / repair kit (sealant + compressor). That fact is <b>carried</b> from the verified Model Y layers and carried the same way by the live 2026 layer; it holds for both 2025 designs. Check the sealant expiry at every rotation. <b>Trap:</b> do not assume a Model 3 or aftermarket temporary spare fits — bolt pattern is shared (5x114.3, per the wheel entry) but load rating and clearance are the Model Y\'s own, and a 2025 Performance car\'s staggered wheels complicate any single spare further. No Tesla kit number was verified in any year, so none is printed. Carried, labelled carried. Grey rows are placeholders only.'
},
{
partId: 'wheel-rim', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Wheels / Rims — 2025 Tesla Model Y (19 / 20 / 21 in — Numbers HELD)',
oemBrand: 'Tesla spec', oemPart: 'Wheels — 19 in / 20 in / 21 in Performance (sizes from Tesla\'s Model Y Owner\'s Manual; Tesla wheel numbers HELD)',
rows: [
{ brand: 'Tesla spec', part: 'Wheels — 19 in / 20 in / 21 in Performance (sizes from Tesla\'s Model Y Owner\'s Manual; Tesla wheel numbers HELD)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Wheels — 19 in / 20 in / 21 in Performance (sizes from Tesla\'s Model Y Owner\'s Manual; Tesla wheel numbers HELD)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Fitment entry: the 2025 car\'s wheel sizes are <b>19 in, 20 in and 21 in (Performance, staggered)</b> — the sizes in Tesla\'s Model Y Owner\'s Manual as recorded in this catalog\'s live tire entry covering 2025 (255/45R19, 255/40R20, 255/35R21 front / 275/35R21 rear on Performance); bolt pattern <b>5x114.3</b>, centre bore <b>64.1 mm</b>, M14x1.5 lugs at <b>175 Nm</b> — carried from Tesla-published data in the live Model Y layers (the lug specs are verified for 2025 in batch 1259\'s lug-nuts entry). <b>2025 caution:</b> the 18 in base wheel belongs to the later Juniper-era record in the 2026 layer and is NOT claimed for 2025 here; Juniper 2025 cars wear new wheel designs, so a pre-refresh wheel design is not the refreshed car\'s fitment record even at the same diameter. No Tesla wheel part number was verified in any year, so none is printed — confirm by VIN and match the size/offset stamped on the wheel coming off. Carried sizes/spec, numbers held — labelled as such, not dressed as 2025-verified. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades-rear', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Rear Wiper Blade — 2025 Tesla Model Y (NONE: No Rear Wiper Fitted — Carried Fact)',
oemBrand: 'Tesla spec', oemPart: 'Rear wiper blade — NONE (no rear wiper fitted)',
rows: [
{ brand: 'Tesla spec', part: 'Rear wiper blade — NONE (no rear wiper fitted)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Rear wiper blade — NONE (no rear wiper fitted)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry: the Model Y has <b>no rear wiper</b> in any year — the sloping rear glass carries no wiper motor or blade, and neither 2025 design adds one (the Juniper car keeps the same arrangement). There is no rear blade to buy; any catalog selling a Model Y rear wiper blade is selling a part for hardware the car does not have. Rear visibility is kept by the rear camera — keep its lens clean. That fact is <b>carried</b> from the verified Model Y layers and carried the same way by the live 2026 layer. Carried, labelled carried, not dressed as 2025-verified. (The FRONT blades are a different entry — 2025 cars take the Juniper-connector set, see the wiper-blades entry.) Grey rows are placeholders only.'
},
// Batch 1267: Tesla Model Y 2025 final suspension/steering layer (2025 owed set closed) — built 2026-12-16.
{
partId: 'ball-joint', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Ball Joints — 2025 Tesla Model Y — HELD (No Numbers Verified)',
oemBrand: 'Tesla (OEM)', oemPart: 'Ball joint (each, by position/VIN) — numbers HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Ball joint (each, by position/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Ball joint (each, by position/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Tesla catalog line pinning a ball-joint number to the Model Y was verified in any year, and none for 2025 this run — the same hold the live 2026 layer carries, followed here for the same reason. <b>Verified 2025 service context (Tesla\'s 2025 Model Y Service Manual, read first-hand):</b> the manual\'s ball-joint service limits are <b>no axial or radial free play greater than 1 mm when inspected/loaded by hand, maximum breakaway torque 10 Nm</b>, and a dust boot fails on a crack over 19 mm long, a crack deeper than 30% of the local wall thickness, over 25% abrasion at the folded area, unseating, or a bond failure — inspect against those numbers, not by feel alone. The front suspension carries several ball joints per side (upper control arm, compliance link and lateral link to the knuckle), so \'the ball joint\' is never a sufficient order description — name the position. <b>Not asserted:</b> whether a 2025 joint, on either the pre-refresh or the Juniper car, is serviced separately or only with its arm/link — establish that on the car before ordering. <b>Trap:</b> Tesla SB-20-31-006 (the front-upper-arm ball-joint water-ingress reseal) covers certain cars through 2020 only and names no joint number — it does not verify a 2025 part. Confirm by position and VIN in Tesla EPC data, and match the part coming off. Grey rows are placeholders only.'
},
{
partId: 'shock-absorber', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Shock Absorbers / Dampers — 2025 Tesla Model Y (Pre-Refresh And Juniper Cars Differ) — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Shock absorber / damper (each / pair, by VIN/trim) — numbers HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Shock absorber / damper (each / pair, by VIN/trim) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Shock absorber / damper (each / pair, by VIN/trim) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Tesla catalog line pinning a damper number to the Model Y was verified in any year, and none for 2025 this run — the same hold the live 2026 layer carries. <b>Verified 2025 service context (Tesla\'s 2025 Model Y Service Manual, read first-hand):</b> both axles are <b>co-axial coil spring / telescopic damper</b> (front with the upper wishbone layout, rear multi-link), and the 2025 manual\'s front <b>Damper Coil - Front - Pair (Dual Motor)</b> procedure services the LH/RH front damper assemblies as units — upper mount nuts (x3) <b>23 Nm</b>, lower lateral link to strut <b>106 Nm</b>, stabilizer end-link nut <b>98 Nm (replace)</b> — with front ride height checked at <b>461 mm</b> fender-to-axle-centre and an alignment determination at the end. <b>The 2025 split bites hardest here:</b> that damper-coil procedure was released new in the 2025 (refreshed/Juniper) manual, and the 2026 layer records the Juniper car\'s retuned suspension — a pre-refresh 2025 car and a Juniper 2025 car do not share a verified damper record, so never order one design\'s damper for the other on model year alone. Tesla\'s own general rule also applies: suspension components do not need replacement in pairs unless a Service Bulletin states it — the \'always replace dampers in pairs\' line is shop practice, not a Tesla requirement printed for this car. Confirm by VIN, trim and build date. Grey rows are placeholders only.'
},
{
partId: 'steering-rack', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Steering Rack — 2025 Tesla Model Y (Electric Power Steering) — HELD',
oemBrand: 'Tesla (OEM)', oemPart: 'Steering rack / gear (each, by VIN) — number HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Steering rack / gear (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Steering rack / gear (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Tesla catalog line pinning a steering gear / rack number to the Model Y was verified in any year, and none for 2025 this run — the same hold the live 2026 layer carries. <b>Verified 2025 service context (Tesla\'s 2025 Model Y Service Manual, Steering Gear - LHD, read first-hand):</b> the gear is an <b>EPAS (electric) assembly</b> bolted to the front subframe — inner bolts (x2) <b>75 Nm</b>, outer bolts (x2) <b>47 Nm</b> — connected to an <b>electric steering column</b>, and the job ends with a <b>software reinstall</b> and an <b>EPAS alignment check / four-wheel alignment</b> determination; this is calibration-critical work, not a bolt-off/bolt-on swap. There is no hydraulic rack, pump or fluid on this car (see the power-steering-fluid entry — NONE, for 2025 in batch 1263). <b>Trap:</b> the only part number on the manual\'s steering-gear page, <b>1111523-00-A</b>, is the steering-column-to-gear <b>bolt</b> (replace) — it is not the rack number and is printed here only to stop it being mistaken for one. The 2025 split applies on the column side too: Juniper cars delete the indicator/gear stalks for wheel buttons and screen shifting (per the 2026 layer\'s record), while pre-refresh 2025 cars keep stalks — column-side hardware is not interchangeable on model year alone. Confirm the gear by VIN. Grey rows are placeholders only.'
},
{
partId: 'sway-bar-bushing', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Sway Bar Bushings — 2025 Tesla Model Y — HELD (No Numbers Or Bar Diameter Verified)',
oemBrand: 'Tesla (OEM)', oemPart: 'Stabilizer bushings (pair, by position/VIN) — numbers HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Stabilizer bushings (pair, by position/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Stabilizer bushings (pair, by position/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Tesla catalog line pinning a stabilizer-bushing number — and no Tesla page printing a stabilizer-bar diameter — for the Model Y was verified in any year, and none for 2025 this run — the same hold the live 2026 layer carries. <b>Verified 2025 service context (Tesla\'s 2025 Model Y Service Manual, read first-hand):</b> the front suspension specification names a <b>stabilizer bar</b> (the rear bar and its links are likewise serviced in the manual — rear bar-to-subframe bolts are check-torqued in its rear-suspension procedure), and the manual\'s general <b>bushing service limits</b> govern these rubber parts: a bushing demonstrating a <b>20% or greater decay in stiffness</b> versus a new part should be replaced, and bushing <b>play is 0 mm</b> (elastic play allowed, no contact with other surfaces) — while rubber folds and non-detrimental cracks alone are NOT a replacement reason. <b>Trap:</b> bushings are sized to the bar, and bar diameters published in secondary/Juniper-era coverage were seen this run but are NOT printed here because no primary Tesla source read this run states one — and the pre-refresh and Juniper 2025 cars cannot be assumed to share a bar. Measure the bar on the car with a caliper and confirm by position and VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'tie-rod-end', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Tie Rod Ends — 2025 Tesla Model Y — HELD (No Numbers Verified)',
oemBrand: 'Tesla (OEM)', oemPart: 'Tie rod end (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Tesla (OEM)', part: 'Tie rod end (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Tie rod end (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Tesla catalog line pinning a tie-rod-end number to the Model Y was verified in any year, and none for 2025 this run — the same hold the live 2026 layer carries. <b>Verified 2025 service context (Tesla\'s 2025 Model Y Service Manual, Tie Rod Outer - LH, read first-hand):</b> inner and outer tie rods are separate parts; the outer is serviced per side (LH procedure, RH by its own correction code) — <b>witness-mark the tie rod and jamb nut and record the number of rotations</b> on removal so toe is approximately preserved, jamb nut <b>80 Nm</b> (reuse), and the nut attaching the outer end to the front knuckle is <b>replace, 180 Nm</b>; an EPAS / four-wheel alignment determination follows the job — treat an alignment as part of the job, not an optional extra. <b>Trap:</b> the number on that manual page, <b>1109263-00-A</b>, is the knuckle <b>nut</b>\'s number, not the tie-rod end\'s — printed here only to stop it being mistaken for one. Steering is electric, so no hydraulic parts belong here. The 2025 pre-refresh / Juniper split is not split out in any tie-rod evidence read — do not assume either design\'s end fits the other; confirm by side and VIN and compare thread and taper against the end coming off. Grey rows are placeholders only.'
},
{
partId: 'abs-wheel-speed-sensor', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Wheel Speed Sensors — 2025 Tesla Model Y (Knuckle-Mounted, T30, 5 Nm — Numbers HELD)',
oemBrand: 'Tesla spec', oemPart: 'Front/rear ABS wheel speed sensors — numbers HELD',
rows: [
{ brand: 'Tesla spec', part: 'Front/rear ABS wheel speed sensors — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Front/rear ABS wheel speed sensors — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no Tesla catalog line pinning a wheel speed sensor number to the 2025 Model Y was verified this run. <b>Verified 2025 service context (Tesla 2025 Model Y Service Manual, read first-hand):</b> front and rear sensors are <b>knuckle-mounted, one bolt, 5 Nm, Torx T30, bolt reused</b> (front correction code 3310020102; the front harness clips x5 to the front upper control arm), and after fitting Tesla directs a <b>test drive at a minimum of 25 mph in a straight line for at least five seconds</b> so the ESP internal checks complete and faults clear. Four corners are not assumed to share a number or harness length — order by corner and VIN, and match the sensor coming off. Grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'A/C Compressor Oil — 2025 Tesla Model Y (ND-11 Denso vs RB100EV Sanden — Do Not Mix)',
oemBrand: 'Tesla (OEM)', oemPart: 'Denso: ND-11 1031093-00-A / 1108849-00-A; Sanden: RB100EV 1994534-00-A / 1031093-01-A',
rows: [
{ brand: 'Tesla (OEM)', part: 'Denso: ND-11 1031093-00-A / 1108849-00-A; Sanden: RB100EV 1994534-00-A / 1031093-01-A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM)', part: 'Denso: ND-11 1031093-00-A / 1108849-00-A; Sanden: RB100EV 1994534-00-A / 1031093-01-A', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2025 in Tesla\'s 2025 Model Y Service Manual, Fluids and Capacities, read first-hand: <b>select the oil by compressor maker and do not mix types — Sanden compressors take RB100EV (1994534-00-A or 1031093-01-A); Denso compressors take ND-11 (1031093-00-A or 1108849-00-A)</b>. Total A/C oil for this heat-pump car is <b>256 g (250 g minimum, 262 g maximum)</b>; both oils have density <b>0.98 g/ml at 15 C</b> for gram-to-ml conversion. Replace only the amount removed, measured — never add a full total on top of what remains, and never use PAG oil on assumption. Grey rows.'
},
{
partId: 'ac-desiccant', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'A/C Desiccant Bag — 2025 Tesla Model Y (Heat Pump — Bag Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Desiccant bag, heat pump system — bag part number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Desiccant bag, heat pump system — bag part number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Desiccant bag, heat pump system — bag part number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no Tesla page read this run prints the desiccant bag\'s own part number for the Model Y, in any year. <b>Verified 2025 service context (Tesla Model Y Service Manual procedures, read first-hand):</b> the bag lives in the <b>accumulator</b>, is removed and replaced as its own Desiccant (Remove and Replace) procedure, and a <b>new desiccant is installed as part of compressor replacement and of an A/C system flush for unknown oil quantity</b> — treat a compressor failure or an opened/contaminated system as a bag job too, not a compressor-only job. Weigh the old bag per Tesla procedure to account for trapped oil. No replacement interval is headlined here: no 2025 Model Y primary page read this run prints one, and the Model 3 interval is not imported across models. Order by VIN. Grey rows.'
},
{
partId: 'brake-hose', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Brake Hoses — 2025 Tesla Model Y (Caliper Bolt 42 Nm, Replace — Numbers HELD)',
oemBrand: 'Tesla spec', oemPart: 'Front/rear flexible brake hoses — numbers HELD',
rows: [
{ brand: 'Tesla spec', part: 'Front/rear flexible brake hoses — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Front/rear flexible brake hoses — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no Tesla catalog line pinning a brake hose number to the 2025 Model Y was verified this run. <b>Verified service context (Tesla Model Y Service Manual, read first-hand):</b> the front flexible hose bolts to the caliper at <b>42 Nm</b> and its <b>bolt and washers (x2) are captive and cannot be reused</b>; the rear hose assembly in the 2025 manual likewise takes a <b>42 Nm caliper bolt, marked Replace — a new bolt comes with the hose assembly</b> — plus a <b>16 Nm</b> brake-line nut and a <b>15 Nm</b> bolt to the vehicle. Bleed the serviced caliper afterwards and road-test. Hoses are corner-specific; never fit a hose that has been twisted, and confirm by corner and VIN. Grey rows.'
},
{
partId: 'complete-transmission', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Drive Units — 2025 Tesla Model Y (Single-Speed Front/Rear Drive Units — Numbers HELD)',
oemBrand: 'Tesla spec', oemPart: 'Front/rear drive units (single-speed) — numbers HELD',
rows: [
{ brand: 'Tesla spec', part: 'Front/rear drive units (single-speed) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Front/rear drive units (single-speed) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no Tesla catalog line pinning a drive unit number to the 2025 Model Y was verified this run. This car has <b>no conventional transmission</b>: drive is by single-speed drive unit(s) — rear only on RWD cars, front and rear on AWD cars (EPA lists the 2025 cars as Automatic (A1); motor ratings are in the engine-specs entry: 221 kW ACPM rear-drive, 91 + 183 kW ACPM AWD). Drive units are serviced as assemblies under Tesla drive-unit procedures with HV disablement, coolant and suspension work involved; the gearbox fluid itself is catalogued separately in the reduction-gear-fluid entry (KAF1 transition). A drive unit is a diagnosis-and-VIN order, never a parts-counter guess. Grey rows.'
},
{
partId: 'coolant-reservoir', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Coolant Reservoir — 2025 Tesla Model Y (Do Not Open Casually; Lifetime Coolant — Numbers HELD)',
oemBrand: 'Tesla spec', oemPart: 'Coolant reservoir/cap — numbers HELD',
rows: [
{ brand: 'Tesla spec', part: 'Coolant reservoir/cap — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Coolant reservoir/cap — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no Tesla catalog line pinning a reservoir or cap number to the 2025 Model Y was verified this run. <b>Verified owner-book context (2025 Model Y Owner\'s Manual, read first-hand):</b> battery coolant <b>does not need to be replaced for the life of the vehicle under most circumstances</b>, levels should only be checked by Tesla or a professional shop, and <b>any damage caused by opening the battery coolant reservoir is excluded from the warranty</b> — do not remove the filler cap and do not add fluid; a low-level touchscreen warning means stop and contact Tesla. The coolant spec itself (G-48 vs Texas-built HTF-LS) is in the coolant-antifreeze entry and governs here. Grey rows.'
},
{
partId: 'electric-parking-brake-actuator', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Electric Parking Brake Motor — 2025 Tesla Model Y (Separately Serviceable Rear Caliper Motor — Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Rear EPB caliper motor (each, by side/VIN) — motor number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Rear EPB caliper motor (each, by side/VIN) — motor number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Rear EPB caliper motor (each, by side/VIN) — motor number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Serviceability verified for 2025</b> (Tesla 2025 Model Y Service Manual, Brake Caliper Motor - Rear - LH procedure, released new 2025-10-02, read first-hand): unlike a caliper-assembly-only design, the rear EPB <b>motor is serviced separately from the caliper</b> — the old motor is removed and discarded, a <b>new O-ring</b> is fitted, and the new motor bolts on with <b>2 bolts (5 mm hex) at 10.8 Nm, bolts and O-ring replaced and provided in the service kit</b>. Work starts and ends in <b>EPB Service Mode (PROC_EPB_X_SERVICE-MODE, BOTH/START)</b> — never pry a rear piston back live. The motor\'s own part number was not printed on the pages read, so it stays HELD; order by side and VIN. Grey rows.'
},
{
partId: 'ev-system-coolant', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Cooling System Capacity — 2025 Tesla Model Y (Dry Fill 13.5–18.4 L by Pack/Drive)',
oemBrand: 'Tesla spec', oemPart: 'Dry fill: 13.5 L (Structural Pack RWD) / 16.6 L (Structural Pack AWD); 14.6 L RWD SR LFP60 / 16.3 L RWD 2170 E1 / 16.7 L AWD 2170 E1 / 18.4 L AWD 2170 E3',
rows: [
{ brand: 'Tesla spec', part: 'Dry fill: 13.5 L (Structural Pack RWD) / 16.6 L (Structural Pack AWD); 14.6 L RWD SR LFP60 / 16.3 L RWD 2170 E1 / 16.7 L AWD 2170 E1 / 18.4 L AWD 2170 E3', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Dry fill: 13.5 L (Structural Pack RWD) / 16.6 L (Structural Pack AWD); 14.6 L RWD SR LFP60 / 16.3 L RWD 2170 E1 / 16.7 L AWD 2170 E1 / 18.4 L AWD 2170 E3', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2025 in Tesla\'s 2025 Model Y Service Manual, Fluids and Capacities, read first-hand: cooling system filled from dry is <b>13.5 L (Structural Pack, RWD) or 16.6 L (Structural Pack, AWD)</b>, and for the non-structural packs <b>14.6 L (RWD SR LFP60), 16.3 L (RWD 2170 E1), 16.7 L (AWD 2170 E1) or 18.4 L (AWD 2170 E3)</b> — nearly five litres spread by pack and drive, so one jug count for all Model Ys is wrong. Tesla notes these are manufacturing capacities and some fluid remains in the system during service. The fluid itself is catalogued separately (coolant-antifreeze entry: G-48 1029320-00-A, Texas-built HTF-LS 1734463-00-A), and the owner book says battery coolant normally lasts the life of the vehicle — this is a repair capacity reference, not a flush invitation. Grey rows.'
},
{
partId: 'headlight-bulb', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Headlight — 2025 Tesla Model Y (LED Assembly — No Replaceable Bulb)',
oemBrand: 'Tesla spec', oemPart: 'Sealed LED headlight assembly — no bulb number exists',
rows: [
{ brand: 'Tesla spec', part: 'Sealed LED headlight assembly — no bulb number exists', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Sealed LED headlight assembly — no bulb number exists', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified-negative entry: the Model Y headlights are <b>sealed LED assemblies</b> — Tesla\'s service information services the headlight as an assembly (Headlight - LH Remove and Replace, followed by a headlight adjustment procedure), and there is <b>no replaceable bulb and no bulb size</b> for this car, so any listing selling a headlight bulb for a 2025 Model Y by bulb size is guessing. A failed lamp is an assembly diagnosis, ordered by side and VIN. <b>2025 split:</b> pre-refresh and refreshed (Juniper) 2025 cars carry different lamp designs (the Juniper car\'s light-bar styling is recorded in the exterior-light-bulbs entry) — never order one design\'s lamp for the other on model year alone. Assembly numbers are HELD: no Tesla catalog page read this run publishes them. Grey rows by design.'
},
{
partId: 'hybrid-battery-pack', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'High-Voltage Battery Pack — 2025 Tesla Model Y (Liquid-Cooled Li-ion — Number/kWh HELD)',
oemBrand: 'Tesla spec', oemPart: 'HV battery pack — number/kWh HELD',
rows: [
{ brand: 'Tesla spec', part: 'HV battery pack — number/kWh HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'HV battery pack — number/kWh HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no Tesla primary source read this run prints the 2025 Model Y pack\'s part number, capacity in kWh, or nominal voltage — secondary teardown and review figures for kWh/chemistry were seen and deliberately NOT used, and no Model 3 or Cybertruck pack figure is imported across models. <b>Verified context:</b> the pack is the liquid-cooled lithium-ion high-voltage battery whose motors and charge times are EPA-verified in the engine-specs and battery-charger entries (EPA 2025: 221 kW ACPM RWD, 91 + 183 kW ACPM AWD, 12 hrs at 240V), and the 2025 Owner\'s Manual states the <b>high voltage system has no user-serviceable parts — do not disassemble, remove or replace high voltage components, cables or connectors</b>. Pack service is Tesla-service work, never a parts-counter swap. Grey rows.'
},
// Batches 1293+1295: Tesla Model Y 2025 closeout x8 + GMC Acadia 2024 first layer x10 — built 2026-12-16.
{
partId: 'fog-light', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Fog Light — 2025 Tesla Model Y (Split Year: Pre-Refresh Cars Have Front Turn/Fog Lamps, Juniper Cars Reportedly None — Numbers HELD)',
oemBrand: 'Tesla spec', oemPart: 'Front turn signal / fog lamp assembly (each, by side/VIN) — number HELD for 2025',
rows: [
{ brand: 'Tesla spec', part: 'Front turn signal / fog lamp assembly (each, by side/VIN) — number HELD for 2025', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Front turn signal / fog lamp assembly (each, by side/VIN) — number HELD for 2025', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly — this partId splits inside the 2025 model year and no single answer covers it. <b>Pre-refresh 2025 cars (verified, Tesla 2020–2024 Model Y Service Manual, read first-hand — the design early-2025 cars share):</b> the front lamp in the fascia corner is a combined <b>turn signal / fog LED assembly</b>, serviced as a unit (Light - Turn Signal / Fog - Front - LH, correction code 17404002): fascia bolt <b>2.8 Nm, Torx T25, reused</b>, accessed through the wheel-arch liner, and the fog lights are <b>aim-adjusted to specification after fitting</b>. There is no replaceable fog bulb. <b>Juniper (refreshed) 2025 cars:</b> secondary press/review reports are unanimous that the refresh <b>deletes the separate fog lights</b> (full-width front light bar, headlights low in the bumper) — but no Tesla primary page read this run states that, so it is reported here as secondary, not Tesla-verified, and this entry is NOT marked verified-negative for the year. No lamp number is printed for either design: the pre-refresh numbers circulating on retailer pages were deliberately not used. Look at the car first — light bar means no fog lamp exists to order; corner lamps mean order by side and VIN. Grey rows.'
},
{
partId: 'front-control-arm', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Front Control Arms — 2025 Tesla Model Y (Upper + Lower Lateral + Lower Compliance, by Side — Numbers HELD)',
oemBrand: 'Tesla spec', oemPart: 'Front control arms (upper / lower lateral / lower compliance, each, by side/VIN) — numbers HELD for 2025',
rows: [
{ brand: 'Tesla spec', part: 'Front control arms (upper / lower lateral / lower compliance, each, by side/VIN) — numbers HELD for 2025', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Front control arms (upper / lower lateral / lower compliance, each, by side/VIN) — numbers HELD for 2025', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly, and consistent with the consolidated control-arm entry for this same car and year: no Tesla catalog line pinning a front arm number to the 2025 Model Y was verified this run, and the 2025 year spans the pre-refresh car AND the retuned Juniper suspension, so no single set of arm numbers covers the year. <b>Verified service context (Tesla Model Y Service Manual procedures, read first-hand):</b> each front corner is THREE separate arms — the <b>front upper control arm (FUCA)</b>, the <b>front lower lateral link</b> and the <b>front lower compliance (aft) link</b> — each serviced on its own procedure, so \'front control arm\' is never one part: name the position. On the structural-pack pre-refresh procedure the upper arm torques are <b>50 Nm (x2, to the body, set at 120–130 mm ride height)</b> and <b>56 Nm (bolt + NEW nut, to the knuckle)</b>, and Tesla\'s alignment-requirement table calls for an <b>EPAS alignment check (EC)</b> after a FUCA replacement and a <b>four-wheel alignment check (AC)</b> after a lateral/compliance link replacement. The fastener numbers printed in those tables are bolt/nut numbers, not arm numbers, and were not used as arm numbers. Juniper cars: confirm every arm by VIN and match the number on the old arm. Grey rows.'
},
{
partId: 'half-shaft-drive-axle', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Half-Shaft / Drive Axle — 2025 Tesla Model Y (Front on AWD, Rear on All Cars, by Side — Numbers HELD)',
oemBrand: 'Tesla spec', oemPart: 'Half-shaft / drive axle (each, by axle, side and VIN) — numbers HELD for 2025',
rows: [
{ brand: 'Tesla spec', part: 'Half-shaft / drive axle (each, by axle, side and VIN) — numbers HELD for 2025', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Half-shaft / drive axle (each, by axle, side and VIN) — numbers HELD for 2025', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly, and consistent with the cv-axle entry for this same car and year (same physical shafts under the catalog\'s other partId): no Tesla catalog line pinning a half-shaft number to the Model Y was verified in any year, and none for 2025 this run. <b>Layout (EPA-verified in the engine-specs entry):</b> RWD cars drive the rear wheels only — rear shafts only; Dual Motor cars add a front drive unit and front shafts, so a front shaft order for an RWD car is a part for hardware the car does not have. <b>Verified service context (Tesla Model Y Service Manual, Halfshaft - Front Drive Unit - LH, read first-hand):</b> the shaft is pulled from the drive unit with an axle-remover cable and slide hammer after the knuckle is folded aside, the <b>halfshaft nut and washers are removed and discarded — always fit new</b>, and on install about <b>1 gram of Molykote M-77 paste goes on the hub mating face only, never on the splines</b>; pull the inner cup afterwards to confirm the circlip has locked. Shafts are axle-, side- and drivetrain-specific — order by VIN, and never reuse the nut. Grey rows.'
},
{
partId: 'key-fob', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Key Fob — 2025 Tesla Model Y (Optional Purchased Accessory, 3 Buttons — Fob Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Key fob accessory (each) — fob part number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Key fob accessory (each) — fob part number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Key fob accessory (each) — fob part number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no Tesla page read this run prints the key fob\'s own part number for the Model Y. <b>Verified owner-book context (2025 Model Y Owner\'s Manual, Keys, read first-hand):</b> the fob is an <b>optional purchased accessory</b> (\'if you have purchased the key fob accessory\') — the car is delivered on <b>phone key + two key cards</b>, and the fob is a miniature Model Y with <b>three buttons</b> (front trunk double-click; lock/unlock; rear trunk double-click, hold 1–2 seconds for the charge port door), <b>passive locking/unlocking within about two metres</b>, and a dead-battery fallback: scan the fob on the driver\'s door-pillar card reader to drive. One fob works with only one Model Y at a time for passive entry, and the car holds up to 19 keys total. The fob\'s battery is catalogued separately in the key-fob-battery entry (<b>CR2032, carried</b>) — a fob listing that does not state its cell, or a cell listing sold as a fob, is the trap here. Buy the fob from Tesla by account/VIN so it pairs; a used fob must be re-authenticated to your car. Grey rows.'
},
{
partId: 'radiator', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Radiator — 2025 Tesla Model Y (Cooling Fan Module Radiator — Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Radiator (cooling fan module) — number HELD for 2025',
rows: [
{ brand: 'Tesla spec', part: 'Radiator (cooling fan module) — number HELD for 2025', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Radiator (cooling fan module) — number HELD for 2025', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no Tesla catalog line pinning a radiator number to the 2025 Model Y was verified this run. <b>Verified 2025 service context (Tesla 2025 Model Y Service Manual, Radiator (Remove and Replace), correction code 1830010302, FRT 1.20, read first-hand):</b> this EV radiator is the low-temperature cooling-system radiator carried in the <b>cooling fan module</b> — the fan module comes out, the active grille shutter comes off it, and the radiator <b>slides out of its holding mounts on locking tabs</b>. The <b>stone guard transfers only when the old radiator has one and the new radiator does not</b> — check before ordering, because that decides which assembly you need. After fitting, Tesla runs <b>PROC_VC_X_RESET-RADIATOR-UA-INDEX</b> via Toolbox, and the system is vacuum-refilled (capacities and coolant spec live in the ev-system-coolant and coolant-antifreeze entries — never top this system from the reservoir casually). The owner\'s manual likewise treats radiator clogging as a Service > Maintenance check item. Order by VIN; a radiator sold for the pre-refresh car is not assumed to fit the Juniper front end. Grey rows.'
},
{
partId: 'spare-tire', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Spare Tire — 2025 Tesla Model Y (NONE Fitted — Verified-Negative, Carried Fact)',
oemBrand: 'Tesla spec', oemPart: 'Spare tire — NONE fitted (no spare, jack or lug wrench supplied)',
rows: [
{ brand: 'Tesla spec', part: 'Spare tire — NONE fitted (no spare, jack or lug wrench supplied)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Spare tire — NONE fitted (no spare, jack or lug wrench supplied)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified-negative entry: the Model Y is supplied with <b>no spare tire, no jack and no lug wrench</b> — there is no spare part number to buy because the car was never fitted with one. That fact is <b>carried</b> from the verified Model Y layers and is carried the same way by the live spare-tire-kit entry for this car and year; it holds for both 2025 designs, pre-refresh and Juniper. Tesla\'s own flat-tire provision is the <b>temporary tire repair kit</b> (see the tire-repair-kit entry) plus <b>Roadside Assistance</b> — the 2025 Owner\'s Manual\'s flat-tire section is the repair-kit procedure, not a spare change. <b>Trap:</b> do not assume a Model 3 or aftermarket temporary spare fits — bolt pattern is shared (5x114.3, per the wheel entry) but load rating and clearance are the Model Y\'s own, and a Performance car\'s staggered wheels complicate any single spare further; anything you carry is an accessory choice, never the factory spare. Carried, labelled carried. Grey rows are placeholders only — there is no listing to hunt, ever.'
},
{
partId: 'tire-repair-kit', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Tire Repair Kit — 2025 Tesla Model Y (Tesla Air Compressor + Tire Repair Kit 3.0 — Kit Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Temporary tire repair kit (Tesla Shop Air Compressor + Tire Repair Kit 3.0, Model Y version) — kit part number HELD',
rows: [
{ brand: 'Tesla spec', part: 'Temporary tire repair kit (Tesla Shop Air Compressor + Tire Repair Kit 3.0, Model Y version) — kit part number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Temporary tire repair kit (Tesla Shop Air Compressor + Tire Repair Kit 3.0, Model Y version) — kit part number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The kit is Tesla-verified; only its part number is held — no Tesla page read this run prints a kit part number, so none is shown. <b>Verified (2025 Model Y Owner\'s Manual, Temporary Tire Repair Kit, read first-hand; Tesla Shop Air Compressor + Tire Repair Kit 3.0 page):</b> the Model Y version of Tesla\'s kit is <b>air compressor + extension cable + storage bag + one sealant bottle/canister</b>, plugged into a low-voltage outlet. It is a <b>temporary repair only</b>: seal, drive within the speed limit on the kit\'s sticker for about 10 minutes to distribute the sealant, re-inflate, and repair or replace the tire as soon as possible. Tesla\'s limits: tread holes <b>no greater than 1/4 in (6 mm)</b> — larger punctures, severe tread damage, a <b>damaged sidewall, a ripped tire or a tire off the rim go to Roadside Assistance</b>; never drive on a deflated tire, never remove an embedded object, and never run the compressor over <b>20 consecutive minutes</b> per the manual. Tesla Shop adds: see a tire specialist <b>before 62 miles (100 km)</b> on a repaired tire. The sealant canister has an <b>expiration date</b> — check it at every rotation, and refills come from Tesla Shop. Note the kit is a purchase, not factory-fitted equipment — check whether your car actually carries one. Grey rows.'
},
{
partId: 'windshield', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025, motor: 'Electric',
title: 'Windshield — 2025 Tesla Model Y (Bonded Glass, Camera + Heater + Humidity Sensor — Glass Number HELD)',
oemBrand: 'Tesla spec', oemPart: 'Windshield glass assembly (by VIN/configuration) — glass number HELD for 2025',
rows: [
{ brand: 'Tesla spec', part: 'Windshield glass assembly (by VIN/configuration) — glass number HELD for 2025', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla spec', part: 'Windshield glass assembly (by VIN/configuration) — glass number HELD for 2025', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held honestly: no Tesla catalog line pinning a windshield glass number to the 2025 Model Y was verified this run — and the 2025 manual itself proves there is more than one: after fitting, Tesla directs <b>Service Mode > Thermal > Configure Windshield — select the part number of the windshield that was just installed from the dropdown menu</b>, so the glass is configuration-specific and the page prints none of the numbers. <b>Verified 2025 service context (Tesla 2025 Model Y Service Manual, Windshield (LHD) (Remove and Replace), correction code 1020030302, FRT 1.80, read first-hand):</b> the bonded glass carries the <b>windshield heater connector, the humidity/temperature sensor and the forward-facing camera</b> — the camera comes off before cutting and goes back with a <b>pitch verification</b> afterwards, the urethane bead opening is <b>8 mm wide x 13 mm tall</b>, the glass is cut out with the WRD Spider 3 kit with the drill clutch set to 1, and the car is driven by the customer afterwards to complete camera calibration (DAS unavailable until then). Glass is a VIN/configuration order through Tesla or a Tesla-approved glass installer — never a year-only order, and pre-refresh glass is not assumed to fit a Juniper car. Grey rows.'
}
], [2536,2537,2539,2541,2543,2545,2547,2552,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,21152,21153,21154,21155,21156,21157,21158,21159,21160,21161,21162,21163,21164,21165,21166,21167,21168,21169,21170,21171,21172,21173,21174,21175,21176,21177,21178,21179,21180,21181,21182,21183,21184,21185,21186,21187,21188,21189,21190,21191,21192,21193,24999,25000,25001,25002,25003,25004,25005,25006,25007,25008,25009,25010,25021,25022,25023,25024,25025,25026,25027,25028,25029,25030,25061,25062,25063,25064,25065,25066,25067,25068,25069,25070,25100,25101,25102,25103,25104,25477,25478,25479,25480,25481,25482,25483,25484,25485,25486,25487,25488,25489,25490,25491,25492,25493,25494]);
