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
},
// Batch 2206: Tesla Model Y 2020-2024 whole-car build - 2026-12-26
{
partId: 'engine-air-filter', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Engine Air Filter — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Air Filter - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Air Filter - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Air Filter - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Spark Plugs — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Spark Plugs - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Spark Plugs - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Spark Plugs - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'engine-oil', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Engine Oil — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Oil - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Oil - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Oil - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Hybrid Transaxle Fluid — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hybrid Transaxle Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Transaxle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Transaxle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'power-steering-fluid', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Power Steering Fluid — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Power Steering Fluid - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Power Steering Fluid - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Power Steering Fluid - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'drain-plug-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Oil Drain Plug Gasket — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Drain Plug Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Drain Plug Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Drain Plug Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Ignition Coils — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Ignition Coils - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Ignition Coils - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Ignition Coils - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'differential-fluid', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Differential Fluid — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Differential Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Differential Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Differential Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Fuel — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'spare-tire-kit', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Spare Tire — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Spare Tire - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Spare Tire - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Spare Tire - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exterior-light-bulbs', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Exterior Light Bulbs — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Exterior Light Bulbs - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Exterior Light Bulbs - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Exterior Light Bulbs - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-specs', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Engine Specifications — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Specifications - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Specifications - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Specifications - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-fluid', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Windshield Washer Fluid — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Windshield Washer Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Windshield Washer Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Windshield Washer Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'glow-plugs', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Glow Plugs — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Glow Plugs - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Glow Plugs - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Glow Plugs - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-pump', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Oil Pump — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Pump - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Pump - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Pump - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'timing-belt-kit', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Timing Belt Kit — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Timing Belt Kit - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Timing Belt Kit - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Timing Belt Kit - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'timing-chain', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Timing Chain — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Timing Chain - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Timing Chain - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Timing Chain - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'timing-chain-kit', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Timing Chain Kit — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Timing Chain Kit - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Timing Chain Kit - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Timing Chain Kit - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'timing-chain-tensioner', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Timing Chain Tensioner — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Timing Chain Tensioner - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Timing Chain Tensioner - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Timing Chain Tensioner - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'engine-mount', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Engine Mount — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Mount - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Mount - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Valve Cover Gasket — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Valve Cover Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Valve Cover Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Valve Cover Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'engine-valve-springs', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Engine Valve Springs — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Valve Springs - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Valve Springs - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Valve Springs - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'camshaft-position-sensor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Camshaft Position Sensor — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Camshaft Position Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Camshaft Position Sensor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Camshaft Position Sensor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'crankshaft-position-sensor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Crankshaft Position Sensor — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Crankshaft Position Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Crankshaft Position Sensor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Crankshaft Position Sensor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'coolant-temperature-sensor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Coolant Temperature Sensor — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Coolant Temperature Sensor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Coolant Temperature Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Coolant Temperature Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'knock-sensor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Knock Sensor — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Knock Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Knock Sensor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Knock Sensor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'mass-air-flow-sensor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Mass Air Flow Sensor — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Mass Air Flow Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Mass Air Flow Sensor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Mass Air Flow Sensor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'timing-cover-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Timing Cover Gasket — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Timing Cover Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Timing Cover Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Timing Cover Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-gallery-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Oil Gallery Gasket — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Gallery Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Gallery Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Gallery Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-pan-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Oil Pan Gasket — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Pan Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Pan Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Pan Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'head-gasket-set', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Head Gasket Set — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Head Gasket Set - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Head Gasket Set - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Head Gasket Set - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'intake-manifold-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Intake Manifold Gasket — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Intake Manifold Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Intake Manifold Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Intake Manifold Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbocharger', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Turbocharger — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turbocharger - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turbocharger - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turbocharger - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'diverter-valve', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Diverter Valve (Turbo Bypass) — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Diverter Valve (Turbo Bypass) - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Diverter Valve (Turbo Bypass) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Diverter Valve (Turbo Bypass) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'pcv-valve', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'PCV Valve — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'PCV Valve - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'PCV Valve - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'PCV Valve - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'purge-control-valve', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Purge Control Valve — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Purge Control Valve - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Purge Control Valve - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Purge Control Valve - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'evap-canister', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'EVAP Canister — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'EVAP Canister - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'EVAP Canister - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'EVAP Canister - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'canister-close-valve', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Canister Close Valve — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Canister Close Valve - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Canister Close Valve - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Canister Close Valve - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'pcv-hose', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'PCV Hose — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'PCV Hose - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'PCV Hose - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'PCV Hose - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'crank-position-sensor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Crankshaft Position Sensor — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Crankshaft Position Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Crankshaft Position Sensor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Crankshaft Position Sensor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'cam-position-sensor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Camshaft Position Sensor — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Camshaft Position Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Camshaft Position Sensor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Camshaft Position Sensor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'throttle-body-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Throttle Body Gasket — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Throttle Body Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Throttle Body Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Throttle Body Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-filter-housing-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Oil Filter Bracket Gasket — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Filter Bracket Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Filter Bracket Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Filter Bracket Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-cooler-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Oil Cooler Gasket — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Cooler Gasket - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Cooler Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Cooler Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crankshaft-seal', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Crankshaft Front Seal — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Crankshaft Front Seal - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Crankshaft Front Seal - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Crankshaft Front Seal - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'rear-main-seal', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Main Seal — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Main Seal - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Main Seal - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Main Seal - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'cam-adjuster-seal', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Cam Adjuster Magnet Seal — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Cam Adjuster Magnet Seal - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Cam Adjuster Magnet Seal - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Cam Adjuster Magnet Seal - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'vacuum-pump-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Vacuum Pump Gasket — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Vacuum Pump Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Vacuum Pump Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Vacuum Pump Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'dipstick-o-ring', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Dipstick Tube O-Ring — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Dipstick Tube O-Ring - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Dipstick Tube O-Ring - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Dipstick Tube O-Ring - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'dipstick', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Engine Oil Dipstick — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Oil Dipstick - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Oil Dipstick - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Oil Dipstick - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-drain-plug', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Oil Drain Plug & Washer — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Drain Plug & Washer - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Drain Plug & Washer - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Drain Plug & Washer - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'magnetic-oil-drain-plug', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Magnetic Oil Drain Plug — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Magnetic Oil Drain Plug - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Magnetic Oil Drain Plug - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Magnetic Oil Drain Plug - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
// Batch 2207: Tesla Model Y 2020-2024 whole-car build - 2026-12-26
{
partId: 'oil-pan-sealant', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Oil Pan Sealant — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Pan Sealant - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Pan Sealant - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Pan Sealant - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-oil-feed-o-ring', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Turbo Oil Feed O-Ring — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turbo Oil Feed O-Ring - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turbo Oil Feed O-Ring - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turbo Oil Feed O-Ring - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-feed-washer', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Turbo Banjo Washer (12 mm) — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-coolant-washer', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Turbo Coolant Banjo Washer (14 mm) — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turbo Coolant Banjo Washer (14 mm) - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turbo Coolant Banjo Washer (14 mm) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turbo Coolant Banjo Washer (14 mm) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-oil-return-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Turbo Oil Return Gasket — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turbo Oil Return Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turbo Oil Return Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turbo Oil Return Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-outlet-o-ring', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Turbo Outlet Pipe O-Ring — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turbo Outlet Pipe O-Ring - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turbo Outlet Pipe O-Ring - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turbo Outlet Pipe O-Ring - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'breather-flange-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Breather Tube Flange Gasket — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Breather Tube Flange Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Breather Tube Flange Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Breather Tube Flange Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'radiator', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Radiator — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Radiator - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Radiator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Radiator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'inverter-radiator', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Hybrid Inverter Radiator — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hybrid Inverter Radiator - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Inverter Radiator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Inverter Radiator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'water-pump', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Water Pump — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Water Pump - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Water Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Water Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'auxiliary-water-pump', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Auxiliary Water Pump — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Auxiliary Water Pump - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Auxiliary Water Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Auxiliary Water Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intercooler-water-pump', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Intercooler Water Pump — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Intercooler Water Pump - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Intercooler Water Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Intercooler Water Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intercooler-coolant', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Intercooler Coolant — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Intercooler Coolant - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Intercooler Coolant - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Intercooler Coolant - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'inverter-water-pump', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Inverter Water Pump — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Inverter Water Pump - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Inverter Water Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Inverter Water Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'thermostat', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Thermostat — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Thermostat - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Thermostat - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Thermostat - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'upper-radiator-hose', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Upper Radiator Hose — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Upper Radiator Hose - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Upper Radiator Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Upper Radiator Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-hoses', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Radiator Hoses — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Radiator Hoses - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Radiator Hoses - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Radiator Hoses - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'lower-radiator-hose', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Lower Radiator Hose — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Lower Radiator Hose - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Lower Radiator Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Lower Radiator Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cooling-fan', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Cooling Fan — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Cooling Fan - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Cooling Fan - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Cooling Fan - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille-shutter', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Grille Shutter (Active Air Flap) — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Grille Shutter (Active Air Flap) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Grille Shutter (Active Air Flap) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Grille Shutter (Active Air Flap) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'inverter-coolant-hoses', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Inverter Coolant Hoses — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Inverter Coolant Hoses - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Inverter Coolant Hoses - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Inverter Coolant Hoses - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-core-support', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Radiator Core Support — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Radiator Core Support - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Radiator Core Support - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Radiator Core Support - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-cap', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Radiator Cap — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Radiator Cap - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Radiator Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Radiator Cap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-reservoir', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Coolant Reservoir — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Coolant Reservoir - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Coolant Reservoir - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Coolant Reservoir - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-flange', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Coolant Flange — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Coolant Flange - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Coolant Flange - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Coolant Flange - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-temp-sensor-seal', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Coolant Temp Sensor Seal & Clip — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Coolant Temp Sensor Seal & Clip - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Coolant Temp Sensor Seal & Clip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Coolant Temp Sensor Seal & Clip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'thermostat-o-ring', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Thermostat O-Ring — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Thermostat O-Ring - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Thermostat O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Thermostat O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pump-union-o-ring', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Water Pump Union O-Ring — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Water Pump Union O-Ring - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Water Pump Union O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Water Pump Union O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pump-mounting-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Water Pump Mounting Gasket — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Water Pump Mounting Gasket - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Water Pump Mounting Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Water Pump Mounting Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Brake Drum — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Brake Drum - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Brake Drum - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Brake Drum - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'parking-brake-cable', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Parking Brake Cable — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Parking Brake Cable - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Parking Brake Cable - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Parking Brake Cable - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-lines', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Steel Brake Line / Line Kit — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Steel Brake Line / Line Kit - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Steel Brake Line / Line Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Steel Brake Line / Line Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-brake-shoes', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Brake Shoes — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Brake Shoes - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Brake Shoes - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Brake Shoes - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'brake-caliper', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Brake Caliper — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Brake Caliper - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Brake Caliper - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Brake Caliper - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-hose', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Brake Hose — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Brake Hose - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Brake Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Brake Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-master-cylinder', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Brake Master Cylinder — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Brake Master Cylinder - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Brake Master Cylinder - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Brake Master Cylinder - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-booster', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Brake Booster — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Brake Booster - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Brake Booster - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Brake Booster - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'abs-wheel-speed-sensor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'ABS Wheel Speed Sensor — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'ABS Wheel Speed Sensor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'ABS Wheel Speed Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'ABS Wheel Speed Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'electric-parking-brake-actuator', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Electric Parking Brake Actuator — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Electric Parking Brake Actuator - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Electric Parking Brake Actuator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Electric Parking Brake Actuator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-shaft', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Intermediate Steering Shaft — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Intermediate Steering Shaft - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Intermediate Steering Shaft - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Intermediate Steering Shaft - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coil-spring', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Coil Spring — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Coil Spring - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Coil Spring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Coil Spring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'leaf-spring', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Leaf Spring — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Leaf Spring - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Leaf Spring - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Leaf Spring - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'shock-absorber', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Shock Absorber — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Shock Absorber - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Shock Absorber - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Shock Absorber - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'strut-assembly', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Strut Assembly — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Strut Assembly - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Strut Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Strut Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ball-joint', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Ball Joint — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Ball Joint - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Ball Joint - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Ball Joint - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tie-rod-end', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Tie Rod End — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Tie Rod End - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Tie Rod End - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Tie Rod End - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tie-rod-inner', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Inner Tie Rod — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Inner Tie Rod - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Inner Tie Rod - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Inner Tie Rod - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sway-bar-bushing', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Sway Bar Bushing — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Sway Bar Bushing - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Sway Bar Bushing - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Sway Bar Bushing - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'strut-mount', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Strut / Shock Mount — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Strut / Shock Mount - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Strut / Shock Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Strut / Shock Mount - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-control-arm', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Front Control Arm — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Control Arm - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Control Arm - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Control Arm - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-suspension-strut', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Front Suspension Strut — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Suspension Strut - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Suspension Strut - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Suspension Strut - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-shock-absorber', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Shock Absorber — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Shock Absorber - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Shock Absorber - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Shock Absorber - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batch 2208: Tesla Model Y 2020-2024 whole-car build - 2026-12-26
{
partId: 'rear-shock-mount', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Shock Mount — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Shock Mount - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Shock Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Shock Mount - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'power-steering-pump', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Power Steering Pump — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Power Steering Pump - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Power Steering Pump - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Power Steering Pump - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'steering-rack', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rack & Pinion Steering Gear — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rack & Pinion Steering Gear - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rack & Pinion Steering Gear - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rack & Pinion Steering Gear - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'horn', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Horn — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Horn - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Horn - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Horn - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'backup-camera', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear View Camera — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear View Camera - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear View Camera - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear View Camera - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'park-assist-sensor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Park Assist Sensor — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Park Assist Sensor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Park Assist Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Park Assist Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'alternator', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Alternator — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Alternator - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Alternator - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Alternator - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'starter', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Starter Motor — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Starter Motor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Starter Motor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Starter Motor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'battery-cable-set', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Battery Cables — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Battery Cables - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Battery Cables - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Battery Cables - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ignition-switch', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Ignition Switch — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Ignition Switch - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Ignition Switch - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Ignition Switch - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'door-lock-actuator', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Door Lock Actuator — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Door Lock Actuator - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Door Lock Actuator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Door Lock Actuator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuses-relays', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Fuses & Relays — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuses & Relays - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuses & Relays - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuses & Relays - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'electrical-connector', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Electrical Connector / Housing — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Electrical Connector / Housing - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Electrical Connector / Housing - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Electrical Connector / Housing - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ground-strap', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Ground Strap — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Ground Strap - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Ground Strap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Ground Strap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spark-plug-wires', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Spark Plug Wire Set — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Spark Plug Wire Set - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Spark Plug Wire Set - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Spark Plug Wire Set - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'distributor-cap-rotor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Distributor Cap & Rotor — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Distributor Cap & Rotor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Distributor Cap & Rotor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Distributor Cap & Rotor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'ignition-control-module', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Ignition Control Module — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Ignition Control Module - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Ignition Control Module - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Ignition Control Module - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-pump', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Fuel Pump — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Pump - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Pump - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Pump - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-filter', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Fuel Filter — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Filter - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Filter - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Filter - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-injector', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Fuel Injector — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Injector - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Injector - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Injector - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-pressure-regulator', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Fuel Pressure Regulator — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Pressure Regulator - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Pressure Regulator - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Pressure Regulator - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'throttle-body', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Throttle Body — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Throttle Body - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Throttle Body - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Throttle Body - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'maf-sensor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Mass Air Flow (MAF) Sensor — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Mass Air Flow (MAF) Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Mass Air Flow (MAF) Sensor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Mass Air Flow (MAF) Sensor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-level-sending-unit', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Fuel Level Sending Unit — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Level Sending Unit - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Level Sending Unit - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Level Sending Unit - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-tank', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Fuel Tank — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Tank - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Tank - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Tank - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'high-pressure-fuel-pump', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'High-Pressure Fuel Pump — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'High-Pressure Fuel Pump - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'High-Pressure Fuel Pump - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'High-Pressure Fuel Pump - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'cam-follower', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'HPFP Cam Follower — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'HPFP Cam Follower - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'HPFP Cam Follower - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'HPFP Cam Follower - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'injector-seal-kit', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Fuel Injector Seal Kit — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Injector Seal Kit - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Injector Seal Kit - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Injector Seal Kit - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'hpfp-seal', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'HPFP Mounting Seal — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'HPFP Mounting Seal - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'HPFP Mounting Seal - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'HPFP Mounting Seal - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Fuel Pump Flange Seal — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Pump Flange Seal - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Pump Flange Seal - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Pump Flange Seal - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'exhaust-hanger', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Exhaust Hanger / Insulator — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Exhaust Hanger / Insulator - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Hanger / Insulator - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Hanger / Insulator - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'catalytic-converter', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Catalytic Converter — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Catalytic Converter - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Catalytic Converter - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Catalytic Converter - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oxygen-sensor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Oxygen (O2) Sensor — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oxygen (O2) Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oxygen (O2) Sensor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oxygen (O2) Sensor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oxygen-sensor-upstream', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Oxygen Sensor — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oxygen Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oxygen Sensor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oxygen Sensor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oxygen-sensor-downstream', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Oxygen Sensor — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oxygen Sensor - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oxygen Sensor - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oxygen Sensor - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'muffler', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Muffler — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Muffler - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Muffler - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Muffler - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'exhaust-manifold', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Exhaust Manifold — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Exhaust Manifold - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Manifold - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Manifold - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'exhaust-pipe', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Exhaust Pipe / Resonator — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Exhaust Pipe / Resonator - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Pipe / Resonator - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Pipe / Resonator - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'egr-valve', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'EGR Valve — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'EGR Valve - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'EGR Valve - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'EGR Valve - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'exhaust-manifold-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Exhaust Manifold Gasket — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Exhaust Manifold Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Manifold Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Exhaust Manifold Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-outlet-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Turbo-to-Catalyst Gasket — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turbo-to-Catalyst Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turbo-to-Catalyst Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turbo-to-Catalyst Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'flywheel-flexplate', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Flywheel / Flexplate — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Flywheel / Flexplate - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Flywheel / Flexplate - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Flywheel / Flexplate - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'driveshaft', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Driveshaft / Prop Shaft — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Driveshaft / Prop Shaft - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Driveshaft / Prop Shaft - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Driveshaft / Prop Shaft - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'cv-axle', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'CV Axle — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'CV Axle - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'CV Axle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'CV Axle - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'half-shaft-drive-axle', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Half Shaft / Drive Axle — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Half Shaft / Drive Axle - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Half Shaft / Drive Axle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Half Shaft / Drive Axle - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'clutch-kit', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Clutch Kit — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Clutch Kit - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Clutch Kit - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Clutch Kit - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'transmission-filter', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Transmission Filter — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Filter - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Filter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Filter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-transmission-drain-plug', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Magnetic Transmission Drain Plug — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Magnetic Transmission Drain Plug - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-differential-drain-plug', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Magnetic Differential Drain Plug — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Magnetic Differential Drain Plug - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Magnetic Differential Drain Plug - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Magnetic Differential Drain Plug - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-dipstick', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Transmission Dipstick — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Dipstick - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Dipstick - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Dipstick - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'torque-converter', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Torque Converter — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Torque Converter - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Torque Converter - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Torque Converter - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'complete-transmission', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Complete Transmission — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Complete Transmission - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Complete Transmission - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Complete Transmission - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batch 2209: Tesla Model Y 2020-2024 whole-car build - 2026-12-26
{
partId: 'u-joint', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Universal Joint (U-Joint) — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Universal Joint (U-Joint) - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Universal Joint (U-Joint) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Universal Joint (U-Joint) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'front-differential-fluid', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Front Differential Fluid — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Differential Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Differential Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Differential Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-differential-fluid-lsd', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Differential Fluid — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Differential Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Differential Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Differential Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-transaxle-fluid', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Transaxle / e-Motor Fluid — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Transaxle / e-Motor Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Transaxle / e-Motor Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Transaxle / e-Motor Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-axle-fluid', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Front Axle Fluid — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Axle Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Axle Fluid — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-differential-fluid', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Differential Fluid — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Differential Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Differential Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Differential Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transfer-case-fluid', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Transfer Case Fluid — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transfer Case Fluid - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transfer Case Fluid - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transfer Case Fluid - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'e-lsd-fluid', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'e-LSD Fluid — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'e-LSD Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-mount', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Transmission Mount — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Mount - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Mount - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shift-cable', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Shift Cable — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Shift Cable - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Shift Cable - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Shift Cable - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-axle-seal', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Transmission Axle Seal (Front Diff) — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Axle Seal (Front Diff) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Axle Seal (Front Diff) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Axle Seal (Front Diff) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-output-seal', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Transmission Output Shaft Seal — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Output Shaft Seal - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Output Shaft Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Output Shaft Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-pump-seal', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Transmission Front Pump Seal — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Front Pump Seal - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Front Pump Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Front Pump Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-support-strut', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Hood Support Strut — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hood Support Strut - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hood Support Strut - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hood Support Strut - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-drain-plug-gasket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Oil Drain Plug Gasket — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Oil Drain Plug Gasket - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-cabin-air-filter', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Cabin Air Filter — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Cabin Air Filter - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Cabin Air Filter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Cabin Air Filter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ev-system-coolant', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'EV System Coolant — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'EV System Coolant - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'EV System Coolant - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'EV System Coolant - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-fluid-manual', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Manual Transmission Fluid — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Manual Transmission Fluid - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Manual Transmission Fluid - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Manual Transmission Fluid - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'clutch-fluid', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Clutch Fluid — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Clutch Fluid - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Clutch Fluid - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Clutch Fluid - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'chassis-lubrication', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Chassis Lubrication (Spec) — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Chassis Lubrication (Spec) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Chassis Lubrication (Spec) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Chassis Lubrication (Spec) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-reservoir', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Washer Reservoir — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Washer Reservoir - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Washer Reservoir - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Washer Reservoir - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-filler-cap', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Fuel Filler Cap — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Filler Cap - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Filler Cap - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Filler Cap - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'liftgate-support-strut', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Liftgate Support Strut — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Liftgate Support Strut - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Liftgate Support Strut - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Liftgate Support Strut - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'serpentine-belt', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Serpentine Belt — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Serpentine Belt - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Serpentine Belt - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Serpentine Belt - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'drive-belt', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Drive Belt — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Drive Belt - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Drive Belt - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Drive Belt - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'water-pump-drive-belt', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Water Pump Drive Belt — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Water Pump Drive Belt - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Water Pump Drive Belt - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Water Pump Drive Belt - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'belt-tensioner', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Belt Tensioner — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Belt Tensioner - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Belt Tensioner - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Belt Tensioner - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'drive-belt-tensioner', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Drive Belt Tensioner — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Drive Belt Tensioner - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Drive Belt Tensioner - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Drive Belt Tensioner - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'idler-pulley', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Idler Pulley — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Idler Pulley - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Idler Pulley - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Idler Pulley - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'heater-hose', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Heater Hose — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Heater Hose - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Heater Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Heater Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'vacuum-hose', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Vacuum Hose — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Vacuum Hose - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Vacuum Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Vacuum Hose - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'interior-light-bulb', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Interior Light Bulbs — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Interior Light Bulbs - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Interior Light Bulbs - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Interior Light Bulbs - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headlight-bulb', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Headlight Bulb — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Headlight Bulb - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Headlight Bulb - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Headlight Bulb - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headlight-assembly', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Headlight Assembly — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Headlight Assembly - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Headlight Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Headlight Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tail-light-assembly', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Tail Light Assembly — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Tail Light Assembly - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Tail Light Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Tail Light Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turn-signal-bulb', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Turn Signal Bulb — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Turn Signal Bulb - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Turn Signal Bulb - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Turn Signal Bulb - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-light-bulb', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Brake Light Bulb — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Brake Light Bulb - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Brake Light Bulb - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Brake Light Bulb - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fog-light', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Fog Light — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fog Light - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fog Light - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fog Light - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'license-plate-bulb', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'License Plate Bulb — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'License Plate Bulb - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'License Plate Bulb - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'License Plate Bulb - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-arm', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Wiper Arm — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Wiper Arm - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Wiper Arm - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Wiper Arm - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-blades-front', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Front Wiper Blades — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Wiper Blades - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Wiper Blades - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Wiper Blades - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-blades-rear', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Wiper Blade — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Wiper Blade - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Wiper Blade - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Wiper Blade - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-motor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Wiper Motor — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Wiper Motor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Wiper Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Wiper Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-linkage', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Wiper Linkage — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Wiper Linkage - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Wiper Linkage - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Wiper Linkage - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Windshield Washer Pump — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'windshield', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Windshield — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Windshield - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Windshield - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Windshield - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-mirror', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Side Mirror — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Side Mirror - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Side Mirror - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Side Mirror - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'key-fob', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Key Fob / Smart Key — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Key Fob / Smart Key - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Key Fob / Smart Key - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Key Fob / Smart Key - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'iccu', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'ICCU (Integrated Charging Control Unit) — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'battery-terminal-ends', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Battery Terminal Ends — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Battery Terminal Ends - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Battery Terminal Ends - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Battery Terminal Ends - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hybrid-battery-pack', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Hybrid Battery Pack — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hybrid Battery Pack - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Battery Pack - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Battery Pack - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batch 2210: Tesla Model Y 2020-2024 whole-car build - 2026-12-26
{
partId: 'hybrid-battery-fan', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Hybrid Battery Cooling Fan — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hybrid Battery Cooling Fan - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Battery Cooling Fan - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Battery Cooling Fan - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hybrid-battery-fan-filter', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Hybrid Battery Fan Filter — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hybrid Battery Fan Filter - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Battery Fan Filter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hybrid Battery Fan Filter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'battery-charger', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Battery Charger / Maintainer — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Battery Charger / Maintainer - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Battery Charger / Maintainer - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Battery Charger / Maintainer - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-evaporator', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'A/C Evaporator Core — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'A/C Evaporator Core - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'A/C Evaporator Core - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'A/C Evaporator Core - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-expansion-valve', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'A/C Expansion Valve / Orifice Tube — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'A/C Expansion Valve / Orifice Tube - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-compressor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'A/C Compressor — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'A/C Compressor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'A/C Compressor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'A/C Compressor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-condenser', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'A/C Condenser — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'A/C Condenser - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'A/C Condenser - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'A/C Condenser - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-desiccant', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'A/C Desiccant / Receiver-Drier — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'A/C Desiccant / Receiver-Drier - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'A/C Desiccant / Receiver-Drier - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'A/C Desiccant / Receiver-Drier - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Blower Motor — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-core', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Heater Core — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Heater Core - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Heater Core - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Heater Core - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blend-door-actuator', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Blend Door Actuator — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Blend Door Actuator - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Blend Door Actuator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Blend Door Actuator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-compressor-oil', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'A/C Compressor Oil — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'A/C Compressor Oil - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'A/C Compressor Oil - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'A/C Compressor Oil - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-o-ring', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'A/C O-Ring (by Size) — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'A/C O-Ring (by Size) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'A/C O-Ring (by Size) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'A/C O-Ring (by Size) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-center-cap', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Wheel Center Cap — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Wheel Center Cap - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Wheel Center Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Wheel Center Cap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Wheel / Rim — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spare-tire', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Spare Tire — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Spare Tire - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Spare Tire - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Spare Tire - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-repair-kit', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Tire Repair Kit — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Tire Repair Kit - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Tire Repair Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Tire Repair Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-mobility-kit', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Tire Mobility Kit — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Tire Mobility Kit - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Tire Mobility Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Tire Mobility Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Hood — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hood - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hood - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hood - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-hinges', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Hood Hinges — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hood Hinges - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hood Hinges - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hood Hinges - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-latch', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Hood Latch — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hood Latch - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hood Latch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hood Latch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-cover', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Front Bumper Cover — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Bumper Cover - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Bumper Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Bumper Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-cover', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Bumper Cover — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Bumper Cover - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Bumper Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Bumper Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-reinforcement', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Front Bumper Reinforcement — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Bumper Reinforcement - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Bumper Reinforcement - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Bumper Reinforcement - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-bracket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Front Bumper Bracket — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Bumper Bracket - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Bumper Bracket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Bumper Bracket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-reinforcement', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Bumper Reinforcement — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Bumper Reinforcement - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Bumper Reinforcement - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Bumper Reinforcement - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-fender', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Front Fender — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Fender - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Fender - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Fender - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-quarter-panel', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Quarter Panel — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Quarter Panel - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Quarter Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Quarter Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-door', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Front Door Shell — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Front Door Shell - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Front Door Shell - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Front Door Shell - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-door', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Door Shell — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Door Shell - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Door Shell - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Door Shell - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-handle-exterior', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Exterior Door Handle — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Exterior Door Handle - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Exterior Door Handle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Exterior Door Handle - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-latch', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Door Latch — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Door Latch - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Door Latch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Door Latch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-hinge', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Door Hinge — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Door Hinge - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Door Hinge - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Door Hinge - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-check', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Door Check Strap — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Door Check Strap - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Door Check Strap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Door Check Strap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Grille — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Grille - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Grille - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Grille - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'trunk-lid', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Trunk Lid — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Trunk Lid - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Trunk Lid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Trunk Lid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'liftgate', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Liftgate / Hatch — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Liftgate / Hatch - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Liftgate / Hatch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Liftgate / Hatch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tailgate', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Tailgate (Truck) — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Tailgate (Truck) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Tailgate (Truck) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Tailgate (Truck) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rocker-panel', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rocker Panel — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rocker Panel - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rocker Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rocker Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'emblems', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Emblems & Nameplates — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Emblems & Nameplates - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Emblems & Nameplates - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Emblems & Nameplates - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-door', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Fuel Filler Door — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fuel Filler Door - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fuel Filler Door - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fuel Filler Door - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'cowl-panel', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Cowl Panel — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Cowl Panel - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Cowl Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Cowl Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-window-glass', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Window Glass (Backlite) — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Window Glass (Backlite) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Window Glass (Backlite) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Window Glass (Backlite) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-glass', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Door Window Glass — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Door Window Glass - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Door Window Glass - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Door Window Glass - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'quarter-window-glass', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Quarter Window Glass — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Quarter Window Glass - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Quarter Window Glass - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Quarter Window Glass - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Window Regulator — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-motor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Window Motor — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Window Motor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Window Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Window Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-switch', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Power Window Switch — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Power Window Switch - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Power Window Switch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Power Window Switch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-mirror-glass', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Side Mirror Glass — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Side Mirror Glass - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Side Mirror Glass - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Side Mirror Glass - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rearview-mirror', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Interior Rearview Mirror — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Interior Rearview Mirror - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Interior Rearview Mirror - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Interior Rearview Mirror - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-glass', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Sunroof Glass Panel — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Sunroof Glass Panel - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Sunroof Glass Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Sunroof Glass Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-motor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Sunroof Motor — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Sunroof Motor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Sunroof Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Sunroof Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batch 2211: Tesla Model Y 2020-2024 whole-car build - 2026-12-26
{
partId: 'washer-nozzles', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Windshield Washer Nozzles — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Windshield Washer Nozzles - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Windshield Washer Nozzles - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Windshield Washer Nozzles - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Seat Belt Assembly — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Seat Belt Assembly - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Seat Belt Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Seat Belt Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt-buckle', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Seat Belt Buckle — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Seat Belt Buckle - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Seat Belt Buckle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Seat Belt Buckle - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-track', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Seat Track / Adjuster — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Seat Track / Adjuster - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Seat Track / Adjuster - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Seat Track / Adjuster - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-motor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Power Seat Motor — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Power Seat Motor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Power Seat Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Power Seat Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headrest', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Headrest — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Headrest - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Headrest - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Headrest - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dashboard', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Dashboard / Instrument Panel — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Dashboard / Instrument Panel - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Dashboard / Instrument Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Dashboard / Instrument Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'instrument-cluster', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Instrument Cluster — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Instrument Cluster - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Instrument Cluster - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Instrument Cluster - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'center-console', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Center Console — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Center Console - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Center Console - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Center Console - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-panel', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Interior Door Panel — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Interior Door Panel - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Interior Door Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Interior Door Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'carpet', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Carpet / Floor Liner — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Carpet / Floor Liner - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Carpet / Floor Liner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Carpet / Floor Liner - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headliner', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Headliner — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Headliner - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Headliner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Headliner - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sun-visor', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Sun Visor — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Sun Visor - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Sun Visor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Sun Visor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'glove-box', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Glove Box Door / Assembly — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Glove Box Door / Assembly - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Glove Box Door / Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Glove Box Door / Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Steering Wheel — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Steering Wheel - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Steering Wheel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Steering Wheel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'airbag-module', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Airbag Module — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Airbag Module - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Airbag Module - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Airbag Module - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'clock-spring', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Clock Spring (SRS) — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Clock Spring (SRS) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Clock Spring (SRS) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Clock Spring (SRS) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shift-knob', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Shift Knob — 2020–2024 Tesla Model Y (NOT EQUIPPED)',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Shift Knob - NOT EQUIPPED',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Shift Knob - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Shift Knob - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 2020-2024 Tesla Model Y is a battery-electric vehicle with electric drive units only - it has no internal-combustion engine, fuel system, exhaust system or accessory belt drive, so this part type does not exist on this car. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'pedal-pads', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Pedal Pads — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Pedal Pads - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Pedal Pads - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Pedal Pads - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'body-side-molding', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Body Side Molding — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Body Side Molding - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Body Side Molding - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Body Side Molding - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-trim-molding', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Window Surround / Belt Molding — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Window Surround / Belt Molding - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Window Surround / Belt Molding - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Window Surround / Belt Molding - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-arch-molding', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Fender / Wheel Arch Molding — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Fender / Wheel Arch Molding - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Fender / Wheel Arch Molding - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Fender / Wheel Arch Molding - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mud-guards', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Mud Guards / Splash Guards — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Mud Guards / Splash Guards - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Mud Guards / Splash Guards - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Mud Guards / Splash Guards - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-step', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Running Boards / Side Steps — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Running Boards / Side Steps - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Running Boards / Side Steps - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Running Boards / Side Steps - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'roof-rack', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Roof Rails & Cross Bars — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Roof Rails & Cross Bars - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Roof Rails & Cross Bars - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Roof Rails & Cross Bars - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'license-plate-bracket', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'License Plate Bracket — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'License Plate Bracket - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'License Plate Bracket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'License Plate Bracket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'antenna', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Antenna Mast — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Antenna Mast - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Antenna Mast - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Antenna Mast - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mirror-cap', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Side Mirror Cover / Cap — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Side Mirror Cover / Cap - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Side Mirror Cover / Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Side Mirror Cover / Cap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spoiler', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Rear Spoiler — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Rear Spoiler - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Rear Spoiler - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Rear Spoiler - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-weatherstrip', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Door Weatherstrip Seal — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Door Weatherstrip Seal - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Door Weatherstrip Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Door Weatherstrip Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'trunk-weatherstrip', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Trunk / Liftgate / Tailgate Weatherstrip — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-channel-seal', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Window Run Channel Seal — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Window Run Channel Seal - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Window Run Channel Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Window Run Channel Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'windshield-weatherstrip', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Windshield Seal / Weatherstrip — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Windshield Seal / Weatherstrip - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-seal', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Hood Seal — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Hood Seal - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Hood Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Hood Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-seal', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Sunroof Seal — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Sunroof Seal - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Sunroof Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Sunroof Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'floor-mats', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Floor Mats — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Floor Mats - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Floor Mats - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Floor Mats - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-covers', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Seat Covers — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Seat Covers - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Seat Covers - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Seat Covers - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunshade', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Windshield Sunshade — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Windshield Sunshade - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Windshield Sunshade - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Windshield Sunshade - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'phone-mount', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Phone Mount — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Phone Mount - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Phone Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Phone Mount - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'jump-starter', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Portable Jump Starter — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Portable Jump Starter - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Portable Jump Starter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Portable Jump Starter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-inflator', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Portable Tire Inflator — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Portable Tire Inflator - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Portable Tire Inflator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Portable Tire Inflator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cargo-organizer', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Cargo Organizer / Net — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Cargo Organizer / Net - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Cargo Organizer / Net - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Cargo Organizer / Net - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel-cover', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Steering Wheel Cover — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Steering Wheel Cover - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Steering Wheel Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Steering Wheel Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'key-fob-cover', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Key Fob Cover / Case — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Key Fob Cover / Case - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Key Fob Cover / Case - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Key Fob Cover / Case - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'roadside-kit', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Roadside Emergency Kit — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Roadside Emergency Kit - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Roadside Emergency Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Roadside Emergency Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'car-cover', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Car Cover — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Car Cover - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Car Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Car Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'water-pump-union', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Water Pump Union Pipe — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Water Pump Union Pipe - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Water Pump Union Pipe - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Water Pump Union Pipe - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-flange-seal', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Coolant Flange O-Ring — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Coolant Flange O-Ring - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Coolant Flange O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Coolant Flange O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-pipe', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Coolant Pipe — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Coolant Pipe - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Coolant Pipe - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Coolant Pipe - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-hose-seal', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Radiator Hose O-Ring — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Radiator Hose O-Ring - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Radiator Hose O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Radiator Hose O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-hose-connector', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Heater Hose Connector & Clip — 2020–2024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Heater Hose Connector & Clip - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Heater Hose Connector & Clip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Heater Hose Connector & Clip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Tesla source read in this build (2026-12-26 Model Y research, batches 2206-2211). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim, motor configuration and build date in this range - the vehicle fitted is the referee, proven before ordering. (2020-2024 Tesla Model Y, battery-electric, single-motor RWD or dual-motor AWD as catalogued in this range, single-speed drive units, liftback crossover) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batch 2590: Tesla Model Y 2020-2024 engine/transmission assemblies (340-tree reopen) - 2026-12-29
{
partId: 'engine-assembly', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Engine Assembly (Complete / Long Block) \u2014 2020\u20132024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - NOT EQUIPPED (pure electric vehicle - no internal-combustion engine)',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - NOT EQUIPPED (pure electric vehicle - no internal-combustion engine)', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - NOT EQUIPPED (pure electric vehicle - no internal-combustion engine)', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Verified negative: this is a pure electric vehicle and has NO internal-combustion engine assembly - there is no engine to order for this car. Propulsion is by electric drive unit(s), which are the transmission-assembly entry for this car (a single-speed drive unit is its transmission entry). Any listing selling an \'engine\' for this car is mislabelled or is a drive-unit/motor listing - check what it actually is before ordering. Entry recorded 2026-12-29 (batches 2586-2590, 340-tree reopen stocking) so this car is not counted complete without the assembly question answered.'
},
{
partId: 'transmission-assembly', make: 'Tesla', model: 'Model Y', y0: 2020, y1: 2024,
title: 'Transmission Assembly (Complete) \u2014 2020\u20132024 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Tesla source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2586-2590). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this car actually takes: a single-speed electric drive unit - there is no conventional automatic, CVT, or manual. Rear-wheel-drive cars carry one rear drive unit; dual-motor AWD cars carry a front AND a rear drive unit, and the front and rear units do NOT interchange. Performance cars use a different rear unit from the standard cars. Model Y units are model-specific - do not assume a Model 3 unit fits without verification. Order by the unit actually fitted (front/rear, RWD/AWD, standard/Performance) and model year; drive-unit replacement involves high-voltage procedures and software/configuration work with Tesla-capable tooling after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2615: Tesla Model Y 2025 engine/transmission assemblies (340-tree reopen, 53 part types, pure EV verified-negative pattern) - 2026-12-29
{
partId: 'engine-assembly', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025\u20132025 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Tesla source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2611-2615). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Verified negative on the engine lane: this is a pure electric vehicle - it has NO internal-combustion engine assembly at all, so there is no engine long block to order. Propulsion is the electric drive unit (see the transmission-assembly entry, which is this car\'s drive-unit entry). Do NOT order a gasoline or diesel assembly for this car. Order drive units by VIN, motor configuration (single-motor RWD vs dual-motor AWD) and trim. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Tesla', model: 'Model Y', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025\u20132025 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Tesla source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2611-2615). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this car actually takes: a single-speed electric drive unit only - there is no multi-speed automatic, CVT or manual. Front and rear drive units on dual-motor AWD cars differ from each other and from the single rear unit on RWD cars, and they do NOT interchange. Order by the unit actually fitted (front vs rear, RWD vs AWD); drive-unit pairing / software configuration with Tesla-capable tooling after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2800: Tesla Model Y 2026 engine/transmission assemblies (340-tree reopen, single-year pick, pure EV) - 2026-12-31
{
partId: 'engine-assembly', make: 'Tesla', model: 'Model Y', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - NOT EQUIPPED (pure electric vehicle - no internal-combustion engine)',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - NOT EQUIPPED (pure electric vehicle - no internal-combustion engine)', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - NOT EQUIPPED (pure electric vehicle - no internal-combustion engine)', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Verified negative: this is a pure electric vehicle and has NO internal-combustion engine assembly - there is no engine to order for this car. The drive motors are part of the electric drive units; see the Transmission Assembly entry, which carries this car\'s single-speed drive unit(s). '
},
{
partId: 'transmission-assembly', make: 'Tesla', model: 'Model Y', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 Tesla Model Y',
oemBrand: 'Tesla (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Tesla (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Tesla (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Tesla source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2797-2801). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this electric SUV actually takes: a single-speed (1-speed direct-drive) electric drive unit - there is no multi-gear transmission, clutch or torque converter. Rear-wheel-drive cars carry ONE rear drive unit; all-wheel-drive cars (including Premium AWD and Performance) carry a front AND a rear drive unit, and the Performance rear unit is uprated - front, rear, RWD, AWD and Performance units do NOT interchange. The six-seat long-wheelbase Model Y L Premium is a separate configuration. Drive units integrate the motor, single-speed gearing and inverter. Order by the unit actually fitted, position (front/rear) and configuration; drive-unit work carries high-voltage handling requirements, and software pairing/calibration with Tesla-class tooling is required after install. No core-charge assumption - Tesla service exchange terms vary. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [2542,2543,2545,2547,2549,2551,2553,2558,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,21160,21161,21162,21163,21164,21165,21166,21167,21168,21169,21170,21171,21172,21173,21174,21175,21176,21177,21178,21179,21180,21181,21182,21183,21184,21185,21186,21187,21188,21189,21190,21191,21192,21193,21194,21195,21196,21197,21198,21199,21200,21201,25007,25008,25009,25010,25011,25012,25013,25014,25015,25016,25017,25018,25029,25030,25031,25032,25033,25034,25035,25036,25037,25038,25069,25070,25071,25072,25073,25074,25075,25076,25077,25078,25108,25109,25110,25111,25112,25490,25491,25492,25493,25494,25495,25496,25497,25498,25499,25500,25501,25502,25503,25504,25505,25506,25507,36115,36116,36117,36118,36119,36120,36121,36122,36123,36124,36125,36126,36127,36128,36129,36130,36131,36132,36133,36134,36135,36136,36137,36138,36139,36140,36141,36142,36143,36144,36145,36146,36147,36148,36149,36150,36151,36152,36153,36154,36155,36156,36157,36158,36159,36160,36161,36162,36163,36164,36165,36166,36167,36168,36169,36170,36171,36172,36173,36174,36175,36176,36177,36178,36179,36180,36181,36182,36183,36184,36185,36186,36187,36188,36189,36190,36191,36192,36193,36194,36195,36196,36197,36198,36199,36200,36201,36202,36203,36204,36205,36206,36207,36208,36209,36210,36211,36212,36213,36214,36215,36216,36217,36218,36219,36220,36221,36222,36223,36224,36225,36226,36227,36228,36229,36230,36231,36232,36233,36234,36235,36236,36237,36238,36239,36240,36241,36242,36243,36244,36245,36246,36247,36248,36249,36250,36251,36252,36253,36254,36255,36256,36257,36258,36259,36260,36261,36262,36263,36264,36265,36266,36267,36268,36269,36270,36271,36272,36273,36274,36275,36276,36277,36278,36279,36280,36281,36282,36283,36284,36285,36286,36287,36288,36289,36290,36291,36292,36293,36294,36295,36296,36297,36298,36299,36300,36301,36302,36303,36304,36305,36306,36307,36308,36309,36310,36311,36312,36313,36314,36315,36316,36317,36318,36319,36320,36321,36322,36323,36324,36325,36326,36327,36328,36329,36330,36331,36332,36333,36334,36335,36336,36337,36338,36339,36340,36341,36342,36343,36344,36345,36346,36347,36348,36349,36350,36351,36352,36353,36354,36355,36356,36357,36358,36359,36360,36361,36362,36363,36364,36365,36366,36367,36368,36369,36370,36371,36372,36373,36374,36375,36376,36377,36378,36379,36380,36381,36382,36383,36384,36385,36386,36387,36388,36389,36390,36391,36392,36393,36394,36395,36396,36397,36398,36399,36400,36401,36402,36403,36404,36405,36406,36407,36408,36409,36410,36411,36412,36413,36414,36415,36416,36417,36418,36419,36420,36421,36422,36423,36424,36425,54059,54060,54109,54110,54477,54478]);
