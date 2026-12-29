RPF_REGISTER("infiniti|q50", [
{
partId: 'timing-chain-kit', make: 'Infiniti', model: 'Q50', y0: 2016, y1: 2021,
title: 'Timing Chain Kit — 2016–2021 Infiniti Q50 (3.0L VR30DDTT Twin-Turbo V6)',
oemBrand: 'Nissan (OEM reference)', oemPart: '13028-5CA0A',
rows: [
{ brand: 'DNJ', part: 'TK4485WP', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'DNJ', part: 'TK4485WP', price: '—', where: 'eBay', nolisting: true },
{ brand: 'DNJ', part: 'TK4485', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'DNJ', part: 'TK4485', price: '—', where: 'eBay', nolisting: true },
{ brand: 'TSU / Camellia', part: 'W0133-2793356', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'TSU / Camellia', part: 'W0133-2793356', price: '—', where: 'eBay', nolisting: true }
],
companion: 'For the <b>3.0L twin-turbo (VR30DDTT)</b> engine only — it does <b>not</b> fit the 2.0L turbo Q50 (a Mercedes-built engine) or the older 3.5L / 3.7L VQ cars, and the timing kits sold for those VQ engines (Cloyes, Melling and others) do <b>not</b> fit this engine. <b>DNJ is the only quality aftermarket kit made for the VR30</b> — first pick is the <b>TK4485WP</b>, the full kit with the water pump; the <b>TK4485</b> is the same kit without the pump. The TSU / Camellia row is the camshaft chain by itself (Japanese-made; the engine uses two, one per bank). The Nissan number above (<b>13028-5CA0A</b>, the cam chain) is the factory fitment reference. <b>One thing no kit includes, from any brand: the gaskets and seals for this job.</b> There is no formed front-cover gasket for this engine — the cover is sealed with liquid gasket (RTV) from the factory — and the valve cover gaskets and front crank seal this job disturbs are not bundled in any kit, so plan on those separately. The kits also leave out the VVT cam gears and solenoids, which are inspected and reused unless worn. Amazon and eBay do not carry these kits, so the store slots show <b>No Listing Yet</b> instead of a link — the kits are sold through regular parts catalogs.'
},
{
partId: 'engine-oil', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Engine Oil — Infiniti Q50 (5W-30 V6 / 0W-20 VR30 / MB 229.5 2.0t — pick your engine inside)',
oemBrand: 'Nissan (OEM)', oemPart: 'Genuine Nissan Motor Oil (grade by engine — see options)',
rows: [
{ brand: 'Nissan (OEM)', part: '5W-30 (3.7L / 3.5L Hybrid)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '5W-30 (3.7L / 3.5L Hybrid)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which engine does your Q50 have?',
helpText: 'Three different factory oil specs by engine — do not carry one engine\'s grade or capacity to another.',
options: [
{ label: '2014–2015 3.7L / Hybrid 3.5L — 5W-30, 5-1/8 qt with filter', useEntry: true },
{ label: '2016+ 3.0t VR30 — 0W-20, 5-1/8 qt 2WD / 5-3/4 qt AWD', oemBrand: 'Nissan (OEM)', oemPart: 'Genuine Nissan Motor Oil 0W-20 SN',
rows: [
{ brand: 'Nissan (OEM)', part: '0W-20 SN (VR30)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '0W-20 SN (VR30)', price: '—', where: 'eBay', nolisting: true }
],
note: 'VR30 per the 2017 Q50 manual: <b>0W-20 SN</b>, <b>5-1/8 qt (4.8 L) 2WD / 5-3/4 qt (5.4 L) AWD</b> with filter. <b>Conflict disclosed:</b> a secondary aggregator\'s 6.2 qt figure for 2020–2022 is rejected — the factory manual controls; a 2020+ manual re-check is flagged in the research notes before extending the capacity claim by year.' },
{ label: '2016–2019 2.0t — MB 229.5 0W-30, 6-5/8 qt 2WD / 7 qt AWD', oemBrand: 'Nissan (OEM)', oemPart: 'MB 229.5, SAE 0W-30',
rows: [
{ brand: 'Nissan (OEM)', part: 'MB 229.5 0W-30 (2.0t)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'MB 229.5 0W-30 (2.0t)', price: '—', where: 'eBay', nolisting: true }
],
note: 'The Mercedes-sourced 2.0t takes <b>MB 229.5 oil (0W-30 headline; 0W-40 / 5W-30 / 5W-40 in the same approval)</b> per the 2017 manual — not Nissan 0W-20 or 5W-30.' }
]
},
companion: 'Spec entry — the Q50 manuals specify: 3.7L and 3.5L Hybrid <b>5W-30, 5-1/8 qt (4.9 L) with filter</b>; VR30 and 2.0t are in the options above. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Coolant / Antifreeze — Infiniti Q50 (Nissan Long Life Blue — 2.0t EXCEPTION inside)',
oemBrand: 'Nissan (OEM)', oemPart: 'Genuine Nissan Long Life Antifreeze/Coolant (blue, pre-diluted)',
rows: [
{ brand: 'Nissan (OEM)', part: 'Long Life Coolant (blue)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Long Life Coolant (blue)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which engine does your Q50 have?',
helpText: 'The 2.0t is the exception — its manual specifies a different coolant entirely. Capacities also split by engine and, on the VR30, by grade.',
options: [
{ label: '3.7L / 3.5L Hybrid — Nissan Blue, 11-1/2 qt (hybrid inverter +2-1/2 qt)', useEntry: true },
{ label: '3.0t VR30 — Nissan Blue, 9-1/4 qt (Sport 10-7/8 qt) + intercooler 3-3/8 qt', oemBrand: 'Nissan (OEM)', oemPart: 'Genuine Nissan Long Life Coolant (blue) — VR30',
rows: [
{ brand: 'Nissan (OEM)', part: 'Long Life Coolant (blue)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Long Life Coolant (blue)', price: '—', where: 'eBay', nolisting: true }
],
note: 'VR30 per the 2017 manual: engine <b>9-1/4 qt standard/premium, 10-7/8 qt Sport grade</b>, plus a separate <b>intercooler circuit 3-3/8 qt</b> — same Nissan Blue coolant.' },
{ label: '2.0t ONLY — BASF Glysantin G48, 9-1/2 qt (NOT Nissan Blue)', oemBrand: 'Nissan (OEM)', oemPart: 'BASF Glysantin G48 or equivalent (2.0t only)',
rows: [
{ brand: 'Nissan (OEM)', part: 'Glysantin G48 (2.0t)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Glysantin G48 (2.0t)', price: '—', where: 'eBay', nolisting: true }
],
note: '<b>Exception:</b> the 2017 manual specifies <b>BASF Glysantin G48</b> for the Mercedes-sourced 2.0t — do not fill this engine with Nissan Blue on assumption.' }
]
},
companion: 'The Q50 manuals specify <b>pre-diluted Genuine Nissan Long Life Antifreeze/Coolant (blue)</b> for every engine except the 2.0t (see options). The Nissan bottle number 999MP-L25500P is <b>HELD</b> — it was not seen on a primary page in this pass, so it is not printed as verified. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Transmission Fluid — Infiniti Q50 (Nissan Matic S ATF ONLY)',
oemBrand: 'Nissan (OEM)', oemPart: 'Genuine Nissan Matic S ATF',
rows: [
{ brand: 'Nissan (OEM)', part: 'Matic S ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Matic S ATF', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry with a <b>correction to a common assumption</b>: the Q50 manuals specify <b>Genuine Nissan Matic S ATF only</b> for the 7-speed automatic — do not mix, non-equivalent fluid may damage the transmission. <b>Matic J is NOT this car\'s ATF — it is the AWD transfer-case fluid</b> (see the differential-fluid entry). The manuals state no ATF capacity. No verified specific listing yet — grey rows.'
},
{
partId: 'differential-fluid', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Differential + Transfer Fluid — Infiniti Q50 (rear 75W-90 synth / front 80W-90 / transfer Matic J)',
oemBrand: 'Nissan (OEM)', oemPart: 'Nissan Differential Oil Hypoid Super-S GL-5 75W-90 (rear)',
rows: [
{ brand: 'Nissan (OEM)', part: 'Differential Oil (specs in note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Differential Oil (specs in note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Q50 manuals specify: rear differential <b>Nissan Differential Oil Hypoid Super-S GL-5 synthetic 75W-90</b>; front differential (AWD) <b>Hypoid Super GL-5 80W-90</b> conventional or API GL-5 80W-90; transfer case (AWD) <b>Genuine Nissan Matic J ATF only</b>. The manuals state no capacities for these units. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Brake Fluid — Infiniti Q50 (DOT 3)',
oemBrand: 'Nissan (OEM)', oemPart: 'Genuine Nissan Super Heavy Duty Brake Fluid (DOT 3)',
rows: [
{ brand: 'Nissan (OEM)', part: 'Super Heavy Duty DOT 3', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Super Heavy Duty DOT 3', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Q50 manuals specify <b>Genuine Nissan Super Heavy Duty Brake Fluid or equivalent DOT 3</b>. No volume is stated in the manuals. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Key Fob Battery — Infiniti Q50 (CR2032)',
oemBrand: 'Infiniti spec', oemPart: 'CR2032',
rows: [
{ brand: 'Infiniti spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Q50 manuals state the Intelligent Key takes <b>CR2032 or equivalent</b>, + side toward the bottom of the case. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Wiper Blades — Infiniti Q50 (26 in / 17 in)',
oemBrand: 'Bosch (maker data)', oemPart: '26 in driver / 17 in passenger',
rows: [
{ brand: 'Bosch', part: '26 in / 17 in (sizes in note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Bosch', part: '26 in / 17 in (sizes in note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Bosch catalog data lists <b>26 in driver, 17 in passenger</b> for the Q50 (confirmed for 2021 and 2023 in Bosch listings); no rear blade. Nissan OEM blade numbers are HELD — sizes only are printed. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2024,
title: 'Oil Filter — 2016–2024 Infiniti Q50 3.0t VR30DDTT (15208-65F1E)',
oemBrand: 'Nissan (OEM)', oemPart: '15208-65F1E',
splitWarning: '<b>ENGINE SPLIT — READ BEFORE YOU ORDER.</b> Two Q50 oil filters thread on the same and look the same — the difference is inside the can. <b>3.0t VR30DDTT cars → 15208-65F1E</b> (this entry; supersedes 15208-65F1A / 15208-65F1B; bypass valve opens at <b>250 kPa</b>). <b>3.7L cars (2014–2015) → 15208-65F0E</b> (bypass opens at 98 kPa — correct for that engine, wrong for this one). Nissan bulletin <b>NPSB/24-808</b> states 15208-65F0E <b>is not a valid replacement</b> for the VR30 filter and that using it <b>may cause premature engine wear</b>. Check your engine on the underhood emissions label or by VIN <b>BEFORE</b> you order — the wrong filter fits, and that is the trap.',
rows: [
{ brand: 'Nissan (OEM)', part: '15208-65F1E', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '15208-65F1E', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on filter — Nissan <b>15208-65F1E</b> for the 3.0t VR30DDTT cars, superseding 15208-65F1A → 15208-65F1B → 15208-65F1E. Settled 2026-12-26 on Nissan dealer bulletin <b>NPSB/24-808</b> (the 65F1 family bypass opens at 250 kPa; 15208-65F0E opens at 98 kPa and is named in the bulletin as not a valid replacement for this engine), with Z1 Motorsports Q50 application data agreeing. Aftermarket cross: <b>WIX 51358</b>. <b>Trap:</b> the 2.0t takes a different, Mercedes-sourced filter — HELD, do not apply 65F1E to it. No verified specific listing yet — grey rows; listing hunts owed behind the best-value gate.'
},
{
partId: 'oil-filter', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2018,
title: 'Oil Filter — Infiniti Q50 3.7L / 3.5L Hybrid V6 Cars (15208-65F0E — NOT the 3.0t, NOT the 2.0t)',
oemBrand: 'Nissan (OEM)', oemPart: '15208-65F0E',
splitWarning: '<b>ENGINE SPLIT — READ BEFORE YOU ORDER.</b> This is the <b>3.7L / 3.5L Hybrid</b> filter, <b>15208-65F0E</b> (bypass opens at 98 kPa — the spec for these engines). <b>3.0t VR30DDTT cars (2016 and later) take a different filter, 15208-65F1E</b> (250 kPa bypass) — Nissan bulletin NPSB/24-808 says 65F0E is not a valid replacement for the VR30 and may cause premature engine wear. The two filters thread on the same; check your engine on the underhood emissions label or by VIN <b>BEFORE</b> you order.',
rows: [
{ brand: 'Nissan (OEM)', part: '15208-65F0E', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00HKSM1A2?tag=redemptionm06-20' },
{ brand: 'Nissan (OEM)', part: '15208-65F0E', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on filter — Nissan <b>15208-65F0E</b> for the 3.7L and 3.5L Hybrid cars, confirmed for the Q50 by name in Purolator and ECOGARD maker catalog fitments. <b>3.0t VR30 cars are no longer covered by this entry</b> — they take 15208-65F1E (see the split warning above; settled 2026-12-26 on Nissan bulletin NPSB/24-808). <b>Trap:</b> the 2.0t takes a different, Mercedes-sourced filter — HELD, do not apply 65F0E to it.'
},
{
partId: 'front-brake-pads', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Front Brake Pads (Standard) — Infiniti Q50 (Nissan D1060-4GA0A / Brembo P 56 106)',
oemBrand: 'Nissan (OEM)', oemPart: 'D1060-4GA0A',
rows: [
{ brand: 'Brembo', part: 'P 56 106', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'PowerStop', part: '17-1736 (front axle set - standard brakes only)', price: 'See today\'s price', where: 'CarParts.com', url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2FInfiniti%2FQ50%2FPowerstop%2FBrake_Pad_Set%2F2019%2FLuxe%2F6_Cyl_3-dot-0L%2FP15171736.html' }, { brand: 'Brembo', part: 'P56106N (front axle set - standard brakes only)', price: 'See today\'s price', where: 'CarParts.com', url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2FInfiniti%2FQ50%2FBrembo%2FBrake_Pad_Set%2F2019%2FLuxe%2F6_Cyl_3-dot-0L%2FBRP56106N.html' }, { brand: 'Brembo', part: 'P 56 106', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Maker row carries this entry: <b>Brembo\'s own catalog</b> number <b>P 56 106</b> (Akebono system, FMSI D1736 shape) for the standard (non-Sport) Q50 front brake. <b>OEM number SETTLED 2026-12-26: D1060-4GA0A</b> (Akebono ACT1736 interchange; supersession D1060-4GA0B also appears in maker crosses) — the -4GA5A / -4CC0A candidates from cross lists are NOT printed. <b>Sport / Red Sport cars are different</b> (Akebono 4-piston, 355 mm discs): their front pad is <b>D1060-JL00J</b> (superseded by D1M60-JL00B; FMSI D1346; Brembo P56089N), settled 2026-12-26 — do not use the standard pad on a Sport. OEM-number listing hunts owed behind the best-value gate.'
},
{
partId: 'front-brake-rotors', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Front Brake Rotors (Standard) — Infiniti Q50 (40206-4GA0A — 320 mm x 28 mm)',
oemBrand: 'Nissan (OEM)', oemPart: '40206-4GA0A',
rows: [
{ brand: 'Nissan (OEM)', part: '40206-4GA0A (320 mm x 28 mm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '40206-4GA0A (320 mm x 28 mm)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The standard Q50 front disc is <b>320 mm diameter x 28 mm, vented</b> (Brembo dimensional data, corroborated by Infiniti trim specs at 12.6 in). <b>OEM number SETTLED 2026-12-26: 40206-4GA0A</b> (multiple catalogs list it for the Q50; the rival candidate 40206-3JA0A is dropped). <b>Sport cars take a 355 mm x 32 mm disc, 40206-JL00A</b> (cross-verified in two catalogs; thickness is <b>32 mm</b> — a 33 mm figure seen in one draft was an inch-conversion error) — measure your disc before ordering. Priced each — rotors are replaced in pairs. No verified specific listing yet — grey rows; listing hunts owed behind the best-value gate.'
},
{
partId: 'spark-plugs', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Spark Plugs — Infiniti Q50 (ALL engines HELD — conflict, see note)',
oemBrand: 'Nissan (OEM)', oemPart: 'Plug numbers HELD (see note)',
rows: [
{ brand: 'Nissan (OEM)', part: 'Spark plugs (numbers held — confirm by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Spark plugs (numbers held — confirm by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no plug is printed for any Q50 engine yet, on purpose:</b> the VR30 plug for 2016–2022 is settled in its own entry (22401-5CA1D, PartSouq EPC) and the 22401-4GA1C / NGK DILKAR8K9G claim for 2022–2024 VR30 cars remains unverified in any primary source, and the 3.7L / Hybrid / 2.0t candidates come from sibling-car applications, not a Q50 primary listing. No NGK-own or Nissan EPC page naming a plug for the engines still held here was retrieved. <b>Confirm by VIN at an Infiniti dealer.</b> No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Spark Plugs - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (22401-5CA1D)',
oemBrand: 'Nissan (OEM)', oemPart: '22401-5CA1D',
rows: [
{ brand: 'Nissan (OEM)', part: '22401-5CA1D', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '22401-5CA1D', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Settled 2026-12-26 from the PartSouq EPC Q50 ignition diagram: <b>22401-5CA1D</b>, qty 6 — the plug is the <b>NGK DILKAR8K8G</b> (NGK stock no. 96008), iridium, heat range 8, gap <b>0.8 mm (0.032 in)</b>, 14 mm hex, 12 mm thread (NGK application data). This settles, for the 2016–2022 VR30 cars scoped here, the conflict the general Q50 plug entry held open: the rival 22401-4GA1C / NGK DILKAR8K9G claim for 2022–2024 appears only in secondary sources and was not confirmed in the EPC, and 2023–2024 VR30 cars stay under the general entry\'s held note. No verified specific listing yet — grey rows; listing hunts owed behind the best-value gate (a set of 6 is the job quantity).'
},
{
partId: 'cabin-air-filter', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Cabin Air Filter — Infiniti Q50 (27277-4HH0A / B7277-1CA1A)',
oemBrand: 'Nissan (OEM)', oemPart: '27277-4HH0A / B7277-1CA1A',
rows: [
{ brand: 'Nissan (OEM)', part: '27277-4HH0A / B7277-1CA1A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '27277-4HH0A / B7277-1CA1A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Settled 2026-12-26 from the PartSouq EPC: both <b>27277-4HH0A</b> and <b>B7277-1CA1A</b> are genuine Q50 A/C filter kits (B7277-1CA1B appears in cross lists as the successor to B7277-1CA1A) — the conflict this entry held open is resolved; the FRAM-cross 27277-EG025 is NOT a Q50 number and is dropped. Maker cross: <b>WIX 24479</b> (230.9 x 199.9 x 30.0 mm). Which of the pair ties to which trim/climate package was not separated by a primary source — <b>confirm by VIN before ordering</b>. No verified specific listing yet — grey rows; listing hunts owed behind the best-value gate.'
},
// Batch 613: Infiniti Q50 VR30 depth — built 2026-12-10.
{
partId: 'fuel', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2017, y1: 2017,
title: 'Fuel — 2017 Infiniti Q50 3.0L VR30DDTT (91 AKI Minimum Premium, 20 gal)',
oemBrand: 'Infiniti spec', oemPart: 'Unleaded premium, at least 91 AKI (RON 96); 76 L (20 US gal)',
rows: [
{ brand: 'Infiniti spec', part: '91 AKI premium', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: '91 AKI premium', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 Q50 owner manual (Infiniti USA) pp.10-2, 10-4: <b>at least 91 AKI (RON 96)</b>, 93 AKI (RON 98) recommended for maximum performance; capacity <b>76 L / 20 US gal / 16-5/8 Imperial gal</b>. Temporary 87 AKI only if premium unavailable, partial fill, avoid full throttle. Ethanol: <b>Do not use E-15 or E-85 fuel</b> (2017 wording) — wording is year-specific, not harmonized. VR30 only, not 2.0T/3.7/hybrid. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2019, y1: 2019,
title: 'Fuel — 2019 Infiniti Q50 3.0L VR30DDTT (91 AKI Minimum Premium, 20 gal)',
oemBrand: 'Infiniti spec', oemPart: 'Unleaded premium, at least 91 AKI (RON 96); 76 L (20 US gal)',
rows: [
{ brand: 'Infiniti spec', part: '91 AKI premium', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: '91 AKI premium', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 Q50 owner manual (Infiniti TechInfo) pp.10-2, 10-4 explicitly for VR30DDTT: <b>at least 91 AKI (RON 96)</b>, 93 AKI (RON 98) recommended for maximum performance; capacity <b>76 L / 20 US gal / 16-5/8 Imperial gal</b>. Temporary 87 AKI only if premium unavailable, partial fill, avoid full throttle. Ethanol: do not use fuel with <b>more than 15 percent ethanol</b> — wording is year-specific, not harmonized. VR30 only, not 2.0T/3.7/hybrid. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2022, y1: 2022,
title: 'Fuel — 2022 Infiniti Q50 3.0L VR30DDTT (91 AKI Minimum Premium, 20 gal)',
oemBrand: 'Infiniti spec', oemPart: 'Unleaded premium, at least 91 AKI (RON 96); 76 L (20 US gal)',
rows: [
{ brand: 'Infiniti spec', part: '91 AKI premium', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: '91 AKI premium', price: '—', where: 'eBay', nolisting: true },
],
companion: '2022 Q50 owner manual (Infiniti Canada host, US/Canadian content) pp.10-2, 10-4: <b>at least 91 AKI (RON 96)</b>, 93 AKI (RON 98) recommended for maximum performance; capacity <b>76 L / 20 US gal / 16-5/8 Imperial gal</b>. Temporary 87 AKI only if premium unavailable, partial fill, avoid full throttle. Ethanol: do not use fuel with <b>more than 15 percent ethanol</b> — wording is year-specific, not harmonized. VR30 only, not 2.0T/3.7/hybrid. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Infiniti', model: 'Q50', y0: 2017, y1: 2017,
title: 'Wheel Nut Torque — 2017 Infiniti Q50 (80 ft-lb / 108 Nm)',
oemBrand: 'Infiniti spec', oemPart: '80 ft-lb (108 N·m)',
rows: [
{ brand: 'Infiniti spec', part: '80 ft-lb (108 N·m)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: '80 ft-lb (108 N·m)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 Q50 owner manual (Infiniti USA) pp.8-42 to 8-43: <b>wheel nut tightening torque 80 ft-lb (108 N·m)</b>, with a torque wrench. Retighten after 600 miles (1,000 km), including after a flat. Manual gives no thread, seat, hex size or nut part number — none invented here. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Infiniti', model: 'Q50', y0: 2019, y1: 2019,
title: 'Wheel Nut Torque — 2019 Infiniti Q50 (80 ft-lb / 108 Nm)',
oemBrand: 'Infiniti spec', oemPart: '80 ft-lb (108 N·m)',
rows: [
{ brand: 'Infiniti spec', part: '80 ft-lb (108 N·m)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: '80 ft-lb (108 N·m)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 Q50 owner manual (Infiniti TechInfo) p.8-42: <b>wheel nut tightening torque 80 ft-lb (108 N·m)</b>, with a torque wrench. Retighten after 600 miles (1,000 km), including after a flat. Manual gives no thread, seat, hex size or nut part number — none invented here. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Infiniti', model: 'Q50', y0: 2022, y1: 2022,
title: 'Wheel Nut Torque — 2022 Infiniti Q50 (80 ft-lb / 108 Nm)',
oemBrand: 'Infiniti spec', oemPart: '80 ft-lb (108 N·m)',
rows: [
{ brand: 'Infiniti spec', part: '80 ft-lb (108 N·m)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: '80 ft-lb (108 N·m)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2022 Q50 owner manual (Infiniti Canada host, US/Canadian content) pp.8-34 to 8-35 and 8-39 to 8-40: <b>wheel nut tightening torque 80 ft-lb (108 N·m)</b>, with a torque wrench. Do not use oil or grease on studs or nuts. Manual gives no thread, seat, hex size or nut part number — none invented here. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Infiniti', model: 'Q50', y0: 2017, y1: 2017,
title: 'Tires — 2017 Infiniti Q50 (Factory Sizes, 35 PSI Cold — Match Placard)',
oemBrand: 'Infiniti spec', oemPart: 'P225/55RF17 95V; P245/40RF19 94V; 245/40RF19 94W; Front 245/40R19 94Y / Rear 265/35R19 94W; Front 245/40RF19 94W / Rear 265/35RF19 94W',
rows: [
{ brand: 'Infiniti spec', part: 'P225/55RF17 95V', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: 'P225/55RF17 95V', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 Q50 owner manual (Infiniti USA) p.10-11: all conventional sizes <b>35 PSI (240 kPa) cold</b> — P225/55RF17 95V; P245/40RF19 94V; 245/40RF19 94W; Front 245/40R19 94Y / Rear 265/35R19 94W; Front 245/40RF19 94W / Rear 265/35RF19 94W. Wheels 17x7.5J +45, 19x8.5J +50, 19x9J +47, 19x9.5J +50. No 18-inch size in the 2017 table; one staggered set is non-run-flat R19, RF is run-flat. <b>Table is not mapped by grade or engine</b> (2017/2019 manuals also cover 2.0T), so do not assign a size to Luxe/Sport/Red Sport from this alone — match the driver-pillar placard. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Infiniti', model: 'Q50', y0: 2019, y1: 2019,
title: 'Tires — 2019 Infiniti Q50 (Factory Sizes, 35 PSI Cold — Match Placard)',
oemBrand: 'Infiniti spec', oemPart: 'P225/55RF17 95V; P225/50RF18 94V; P245/40RF19 94V; 245/40RF19 94W; Front 245/40R19 94Y / Rear 265/35R19 94W; Front 245/40RF19 94W / Rear 265/35RF19 94W',
rows: [
{ brand: 'Infiniti spec', part: 'P225/55RF17 95V', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: 'P225/55RF17 95V', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 Q50 owner manual (Infiniti TechInfo) p.10-12: all conventional sizes <b>35 PSI (240 kPa) cold</b> — P225/55RF17 95V; P225/50RF18 94V; P245/40RF19 94V; 245/40RF19 94W; Front 245/40R19 94Y / Rear 265/35R19 94W; Front 245/40RF19 94W / Rear 265/35RF19 94W. Wheels add 18x7.5J +45 to the 17/19-inch wheels. Staggered cars cannot rotate front-to-rear and a rear wheel must never go on the front. <b>Table is not mapped by grade or engine</b> (2017/2019 manuals also cover 2.0T), so do not assign a size to Luxe/Sport/Red Sport from this alone — match the driver-pillar placard. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Infiniti', model: 'Q50', y0: 2022, y1: 2022,
title: 'Tires — 2022 Infiniti Q50 (Factory Sizes, 35 PSI Cold — Match Placard)',
oemBrand: 'Infiniti spec', oemPart: 'P225/55RF17 95V; P225/50RF18 94V; P245/40RF19 94V; 245/40RF19 94W; Front 245/40RF19 94W / Rear 265/35RF19 94W',
rows: [
{ brand: 'Infiniti spec', part: 'P225/55RF17 95V', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: 'P225/55RF17 95V', price: '—', where: 'eBay', nolisting: true },
],
companion: '2022 Q50 owner manual (Infiniti Canada host, US/Canadian content) p.10-9: all conventional sizes <b>35 PSI (240 kPa) cold</b> — P225/55RF17 95V; P225/50RF18 94V; P245/40RF19 94V; 245/40RF19 94W; Front 245/40RF19 94W / Rear 265/35RF19 94W. Wheels 17x7.5J +45, 18x7.5J +45, 19x8.5J +50, 19x9J +47, 19x9.5J +50. <b>2022 table drops</b> the 2017/2019 non-run-flat staggered R19 set. <b>Table is not mapped by grade or engine</b> (2017/2019 manuals also cover 2.0T), so do not assign a size to Luxe/Sport/Red Sport from this alone — match the driver-pillar placard. No verified specific listing yet — grey rows.'
},
{
partId: 'spare-tire', make: 'Infiniti', model: 'Q50', y0: 2017, y1: 2017,
title: 'Spare Tire — 2017 Infiniti Q50 If So Equipped (T145/70R18 107M)',
oemBrand: 'Infiniti spec', oemPart: 'T145/70R18 107M, 60 PSI (420 kPa); wheel 18x4T offset 0',
rows: [
{ brand: 'Infiniti spec', part: 'T145/70R18 107M', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: 'T145/70R18 107M', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 Q50 owner manual (Infiniti USA) pp.10-11, 8-46: T-type spare <b>T145/70R18 107M at 60 PSI (420 kPa)</b>, 18x4T wheel offset 0, temporary use, no TPMS. <b>If so equipped — not standard on every car.</b> Not carried into 2022: that manual has no spare row and says jacking tools are not standard. No verified specific listing yet — grey rows.'
},
{
partId: 'spare-tire', make: 'Infiniti', model: 'Q50', y0: 2019, y1: 2019,
title: 'Spare Tire — 2019 Infiniti Q50 If So Equipped (T145/70R18 107M)',
oemBrand: 'Infiniti spec', oemPart: 'T145/70R18 107M, 60 PSI (420 kPa); wheel 18x4T offset 0',
rows: [
{ brand: 'Infiniti spec', part: 'T145/70R18 107M', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: 'T145/70R18 107M', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 Q50 owner manual (Infiniti TechInfo) pp.10-12, 8-45 to 8-46: T-type spare <b>T145/70R18 107M at 60 PSI (420 kPa)</b>, 18x4T wheel offset 0, temporary use, no TPMS, do not exceed 50 MPH (80 km/h), no chains, one spare maximum. <b>If so equipped — not standard on every car.</b> Not carried into 2022: that manual has no spare row and says jacking tools are not standard. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Infiniti', model: 'Q50', y0: 2017, y1: 2017,
title: 'A/C Refrigerant — 2017 Infiniti Q50 (R-134a)',
oemBrand: 'Nissan spec', oemPart: 'HFC-134a (R-134a); NISSAN A/C System Oil PAG or exact equivalent',
rows: [
{ brand: 'Nissan spec', part: 'R-134a', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'R-134a', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 Q50 owner manual (Infiniti USA) pp.10-3, 10-9: <b>HFC-134a (R-134a)</b>, PAG system oil or exact equivalent. <b>Charge amount HELD</b> — capacity table prints dashes; use the underhood A/C specification label. Do not carry into 2022, which is R-1234yf; changeover year was not read. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Infiniti', model: 'Q50', y0: 2019, y1: 2019,
title: 'A/C Refrigerant — 2019 Infiniti Q50 (R-134a)',
oemBrand: 'Nissan spec', oemPart: 'HFC-134a (R-134a); NISSAN A/C System Oil PAG or exact equivalent',
rows: [
{ brand: 'Nissan spec', part: 'R-134a', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'R-134a', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 Q50 owner manual (Infiniti TechInfo) pp.10-3, 10-10: <b>HFC-134a (R-134a)</b>, PAG system oil or exact equivalent. <b>Charge amount HELD</b> — capacity table prints dashes; use the underhood A/C specification label. Do not carry into 2022, which is R-1234yf; changeover year was not read. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Infiniti', model: 'Q50', y0: 2022, y1: 2022,
title: 'A/C Refrigerant — 2022 Infiniti Q50 (R-1234yf — Not R-134a)',
oemBrand: 'Nissan spec', oemPart: 'HFO-1234yf (R-1234yf); NISSAN A/C System Oil SP-A2 (PAG) or exact equivalent',
rows: [
{ brand: 'Nissan spec', part: 'R-1234yf', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'R-1234yf', price: '—', where: 'eBay', nolisting: true },
],
companion: '2022 Q50 owner manual (Infiniti Canada host, US/Canadian content) pp.10-3, 10-7: <b>HFO-1234yf (R-1234yf)</b>, SP-A2 PAG oil or exact equivalent — a <b>critical split from 2017/2019 R-134a</b>. Changeover year not read, so 2020/2021 are not claimed. <b>Charge amount HELD</b>; use the A/C specification label. No verified specific listing yet — grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Infiniti', model: 'Q50', y0: 2017, y1: 2017,
title: 'Exterior Light Bulbs — 2017 Infiniti Q50 (Mostly LED; Rear Turn WY21W, Plate W5W)',
oemBrand: 'Infiniti spec', oemPart: 'Rear turn 21W WY21W; license plate 5W W5W; other listed exterior lights LED',
rows: [
{ brand: 'Infiniti spec', part: 'WY21W / W5W', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: 'WY21W / W5W', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 Q50 owner manual (Infiniti USA) p.8-31: headlight high/low, front turn, fog, parking, side markers, side turn, back-up, stop/tail and high-mounted stop are <b>LED with no bulb number</b>; replaceable numbered bulbs are <b>rear turn 21W WY21W and license plate 5W W5W</b>. Materially different from 2019/2022 all-LED charts. No verified specific listing yet — grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Infiniti', model: 'Q50', y0: 2019, y1: 2019,
title: 'Exterior Light Bulbs — 2019 Infiniti Q50 (All Listed Exterior Lights LED)',
oemBrand: 'Infiniti spec', oemPart: 'LED — no owner-manual bulb numbers',
rows: [
{ brand: 'Infiniti spec', part: 'LED (no bulb number)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: 'LED (no bulb number)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 Q50 owner manual (Infiniti TechInfo) pp.8-30 to 8-31: <b>all listed exterior lights LED, bulb number dash</b> — headlights, turns, fog, parking/DRL, markers, back-up, tail/stop, license plate and high-mounted stop. Do not apply 2017 WY21W/W5W, and do not sell a generic bulb for these positions; assembly/module fitment needs catalog research. No verified specific listing yet — grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Infiniti', model: 'Q50', y0: 2022, y1: 2022,
title: 'Exterior Light Bulbs — 2022 Infiniti Q50 (All Listed Exterior Lights LED)',
oemBrand: 'Infiniti spec', oemPart: 'LED — no owner-manual bulb numbers',
rows: [
{ brand: 'Infiniti spec', part: 'LED (no bulb number)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: 'LED (no bulb number)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2022 Q50 owner manual (Infiniti Canada host, US/Canadian content) p.8-23: <b>all listed exterior lights LED, bulb number dash</b> — headlights, turns, fog, parking/DRL, markers, back-up, tail/stop, license plate and high-mounted stop. Do not apply 2017 WY21W/W5W, and do not sell a generic bulb for these positions; assembly/module fitment needs catalog research. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-specs', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2022, y1: 2022,
title: 'Engine Specs — 2022 Infiniti Q50 VR30DDTT (2,997 cc, Timing Chain)',
oemBrand: 'Infiniti spec', oemPart: 'VR30DDTT, 2,997 cm3, 86.0 x 86.0 mm, firing order 1-2-3-4-5-6',
rows: [
{ brand: 'Infiniti spec', part: 'VR30DDTT specs', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: 'VR30DDTT specs', price: '—', where: 'eBay', nolisting: true },
],
companion: '2022 Q50 owner manual (Infiniti Canada host, US/Canadian content) p.10-8 (same table 2017 p.10-10, 2019 p.10-11): gasoline 4-cycle, 6-cylinder V-slanted 60 degrees, <b>86.0 x 86.0 mm, 2,997 cm3 (182.88 cu in), firing order 1-2-3-4-5-6, timing chain</b>; idle/timing no adjustment necessary. Table lists spark plug <b>DILKAR8K8G, 0.031 in (0.8 mm) gap</b> — flagged against the older held spark-plug entry for a catalog update, not duplicated as a plug entry here. No horsepower/compression/boost in this table — none added. No verified specific listing yet — grey rows.'
},
{
partId: 'washer-fluid', make: 'Infiniti', model: 'Q50', y0: 2022, y1: 2022,
title: 'Windshield Washer Fluid — 2022 Infiniti Q50 (Nissan Concentrate or Equivalent)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN Windshield Washer Concentrate Cleaner and Antifreeze or equivalent',
rows: [
{ brand: 'Nissan spec', part: 'Nissan washer concentrate', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Nissan washer concentrate', price: '—', where: 'eBay', nolisting: true },
],
companion: '2022 Q50 owner manual (Infiniti Canada host, US/Canadian content) pp.8-10 to 8-11, 10-3 (same type 2017/2019 p.10-3): <b>Genuine NISSAN Windshield Washer Concentrate Cleaner and Antifreeze or equivalent</b>; winter antifreeze per maker ratio, never engine coolant, never full-strength concentrate. <b>Capacity HELD</b> — tables print dashes. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Engine Air Filter — 2016–2022 Infiniti Q50 3.0L VR30DDTT (JS A202J)',
oemBrand: 'JS Filters', oemPart: 'A202J (maker cross-reference includes Nissan 16546-30P00)',
rows: [
{ brand: 'JS Filters', part: 'A202J', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mahle', part: 'LX 2565 (each - sold individually; check both air boxes, may need 2)', price: 'See today\'s price', where: 'CarParts.com', url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2FInfiniti%2FQ50%2FMahle%2FAir_Filter%2F2019%2FLuxe%2F6_Cyl_3-dot-0L%2FMAHLX2565.html' }, { brand: 'JS Filters', part: 'A202J', price: '—', where: 'eBay', nolisting: true },
],
companion: 'JS Filters maker catalog: Q50 <b>01.16-05.17 and 05.17-01.25 US, 3000 VR30DDTT V37, A202J</b>; cross list includes Nissan 16546-30P00 (maker cross, not EPC-confirmed). EPC-mirror LH diagram proves 1 element LH, VR30/HI + VR30/LO. <b>Total quantity HELD</b> — RH/qty-2 line not obtained, so check both air boxes before ordering count. Not 2.0T/hybrid filters (16546-ED000/1MG0A traps). Stocked 2026-12-20: Mahle LX 2565 (page states it replaces OE 16546-30P00) Guaranteed to Fit the 2019 Q50 3.0L on CarParts, sold individually — check both air boxes before ordering count.'
},
{
partId: 'drive-belt', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2017,
title: 'Accessory Drive Belt — 2016–2017 Infiniti Q50 3.0L VR30DDTT (11720-5CA0A)',
oemBrand: 'Nissan (OEM)', oemPart: '11720-5CA0A',
rows: [
{ brand: 'Nissan (OEM)', part: '11720-5CA0A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Dayco', part: 'A060767 (each - 6PK1951A, 6 ribs)', price: 'See today\'s price', where: 'CarParts.com', url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2FInfiniti%2FQ50%2FDayco%2FSerpentine_Belt%2F2016%2FPremium%2F6_Cyl_3-dot-0L%2FDYA060767.html' },
{ brand: 'Gates', part: 'K060766A (each - Micro-V, 6 ribs)', price: 'See today\'s price', where: 'CarParts.com', url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2FInfiniti%2FQ50%2FGates%2FSerpentine_Belt%2F2016%2FPremium%2F6_Cyl_3-dot-0L%2FGATK060766A.html' },
{ brand: 'Nissan (OEM)', part: '11720-5CA0A', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Infiniti TSB <b>EM16-006b / ITB17-004b</b> (Aug 7 2019, NHTSA MC-10164638): applied 2016-2017 Q50 V37, engine VR30DDTT, not hybrid, <b>Accessory Drive Belt 11720-5CA0A qty 1 if needed</b>. <b>Source-backed context:</b> bulletin is belt noisy or come OFF the idler pulley; remedy checks alignment and re-aligns A/C compressor — it does <b>not</b> establish a tensioner-failure flag or tensioner number. 2018-2022 not verified by this TSB; check bulletin VIN applicability. <b>Stocked 2026-12-20:</b> Dayco A060767 and Gates K060766A are both Guaranteed to Fit the 2016 and 2017 Q50 3.0L on CarParts (interchange 6PK1951A printed on both pages; the OE number itself is not printed there, so the fit guarantee + interchange chain carry these rows). <b>Supersession:</b> 11720-5CA0A is superseded by <b>11720-5CA0B</b> (settled 2026-12-26; OEM listings + Goodyear interchange) — order 5CA0B where stocked; the Dayco/Gates rows above interchange to the same belt.'
},
{
partId: 'tie-rod-inner', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2017, y1: 2019,
title: 'Inner Tie Rod End, Front — 2017–2019 Infiniti Q50 3.0L (Moog EV801325)',
oemBrand: 'Moog', oemPart: 'EV801325 — front inner, qty 2',
rows: [
{ brand: 'Moog', part: 'EV801325', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Beck Arnley', part: '101-8524 (each; job takes 2)', price: 'See today\'s price', where: 'CarParts.com', url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2FInfiniti%2FQ50%2FBeck_Arnley%2FTie_Rod_End%2F2019%2FLuxe%2F6_Cyl_3-dot-0L%2FBEC1018524.html' }, { brand: 'Moog', part: 'EV801325', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV/Moog maker line verbatim: <b>INFINITI Q50 2017-2019 Steering Tie Rod End Front Inner, qty 2, 3.0L V6 2997cc</b> (separate lines for hybrid and earlier cars). Inner only — no outer line found. Indexed table gives no RWD/AWD or Direct Adaptive Steering qualifier, so none claimed and years not extended. No verified specific listing yet — grey rows.'
},
{
partId: 'timing-belt-kit', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Timing Belt Kit - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Timing Belt Kit - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Timing Belt Kit - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Timing Belt Kit - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this engine is chain-driven - there is no timing belt fitted, so there is nothing to buy for this part type. See the timing chain and timing chain kit entries for this car. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'timing-chain', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Timing Chain - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Timing Chain - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Timing Chain - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Timing Chain - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a timing chain IS fitted; its number was not verified in this build - a chain is condemned only on proven stretch, guide wear or timing correlation faults, never on mileage alone. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-chain-tensioner', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Timing Chain Tensioner - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Timing Chain Tensioner - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Timing Chain Tensioner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Timing Chain Tensioner - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> timing chain tensioners ARE fitted; their numbers were not verified in this build - a tensioner fault is proven by noise, timing and inspection testing before a tensioner is condemned. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-mount', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Engine Mount - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Engine Mount - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Engine Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Engine Mount - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> engine mounts ARE fitted; their numbers by position were not verified in this build - a mount is condemned on proven collapse, separation or excess movement first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Valve Cover Gasket - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> valve cover gaskets ARE fitted; their numbers were not verified in this build - gaskets are renewed whenever a cover is removed, and the old gasket form is matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-valve-springs', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Engine Valve Springs - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Engine Valve Springs - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Engine Valve Springs - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Engine Valve Springs - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> valve springs ARE fitted; their number was not verified in this build - a spring is replaced on proven breakage or measured weakness, never as a guess. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cam-position-sensor', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Camshaft Position Sensor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Camshaft Position Sensor - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> camshaft position sensors ARE fitted; their numbers by bank/position were not verified in this build - a sensor fault is proven by signal and circuit testing before a sensor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crank-position-sensor', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Crankshaft Position Sensor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Crankshaft Position Sensor - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a crankshaft position sensor IS fitted; its number was not verified in this build - a sensor fault is proven by signal and circuit testing before a sensor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-temperature-sensor', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Coolant Temperature Sensor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Coolant Temperature Sensor - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Coolant Temperature Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Coolant Temperature Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a coolant temperature sensor IS fitted; its number was not verified in this build - a sensor fault is proven by resistance/signal and circuit testing against actual coolant temperature first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'knock-sensor', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Knock Sensor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Knock Sensor - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Knock Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Knock Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> knock sensors ARE fitted; their numbers by bank were not verified in this build - a sensor fault is proven by circuit and signal testing before a sensor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mass-air-flow-sensor', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Mass Air Flow Sensor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Mass Air Flow Sensor - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Mass Air Flow Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Mass Air Flow Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the air-metering sensor number for this engine was not verified in this build - air-metering faults are proven by signal, circuit and intake-leak testing before a sensor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-cover-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Timing Cover Gasket - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Timing Cover Gasket - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Timing Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Timing Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the timing cover sealing form for this engine (gasket and/or sealant, by joint) was not verified in this build - the cover is resealed to the factory procedure for the specific joint, and the form removed is matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-gallery-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Oil Gallery Gasket — 2016–2022 Infiniti Q50 3.0L VR30DDTT (13533-5CA0A)',
oemBrand: 'Nissan (OEM)', oemPart: '13533-5CA0A',
rows: [
{ brand: 'Nissan (OEM)', part: '13533-5CA0A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '13533-5CA0A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Nissan <b>13533-5CA0A</b> — the formed gasket under the oil gallery cover plate (<b>13531-5CA0A</b>) behind the front timing cover, confirmed in the Nissan/Infiniti factory catalog for this car. <b>Not</b> the front-cover seal: the VR30 front cover itself is sealed with liquid gasket (RTV) — there is no formed perimeter gasket — and several big catalogs mislabel this gallery gasket as a “timing cover gasket.” <b>OE only:</b> no aftermarket cross exists for this number (verified 2026-12-22); every seller listing it is selling the Nissan part. Z1 Motorsports stocks the OEM VR30 gallery gasket, and dealer online stores list it too. If it seeps, oil pressure drops — renew it while the front cover is off. Amazon and eBay show no verified listing yet, so those slots stay honest searches. Stocked 2026-12-22.'
},
{
partId: 'oil-pan-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Oil Pan Gasket - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Oil Pan Gasket - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Oil Pan Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Oil Pan Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the oil pan sealing form for this engine (gasket and/or sealant, upper/lower pan) was not verified in this build - a leak is proven by cleaning and tracing before the pan is resealed. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'head-gasket-set', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Head Gasket Set - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Head Gasket Set - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Head Gasket Set - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Head Gasket Set - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a head gasket set IS fitted; its number was not verified in this build - a head gasket is condemned only on proven combustion, coolant or oil leakage testing, never on age alone. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intake-manifold-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Intake Manifold Gasket - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Intake Manifold Gasket - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Intake Manifold Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Intake Manifold Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> intake manifold gaskets ARE fitted; their number was not verified in this build - gaskets are renewed whenever the manifold is removed. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbocharger', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Turbocharger - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Turbocharger - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Turbocharger - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Turbocharger - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> twin turbochargers ARE fitted (one per bank); their numbers by side were not verified in this build - a turbo is condemned only on proven boost, shaft-play, oil and actuator testing first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'diverter-valve', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Diverter Valve (Turbo Bypass) - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Diverter Valve (Turbo Bypass) - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Diverter Valve (Turbo Bypass) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Diverter Valve (Turbo Bypass) - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the turbo bypass/diverter form for this engine was not verified in this build - boost faults are proven by pressure and actuator testing before any valve is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pcv-valve', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'PCV Valve - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'PCV Valve - number HELD',
rows: [
{ brand: 'Infiniti', part: 'PCV Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'PCV Valve - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the PCV form for this engine was not verified in this build - PCV faults are proven by flow and crankcase-pressure testing before parts are replaced. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'purge-control-valve', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Purge Control Valve - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Purge Control Valve - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Purge Control Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Purge Control Valve - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an EVAP purge control valve IS fitted; its number was not verified in this build - a valve fault is proven by command, flow and circuit testing before a valve is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'evap-canister', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'EVAP Canister - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'EVAP Canister - number HELD',
rows: [
{ brand: 'Infiniti', part: 'EVAP Canister - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'EVAP Canister - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an EVAP canister IS fitted; its number was not verified in this build - a canister is condemned on proven saturation, damage or flow testing, never on a code alone. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'canister-close-valve', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Canister Close Valve - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Canister Close Valve - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Canister Close Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Canister Close Valve - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an EVAP canister close/vent valve IS fitted; its number was not verified in this build - a valve fault is proven by command, flow and circuit testing before a valve is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pcv-hose', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'PCV Hose - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'PCV Hose - number HELD',
rows: [
{ brand: 'Infiniti', part: 'PCV Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'PCV Hose - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> PCV/breather hoses ARE fitted; their numbers were not verified in this build - a hose is replaced on proven cracking, collapse or oil degradation, and the hose removed is matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'throttle-body-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Throttle Body Gasket - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Throttle Body Gasket - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Throttle Body Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Throttle Body Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> throttle body gaskets ARE fitted; their number was not verified in this build - gaskets are renewed whenever a throttle body is removed. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-filter-housing-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Oil Filter Bracket Gasket - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Oil Filter Bracket Gasket - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Oil Filter Bracket Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Oil Filter Bracket Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the oil filter bracket/housing gasket number was not verified in this build - a leak is proven by cleaning and tracing before the bracket is resealed. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-cooler-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Oil Cooler Gasket - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Oil Cooler Gasket - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Oil Cooler Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Oil Cooler Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> oil cooler gaskets ARE fitted; their number was not verified in this build - a leak is proven by cleaning and tracing before the cooler is resealed. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crankshaft-seal', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Crankshaft Front Seal - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Crankshaft Front Seal - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Crankshaft Front Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Crankshaft Front Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a crankshaft front seal IS fitted; its number was not verified in this build - a seal is replaced on proven leakage after the leak source is traced, never on age alone. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-main-seal', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Rear Main Seal - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Rear Main Seal - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Rear Main Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Rear Main Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a rear main seal IS fitted; its number was not verified in this build - a seal is replaced on proven leakage after the leak source is traced (PCV faults can push oil past a good seal). Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cam-adjuster-seal', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Cam Adjuster Magnet Seal - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Cam Adjuster Magnet Seal - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Cam Adjuster Magnet Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Cam Adjuster Magnet Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> cam adjuster magnet seals ARE fitted; their number was not verified in this build - a leak is proven by cleaning and tracing before a seal is replaced. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'vacuum-pump-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Vacuum Pump Gasket - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Vacuum Pump Gasket - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Vacuum Pump Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Vacuum Pump Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the vacuum pump gasket number for this engine was not verified in this build - whether the specific car carries a separate vacuum pump and its gasket form are confirmed on the car before ordering. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dipstick-o-ring', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Dipstick Tube O-Ring - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Dipstick Tube O-Ring - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Dipstick Tube O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Dipstick Tube O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a dipstick tube O-ring IS fitted; its size was not verified in this build - the O-ring removed is sized before buying, and it is renewed whenever the tube is removed. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-drain-plug', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Oil Drain Plug & Washer - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Oil Drain Plug & Washer - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Oil Drain Plug & Washer - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Oil Drain Plug & Washer - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an oil drain plug and washer ARE fitted; their thread/size were not verified in this build - the plug removed is matched by thread before buying, and the washer is renewed at every oil change. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-drain-plug-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Oil Drain Plug Gasket - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Oil Drain Plug Gasket - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an oil drain plug gasket/washer IS fitted; its size was not verified in this build - the washer removed is matched before buying, and it is renewed at every oil change. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-pan-sealant', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Oil Pan Sealant - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Oil Pan Sealant - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Oil Pan Sealant - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Oil Pan Sealant - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the oil pan sealant specification for this engine was not verified in this build - sealant is applied only to the joints the factory procedure specifies, in the grade that procedure names. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-oil-feed-o-ring', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Turbo Oil Feed O-Ring - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Turbo Oil Feed O-Ring - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Turbo Oil Feed O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Turbo Oil Feed O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> turbo oil feed O-rings ARE fitted; their sizes were not verified in this build - each O-ring removed is sized before buying, and feed seals are renewed whenever a turbo line is opened. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-feed-washer', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Turbo Banjo Washer (12 mm) - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Turbo Banjo Washer (12 mm) - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Turbo Banjo Washer (12 mm) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Turbo Banjo Washer (12 mm) - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the turbo oil feed banjo washer size named for this part type was not verified for this engine in this build - the washer removed is measured before buying, and banjo washers are renewed whenever the joint is opened. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-coolant-washer', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Turbo Coolant Banjo Washer (14 mm) - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Turbo Coolant Banjo Washer (14 mm) - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Turbo Coolant Banjo Washer (14 mm) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Turbo Coolant Banjo Washer (14 mm) - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the turbo coolant banjo washer size named for this part type was not verified for this engine in this build - the washer removed is measured before buying, and banjo washers are renewed whenever the joint is opened. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-oil-return-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Turbo Oil Return Gasket - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Turbo Oil Return Gasket - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Turbo Oil Return Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Turbo Oil Return Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> turbo oil return gaskets ARE fitted; their number was not verified in this build - gaskets are renewed whenever a return pipe is removed. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-outlet-o-ring', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Turbo Outlet Pipe O-Ring - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Turbo Outlet Pipe O-Ring - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Turbo Outlet Pipe O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Turbo Outlet Pipe O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a turbo outlet pipe O-ring IS fitted; its size was not verified in this build - the O-ring removed is sized before buying, and it is renewed whenever the pipe is opened. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'breather-flange-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Breather Tube Flange Gasket - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Breather Tube Flange Gasket - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Breather Tube Flange Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Breather Tube Flange Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a breather tube flange gasket IS fitted; its number was not verified in this build - the gasket is renewed whenever the flange is removed. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Radiator - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Radiator - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Radiator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Radiator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a radiator IS fitted; its number was not verified in this build - a radiator is condemned on proven leakage or blockage after pressure testing, never on age alone. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'water-pump', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Water Pump - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Water Pump - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Water Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Water Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a water pump IS fitted; its number was not verified in this build - a pump is condemned on proven leakage, bearing or flow testing after the thermostat and charge of air in the system are proven first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'auxiliary-water-pump', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Auxiliary Water Pump - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Auxiliary Water Pump - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Auxiliary Water Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Auxiliary Water Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the auxiliary water pump form for this car (where fitted, including the charge-air cooling circuit) was not verified in this build - whether the specific car carries one and its number are confirmed on the car before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intercooler-water-pump', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Intercooler Water Pump - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Intercooler Water Pump - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Intercooler Water Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Intercooler Water Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an intercooler (charge-air cooler) water pump IS fitted; its number was not verified in this build for the water-cooled intercooler circuit - a pump fault is proven by power, ground and flow testing before a pump is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intercooler-coolant', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Intercooler Coolant - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Intercooler Coolant - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Intercooler Coolant - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Intercooler Coolant - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the intercooler coolant specification for this car was not verified in a primary source in this build - the coolant type is taken from the owner documentation for the specific car before the circuit is serviced. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'inverter-water-pump', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Inverter Water Pump - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Inverter Water Pump - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Inverter Water Pump - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Inverter Water Pump - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a gasoline non-hybrid car - there is no hybrid inverter and no inverter water pump fitted, so there is nothing to buy for this part type. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'inverter-radiator', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Hybrid Inverter Radiator - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Hybrid Inverter Radiator - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Hybrid Inverter Radiator - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Hybrid Inverter Radiator - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a gasoline non-hybrid car - there is no hybrid inverter radiator fitted, so there is nothing to buy for this part type. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Thermostat - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Thermostat - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Thermostat - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Thermostat - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a thermostat IS fitted; its number was not verified in this build - a thermostat is condemned on proven opening-temperature and warm-up testing after coolant level and air in the system are proven first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'upper-radiator-hose', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Upper Radiator Hose - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Upper Radiator Hose - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Upper Radiator Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Upper Radiator Hose - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an upper radiator hose IS fitted; its number was not verified in this build - a hose is replaced on proven cracking, swelling or collapse, and the hose removed is matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-hoses', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Radiator Hoses - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Radiator Hoses - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Radiator Hoses - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Radiator Hoses - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> radiator hoses ARE fitted; their numbers were not verified in this build - each hose removed is matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'lower-radiator-hose', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Lower Radiator Hose - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Lower Radiator Hose - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Lower Radiator Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Lower Radiator Hose - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a lower radiator hose IS fitted; its number was not verified in this build - a hose is replaced on proven cracking, swelling or collapse, and the hose removed is matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1629-1633, Q50 VR30 engine + cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batches 1634-1638: 2019 Infiniti Q50 3.0L VR30DDTT whole-car continuation x50 — built 2026-12-20.
{
partId: 'cooling-fan', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Cooling Fan - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Cooling Fan - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Cooling Fan - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Cooling Fan - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a cooling fan IS fitted; its number was not verified in this build - a fan fault is proven by power, ground, command and current testing before a fan is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-cap', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Radiator Cap - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Radiator Cap - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Radiator Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Radiator Cap - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a radiator cap IS fitted; its number and pressure rating were not verified in this build - a cap is replaced on proven pressure or seal failure, and the rating printed on the cap removed is matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-reservoir', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Coolant Reservoir - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Coolant Reservoir - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Coolant Reservoir - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Coolant Reservoir - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a coolant reservoir IS fitted; its number was not verified in this build - a reservoir is replaced on proven cracking or cap-seal failure, and the hose and sensor layout is matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-flange', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Coolant Flange - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Coolant Flange - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Coolant Flange - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Coolant Flange - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a coolant flange IS fitted where the hoses and thermostat housing meet; its number was not verified in this build - a flange is replaced on proven warping, cracking or seal failure after the leak is traced first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-flange-seal', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Coolant Flange O-Ring - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Coolant Flange O-Ring - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Coolant Flange O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Coolant Flange O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a coolant flange O-ring IS fitted; its number and size were not verified in this build - the seal removed is measured and matched before buying, and seals are renewed whenever a flange is opened. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-pipe', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Coolant Pipe - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Coolant Pipe - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Coolant Pipe - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Coolant Pipe - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> coolant pipes ARE fitted; their numbers by position were not verified in this build - a pipe is replaced on proven corrosion or leakage, and the pipe removed is matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-temp-sensor-seal', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Coolant Temp Sensor Seal & Clip - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Coolant Temp Sensor Seal & Clip - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Coolant Temp Sensor Seal & Clip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Coolant Temp Sensor Seal & Clip - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a coolant temperature sensor seal and clip ARE fitted; their numbers were not verified in this build - the seal and clip removed are matched before buying, and the seal is renewed whenever the sensor is removed. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'thermostat-o-ring', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Thermostat O-Ring - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Thermostat O-Ring - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Thermostat O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Thermostat O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a thermostat O-ring IS fitted; its number and size were not verified in this build - the seal removed is measured and matched before buying, and the seal is renewed whenever the thermostat housing is opened. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pump-union-o-ring', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Water Pump Union O-Ring - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Water Pump Union O-Ring - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Water Pump Union O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Water Pump Union O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a water pump union O-ring IS fitted; its number and size were not verified in this build - the seal removed is measured and matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pump-mounting-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Water Pump Mounting Gasket — 2016–2022 Infiniti Q50 3.0L VR30DDTT (21014-4HK0A)',
oemBrand: 'Nissan (OEM)', oemPart: '21014-4HK0A',
rows: [
{ brand: 'Nissan (OEM)', part: '21014-4HK0A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '21014-4HK0A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Nissan <b>21014-4HK0A</b> — the metal water pump gasket for the VR30, confirmed against the Nissan/Infiniti factory catalog for this car (water pump diagram; 2016–2024 Q50/Q60 VR30) and stocked as the OEM gasket by Z1 Motorsports, InfinitiPartsDeal and PartsGeek (as the “Genuine” W0133-2791027). Renew it whenever the pump comes off. <b>Redemption firsthand (2026-12-22, Q50 front-cover job):</b> the gasket that came off this engine had its coating flaking — look a new one over before it goes on. <b>Trap:</b> the Victor Reinz gasket some catalogs list for the Q60 (W0133-3702901) fits the 2.0L 4-cylinder car, NOT the VR30. Amazon and CarParts show no verified listing for this number yet, so those slots stay honest searches until one is verified. Stocked 2026-12-22.'
},
{
partId: 'radiator-hose-seal', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Radiator Hose O-Ring - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Radiator Hose O-Ring - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Radiator Hose O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Radiator Hose O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> radiator hose O-rings ARE fitted; their numbers and sizes were not verified in this build - each seal removed is measured and matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-hose-connector', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Heater Hose Connector & Clip - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Heater Hose Connector & Clip - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Heater Hose Connector & Clip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Heater Hose Connector & Clip - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a heater hose connector and clip ARE fitted; their numbers were not verified in this build - a connector is replaced on proven cracking or leakage, and the connector removed is matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-core-support', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Radiator Core Support - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Radiator Core Support - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Radiator Core Support - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Radiator Core Support - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a radiator core support IS fitted; its number was not verified in this build - a support is replaced on proven damage, and the mounting layout is matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'inverter-coolant-hoses', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Inverter Coolant Hoses - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Inverter Coolant Hoses - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Inverter Coolant Hoses - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Inverter Coolant Hoses - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a gasoline non-hybrid car - there is no hybrid inverter and no inverter coolant hoses fitted, so there is nothing to buy for this part type. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'camshaft-position-sensor', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Camshaft Position Sensor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Camshaft Position Sensor - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> camshaft position sensors ARE fitted; their numbers by bank and position were not verified in this build - a sensor fault is proven by signal and circuit testing before a sensor is condemned. Note: earlier batches 1629-1633 carried this sensor under a non-category partId, so this entry uses the category partId the picker counts. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crankshaft-position-sensor', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Crankshaft Position Sensor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Crankshaft Position Sensor - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a crankshaft position sensor IS fitted; its number was not verified in this build - a sensor fault is proven by signal and circuit testing before a sensor is condemned. Note: earlier batches 1629-1633 carried this sensor under a non-category partId, so this entry uses the category partId the picker counts. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'drain-plug-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Oil Drain Plug Gasket - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Oil Drain Plug Gasket - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an oil drain plug gasket IS fitted; its number and size were not verified in this build - the gasket removed is measured and matched before buying, and a fresh gasket is fitted at every oil change. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-brake-pads', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Rear Brake Pads - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (D4060-6HH0A / Sport D4060-JL00J)',
oemBrand: 'Nissan (OEM)', oemPart: 'D4060-6HH0A',
rows: [
{ brand: 'Nissan (OEM)', part: 'D4060-6HH0A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'D4060-6HH0A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Settled 2026-12-26: non-Sport rear pad <b>D4060-6HH0A</b> (Brembo P56046N OE list; Centric interchange ties it to FMSI D905). <b>Sport cars take D4060-JL00J</b> (FMSI D1347; Brembo P56095N — 100 x 60 x 14 mm). Rear discs: Sport 13.8 in, non-Sport 12.1 in — measure before ordering if the trim is uncertain. Pads are replaced on proven thickness, wear pattern and rotor condition, and the pad shape removed is matched before buying. When assembling any electrical connection, add dielectric grease to prevent corrosion. No verified specific listing yet — grey rows; listing hunts owed behind the best-value gate.'
},
{
partId: 'rear-brake-rotors', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Rear Brake Rotors - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Rear Brake Rotors - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Rear Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Rear Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> rear brake rotors ARE fitted; their number was not verified in this build - a rotor is replaced on proven thickness, runout or scoring against the service limit, never on appearance alone. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-brake-shoes', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Rear Brake Shoes - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Rear Brake Shoes - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Rear Brake Shoes - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Rear Brake Shoes - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> rear parking-brake shoes may be fitted inside the rear rotor hat on this car; their number was not verified in this build, so this entry is HELD rather than called not equipped - the rotor removed is inspected to confirm the shoe arrangement before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-caliper', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Brake Caliper - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Brake Caliper - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Brake Caliper - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Brake Caliper - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> brake calipers ARE fitted; their numbers by position were not verified in this build - a caliper is condemned on proven piston, seal or slide failure after the hose and pads are proven first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-hose', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Brake Hose - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Brake Hose - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Brake Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Brake Hose - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> brake hoses ARE fitted; their numbers by position were not verified in this build - a hose is replaced on proven cracking, swelling or restriction, and the hose removed is matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-master-cylinder', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Brake Master Cylinder - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Brake Master Cylinder - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Brake Master Cylinder - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Brake Master Cylinder - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a brake master cylinder IS fitted; its number was not verified in this build - a master cylinder is condemned on proven internal bypass or leakage after air and fluid condition are proven first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-booster', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Brake Booster - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Brake Booster - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Brake Booster - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Brake Booster - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a brake booster IS fitted; its number was not verified in this build - a booster fault is proven by pedal, vacuum and hold testing before a booster is condemned. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'abs-wheel-speed-sensor', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'ABS Wheel Speed Sensor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'ABS Wheel Speed Sensor - number HELD',
rows: [
{ brand: 'Infiniti', part: 'ABS Wheel Speed Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'ABS Wheel Speed Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> ABS wheel speed sensors ARE fitted; their numbers by corner were not verified in this build - a sensor fault is proven by signal, circuit and tone-ring testing before a sensor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'electric-parking-brake-actuator', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Electric Parking Brake Actuator - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Electric Parking Brake Actuator - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Electric Parking Brake Actuator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Electric Parking Brake Actuator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an electric parking brake actuator form IS used on this car where fitted; whether the specific car carries a separate actuator and its number were not verified in this build - the arrangement on the car is confirmed before ordering, and a fault is proven by power, ground and command testing first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shock-absorber', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Shock Absorber - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Shock Absorber - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Shock Absorber - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Shock Absorber - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> shock absorbers ARE fitted; their numbers by position were not verified in this build - a shock is condemned on proven leakage, damping loss or damage, tested in pairs by axle. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'strut-assembly', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Strut Assembly - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Strut Assembly - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Strut Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Strut Assembly - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> strut assemblies ARE fitted at the front; their numbers by side were not verified in this build - a strut is condemned on proven leakage, damping loss or bearing/mount failure first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'control-arm', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Control Arm - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Control Arm - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Control Arm - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Control Arm - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> control arms ARE fitted; their numbers by position and side were not verified in this build - an arm is condemned on proven bushing, ball-joint or damage findings, and alignment is checked after replacement. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ball-joint', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Ball Joint - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Ball Joint - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Ball Joint - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Ball Joint - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> ball joints ARE fitted; their numbers by position were not verified in this build - a joint is condemned on proven play measured against the service limit, never on appearance alone. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tie-rod-end', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Tie Rod End - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Tie Rod End - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Tie Rod End - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Tie Rod End - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> tie rod ends ARE fitted; their numbers by side were not verified in this build - an end is condemned on proven play, and alignment is set after replacement. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sway-bar-link', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Sway Bar Link - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Sway Bar Link - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Sway Bar Link - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Sway Bar Link - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> sway bar links ARE fitted; their numbers by position were not verified in this build - a link is condemned on proven play or breakage, heard as a rattle over bumps first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sway-bar-bushing', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Sway Bar Bushing - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Sway Bar Bushing - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Sway Bar Bushing - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Sway Bar Bushing - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> sway bar bushings ARE fitted; their numbers and bar diameter were not verified in this build - the bar diameter is measured and the bushing removed is matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-hub-assembly', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Wheel Bearing & Hub Assembly - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Wheel Bearing & Hub Assembly - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Wheel Bearing & Hub Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Wheel Bearing & Hub Assembly - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheel hub assemblies ARE fitted; their numbers by corner were not verified in this build - a hub is condemned on proven bearing play or noise that changes with load, after tyre noise is ruled out. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'strut-mount', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Strut / Shock Mount - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Strut / Shock Mount - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Strut / Shock Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Strut / Shock Mount - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> strut and shock mounts ARE fitted; their numbers by position were not verified in this build - a mount is condemned on proven separation, cracking or bearing failure. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-control-arm', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Front Control Arm - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Front Control Arm - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Front Control Arm - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Front Control Arm - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front control arms ARE fitted; their numbers by side were not verified in this build - an arm is condemned on proven bushing, ball-joint or damage findings, and alignment is checked after replacement. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-suspension-strut', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Front Suspension Strut - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Front Suspension Strut - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Front Suspension Strut - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Front Suspension Strut - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front suspension struts ARE fitted; their numbers by side were not verified in this build - a strut is condemned on proven leakage or damping loss first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-shock-absorber', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Rear Shock Absorber - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Rear Shock Absorber - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Rear Shock Absorber - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Rear Shock Absorber - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> rear shock absorbers ARE fitted; their numbers were not verified in this build - a shock is condemned on proven leakage or damping loss, tested in pairs. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-shock-mount', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Rear Shock Mount - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Rear Shock Mount - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Rear Shock Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Rear Shock Mount - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> rear shock mounts ARE fitted; their numbers were not verified in this build - a mount is condemned on proven separation or cracking. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'power-steering-pump', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Power Steering Pump - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Power Steering Pump - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Power Steering Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Power Steering Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the power steering arrangement on this car was not verified in this build, so this entry is HELD rather than called not equipped - whether the specific car uses a pump or a fully electric rack is confirmed on the car before ordering, and a pump fault would be proven by pressure and flow testing first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-rack', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Rack & Pinion Steering Gear - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Rack & Pinion Steering Gear - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Rack & Pinion Steering Gear - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Rack & Pinion Steering Gear - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a rack and pinion steering gear IS fitted; its number was not verified in this build - a rack is condemned on proven play, leakage or assist failure after the links, fluid/electrical supply and alignment are proven first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'alternator', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Alternator - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Alternator - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Alternator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Alternator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an alternator IS fitted; its number and output rating were not verified in this build - an alternator is condemned on proven charging output and diode testing after the battery and cables are proven first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'starter', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Starter Motor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Starter Motor - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Starter Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Starter Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a starter motor IS fitted; its number was not verified in this build - a starter is condemned on proven draw and engagement testing after battery, cables and relay supply are proven first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'battery-cable-set', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Battery Cables - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Battery Cables - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Battery Cables - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Battery Cables - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> battery cables ARE fitted; their numbers by lead were not verified in this build - a cable is condemned on proven voltage-drop testing under load, never on surface corrosion alone. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ignition-switch', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Ignition Switch - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Ignition Switch - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Ignition Switch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Ignition Switch - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an ignition switch / push-start switch arrangement IS fitted; its number was not verified in this build - a switch fault is proven by power, ground and signal testing before a switch is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-lock-actuator', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Door Lock Actuator - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Door Lock Actuator - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Door Lock Actuator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Door Lock Actuator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> door lock actuators ARE fitted; their numbers by door were not verified in this build - an actuator fault is proven by power and ground at the actuator during a lock command before an actuator is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuses-relays', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Fuses & Relays - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Fuses & Relays - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Fuses & Relays - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Fuses & Relays - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> fuses and relays ARE fitted; their ratings and numbers by position were not verified in this build - the rating printed on the fuse or relay removed is matched exactly before buying, and a blown fuse is a symptom to diagnose, not a repair by itself. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'electrical-connector', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Electrical Connector / Housing - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Electrical Connector / Housing - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Electrical Connector / Housing - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Electrical Connector / Housing - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> electrical connectors and housings ARE fitted throughout this car; their numbers by application were not verified in this build - the connector removed is matched by terminal count, keying and seal form before buying. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ground-strap', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Ground Strap - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Ground Strap - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Ground Strap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Ground Strap - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> ground straps ARE fitted; their numbers by position were not verified in this build - a strap is condemned on proven voltage-drop or continuity testing and visible breakage, and connections are cleaned and protected on refitting. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1634-1638, Q50 VR30 cooling, brakes, suspension, electrical and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ignition-coils', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Ignition Coils - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (22448-5CA0A)',
oemBrand: 'Nissan (OEM)', oemPart: '22448-5CA0A',
rows: [
{ brand: 'Nissan (OEM)', part: '22448-5CA0A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '22448-5CA0A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Settled 2026-12-26 from the PartSouq EPC (Q50 ignition diagram), with the Z1 Motorsports OEM coil listing agreeing: <b>22448-5CA0A</b>, one per cylinder on this coil-on-plug engine. Maker crosses: <b>NGK 49182, Hitachi IGC0098, Standard UF819</b>. A claimed supersession to 22448-5CA0D was NOT verified and is not printed. A coil fault is proven by swapping the suspect coil to another cylinder and confirming the misfire follows it before a coil is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. No verified specific listing yet — grey rows; listing hunts owed behind the best-value gate.'
},
{
partId: 'fuel-pump', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Fuel Pump - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Fuel Pump - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Fuel Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Fuel Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an in-tank fuel pump module IS fitted; its number was not verified in this build - a pump is condemned on proven pressure and volume testing after the relay, wiring and filter side are proven first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-filter', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Fuel Filter - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Fuel Filter - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Fuel Filter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Fuel Filter - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the fuel filtration arrangement for this car IS fitted; was not verified was not verified in this build - whether a serviceable inline filter is fitted on the specific car is confirmed on the car before ordering; in-tank filtration is serviced with the pump module. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-injector', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Fuel Injector - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Fuel Injector - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Fuel Injector - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Fuel Injector - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> direct fuel injectors ARE fitted, one per cylinder; their number was not verified in this build - an injector fault is proven by electrical, balance and leak testing before an injector is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pressure-regulator', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Fuel Pressure Regulator - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Fuel Pressure Regulator - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Fuel Pressure Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Fuel Pressure Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the fuel pressure regulation arrangement for this direct-injection engine was not verified in this build - pressure faults are proven by commanded-vs-actual rail pressure and low-side supply testing before any regulator part is condemned. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'throttle-body', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Throttle Body - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Throttle Body - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Throttle Body - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Throttle Body - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> throttle bodies ARE fitted; their number was not verified in this build - a throttle fault is proven by command, position feedback and circuit testing, and the bore is cleaned before a body is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'maf-sensor', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Mass Air Flow (MAF) Sensor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Mass Air Flow (MAF) Sensor - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Mass Air Flow (MAF) Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Mass Air Flow (MAF) Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the air-metering sensor arrangement for this engine was not verified in this build - air-metering faults are proven by signal, circuit and intake-leak testing before a sensor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-level-sending-unit', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Fuel Level Sending Unit - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Fuel Level Sending Unit - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Fuel Level Sending Unit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Fuel Level Sending Unit - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel level sending unit IS fitted; its number was not verified in this build - a sender fault is proven by resistance sweep and circuit testing before a sender is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-tank', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Fuel Tank - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Fuel Tank - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Fuel Tank - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Fuel Tank - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel tank IS fitted; its number was not verified in this build - a tank is replaced only on proven damage or leakage, never on a level or vapour fault alone. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'high-pressure-fuel-pump', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'High-Pressure Fuel Pump - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'High-Pressure Fuel Pump - number HELD',
rows: [
{ brand: 'Infiniti', part: 'High-Pressure Fuel Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'High-Pressure Fuel Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a cam-driven high-pressure fuel pump IS fitted; its number was not verified in this build for the direct-injection system - a pump fault is proven by commanded-vs-actual rail pressure after low-side supply is proven first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cam-follower', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'HPFP Cam Follower - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'HPFP Cam Follower - number HELD',
rows: [
{ brand: 'Infiniti', part: 'HPFP Cam Follower - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'HPFP Cam Follower - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the high-pressure pump follower arrangement for this engine was not verified in this build - the follower is inspected whenever the high-pressure pump is removed, and a worn follower is replaced on proven wear, never as a guess. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'injector-seal-kit', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Fuel Injector Seal Kit - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Fuel Injector Seal Kit - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Fuel Injector Seal Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Fuel Injector Seal Kit - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> fuel injector seal kits ARE fitted; their number was not verified in this build - seals are renewed whenever an injector is removed, and the seals removed are matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hpfp-seal', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'HPFP Mounting Seal - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'HPFP Mounting Seal - number HELD',
rows: [
{ brand: 'Infiniti', part: 'HPFP Mounting Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'HPFP Mounting Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a high-pressure pump mounting seal IS fitted; its number was not verified in this build - the seal is renewed whenever the pump is removed. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Fuel Pump Flange Seal - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump flange seal IS fitted; its number was not verified in this build - the seal is renewed whenever the pump module is removed. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cv-axle', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'CV Axle - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'CV Axle - number HELD',
rows: [
{ brand: 'Infiniti', part: 'CV Axle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'CV Axle - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> CV axles ARE fitted; their numbers by side and driveline (RWD/AWD) were not verified in this build - an axle is condemned on proven joint play, boot failure or vibration testing first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'half-shaft-drive-axle', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Half Shaft / Drive Axle - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Half Shaft / Drive Axle - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Half Shaft / Drive Axle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Half Shaft / Drive Axle - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> half shafts / drive axles ARE fitted; their numbers by side and driveline were not verified in this build - a shaft is condemned on proven play or damage first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'clutch-kit', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Clutch Kit - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Clutch Kit - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Clutch Kit - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Clutch Kit - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this car is fitted with an automatic transmission only - there is no manual clutch fitted, so there is nothing to buy for this part type. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'transmission-filter', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Transmission Filter - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Transmission Filter - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Transmission Filter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Transmission Filter - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the automatic transmission filter arrangement was not verified in this build - whether the specific transmission carries a serviceable filter is confirmed from the transmission fitted before ordering. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'torque-converter', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Torque Converter - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Torque Converter - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Torque Converter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Torque Converter - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a torque converter IS fitted; its number was not verified in this build for the automatic transmission - a converter is condemned only on proven stall, lockup and contamination testing first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'complete-transmission', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Complete Transmission - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Complete Transmission - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Complete Transmission - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Complete Transmission - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the complete automatic transmission assembly number was not verified in this build - the transmission is identified by its unit tag and VIN before any assembly is ordered. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'u-joint', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Universal Joint (U-Joint) - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Universal Joint (U-Joint) - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Universal Joint (U-Joint) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Universal Joint (U-Joint) - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the propeller shaft joint arrangement for this car was not verified in this build - whether the specific shaft carries serviceable U-joints or is serviced as an assembly is confirmed on the car before ordering. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-differential-fluid', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Front Differential Fluid - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Front Differential Fluid - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Front Differential Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Front Differential Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the front differential fluid specification for AWD cars was not verified in a primary source in this build - the specification is taken from the owner documentation for the specific car and driveline before the unit is serviced. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-differential-fluid-lsd', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Rear Differential Fluid — LSD - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Rear Differential Fluid — LSD - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Rear Differential Fluid — LSD - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Rear Differential Fluid — LSD - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the rear differential fluid specification, including any limited-slip requirement, was not verified in a primary source in this build - the specification and the differential type fitted are confirmed for the specific car before the unit is serviced. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-transaxle-fluid', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Rear Transaxle / e-Motor Fluid - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Rear Transaxle / e-Motor Fluid - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Rear Transaxle / e-Motor Fluid - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Rear Transaxle / e-Motor Fluid - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a gasoline non-hybrid car with a conventional automatic transmission and separate differentials - there is no rear transaxle / e-motor unit fitted, so there is nothing to buy for this part type. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'front-axle-fluid', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Front Axle Fluid - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Front Axle Fluid - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Front Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Front Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the front axle fluid specification for AWD cars was not verified in a primary source in this build - the specification is taken from the owner documentation for the specific car before the unit is serviced. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Rear Axle Fluid - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the rear axle fluid specification was not verified in a primary source in this build - the specification is taken from the owner documentation for the specific car before the unit is serviced. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-differential-fluid', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Rear Differential Fluid - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Rear Differential Fluid - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Rear Differential Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Rear Differential Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the rear differential fluid specification was not verified in a primary source in this build - the specification is taken from the owner documentation for the specific car before the unit is serviced. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transfer-case-fluid', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Transfer Case Fluid - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Transfer Case Fluid - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Transfer Case Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Transfer Case Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the transfer case fluid specification for AWD cars was not verified in a primary source in this build - the specification is taken from the owner documentation for the specific car before the unit is serviced. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'e-lsd-fluid', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'e-LSD Fluid - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'e-LSD Fluid - number HELD',
rows: [
{ brand: 'Infiniti', part: 'e-LSD Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'e-LSD Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the electronic limited-slip arrangement, where fitted, and its fluid specification were not verified in this build - whether the specific car carries such a unit is confirmed on the car before ordering. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-mount', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Transmission Mount - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Transmission Mount - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Transmission Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Transmission Mount - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> transmission mounts ARE fitted; their numbers were not verified in this build - a mount is condemned on proven collapse, separation or excess movement first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shift-cable', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Shift Cable - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Shift Cable - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Shift Cable - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Shift Cable - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the shift control linkage/cable arrangement for this automatic was not verified in this build - a shift fault is proven by linkage and range-switch testing before any cable is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-axle-seal', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Transmission Axle Seal (Front Diff) - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Transmission Axle Seal (Front Diff) - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Transmission Axle Seal (Front Diff) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Transmission Axle Seal (Front Diff) - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> transmission axle seals ARE fitted; their numbers by side were not verified in this build - a seal is replaced on proven leakage after the leak source is traced. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-output-seal', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Transmission Output Shaft Seal - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Transmission Output Shaft Seal - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Transmission Output Shaft Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Transmission Output Shaft Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a transmission output shaft seal IS fitted; its number was not verified in this build - a seal is replaced on proven leakage after the leak source is traced. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-pump-seal', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Transmission Front Pump Seal - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Transmission Front Pump Seal - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Transmission Front Pump Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Transmission Front Pump Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a transmission front pump seal IS fitted; its number was not verified in this build - a seal is replaced on proven leakage after the leak source is traced. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-cabin-air-filter', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Rear Cabin Air Filter - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Rear Cabin Air Filter - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Rear Cabin Air Filter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Rear Cabin Air Filter - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the rear cabin filtration arrangement for this sedan was not verified in this build - whether the specific car carries a separate rear cabin filter is confirmed on the car before ordering. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-specs', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2021,
title: 'Engine Specifications - 2016-2021 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Engine Specifications - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Engine Specifications - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Engine Specifications - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the engine specification set for this engine (capacities, torques and clearances) was not verified in a primary source in this build - every figure used on a job is taken from the factory procedure for that specific job, never from a general table. Scoped 2016-2021 here because a separate verified 2022-only specification entry already exists for this car. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ev-system-coolant', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'EV System Coolant - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'EV System Coolant - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'EV System Coolant - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'EV System Coolant - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a gasoline non-hybrid car - there is no EV system coolant circuit fitted, so there is nothing to buy for this part type. Engine and intercooler coolant are covered by their own entries. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid-manual', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Manual Transmission Fluid - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Manual Transmission Fluid - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Manual Transmission Fluid - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Manual Transmission Fluid - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this car is fitted with an automatic transmission only - there is no manual transmission fitted, so there is nothing to buy for this part type. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'reduction-gear-fluid', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Reduction Gear Fluid - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Reduction Gear Fluid - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Reduction Gear Fluid - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Reduction Gear Fluid - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a gasoline car with a conventional automatic transmission - there is no EV reduction gear unit fitted, so there is nothing to buy for this part type. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'clutch-fluid', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Clutch Fluid - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Clutch Fluid - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Clutch Fluid - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Clutch Fluid - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this car is fitted with an automatic transmission only - there is no clutch hydraulic system fitted, so there is nothing to buy for this part type. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'chassis-lubrication', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Chassis Lubrication (Spec) - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Chassis Lubrication (Spec) - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Chassis Lubrication (Spec) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Chassis Lubrication (Spec) - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the chassis lubrication specification for this car was not verified in a primary source in this build - only the fittings and joints the factory procedure names are lubricated, in the grade that procedure names. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'power-steering-fluid', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Power Steering Fluid - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Power Steering Fluid - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Power Steering Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Power Steering Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the power steering arrangement and fluid specification for this car were not verified in a primary source in this build - the steering type fitted to the specific car is confirmed first, and any fluid used matches the specification in its owner documentation. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-fluid', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2021,
title: 'Windshield Washer Fluid - 2016-2021 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Windshield Washer Fluid - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Windshield Washer Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Windshield Washer Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the washer fluid specification is a standard owner-service item - the fluid used is matched to the climate the car is driven in, and the reservoir is never filled with plain water in freezing conditions. Scoped 2016-2021 here because a separate verified 2022-only washer fluid entry already exists for this car. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-reservoir', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Washer Reservoir - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Washer Reservoir - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Washer Reservoir - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Washer Reservoir - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer reservoir IS fitted; its number was not verified in this build - a reservoir is replaced on proven cracking or leakage, and the pump and level sensor are proven first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-filler-cap', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Fuel Filler Cap - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Fuel Filler Cap - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Fuel Filler Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Fuel Filler Cap - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel filler cap IS fitted; its number was not verified in this build - a cap fault is proven by seal and EVAP pressure testing before a cap is condemned. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'liftgate-support-strut', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Liftgate Support Strut - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Liftgate Support Strut - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Liftgate Support Strut - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Liftgate Support Strut - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a sedan with a trunk - there is no liftgate fitted, so there is nothing to buy for this part type. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'catalytic-converter', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Catalytic Converter - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Catalytic Converter - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Catalytic Converter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Catalytic Converter - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> catalytic converters ARE fitted; their numbers by bank/position were not verified in this build - a converter is condemned only on proven efficiency, backpressure and temperature testing after sensor, misfire and fuel faults are proven first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oxygen-sensor', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Oxygen (O2) Sensor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Oxygen (O2) Sensor - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Oxygen (O2) Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Oxygen (O2) Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> oxygen sensors ARE fitted; their numbers by position were not verified in this build - a sensor fault is proven by signal, heater-circuit and circuit testing before a sensor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oxygen-sensor-upstream', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Oxygen Sensor — Upstream (Air/Fuel) - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Oxygen Sensor — Upstream (Air/Fuel) - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Oxygen Sensor — Upstream (Air/Fuel) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Oxygen Sensor — Upstream (Air/Fuel) - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> upstream air/fuel sensors ARE fitted; their numbers by bank were not verified in this build - a sensor fault is proven by signal and circuit testing before a sensor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oxygen-sensor-downstream', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Oxygen Sensor — Downstream - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Oxygen Sensor — Downstream - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Oxygen Sensor — Downstream - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Oxygen Sensor — Downstream - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> downstream oxygen sensors ARE fitted; their numbers by bank were not verified in this build - a sensor fault is proven by signal and circuit testing before a sensor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'muffler', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Muffler - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Muffler - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Muffler - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Muffler - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> mufflers ARE fitted; their numbers were not verified in this build - a muffler is replaced on proven corrosion, damage or internal failure, never on surface rust alone. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1639-1643, Q50 VR30 fuel, transmission, filters and exhaust). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-manifold', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Exhaust Manifold - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Exhaust Manifold - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Exhaust Manifold - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Exhaust Manifold - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> exhaust manifolds ARE fitted (one per bank, feeding the turbochargers); their numbers were not verified in this build - a manifold is condemned on proven cracking, warping or gasket-surface failure after the gasket itself is proven first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-pipe', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Exhaust Pipe / Resonator - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Exhaust Pipe / Resonator - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Exhaust Pipe / Resonator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Exhaust Pipe / Resonator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> exhaust pipes and resonators ARE fitted; their numbers by section were not verified in this build - a section is replaced on proven corrosion, damage or leakage, never on surface rust alone. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'egr-valve', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'EGR Valve - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'EGR Valve - number HELD',
rows: [
{ brand: 'Infiniti', part: 'EGR Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'EGR Valve - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the exhaust-gas-recirculation arrangement for this engine was not verified in this build - whether the specific car carries a serviceable external EGR valve or uses internal valve-timing overlap is confirmed on the car before ordering; an EGR fault is proven by flow and circuit testing before any valve is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-manifold-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Exhaust Manifold Gasket - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Exhaust Manifold Gasket - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Exhaust Manifold Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Exhaust Manifold Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> exhaust manifold gaskets ARE fitted; their number was not verified in this build - gaskets are renewed whenever a manifold is removed, and the removed gaskets are matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-outlet-gasket', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Turbo-to-Catalyst Gasket - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Turbo-to-Catalyst Gasket - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Turbo-to-Catalyst Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Turbo-to-Catalyst Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> turbo-to-catalyst gaskets ARE fitted on this twin-turbo engine; their number was not verified in this build - the gaskets are renewed whenever a turbocharger or catalyst joint is opened. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'serpentine-belt', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Serpentine Belt - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (11720-5CA0B)',
oemBrand: 'Nissan (OEM)', oemPart: '11720-5CA0B',
rows: [
{ brand: 'Nissan (OEM)', part: '11720-5CA0B', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '11720-5CA0B', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Settled 2026-12-26: <b>11720-5CA0B</b> (supersedes 11720-5CA0A; OEM listings + Goodyear interchange; the 2016–2017 number 11720-5CA0A is TSB-verified in the drive-belt entry, Infiniti TSB EM16-006b / ITB17-004b). Same belt as the drive-belt entries for this car — the number is kept identical across all three entries on purpose. A belt is condemned on proven cracking, glazing, noise or stretch measurement, and the tensioner and pulleys are proven at the same time. No verified specific listing yet — grey rows; listing hunts owed behind the best-value gate.'
},
{
partId: 'drive-belt', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2018, y1: 2022,
title: 'Drive Belt - 2018-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (11720-5CA0B)',
oemBrand: 'Nissan (OEM)', oemPart: '11720-5CA0B',
rows: [
{ brand: 'Nissan (OEM)', part: '11720-5CA0B', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '11720-5CA0B', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Settled 2026-12-26: <b>11720-5CA0B</b>, which supersedes 11720-5CA0A (OEM listings state the supersession; the Goodyear interchange lists both numbers for this belt; effective lengths run 1946–1951 mm, 6PK class). The 2016–2017 entry carries the TSB-verified 5CA0A (Infiniti TSB EM16-006b / ITB17-004b) — 5CA0B is its current-production successor, so order 5CA0B where stocked. A belt is condemned on proven cracking, glazing, noise or stretch measurement, and the tensioner and pulleys are proven at the same time. No verified specific listing yet — grey rows; listing hunts owed behind the best-value gate.'
},
{
partId: 'water-pump-drive-belt', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Water Pump Drive Belt - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Water Pump Drive Belt - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Water Pump Drive Belt - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Water Pump Drive Belt - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the water pump drive arrangement for this engine was not verified in this build - whether the pump is driven by the main serpentine belt or a separate drive is confirmed on the car before ordering, so this part type is held rather than called not equipped. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'belt-tensioner', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Belt Tensioner - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Belt Tensioner - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Belt Tensioner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Belt Tensioner - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a belt tensioner IS fitted; its number was not verified in this build - a tensioner is condemned on proven weak spring tension, bearing noise or pulley wobble first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'drive-belt-tensioner', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Drive Belt Tensioner - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Drive Belt Tensioner - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Drive Belt Tensioner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Drive Belt Tensioner - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the drive belt tensioner arrangement for this car was not verified in this build - the tensioner fitted to the specific belt circuit is confirmed on the car before ordering. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'idler-pulley', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Idler Pulley - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Idler Pulley - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Idler Pulley - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Idler Pulley - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> idler pulleys ARE fitted; their numbers by position were not verified in this build - a pulley is condemned on proven bearing roughness, noise or wobble first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-hose', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Heater Hose - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Heater Hose - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Heater Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Heater Hose - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> heater hoses ARE fitted; their numbers by position were not verified in this build - a hose is replaced on proven softening, swelling, cracking or leakage, and the removed hose is matched before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'vacuum-hose', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Vacuum Hose - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Vacuum Hose - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Vacuum Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Vacuum Hose - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> vacuum hoses ARE fitted; their routing and sizes were not verified in this build - a vacuum fault is proven by smoke or vacuum testing before any hose is condemned, and the removed hose is matched by size before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-compressor', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'A/C Compressor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'A/C Compressor - number HELD',
rows: [
{ brand: 'Infiniti', part: 'A/C Compressor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'A/C Compressor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an A/C compressor IS fitted; its number was not verified in this build - a compressor is condemned only on proven clutch, electrical and pressure testing after charge level and leaks are proven first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-condenser', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'A/C Condenser - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'A/C Condenser - number HELD',
rows: [
{ brand: 'Infiniti', part: 'A/C Condenser - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'A/C Condenser - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an A/C condenser IS fitted; its number was not verified in this build - a condenser is replaced on proven leakage or airflow blockage after the system is proven first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-desiccant', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'A/C Desiccant / Receiver-Drier - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'A/C Desiccant / Receiver-Drier - number HELD',
rows: [
{ brand: 'Infiniti', part: 'A/C Desiccant / Receiver-Drier - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'A/C Desiccant / Receiver-Drier - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the A/C desiccant / receiver-drier arrangement for this car was not verified in this build - whether the desiccant is serviced separately or with the condenser is confirmed on the car before ordering; the desiccant is renewed whenever the system is opened for a major repair. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Blower Motor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted; its number was not verified in this build - a blower fault is proven by power, ground and control-signal testing before a motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-core', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Heater Core - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Heater Core - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Heater Core - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Heater Core - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a heater core IS fitted; its number was not verified in this build - a core is condemned on proven leakage or flow restriction after coolant condition and blend operation are proven first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blend-door-actuator', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Blend Door Actuator - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Blend Door Actuator - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Blend Door Actuator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Blend Door Actuator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> blend door actuators ARE fitted; their numbers by position were not verified in this build - an actuator fault is proven by command, feedback and circuit testing before an actuator is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-compressor-oil', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'A/C Compressor Oil - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'A/C Compressor Oil - number HELD',
rows: [
{ brand: 'Infiniti', part: 'A/C Compressor Oil - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'A/C Compressor Oil - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the A/C compressor oil specification for this car was not verified in a primary source in this build - the oil type and quantity are taken from the specification for the specific system and compressor fitted before the system is serviced. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-o-ring', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'A/C O-Ring (by Size) - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'A/C O-Ring (by Size) - number HELD',
rows: [
{ brand: 'Infiniti', part: 'A/C O-Ring (by Size) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'A/C O-Ring (by Size) - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> A/C O-rings ARE fitted at the system joints; their sizes by joint were not verified in this build - O-rings are renewed whenever a joint is opened, and the removed O-ring is matched by size before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headlight-bulb', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Headlight Bulb - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (Sealed LED — no replaceable bulb)',
oemBrand: 'Infiniti', oemPart: 'Sealed LED headlamp — no replaceable low-beam bulb',
rows: [
{ brand: 'Infiniti', part: 'Sealed LED headlamp assembly (no bulb to order)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Sealed LED headlamp assembly (no bulb to order)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Settled 2026-12-26: this car has <b>sealed LED headlamp assemblies — there is no replaceable low-beam bulb to order</b>. Standard and AFS (adaptive) assemblies are NOT interchangeable; assembly numbers by side remain HELD in the headlight-assembly entry. A lighting fault is proven by power, ground and circuit testing first, before an assembly is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Grey rows are placeholders only — no bulb listing will be stocked for this entry.'
},
{
partId: 'headlight-assembly', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Headlight Assembly - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Headlight Assembly - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Headlight Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Headlight Assembly - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> headlight assemblies ARE fitted; their numbers by side were not verified in this build - an assembly is replaced on proven damage, moisture failure or internal fault after the circuit is proven first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tail-light-assembly', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Tail Light Assembly - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Tail Light Assembly - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Tail Light Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Tail Light Assembly - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> tail light assemblies ARE fitted; their numbers by side were not verified in this build - an assembly is replaced on proven damage, moisture failure or internal fault after the circuit is proven first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turn-signal-bulb', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Turn Signal Bulb - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Turn Signal Bulb - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Turn Signal Bulb - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Turn Signal Bulb - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the turn signal bulb arrangement for this car was not verified in this build - whether the specific position carries a serviceable bulb or an LED unit is confirmed on the car before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-light-bulb', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Brake Light Bulb - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Brake Light Bulb - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Brake Light Bulb - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Brake Light Bulb - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the brake light bulb arrangement for this car was not verified in this build - whether the specific position carries a serviceable bulb or an LED unit is confirmed on the car before ordering; the brake switch and circuit are proven first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fog-light', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Fog Light - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Fog Light - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Fog Light - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Fog Light - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> fog lights ARE fitted on cars so equipped; their numbers were not verified in this build - whether the specific car carries fog lights is confirmed on the car before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'license-plate-bulb', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'License Plate Bulb - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'License Plate Bulb - number HELD',
rows: [
{ brand: 'Infiniti', part: 'License Plate Bulb - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'License Plate Bulb - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> license plate bulbs ARE fitted; their number was not verified in this build - a bulb fault is proven by power and ground testing at the socket first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-blades-front', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Front Wiper Blades - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Front Wiper Blades - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Front Wiper Blades - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Front Wiper Blades - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front wiper blades ARE fitted; their sizes were not verified in this build - the blade lengths are measured on the car before buying, and the arms and windshield are checked at the same time. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-blades-rear', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Rear Wiper Blade - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Rear Wiper Blade - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Rear Wiper Blade - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Rear Wiper Blade - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a sedan - there is no rear wiper fitted, so there is nothing to buy for this part type. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'wiper-motor', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Wiper Motor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Wiper Motor - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Wiper Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Wiper Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a wiper motor IS fitted; its number was not verified in this build - a motor fault is proven by power, ground and switch-signal testing before a motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-linkage', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Wiper Linkage - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Wiper Linkage - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Wiper Linkage - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Wiper Linkage - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a wiper linkage IS fitted; its number was not verified in this build - a linkage is condemned on proven seizure, wear or detachment after the motor is proven first. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Windshield Washer Pump - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted; its number was not verified in this build - a pump fault is proven by power, ground and fluid-delivery testing before a pump is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'windshield', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Windshield - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Windshield - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Windshield - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Windshield - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield IS fitted; was not verified was not verified in this build - glass is replaced on proven damage; the exact glass variant (sensors, camera and heating options fitted to the specific car) is confirmed by VIN before ordering. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-mirror', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Side Mirror - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Side Mirror - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Side Mirror - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Side Mirror - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> side mirrors ARE fitted; their numbers by side and option content were not verified in this build - the mirror fitted (folding, heating, camera and signal options) is confirmed on the car before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'car-battery-12v', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: '12V Car Battery - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: '12V Car Battery - number HELD',
rows: [
{ brand: 'Infiniti', part: '12V Car Battery - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: '12V Car Battery - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a 12V battery IS fitted; was not verified was not verified in this build - the group size and rating are read off the battery fitted to the specific car before buying, and a battery is condemned on proven load and conductance testing after the terminals and charging system are proven first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'key-fob', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Key Fob / Smart Key - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Key Fob / Smart Key - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Key Fob / Smart Key - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Key Fob / Smart Key - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> key fobs / smart keys ARE used with this car; their number was not verified in this build - a fob fault is proven by battery and signal testing first, and a replacement fob requires programming to the specific car. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'iccu', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'ICCU (Integrated Charging Control Unit) - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a gasoline non-hybrid car - there is no integrated charging control unit of the EV/hybrid type fitted, so there is nothing to buy for this part type. The 12V charging system is covered by the alternator and battery entries. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'battery-terminal-ends', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Battery Terminal Ends - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Battery Terminal Ends - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Battery Terminal Ends - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Battery Terminal Ends - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> battery terminal ends ARE fitted; their number was not verified in this build - a terminal is replaced on proven corrosion or looseness that cleaning and correct tightening cannot fix, and dielectric grease is added when the connection is assembled to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hybrid-battery-pack', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Hybrid Battery Pack - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Hybrid Battery Pack - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Hybrid Battery Pack - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Hybrid Battery Pack - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a gasoline non-hybrid car - there is no hybrid battery pack fitted, so there is nothing to buy for this part type. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'hybrid-battery-fan', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Hybrid Battery Cooling Fan - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Hybrid Battery Cooling Fan - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Hybrid Battery Cooling Fan - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Hybrid Battery Cooling Fan - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a gasoline non-hybrid car with no hybrid battery - there is no hybrid battery cooling fan fitted, so there is nothing to buy for this part type. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'hybrid-battery-fan-filter', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Hybrid Battery Fan Filter - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Hybrid Battery Fan Filter - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Hybrid Battery Fan Filter - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Hybrid Battery Fan Filter - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a gasoline non-hybrid car with no hybrid battery - there is no hybrid battery fan filter fitted, so there is nothing to buy for this part type. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'battery-charger', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Battery Charger / Maintainer - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Battery Charger / Maintainer - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Battery Charger / Maintainer - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Battery Charger / Maintainer - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a battery charger / maintainer is a service tool used with this car rather than a fitted part - the charger used matches the battery type fitted to the specific car, and charging is done at the rate that battery type specifies. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Wheel / Rim - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted; their numbers by size and style were not verified in this build - the diameter, width, offset and bolt pattern are read off the wheel fitted to the specific car before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tpms-sensor', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'TPMS Sensor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'TPMS Sensor - number HELD',
rows: [
{ brand: 'Infiniti', part: 'TPMS Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'TPMS Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> TPMS sensors ARE fitted; their number was not verified in this build - a sensor fault is proven by scan-tool activation and battery testing before a sensor is condemned, and a replacement requires relearn/programming to the specific car. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spare-tire-kit', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Spare Tire & Jack Kit - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Spare Tire & Jack Kit - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Spare Tire & Jack Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Spare Tire & Jack Kit - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the spare tire and jack arrangement for this car was not verified in this build - whether the specific car carries a spare and jack or a mobility kit is confirmed in the trunk before ordering. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-repair-kit', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Tire Repair Kit - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Tire Repair Kit - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Tire Repair Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Tire Repair Kit - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the tire repair kit arrangement for this car was not verified in this build - whether the specific car carries a repair kit is confirmed on the car before ordering, and a kit is never a substitute for a damaged sidewall repair decision. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-mobility-kit', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Tire Mobility Kit - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Tire Mobility Kit - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Tire Mobility Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Tire Mobility Kit - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the tire mobility kit arrangement for this car was not verified in this build - whether the specific car carries a mobility kit (compressor and sealant) is confirmed on the car before ordering. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spark-plug-wires', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Spark Plug Wire Set - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Spark Plug Wire Set - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Spark Plug Wire Set - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Spark Plug Wire Set - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this engine is coil-on-plug - there are no spark plug wires fitted, so there is nothing to buy for this part type. The ignition coils and spark plugs are covered by their own entries. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'distributor-cap-rotor', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Distributor Cap & Rotor - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Distributor Cap & Rotor - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Distributor Cap & Rotor - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Distributor Cap & Rotor - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this engine uses coil-on-plug ignition with no distributor - there is no distributor cap or rotor fitted, so there is nothing to buy for this part type. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'ignition-control-module', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Ignition Control Module - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (NOT EQUIPPED)',
oemBrand: 'Infiniti', oemPart: 'Ignition Control Module - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)',
rows: [
{ brand: 'Infiniti', part: 'Ignition Control Module - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Ignition Control Module - NOT EQUIPPED on the 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this engine\'s ignition is controlled directly by the powertrain control module with coil-on-plug coils - there is no separate ignition control module fitted, so there is nothing to buy for this part type. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'glow-plugs', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Glow Plugs — 2014–2024 Infiniti Q50 (NOT EQUIPPED)',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Glow Plugs - NOT EQUIPPED',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Glow Plugs - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Glow Plugs - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> every Q50 engine is gasoline - there are no glow plugs on this car; ignition is by spark plugs (see the spark-plugs entry). (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-pump', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Oil Pump — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Oil Pump - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Oil Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Oil Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. oil pumps split by engine (VQ37, hybrid VQ35, 2.0t and VR30 forms differ); a pump is condemned on measured oil pressure evidence, not on a warning light alone. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dipstick', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Engine Oil Dipstick — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Engine Oil Dipstick - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Engine Oil Dipstick - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Engine Oil Dipstick - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. dipsticks split by engine - the stick fitted is matched to its engine and tube; the level marks are engine-specific, never borrow another engine\'s stick reading. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-oil-drain-plug', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Magnetic Oil Drain Plug — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Magnetic Oil Drain Plug - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Magnetic Oil Drain Plug - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Magnetic Oil Drain Plug - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a magnetic plug is an upgrade pick for the engine sump - thread and seat are matched to the OE drain plug for the engine fitted before any plug is ordered; metal on the magnet at an oil change is evidence to read, not ignore. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille-shutter', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Grille Shutter (Active Air Flap) — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Grille Shutter (Active Air Flap) - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Grille Shutter (Active Air Flap) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Grille Shutter (Active Air Flap) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. active grille shutter fitment splits by year and trim on this range - cars without the shutter have a fixed grille; the car fitted is the referee, and a shutter fault is the actuator and its flap proven together. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'water-pump-union', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Water Pump Union Pipe — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Water Pump Union Pipe - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Water Pump Union Pipe - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Water Pump Union Pipe - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. small coolant union/connector pipes split by engine; the plastic originals are the known brittle point on engines that use them - the union is renewed with its seals whenever the pump or housing it joins is opened, and a metal version leads wherever one is verified. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Brake Drum — 2014–2024 Infiniti Q50 (NOT EQUIPPED)',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Brake Drum - NOT EQUIPPED',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Brake Drum - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Brake Drum - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this car is four-wheel disc - there is no service brake drum; the rear disc lives on the rear-brake entries and the drum-in-hat parking-brake shoes are on the rear-brake-shoes entry. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'parking-brake-cable', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Parking Brake Cable — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Parking Brake Cable - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Parking Brake Cable - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Parking Brake Cable - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. parking cables split by form across the run (foot-operated cable forms vs later electronic forms differ); a stretched or seized cable is proven at both ends before it is condemned. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-lines', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Steel Brake Line / Line Kit — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Steel Brake Line / Line Kit - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Steel Brake Line / Line Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Steel Brake Line / Line Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. steel lines split by position and drive form (RWD vs AWD routing differs); a corroded line is renewed in formed steel, never patched - the whole run is inspected when one section fails. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-shaft', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Intermediate Steering Shaft — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Intermediate Steering Shaft - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Intermediate Steering Shaft - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Intermediate Steering Shaft - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. intermediate shafts split by drive form and steering form (conventional vs Direct Adaptive Steering cars differ entirely); a clunk over bumps is the shaft joint and the column proven together before either is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coil-spring', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Coil Spring — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Coil Spring - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Coil Spring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Coil Spring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. coil springs split by position, drive form and suspension form (sport vs standard rates differ); springs are renewed in axle pairs and matched by the spring fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'leaf-spring', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Leaf Spring — 2014–2024 Infiniti Q50 (NOT EQUIPPED)',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Leaf Spring - NOT EQUIPPED',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Leaf Spring - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Leaf Spring - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this car is independent coil-spring suspension at both ends - there are no leaf springs fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'horn', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Horn — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Horn - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Horn - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Horn - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. horns split by high/low tone pair form; a dead horn is power, ground and the clock spring path proven before the horn itself is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'backup-camera', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rear View Camera — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rear View Camera - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rear View Camera - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rear View Camera - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. cameras split by year and trim/display form; a dark or lined picture is the camera, its harness at the trunk hinge and the display proven in that order. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'park-assist-sensor', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Park Assist Sensor — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Park Assist Sensor - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Park Assist Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Park Assist Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. parking sensors split by position (front vs rear bumpers) and colour form; a system fault is the single failed sensor identified by scan, not the set replaced at random. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-hanger', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Exhaust Hanger / Insulator — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Exhaust Hanger / Insulator - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Exhaust Hanger / Insulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Exhaust Hanger / Insulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hangers split by position along the system and by engine (single vs dual exhaust forms differ); a sagging or knocking exhaust is its hangers judged together. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'flywheel-flexplate', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Flywheel / Flexplate — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Flywheel / Flexplate - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Flywheel / Flexplate - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Flywheel / Flexplate - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this car is automatic-only - the part fitted is a flexplate, splitting by engine and drive form; a cracked flexplate shows as a tick that follows rpm and is proven at the inspection cover before the transmission comes out. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'driveshaft', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Driveshaft / Prop Shaft — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Driveshaft / Prop Shaft - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Driveshaft / Prop Shaft - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Driveshaft / Prop Shaft - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. prop shafts split by drive form (RWD shaft vs AWD front+rear shafts) and by engine; a vibration that follows road speed is the shaft\'s joints and centre bearing proven before the shaft is condemned. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-transmission-drain-plug', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Magnetic Transmission Drain Plug — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Magnetic Transmission Drain Plug - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a magnetic plug is an upgrade pick for the transmission sump - thread and seat are matched to the OE plug before ordering; the 7-speed automatic\'s fill/check procedure is level-by-temperature, never by guesswork. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-differential-drain-plug', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Magnetic Differential Drain Plug — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Magnetic Differential Drain Plug - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Magnetic Differential Drain Plug - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Magnetic Differential Drain Plug - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a magnetic plug is an upgrade pick for the differential - thread and seat are matched to the OE plug for the axle fitted (RWD rear, AWD front+rear) before ordering. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-dipstick', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Transmission Dipstick — 2014–2024 Infiniti Q50 (NOT EQUIPPED)',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Transmission Dipstick - NOT EQUIPPED',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Transmission Dipstick - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Transmission Dipstick - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 7-speed automatic on this car is a sealed unit with no factory dipstick - level is checked at the fill/check plug at the specified fluid temperature; there is no factory stick to buy for this slot. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'hood-support-strut', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Hood Support Strut — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Hood Support Strut - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Hood Support Strut - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Hood Support Strut - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hood struts split by form and are renewed in pairs; a hood that will not stay up is the struts, not a prop rod fix. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'interior-light-bulb', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Interior Light Bulbs — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Interior Light Bulbs - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Interior Light Bulbs - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Interior Light Bulbs - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. interior bulbs are fitted at map, dome and courtesy positions and split by position/base form; the bulb removed is the referee for its replacement. LED EVERYTHING (De, 2026-12-22): a verified LED upgrade matched to this car\'s verified bulb size is owed as the De\'s Pick row for this entry, ahead of the stock bulb - the LED hunt is owed behind the best-value gate. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-arm', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Wiper Arm — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Wiper Arm - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Wiper Arm - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Wiper Arm - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. wiper arms split by side; a chattering or lifting blade at speed is the arm\'s spring tension proven before blades are condemned. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-evaporator', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'A/C Evaporator Core — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'A/C Evaporator Core - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'A/C Evaporator Core - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'A/C Evaporator Core - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. evaporator cores split by HVAC form; a core is condemned on leak evidence at the drain and the dash comes out once - seals and the expansion device are judged with it. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-expansion-valve', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'A/C Expansion Valve / Orifice Tube — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'A/C Expansion Valve / Orifice Tube - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. expansion valves split by HVAC form; a valve fault shows as pressure readings that disagree with charge weight - charge is proven by weight before the valve is condemned. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-center-cap', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Wheel Center Cap — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Wheel Center Cap - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Wheel Center Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Wheel Center Cap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. center caps split by wheel form (size and finish differ across the range); caps are matched by the wheel fitted - the cap diameter is measured, never guessed. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Hood — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Hood - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Hood - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Hood - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hoods split by form across the run and are matched by year; a hood is judged with its hinges and latch together. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-hinges', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Hood Hinges — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Hood Hinges - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Hood Hinges - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Hood Hinges - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hinges split by side and are renewed with their hardware judged together; a hood sitting crooked is the hinges and the latch adjustment proven before the panel is blamed. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-latch', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Hood Latch — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Hood Latch - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Hood Latch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Hood Latch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the latch splits by form across the run; a hood that pops or will not catch is the latch, its cable and the striker proven together. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-cover', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Front Bumper Cover — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Front Bumper Cover - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Front Bumper Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Front Bumper Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front covers split by year/facelift and by sensor/camera content (park-assist and camera holes differ); the cover fitted is matched by year and option content. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-cover', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rear Bumper Cover — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rear Bumper Cover - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rear Bumper Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rear Bumper Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear covers split by year/facelift and sensor content; the cover fitted is matched by year and option content. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-reinforcement', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Front Bumper Reinforcement — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Front Bumper Reinforcement - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Front Bumper Reinforcement - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Front Bumper Reinforcement - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the front reinforcement bar splits by year/form and is judged with its brackets and absorbers after any impact - a bent bar is never straightened back into service. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-bracket', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Front Bumper Bracket — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Front Bumper Bracket - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Front Bumper Bracket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Front Bumper Bracket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. brackets split by side and position and are renewed with the bar they carry after impact damage; a bracket is matched by the bar fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-reinforcement', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rear Bumper Reinforcement — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rear Bumper Reinforcement - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rear Bumper Reinforcement - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rear Bumper Reinforcement - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the rear reinforcement splits by year/form; after a rear impact the bar, brackets and body mounts are judged together. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-fender', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Front Fender — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Front Fender - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Front Fender - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Front Fender - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front fenders split by side and by year/facelift form; a fender is matched by year and side. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-quarter-panel', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rear Quarter Panel — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rear Quarter Panel - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rear Quarter Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rear Quarter Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear quarters split by side; a quarter is a weld-in repair panel matched by side - the repair section is matched to the car fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-door', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Front Door Shell — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Front Door Shell - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Front Door Shell - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Front Door Shell - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front door shells split by side; shells are matched by year - a shell is judged with its hinges and latch transferred or renewed. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-door', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rear Door Shell — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rear Door Shell - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rear Door Shell - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rear Door Shell - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear door shells split by side; shells are matched by year and judged with their hinges and latches. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-handle-exterior', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Exterior Door Handle — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Exterior Door Handle - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Exterior Door Handle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Exterior Door Handle - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. outside handles split by door and by keyless-entry content (sensor handles differ); a broken handle is the handle and its linkage judged together. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-latch', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Door Latch — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Door Latch - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Door Latch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Door Latch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. latches split by door; a door that will not latch or stay latched is the latch and striker proven together - this is a safety part, judged on evidence only. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-hinge', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Door Hinge — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Door Hinge - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Door Hinge - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Door Hinge - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door hinges split by door and upper vs lower position; a sagging door is the hinge and its pins proven before the panel is blamed. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-check', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Door Check Strap — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Door Check Strap - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Door Check Strap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Door Check Strap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door checks split by door; a door that swings free or groans is the check and its mounting proven before it is condemned. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Grille — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. grilles split by year/facelift and by camera/sensor content; the grille fitted is matched by year and option content. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'trunk-lid', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Trunk Lid — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Trunk Lid - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Trunk Lid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Trunk Lid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. trunk lids split by year/facelift and by spoiler/camera content; a lid is matched by year and option content. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'liftgate', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Liftgate / Hatch — 2014–2024 Infiniti Q50 (NOT EQUIPPED)',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Liftgate / Hatch - NOT EQUIPPED',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Liftgate / Hatch - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Liftgate / Hatch - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> a sedan has no liftgate - the trunk closes with a trunk lid (see the trunk-lid entry); there is no hatch to buy for this car. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'tailgate', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Tailgate (Truck) — 2014–2024 Infiniti Q50 (NOT EQUIPPED)',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Tailgate (Truck) - NOT EQUIPPED',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Tailgate (Truck) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Tailgate (Truck) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> a sedan has no tailgate - cargo rides in the trunk under the trunk lid; there is no tailgate to buy for this car. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'rocker-panel', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rocker Panel — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rocker Panel - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rocker Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rocker Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rocker panels split by side; a rocker is judged by the metal around it - the repair section is matched to the car fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'emblems', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Emblems & Nameplates — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Emblems & Nameplates - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Emblems & Nameplates - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Emblems & Nameplates - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. emblems split by position and trim form across the run; an emblem is matched by the nameplate fitted - adhesive forms are renewed, never reused. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-door', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Fuel Filler Door — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Fuel Filler Door - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Fuel Filler Door - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Fuel Filler Door - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. fuel doors split by form; a door that will not stay shut or release is its actuator, hinge spring and latch proven before the door is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cowl-panel', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Cowl Panel — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Cowl Panel - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Cowl Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Cowl Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. cowl panels split by form across the run; a water leak at the cowl is the panel seals and drains proven before glass seals are blamed. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-window-glass', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rear Window Glass (Backlite) — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rear Window Glass (Backlite) - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rear Window Glass (Backlite) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rear Window Glass (Backlite) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear glass splits by defroster/antenna form; glass is matched by the form fitted - the glass code is the referee. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-glass', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Door Window Glass — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Door Window Glass - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Door Window Glass - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Door Window Glass - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door glass splits by door and side; glass is matched by the door fitted and its tint form - the glass code is the referee. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'quarter-window-glass', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Quarter Window Glass — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Quarter Window Glass - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Quarter Window Glass - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Quarter Window Glass - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. quarter glass splits by side and is fixed glass on this sedan; glass is matched by side and tint form. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Window Regulator — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. regulators split by door; a dropped or grinding window is the regulator\'s cable/track proven before the motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-motor', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Window Motor — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Window Motor - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Window Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Window Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. window motors split by door/position; a dead window is power and ground at the motor and the regulator proven before the motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-switch', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Power Window Switch — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Power Window Switch - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Power Window Switch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Power Window Switch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. switches split by position (master vs single forms differ); a window dead from one switch but alive from another is the switch proven on that evidence. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-mirror-glass', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Side Mirror Glass — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Side Mirror Glass - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Side Mirror Glass - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Side Mirror Glass - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mirror glass splits by side and by heated/auto-dimming content; glass is matched by the mirror fitted. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rearview-mirror', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Interior Rearview Mirror — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Interior Rearview Mirror - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Interior Rearview Mirror - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Interior Rearview Mirror - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. interior mirrors split by form (auto-dimming, compass and HomeLink forms exist on this range); the mirror fitted is the referee. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-glass', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Sunroof Glass Panel — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Sunroof Glass Panel - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Sunroof Glass Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Sunroof Glass Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a sunroof/moonroof was an option form on this range - cars without the option have no sunroof glass to buy; on fitted cars the panel splits by sunroof form. The car fitted is the referee. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-motor', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Sunroof Motor — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Sunroof Motor - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Sunroof Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Sunroof Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. sunroof motors fit option-fitted cars only and split by sunroof form; a dead roof is power at the motor and the track mechanism proven before the motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-nozzles', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Windshield Washer Nozzles — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Windshield Washer Nozzles - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Windshield Washer Nozzles - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Windshield Washer Nozzles - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. washer nozzles split by form and mount; a weak spray is the nozzles, hoses and pump proven in that order. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Seat Belt Assembly — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Seat Belt Assembly - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Seat Belt Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Seat Belt Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. seat belts split by position and colour form; a belt is a safety part - it is matched by position and judged on webbing, retractor and buckle evidence only, and a deployed/damaged belt is renewed, never repaired. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt-buckle', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Seat Belt Buckle — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Seat Belt Buckle - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Seat Belt Buckle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Seat Belt Buckle - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. buckles split by position and seat form; a buckle that will not latch or release is renewed - safety parts are never adjusted back into service. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-track', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Seat Track / Adjuster — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Seat Track / Adjuster - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Seat Track / Adjuster - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Seat Track / Adjuster - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. seat tracks split by side, seat form and manual vs power form; a seat that rocks or will not slide is the track, its mounts and floor proven together before a track is bought. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-motor', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Power Seat Motor — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Power Seat Motor - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Power Seat Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Power Seat Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. power seat motors split by function and seat form; a dead function is power at the seat and the switch proven before the motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headrest', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Headrest — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Headrest - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Headrest - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Headrest - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. headrests split by seat form, trim and colour (active head restraint forms exist on this range); a headrest is matched to the seat fitted in person - no number is printed unverified. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dashboard', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Dashboard / Instrument Panel — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Dashboard / Instrument Panel - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Dashboard / Instrument Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Dashboard / Instrument Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the dash panel splits by trim/colour form and is a major teardown part matched in person against the car. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'instrument-cluster', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Instrument Cluster — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Instrument Cluster - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Instrument Cluster - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Instrument Cluster - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. clusters split by engine, display form (analogue vs digital forms differ) and option content; a dead gauge is the cluster proven by scan and signal checks before it is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'center-console', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Center Console — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Center Console - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Center Console - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Center Console - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. consoles split by trim form and by dual-display content; a console part is matched by the trim fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-panel', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Interior Door Panel — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Interior Door Panel - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Interior Door Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Interior Door Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2130-2133). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door panels split by door, trim and colour form; a panel is matched by the door and trim fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'carpet', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Carpet / Floor Liner — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Carpet / Floor Liner - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Carpet / Floor Liner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Carpet / Floor Liner - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. carpet and floor liner sets split by colour and trim form and by drive form (floor contours differ); a carpet set is matched by colour code and the floor fitted - the trim code is the referee. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headliner', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Headliner — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Headliner - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Headliner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Headliner - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. headliners split by sunroof vs no-sunroof form and by colour; a headliner is matched by the roof fitted - a sagging liner is the board and its clips judged together. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sun-visor', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Sun Visor — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Sun Visor - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Sun Visor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Sun Visor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. sun visors split by side and by mirror/light form; a visor is matched by side and the mirror content fitted. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'glove-box', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Glove Box Door / Assembly — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Glove Box Door / Assembly - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Glove Box Door / Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Glove Box Door / Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. glove box doors split by trim/colour form; a door that will not latch is the latch and damper proven before the door is condemned. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Steering Wheel — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Steering Wheel - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Steering Wheel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Steering Wheel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. steering wheels split by trim form and content (heated forms and paddle/switch content differ); the wheel fitted is matched by its switch content - the clock spring and airbag are never disturbed without the battery disconnected and the system discharged. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'airbag-module', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Airbag Module — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Airbag Module - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Airbag Module - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Airbag Module - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. airbag modules and bags split by position and by year/form; this is a safety system part - it is matched by VIN and position only, deployed or fault-coded units are renewed never repaired, and no number is printed unverified for this slot. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'clock-spring', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Clock Spring (SRS) — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Clock Spring (SRS) - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Clock Spring (SRS) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Clock Spring (SRS) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. clock springs split by steering form (conventional vs Direct Adaptive Steering cars differ) and switch content; a spring is condemned on horn/switch/airbag circuit evidence at the wheel, and the wheel is centred before the old spring comes off. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shift-knob', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Shift Knob — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Shift Knob - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Shift Knob - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Shift Knob - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this car is automatic-only - the knob is the AT selector knob, splitting by trim form; a knob is matched by the trim fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pedal-pads', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Pedal Pads — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Pedal Pads - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Pedal Pads - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Pedal Pads - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. pedal pads split by pedal (brake vs accelerator forms differ and this car is automatic, so there is no clutch pad); a worn pad is a grip/safety item renewed on wear evidence. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'body-side-molding', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Body Side Molding — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Body Side Molding - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Body Side Molding - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Body Side Molding - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. body side moldings split by door position, side and colour/paint form; a molding is matched by position and the paint code fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-trim-molding', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Window Surround / Belt Molding — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Window Surround / Belt Molding - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Window Surround / Belt Molding - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Window Surround / Belt Molding - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. belt and surround moldings split by door, side and finish form (bright vs black forms differ); a molding is matched by the door and finish fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-arch-molding', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Fender / Wheel Arch Molding — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Fender / Wheel Arch Molding - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Fender / Wheel Arch Molding - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Fender / Wheel Arch Molding - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. arch moldings split by corner, side and trim form; a molding is matched by the arch fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mud-guards', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Mud Guards / Splash Guards — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Mud Guards / Splash Guards - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Mud Guards / Splash Guards - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Mud Guards / Splash Guards - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mud guards split by front vs rear and are fitted as axle sets behind the wheels; a guard set is matched by the bumper/arch form fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-step', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Running Boards / Side Steps — 2014–2024 Infiniti Q50 (NOT EQUIPPED)',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Running Boards / Side Steps - NOT EQUIPPED',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Running Boards / Side Steps - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Running Boards / Side Steps - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> a sedan has no running boards or side steps - entry is at sill height and the rocker panel (see the rocker-panel entry) is the part at that position; there is no step to buy for this car. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'roof-rack', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Roof Rails & Cross Bars — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Roof Rails & Cross Bars - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Roof Rails & Cross Bars - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Roof Rails & Cross Bars - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this sedan has no factory roof rails - cross bars are a clamp-fit accessory form matched to the bare roof; a bar set is matched by its fit kit for this roof, and roof load limits on the door label govern what may be carried. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'license-plate-bracket', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'License Plate Bracket — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'License Plate Bracket - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'License Plate Bracket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'License Plate Bracket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. plate brackets split by front vs rear form (front brackets are dealer/accessory fit in states that require them); a bracket is matched by position fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'antenna', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Antenna Mast — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Antenna Mast - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Antenna Mast - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Antenna Mast - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the antenna on this range is a roof fin form carrying radio/satellite content by trim; a fin is matched by its content and paint form - a dead radio is the fin, its cable and the head unit proven in that order. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mirror-cap', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Side Mirror Cover / Cap — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Side Mirror Cover / Cap - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Side Mirror Cover / Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Side Mirror Cover / Cap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mirror caps split by side and paint form; a cap is matched by side and the paint code fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spoiler', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rear Spoiler — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rear Spoiler - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rear Spoiler - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rear Spoiler - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear spoilers on this range are trunk-lid accessory/trim forms splitting by year and paint form; a spoiler is matched by the lid and paint code fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-weatherstrip', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Door Weatherstrip Seal — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Door Weatherstrip Seal - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Door Weatherstrip Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Door Weatherstrip Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door weatherstrips split by door and by body-side vs door-side form; a wind or water leak is the seal, the door adjustment and the drains proven before the seal alone is condemned. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'trunk-weatherstrip', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Trunk / Liftgate / Tailgate Weatherstrip — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this car is a sedan - the seal in this slot is the trunk weatherstrip, splitting by form across the run; water in the trunk is the seal, the lid adjustment and the lamp seals proven in that order. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-channel-seal', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Window Run Channel Seal — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Window Run Channel Seal - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Window Run Channel Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Window Run Channel Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. window run channels split by door; a slow or crooked window is the channel, the regulator and the glass adjustment proven together before any one is condemned. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'windshield-weatherstrip', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Windshield Seal / Weatherstrip — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Windshield Seal / Weatherstrip - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. windshield seals split by glass form; a leak at the glass is the seal and the cowl drains proven before the glass is blamed - glass work is matched by the glass code fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-seal', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Hood Seal — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Hood Seal - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Hood Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Hood Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hood seals split by position (front vs cowl-side forms differ); a seal is matched by position fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-seal', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Sunroof Seal — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Sunroof Seal - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Sunroof Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Sunroof Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a sunroof was an option form on this range - cars without the option have no sunroof seal to buy; on fitted cars the seal splits by sunroof form and a leak is the seal and the roof drains proven together. The car fitted is the referee. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'floor-mats', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Floor Mats — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Floor Mats - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Floor Mats - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Floor Mats - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. floor mats are a fitted accessory - mat sets split by drive form (floor contours differ) and colour; a mat set is matched by the floor and colour fitted. No OE number is printed unverified for this accessory slot; live rows are owed behind the best-value gate with the quality floor applied. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-covers', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Seat Covers — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Seat Covers - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Seat Covers - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Seat Covers - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. seat covers are a fitted accessory matched by seat form - this range has seat airbag content, so a cover must be seat-airbag compatible for the seats fitted; a cover is matched by seat form and airbag content, never by colour alone. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunshade', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Windshield Sunshade — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Windshield Sunshade - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Windshield Sunshade - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Windshield Sunshade - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a windshield sunshade is a universal/custom-fit accessory - no Infiniti OE part number exists for it; a shade is matched by the windshield size of this car. Live rows are owed behind the best-value gate with the quality floor applied. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'phone-mount', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Phone Mount — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Phone Mount - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Phone Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Phone Mount - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a phone mount is a universal accessory - no Infiniti OE part number exists for it; a mount is matched by the dash/vent form of this car. Live rows are owed behind the best-value gate with the quality floor applied. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'jump-starter', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Portable Jump Starter — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Portable Jump Starter - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Portable Jump Starter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Portable Jump Starter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a portable jump starter is a universal 12V accessory - no Infiniti OE part number exists for it; this car jump-starts at the 12V battery in the trunk, never at any hybrid component. Live rows are owed behind the best-value gate with the quality floor applied. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-inflator', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Portable Tire Inflator — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Portable Tire Inflator - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Portable Tire Inflator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Portable Tire Inflator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a portable tire inflator is a universal 12V accessory - no Infiniti OE part number exists for it; an inflator is matched by its duty rating for this car\'s tire sizes. Live rows are owed behind the best-value gate with the quality floor applied. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cargo-organizer', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Cargo Organizer / Net — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Cargo Organizer / Net - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Cargo Organizer / Net - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Cargo Organizer / Net - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. cargo organizers and nets are trunk accessories matched by the trunk form of this sedan; a net is matched by its hook points in the trunk fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel-cover', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Steering Wheel Cover — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Steering Wheel Cover - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Steering Wheel Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Steering Wheel Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a steering wheel cover is a universal accessory - no Infiniti OE part number exists for it; a cover is matched by this wheel\'s diameter and must not foul the wheel\'s switch content. Live rows are owed behind the best-value gate with the quality floor applied. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'key-fob-cover', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Key Fob Cover / Case — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Key Fob Cover / Case - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Key Fob Cover / Case - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Key Fob Cover / Case - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a fob cover is a universal accessory case for this car\'s smart key - no Infiniti OE part number exists for it; a cover is matched by the fob\'s button form fitted. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'roadside-kit', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Roadside Emergency Kit — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Roadside Emergency Kit - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Roadside Emergency Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Roadside Emergency Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a roadside kit is a universal accessory kit - contents, not a vehicle part number, are the specification; a kit is judged on its contents list. Live rows are owed behind the best-value gate with the quality floor applied. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'car-cover', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Car Cover — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Car Cover - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Car Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Car Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2134-2137). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a car cover is a universal/custom-fit accessory - no Infiniti OE part number exists for it; a cover is matched by this sedan\'s length and mirror form. Live rows are owed behind the best-value gate with the quality floor applied. (2014-2024 Infiniti Q50, V37 generation, 3.7L VQ37VHR GAS, 3.5L V6 hybrid GAS, 2.0L turbo GAS or 3.0L VR30DDTT twin-turbo GAS - all gasoline, automatic, RWD or AWD sedan - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Hood — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Hood - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Hood - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Hood - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hoods split by model-year form and are painted by the paint code fitted; a hood is matched by year and paint code - hinge and latch alignment is proven before paint is blamed for a shut-line gap. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-hinges', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Hood Hinges — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Hood Hinges - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Hood Hinges - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Hood Hinges - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hood hinges split by side; a hinge is matched by side fitted - a sprung hinge is renewed, never bent back as a fix. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-latch', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Hood Latch — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Hood Latch - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Hood Latch - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Hood Latch - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hood latches split by model-year form; a latch complaint is the latch, cable and striker alignment proven together before parts are ordered. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-cover', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Front Bumper Cover — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Front Bumper Cover - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Front Bumper Cover - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Front Bumper Cover - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front bumper covers split by model-year facelift form (2014-2017 vs 2018-2024), trim and sensor content (park sensors / around-view forms differ); a cover is matched by year, trim and sensor content and painted by the paint code fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-cover', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rear Bumper Cover — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rear Bumper Cover - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rear Bumper Cover - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rear Bumper Cover - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear bumper covers split by facelift form and sensor content; a cover is matched by year and content and painted by the paint code fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-reinforcement', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Front Bumper Reinforcement — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Front Bumper Reinforcement - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Front Bumper Reinforcement - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Front Bumper Reinforcement - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front reinforcements split by model-year form; a bent reinforcement is renewed, never straightened - it is a crash-energy part. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-bracket', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Front Bumper Bracket — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Front Bumper Bracket - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Front Bumper Bracket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Front Bumper Bracket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front bumper brackets split by side and position along the cover; a bracket is matched by side and position fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-reinforcement', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rear Bumper Reinforcement — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rear Bumper Reinforcement - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rear Bumper Reinforcement - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rear Bumper Reinforcement - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear reinforcements split by model-year form; a bent reinforcement is renewed, never straightened - it is a crash-energy part. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-fender', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Front Fender — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Front Fender - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Front Fender - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Front Fender - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front fenders split by side and facelift form; a fender is matched by side and year and painted by the paint code fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-quarter-panel', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rear Quarter Panel — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rear Quarter Panel - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rear Quarter Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rear Quarter Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear quarter panels split by side; a quarter is matched by side fitted and painted by the paint code - this is welded body work, not a bolt-on. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-door', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Front Door Shell — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Front Door Shell - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Front Door Shell - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Front Door Shell - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front door shells split by side and model-year form; a shell is matched by side and year and painted by the paint code fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-door', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rear Door Shell — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rear Door Shell - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rear Door Shell - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rear Door Shell - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear door shells split by side and model-year form; a shell is matched by side and year and painted by the paint code fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-handle-exterior', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Exterior Door Handle — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Exterior Door Handle - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Exterior Door Handle - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Exterior Door Handle - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. exterior handles split by door, side and content (keyless-entry button forms differ); a handle is matched by door, side and content fitted. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-latch', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Door Latch — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Door Latch - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Door Latch - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Door Latch - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door latches split by door and side; a latch is condemned on mechanical + electrical evidence through the lock actuator circuit before it is renewed. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-hinge', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Door Hinge — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Door Hinge - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Door Hinge - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Door Hinge - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door hinges split by door, side and upper vs lower position; a hinge is matched by door, side and position - sag is the hinge and its pin proven, not the striker adjusted to hide it. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-check', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Door Check Strap — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Door Check Strap - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Door Check Strap - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Door Check Strap - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door checks split by door and side; a check is matched by door and side fitted - a popping door is the check strap, not the hinge, on most of these cars. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Grille — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Grille - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Grille - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. grilles split by facelift form (2014-2017 vs 2018-2024) and content (emblem / camera / sensor forms differ); a grille is matched by year and content fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'trunk-lid', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Trunk Lid — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Trunk Lid - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Trunk Lid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Trunk Lid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. trunk lids split by model-year form and content (spoiler / camera forms differ); a lid is matched by year and content and painted by the paint code fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'liftgate', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Liftgate / Hatch — 2014–2024 Infiniti Q50 (NOT EQUIPPED)',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Liftgate / Hatch - NOT EQUIPPED',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Liftgate / Hatch - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Liftgate / Hatch - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this is a 4-door sedan with a trunk lid (see that entry) - no liftgate or hatch is fitted to this car. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'tailgate', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Tailgate (Truck) — 2014–2024 Infiniti Q50 (NOT EQUIPPED)',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Tailgate (Truck) - NOT EQUIPPED',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Tailgate (Truck) - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Tailgate (Truck) - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this is a sedan, not a truck - no tailgate is fitted to this car. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'rocker-panel', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rocker Panel — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rocker Panel - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rocker Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rocker Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rocker panels split by side; a rocker is matched by side fitted and painted by the paint code - rust here is cut out, never filled over as a repair. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'emblems', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Emblems & Nameplates — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Emblems & Nameplates - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Emblems & Nameplates - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Emblems & Nameplates - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. emblems split by position and model-year form (INFINITI / Q50 / engine-designation badges differ); an emblem is matched by position and year fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-door', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Fuel Filler Door — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Fuel Filler Door - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Fuel Filler Door - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Fuel Filler Door - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. fuel doors are painted by the paint code; a door is matched by the paint code fitted - a door that will not open is the actuator/cable proven before the door itself is blamed. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cowl-panel', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Cowl Panel — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Cowl Panel - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Cowl Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Cowl Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. cowl panels split by model-year form; a cowl is matched by year fitted - a blocked cowl drain is the usual water path into the cabin on these cars. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Seat Belt Assembly — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Seat Belt Assembly - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Seat Belt Assembly - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Seat Belt Assembly - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. seat belts split by position, side and colour; this is a safety system part - matched by VIN and position only, a frayed or deployed-pretensioner belt is renewed, never repaired. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt-buckle', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Seat Belt Buckle — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Seat Belt Buckle - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Seat Belt Buckle - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Seat Belt Buckle - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. buckles split by position and side; a buckle is matched by position and side fitted - a buckle that will not latch is renewed on sight. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-track', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Seat Track / Adjuster — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Seat Track / Adjuster - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Seat Track / Adjuster - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Seat Track / Adjuster - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. seat tracks split by side and content (power vs manual forms differ); a track is matched by side and content fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-motor', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Power Seat Motor — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Power Seat Motor - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Power Seat Motor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Power Seat Motor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. seat motors split by function (slide/recline/lift forms differ); a motor is condemned on circuit evidence - power and ground at the motor proven before it is renewed. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headrest', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Headrest — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Headrest - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Headrest - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Headrest - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. headrests split by seat position and trim/colour form; a headrest is matched by position and trim fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dashboard', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Dashboard / Instrument Panel — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Dashboard / Instrument Panel - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Dashboard / Instrument Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Dashboard / Instrument Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. dashboards split by colour/trim form and model-year; a dash is matched by trim code fitted - dash work disturbs airbag content, so the battery is disconnected and the system discharged first. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'instrument-cluster', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Instrument Cluster — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Instrument Cluster - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Instrument Cluster - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Instrument Cluster - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. clusters split by engine form and model-year (hybrid clusters differ); a cluster is matched by engine and year fitted and may need configuration after fitting. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'center-console', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Center Console — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Center Console - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Center Console - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Center Console - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. consoles split by trim form and content; a console piece is matched by trim fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-panel', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Interior Door Panel — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Interior Door Panel - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Interior Door Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Interior Door Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door panels split by door, side, trim and colour form; a panel is matched by door, side and trim fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'carpet', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Carpet / Floor Liner — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Carpet / Floor Liner - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Carpet / Floor Liner - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Carpet / Floor Liner - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. carpets split by colour and drive form (RWD vs AWD floor forms differ); a carpet is matched by colour and drive fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headliner', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Headliner — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Headliner - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Headliner - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Headliner - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. headliners split by roof form (sunroof vs plain roof) and colour; a headliner is matched by roof form fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sun-visor', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Sun Visor — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Sun Visor - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Sun Visor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Sun Visor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. sun visors split by side and content (illuminated forms differ); a visor is matched by side and content fitted. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'glove-box', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Glove Box Door / Assembly — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Glove Box Door / Assembly - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Glove Box Door / Assembly - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Glove Box Door / Assembly - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. glove box doors split by colour/trim form and damper form; a door is matched by the trim code fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Steering Wheel — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Steering Wheel - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Steering Wheel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Steering Wheel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. steering wheels split by trim form and content (controls, heating and sport forms differ); a wheel is matched by content fitted - wheel work disturbs airbag content, so the battery is disconnected and the system discharged first. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'airbag-module', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Airbag Module — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Airbag Module - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Airbag Module - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Airbag Module - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. airbag modules split by position and model-year form; this is a safety system part - matched by VIN only, deployed or fault-coded units are renewed never repaired, and the system is discharged before work. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'clock-spring', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Clock Spring (SRS) — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Clock Spring (SRS) - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Clock Spring (SRS) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Clock Spring (SRS) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. clock springs split by model-year and content form (steering controls/heating differ); a spring is condemned on circuit evidence through the wheel controls/horn/airbag circuit, and the wheels are centred before removal so the new spring is not pre-wound off-centre. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shift-knob', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Shift Knob — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Shift Knob - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Shift Knob - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Shift Knob - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this car shifts by a conventional automatic lever splitting by trim form; a knob is matched by the lever fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pedal-pads', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Pedal Pads — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Pedal Pads - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Pedal Pads - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Pedal Pads - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. pedal pads split by pedal (brake vs accelerator forms differ); a pad is matched by pedal fitted - a worn smooth brake pad is a slip hazard and is renewed on sight. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-window-glass', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rear Window Glass (Backlite) — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rear Window Glass (Backlite) - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rear Window Glass (Backlite) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rear Window Glass (Backlite) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear glass splits by content (defroster/antenna forms differ); glass is matched by content fitted - glass work is specialist work. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-glass', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Door Window Glass — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Door Window Glass - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Door Window Glass - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Door Window Glass - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door glass splits by door and side; a glass is matched by door and side fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'quarter-window-glass', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Quarter Window Glass — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Quarter Window Glass - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Quarter Window Glass - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Quarter Window Glass - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. quarter glass splits by side; a glass is matched by side fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Window Regulator — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Window Regulator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Window Regulator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. regulators split by door and side; a regulator is condemned on mechanical evidence with the motor proven separately - slow glass is the regulator, motor and run channel proven together. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-motor', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Window Motor — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Window Motor - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Window Motor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Window Motor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. window motors split by door and side; a motor is condemned on circuit evidence - power and ground at the motor proven before it is renewed. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-switch', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Power Window Switch — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Power Window Switch - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Power Window Switch - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Power Window Switch - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. switches split by position (master vs single) and content; a switch is condemned on circuit evidence through the window circuit before it is renewed. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-mirror-glass', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Side Mirror Glass — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Side Mirror Glass - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Side Mirror Glass - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Side Mirror Glass - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mirror glass splits by side and content (heated / auto-dimming forms differ); a glass is matched by side and content fitted. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rearview-mirror', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Interior Rearview Mirror — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Interior Rearview Mirror - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Interior Rearview Mirror - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Interior Rearview Mirror - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. interior mirrors split by content (auto-dimming / compass / HomeLink forms differ); a mirror is matched by content fitted. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-glass', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Sunroof Glass Panel — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Sunroof Glass Panel - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Sunroof Glass Panel - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Sunroof Glass Panel - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a sunroof was an option form on this range - cars without the option have no sunroof glass to buy; on fitted cars the glass splits by sunroof form. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-motor', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Sunroof Motor — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Sunroof Motor - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Sunroof Motor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Sunroof Motor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a sunroof was an option form on this range - cars without the option have no sunroof motor to buy; on fitted cars a motor is condemned on circuit evidence before renewal. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-nozzles', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Windshield Washer Nozzles — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Windshield Washer Nozzles - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Windshield Washer Nozzles - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Windshield Washer Nozzles - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. washer nozzles split by position along the hood/cowl; a nozzle is matched by position fitted - a weak spray is the nozzle, pump and hoses proven in that order. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'body-side-molding', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Body Side Molding — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Body Side Molding - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Body Side Molding - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Body Side Molding - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. body side moldings split by door/position and colour form; a molding is matched by position and painted by the paint code fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-trim-molding', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Window Surround / Belt Molding — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Window Surround / Belt Molding - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Window Surround / Belt Molding - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Window Surround / Belt Molding - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. belt moldings split by door and side; a molding is matched by door and side fitted - lifting belt molding is the usual water path into the door. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-arch-molding', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Fender / Wheel Arch Molding — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Fender / Wheel Arch Molding - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Fender / Wheel Arch Molding - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Fender / Wheel Arch Molding - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. arch moldings split by front vs rear and side; a molding is matched by arch and side fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mud-guards', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Mud Guards / Splash Guards — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Mud Guards / Splash Guards - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Mud Guards / Splash Guards - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Mud Guards / Splash Guards - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mud guards split by front vs rear and are sold in axle sets on most forms; a set is matched by the wheel/arch fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-step', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Running Boards / Side Steps — 2014–2024 Infiniti Q50 (NOT EQUIPPED)',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Running Boards / Side Steps - NOT EQUIPPED',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Running Boards / Side Steps - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Running Boards / Side Steps - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this is a low sedan with no factory running boards or side steps fitted - there is no side step to buy for this car. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'roof-rack', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Roof Rails & Cross Bars — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Roof Rails & Cross Bars - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Roof Rails & Cross Bars - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Roof Rails & Cross Bars - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this sedan has no factory roof rails; cross bars are an accessory form that clamps to the roof - bars are matched by the accessory form fitted and their load rating is the rating of the system fitted, never assumed. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'license-plate-bracket', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'License Plate Bracket — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'License Plate Bracket - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'License Plate Bracket - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'License Plate Bracket - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. plate brackets split by front vs rear form; a bracket is matched by position fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'antenna', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Antenna Mast — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Antenna Mast - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Antenna Mast - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Antenna Mast - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. antennas split by roof form and content (shark-fin telematics/radio/satellite forms differ by year); a poor radio/GPS complaint is the antenna, its cable and the head unit proven in that order. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mirror-cap', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Side Mirror Cover / Cap — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Side Mirror Cover / Cap - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Side Mirror Cover / Cap - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Side Mirror Cover / Cap - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mirror caps split by side and content (indicator forms differ) and are painted by the paint code; a cap is matched by side and content fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spoiler', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rear Spoiler — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rear Spoiler - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rear Spoiler - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rear Spoiler - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear spoilers split by trim form (decklid lip forms differ); a spoiler is matched by the trunk form fitted and painted by the paint code. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-weatherstrip', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Door Weatherstrip Seal — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Door Weatherstrip Seal - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Door Weatherstrip Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Door Weatherstrip Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door weatherstrips split by door and side; a seal is matched by door and side fitted - wind noise/water is the seal, its clips and door alignment proven together. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'trunk-weatherstrip', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Trunk / Liftgate / Tailgate Weatherstrip — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the trunk weatherstrip is one seal form for the trunk opening; a leak is the seal, its seam and trunk alignment proven together. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-channel-seal', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Window Run Channel Seal — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Window Run Channel Seal - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Window Run Channel Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Window Run Channel Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. run channel seals split by door; a seal is matched by door fitted - slow glass is the channel, regulator and motor proven together. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'windshield-weatherstrip', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Windshield Seal / Weatherstrip — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Windshield Seal / Weatherstrip - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. windshield seals split by model-year form; glass work is matched to the seal form fitted - a windshield leak is the seal/bond proven by water test before glass is blamed. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-seal', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Hood Seal — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Hood Seal - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Hood Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Hood Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hood seals split by position along the cowl/hood edge; a seal is matched by position fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-seal', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Sunroof Seal — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Sunroof Seal - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Sunroof Seal - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Sunroof Seal - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a sunroof was an option form on this range - cars without the option have no sunroof seal to buy; on fitted cars the seal splits by sunroof form and a leak is the seal and the drains proven together. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'floor-mats', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Floor Mats — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Floor Mats - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Floor Mats - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Floor Mats - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). floor mats are a custom-fit accessory for this car - no Nissan OE part number is printed for a universal mat; a fitted set is matched by floor form (RWD vs AWD floors differ) and the driver mat is always clipped on its retainers, never loose over the pedals. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-covers', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Seat Covers — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Seat Covers - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Seat Covers - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Seat Covers - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). seat covers are a custom-fit accessory - matched by seat form and airbag content: covers on seats with seat airbags must be airbag-compatible forms, never a universal cover over a seat-airbag seam. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunshade', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Windshield Sunshade — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Windshield Sunshade - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Windshield Sunshade - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Windshield Sunshade - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). a sunshade is a universal/custom-fit accessory - no Nissan OE part number exists for it; a shade is matched by windshield size fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'phone-mount', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Phone Mount — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Phone Mount - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Phone Mount - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Phone Mount - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). a phone mount is a universal accessory - no Nissan OE part number exists for it; a mount is chosen so it never blocks the driver view, airbag zones or controls. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'jump-starter', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Portable Jump Starter — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Portable Jump Starter - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Portable Jump Starter - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Portable Jump Starter - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). a portable jump starter is a universal 12V accessory - no Nissan OE part number exists for it; jump only at the 12V battery/jump points in the manual. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-inflator', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Portable Tire Inflator — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Portable Tire Inflator - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Portable Tire Inflator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Portable Tire Inflator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). a portable inflator is a universal 12V accessory - no Nissan OE part number exists for it; tyre pressures are set to the door-jamb placard for the tyre fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cargo-organizer', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Cargo Organizer / Net — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Cargo Organizer / Net - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Cargo Organizer / Net - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Cargo Organizer / Net - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). cargo organizers/nets split by cargo-area form on fitted accessory forms; an organizer is matched by the trunk floor fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel-cover', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Steering Wheel Cover — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Steering Wheel Cover - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Steering Wheel Cover - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Steering Wheel Cover - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). a steering wheel cover is a universal accessory - no Nissan OE part number exists for it; a cover is matched by wheel diameter and must never slip on the rim. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'key-fob-cover', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Key Fob Cover / Case — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Key Fob Cover / Case - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Key Fob Cover / Case - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Key Fob Cover / Case - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). a fob cover is a universal accessory case for this car smart key - no Nissan OE part number exists for it; a cover is matched by the fob button form fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'roadside-kit', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Roadside Emergency Kit — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Roadside Emergency Kit - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Roadside Emergency Kit - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Roadside Emergency Kit - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). a roadside kit is a universal accessory kit - contents, not a vehicle part number, are the specification. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'car-cover', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Car Cover — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Car Cover - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Car Cover - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Car Cover - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). a car cover is a universal/custom-fit accessory - no Nissan OE part number exists for it; a cover is matched by body form (sedan) fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'glow-plugs', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Glow Plugs — 2014–2024 Infiniti Q50 (NOT EQUIPPED)',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Glow Plugs - NOT EQUIPPED',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Glow Plugs - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Glow Plugs - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> every Q50 engine is gasoline (3.7L / 3.5L Hybrid / 2.0t / 3.0t) - no diesel was sold in the US Q50, so there are no glow plugs to buy for this car. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-pump', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Oil Pump — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Oil Pump - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Oil Pump - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Oil Pump - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. oil pumps split by engine form (VQ37 / VR30 / 2.0t pumps differ); a pump is matched by engine fitted and is condemned on measured oil pressure, never on a warning light alone. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dipstick', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Engine Oil Dipstick — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Engine Oil Dipstick - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Engine Oil Dipstick - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Engine Oil Dipstick - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. dipsticks split by engine form (VQ37 / VR30 / 2.0t sticks differ in length and tube); a stick is matched by engine fitted - a wrong-length stick reads a wrong level. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-oil-drain-plug', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Magnetic Oil Drain Plug — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Magnetic Oil Drain Plug - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Magnetic Oil Drain Plug - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Magnetic Oil Drain Plug - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. magnetic plugs split by engine form because the sump thread differs by engine; a plug is matched by the thread of the sump fitted - thread size is proven from the OE plug for that engine before any magnetic plug is ordered. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'flywheel-flexplate', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Flywheel / Flexplate — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Flywheel / Flexplate - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Flywheel / Flexplate - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Flywheel / Flexplate - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. flexplates split by engine and drive form (the 7-speed automatic flexplate differs by engine); a flexplate is matched by engine and drive fitted - a cracked flexplate is proven by inspection, not guessed from a noise. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'driveshaft', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Driveshaft / Prop Shaft — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Driveshaft / Prop Shaft - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Driveshaft / Prop Shaft - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Driveshaft / Prop Shaft - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. driveshafts split by drive form (RWD one-piece vs AWD forms differ) and engine; a shaft is matched by drive and engine fitted - a vibration is the shaft, its joints and centre bearing proven together. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-transmission-drain-plug', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Magnetic Transmission Drain Plug — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Magnetic Transmission Drain Plug - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the 7-speed automatic sump plug thread must be proven from the OE plug for the transmission fitted before any magnetic plug is ordered - thread is never assumed across engines or years. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-differential-drain-plug', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Magnetic Differential Drain Plug — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Magnetic Differential Drain Plug - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Magnetic Differential Drain Plug - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Magnetic Differential Drain Plug - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. differential plugs split by drive form (RWD rear diff vs AWD front+rear forms differ); a plug is matched by the diff fitted and its thread proven from the OE plug first. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-dipstick', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Transmission Dipstick — 2014–2024 Infiniti Q50 (NOT EQUIPPED)',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Transmission Dipstick - NOT EQUIPPED',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Transmission Dipstick - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Transmission Dipstick - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the Q50 7-speed automatic is a sealed unit with no factory dipstick fitted - level is checked at the fill/overflow plug at a specified fluid temperature, so there is no dipstick to buy for this car. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'brake-drum', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Brake Drum — 2014–2024 Infiniti Q50 (NOT EQUIPPED)',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Brake Drum - NOT EQUIPPED',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Brake Drum - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Brake Drum - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this car has 4-wheel disc service brakes (see front/rear rotors and pads) - no service brake drum is fitted; the parking brake uses shoes inside the rear rotor hat, covered by the rear brake shoes entry. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'parking-brake-cable', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Parking Brake Cable — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Parking Brake Cable - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Parking Brake Cable - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Parking Brake Cable - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. parking brake cables split by side/form; a cable is matched by side fitted - a stretched cable is proven against shoe adjustment before it is condemned. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-lines', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Steel Brake Line / Line Kit — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Steel Brake Line / Line Kit - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Steel Brake Line / Line Kit - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Steel Brake Line / Line Kit - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. brake lines split by position along the car; a line is matched by position fitted - a corroded line is renewed in steel, and every disturbed connection is pressure-proven before the car moves. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-shaft', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Intermediate Steering Shaft — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Intermediate Steering Shaft - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Intermediate Steering Shaft - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Intermediate Steering Shaft - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. intermediate shafts split by drive form and model-year; a shaft is matched by drive fitted - a clunk over bumps is the shaft joint, column and rack proven in that order. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coil-spring', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Coil Spring — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Coil Spring - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Coil Spring - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Coil Spring - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. coil springs split by position (front vs rear), trim and drive form (sport/RWD/AWD rates differ); a spring is matched by position, trim and drive fitted and renewed in axle pairs. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'leaf-spring', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Leaf Spring — 2014–2024 Infiniti Q50 (NOT EQUIPPED)',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Leaf Spring - NOT EQUIPPED',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Leaf Spring - NOT EQUIPPED', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Leaf Spring - NOT EQUIPPED', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this car has coil springs at all four corners (see coil springs) - no leaf spring is fitted to this car. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'horn', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Horn — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Horn - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Horn - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Horn - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. horns split by pitch pair form (high/low); a horn is condemned on circuit evidence - power, ground and the clock-spring path proven before renewal. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'backup-camera', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Rear View Camera — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Rear View Camera - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Rear View Camera - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Rear View Camera - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear cameras split by model-year and content (around-view forms differ); a camera is matched by year and content fitted and is condemned on circuit evidence through the display and harness first. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'park-assist-sensor', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Park Assist Sensor — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Park Assist Sensor - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Park Assist Sensor - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Park Assist Sensor - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. park sensors split by position along the bumper and are painted by the paint code on exposed forms; a sensor is matched by position fitted and condemned on system evidence, not by its bumper position alone. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille-shutter', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Grille Shutter (Active Air Flap) — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Grille Shutter (Active Air Flap) - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Grille Shutter (Active Air Flap) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Grille Shutter (Active Air Flap) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. grille shutters were fitted only on some engine/year forms of this range - cars without the option have no shutter to buy; on fitted cars the shutter splits by form and a fault is the shutter, its actuator and the signal proven together. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'water-pump-union', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Water Pump Union Pipe — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Water Pump Union Pipe - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Water Pump Union Pipe - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Water Pump Union Pipe - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the union pipe/connector splits by engine form (VR30 vs VQ37 coolant layouts differ); on these engines the coolant outlet/union area is judged with the water pump and thermostat housing - a coolant leak is pressure-proven to the exact joint before any pipe is condemned, and O-rings at every disturbed joint are renewed, never reused. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-evaporator', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'A/C Evaporator Core — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'A/C Evaporator Core - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'A/C Evaporator Core - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'A/C Evaporator Core - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. evaporator cores split by model-year form; a core is condemned on leak evidence at the core (dye/electronic detector at the drain/vents), never on low charge alone - low charge is leak-proven first. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-expansion-valve', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'A/C Expansion Valve / Orifice Tube — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'A/C Expansion Valve / Orifice Tube - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. expansion valves split by model-year form; a valve is matched by year fitted and is condemned on gauge evidence through the system, never on warm air alone. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-hanger', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Exhaust Hanger / Insulator — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Exhaust Hanger / Insulator - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Exhaust Hanger / Insulator - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Exhaust Hanger / Insulator - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. exhaust hangers split by position along the system; a hanger is matched by position fitted - a drooping system is every hanger inspected, not only the broken one. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-support-strut', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Hood Support Strut — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Hood Support Strut - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Hood Support Strut - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Hood Support Strut - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hood struts split by form and are renewed in pairs; a strut is matched by the hood fitted - a hood that falls is both struts, not one. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'interior-light-bulb', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Interior Light Bulbs — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Interior Light Bulbs - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Interior Light Bulbs - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Interior Light Bulbs - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. interior bulbs split by position (map/dome/trunk forms differ) and the LED upgrade is the house pick where a verified LED row exists - the stock bulb stays listed below it; a bulb is matched by the position fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-arm', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Wiper Arm — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Wiper Arm - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Wiper Arm - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Wiper Arm - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. wiper arms split by side (driver vs passenger lengths differ); an arm is matched by side fitted - chatter is the arm spring and blade proven together before either is condemned. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-center-cap', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Wheel Center Cap — 2014–2024 Infiniti Q50',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Wheel Center Cap - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Wheel Center Cap - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Wheel Center Cap - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Q50 research, batches 2147-2152). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. center caps split by wheel form (diameter and finish differ by wheel); a cap is matched by the wheel fitted. (2014-2024 Infiniti Q50, V37 4-door sedan - engines 3.7L VQ37VHR 2014-2015, 3.5L Hybrid 2014-2018, 2.0t 2016-2019, 3.0L VR30DDTT twin-turbo 2016-2024, RWD/AWD - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-assembly', make: 'Infiniti', model: 'Q50', engine: '3.0L', y0: 2016, y1: 2022,
title: 'Engine Assembly (Complete / Long Block) \u2014 2016\u20132022 Infiniti Q50',
oemBrand: 'Infiniti (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Infiniti (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Infiniti source read in this build (2026-12-28 engine/transmission assembly stocking, batches 2516-2520). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. The catalogued car takes the 3.0L VR30DDTT twin-turbo V6 GAS (direct injection, timing chain) in 300 hp or 400 hp (Red Sport) tune - the long blocks are tune-family specific for ordering; match by VIN. A complete-engine job is the long block - both turbochargers are separate types in this catalog. The 2.0L turbo and hybrid V6 engines sold in the same years do NOT interchange.  Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Infiniti', model: 'Q50', engine: '3.0L', y0: 2016, y1: 2022,
title: 'Transmission Assembly (Complete) \u2014 2016\u20132022 Infiniti Q50',
oemBrand: 'Infiniti (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Infiniti (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Infiniti source read in this build (2026-12-28 engine/transmission assembly stocking, batches 2516-2520). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This car takes a 7-speed torque-converter automatic in RWD or AWD form - the AWD unit carries the transfer case take-off and does NOT interchange with the RWD unit. A replacement carries a core charge and TCM programming / adaptation after install.  Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2595: Infiniti Q50 2014-2024 engine/transmission assemblies (340-tree reopen) - 2026-12-29
{
partId: 'engine-assembly', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Engine Assembly (Complete / Long Block) \u2014 2014\u20132024 Infiniti Q50',
oemBrand: 'Infiniti (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Infiniti (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Infiniti source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2591-2595). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This car takes the 3.7L V6 GAS (2014-2015), the 2.0L turbo I4 GAS (2016-2019), the 3.0L twin-turbo V6 GAS (VR30, 2016+ - the Red Sport is the higher-output tune), or the 3.5L V6 GAS hybrid (2014-2018) - the assemblies do NOT interchange between them, and the hybrid engine is dressed differently from the plain gasoline cars. Order by the VIN engine code and model year; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Infiniti', model: 'Q50', y0: 2014, y1: 2024,
title: 'Transmission Assembly (Complete) \u2014 2014\u20132024 Infiniti Q50',
oemBrand: 'Infiniti (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Infiniti (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Infiniti source read in this build (2026-12-29 engine/transmission assembly stocking, batches 2591-2595). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this car actually takes: a 7-speed automatic only - the hybrid cars use a different hybrid-variant unit with an integrated motor, and it does NOT interchange with the plain gasoline unit. RWD and AWD units differ - order by the unit actually fitted and drivetrain; TCM programming and adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [201,4199,4200,4201,4202,4203,4204,4205,4206,4207,4208,4209,4210,4211,4212,9610,9611,9612,9613,9614,9615,9616,9617,9618,9619,9620,9621,9622,9623,9624,9625,9626,9627,9628,9629,9630,9631,28868,28869,28870,28871,28872,28873,28874,28875,28876,28877,28878,28879,28880,28881,28882,28883,28884,28885,28886,28887,28888,28889,28890,28891,28892,28893,28894,28895,28896,28897,28898,28899,28900,28901,28902,28903,28904,28905,28906,28907,28908,28909,28910,28911,28912,28913,28914,28915,28916,28917,28918,28919,28920,28921,28922,28923,28924,28925,28926,28927,28928,28929,28930,28931,28932,28933,28934,28935,28936,28937,28938,28939,28940,28941,28942,28943,28944,28945,28946,28947,28948,28949,28950,28951,28952,28953,28954,28955,28956,28957,28958,28959,28960,28961,28962,28963,28964,28965,28966,28967,28968,28969,28970,28971,28972,28973,28974,28975,28976,28977,28978,28979,28980,28981,28982,28983,28984,28985,28986,28987,28988,28989,28990,28991,28992,28993,28994,28995,28996,28997,28998,28999,29000,29001,29002,29003,29004,29005,29006,29007,29008,29009,29010,29011,29012,29013,29014,29015,29016,29017,29018,29019,29020,29021,29022,29023,29024,29025,29026,29027,29028,29029,29030,29031,29032,29033,29034,29035,29036,29037,29038,29039,29040,29041,29042,29043,29044,29045,29046,29047,29048,29049,29050,29051,29052,29053,29054,29055,29056,29057,29058,29059,29060,29061,29062,29063,29064,29065,29066,29067,29068,29069,34818,34819,34820,34821,34822,34823,34824,34825,34826,34827,34828,34829,34830,34831,34832,34833,34834,34835,34836,34837,34838,34839,34840,34841,34842,34843,34844,34845,34846,34847,34848,34849,34850,34851,34852,34853,34854,34855,34856,34857,34858,34859,34860,34861,34862,34863,34864,34865,34866,34867,34868,34869,34870,34871,34872,34873,34874,34875,34876,34877,34878,34879,34880,34881,34882,34883,34884,34885,34886,34887,34888,34889,34890,34891,34892,34893,34894,34895,34896,34897,34898,34899,34900,34901,34902,34903,34904,34905,34906,34907,34908,34909,34910,34911,34912,34913,34914,34915,34916,34917,34918,34919,34920,34921,34922,34923,34924,35028,35029,35030,35031,35032,35033,35034,35035,35036,35037,35038,35039,35040,35041,35042,35043,35044,35045,35046,35047,35048,35049,35050,35051,35052,35053,35054,35055,35056,35057,35058,35059,35060,35061,35062,35063,35064,35065,35066,35067,35068,35069,35070,35071,35072,35073,35074,35075,35076,35077,35078,35079,35080,35081,35082,35083,35084,35085,35086,35087,35088,35089,35090,35091,35092,35093,35094,35095,35096,35097,35098,35099,35100,35101,35102,35103,35104,35105,35106,35107,35108,35109,35110,35111,35112,35113,35114,35115,35116,35117,35118,35119,35120,35121,35122,35123,35124,35125,35126,35127,35128,35129,35130,35131,35132,35133,35134,53909,53910,54069,54070]);
