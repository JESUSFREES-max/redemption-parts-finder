RPF_REGISTER("g|355", [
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
{
partId: 'wiper-blades', make: 'Volvo', model: 'V90', y0: 2017, y1: 2024,
title: 'Front Wiper Blades — 2017–2024 Volvo V90 / V90 Cross Country (24″ driver / 20″ passenger)',
oemBrand: 'Volvo (OEM)', oemPart: '31349377 (front set; current number 32341610)',
rows: [
{ brand: 'Volvo (OEM)', part: '31349377 (Front set, 24in + 20in)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo (OEM)', part: '31349377 (Front set, 24in + 20in)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front pair only: <b>24 in driver side, 20 in passenger side</b>, 19 mm push-button arms. TRICO\'s own Exact Fit catalog data for the V90 gives exactly those two sizes against Volvo OE numbers <b>31349377 and 32341610</b> (the same set family carried on the XC90 entry). <b>Washer-jet warning:</b> many of these cars spray washer fluid from nozzles ON the wiper arms — check for spray-nozzle interference and buy blades made for this washer-arm design, not a universal blade that blocks the jets. <b>Held:</b> the rear blade is not in this entry — published sizes conflict (14 vs 15 in) with no primary source to settle it. No verified specific listing yet — grey rows.'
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
}
], [2072,2520,15388]);
RPF_REGISTER("g|638", [
{
partId: 'key-fob-battery', make: 'Subaru', model: 'WRX', y0: 2022, y1: 2024,
title: 'Key Fob Battery — 2022–2024 Subaru WRX (access fob CR2032 — transmitter differs, see inside)',
oemBrand: 'Subaru spec', oemPart: 'CR2032 (access key fob)',
rows: [
{ brand: 'Subaru spec', part: 'CR2032 (access key fob)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'CR2032 (access key fob)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which key does your WRX have?',
helpText: 'Push-button-start cars use the access key fob (CR2032). Keyed cars use a transmitter built into the key head — and its cell CHANGED between the 2022 and 2024 manuals (CR1620, then CR2025). A blanket "WRX fob = CR2032" is wrong for keyed cars.',
options: [
{ label: 'Access key fob (push-button start) — CR2032', useEntry: true },
{ label: 'Transmitter (key-head remote), 2022 — CR1620', oemBrand: 'Subaru spec', oemPart: 'CR1620 (transmitter, per 2022 manual)',
rows: [
{ brand: 'Subaru spec', part: 'CR1620 (transmitter)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'CR1620 (transmitter)', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 2022 WRX manual\'s "Replacing Battery of Transmitter" section states: <b>"Battery: Button battery CR1620 or equivalent."</b>' },
{ label: 'Transmitter (key-head remote), 2024 — CR2025', oemBrand: 'Subaru spec', oemPart: 'CR2025 (transmitter, per 2024 manual)',
rows: [
{ brand: 'Subaru spec', part: 'CR2025 (transmitter)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'CR2025 (transmitter)', price: '—', where: 'eBay', nolisting: true }
],
note: 'The 2024 WRX manual\'s transmitter section states <b>CR2025</b>, installed with the negative (−) side facing up. <b>2023 is unconfirmed:</b> the 2023 manual was not separately opened this pass, so the changeover year between CR1620 and CR2025 is not pinned — open your transmitter and read the old cell before ordering if your car is a 2023.' }
]
},
companion: 'The 2024 WRX manual\'s "Replacing Battery of Access Key Fob" section states: <b>"Battery: Button battery CR2032 or equivalent"</b> — that is the push-button-start fob only. Keyed cars take a different, smaller transmitter cell that changed mid-generation (see the options above). Match the cell to the key in your hand, not to a generic WRX chart. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Subaru', model: 'Crosstrek', y0: 2024, y1: 2025,
title: 'Key Fob Battery — 2024–2025 Subaru Crosstrek (GU — CR2032 Access Key Fob)',
oemBrand: 'Subaru spec', oemPart: 'CR2032 (access key fob)',
rows: [
{ brand: 'Subaru spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: 'From the 2024 Crosstrek owner\'s manual\'s \'Replacing Battery of Access Key Fob\' section (p.497): <b>Battery: Button battery CR2032 or equivalent</b>, inserted with the positive (+) side facing upward. Every US GU trim uses the push-button-start access key, so CR2032 is the cell this car takes. The manual also carries a separate transmitter-battery procedure (p.498) for the remote keyless entry transmitter — match the code printed on the old cell before buying if your key is not the access fob; the cells are not interchangeable. No verified specific listing yet — grey rows.'
}
], [3932,6932]);
RPF_REGISTER("g|828", [
{
partId: 'key-fob-battery', make: 'Hyundai', model: 'Palisade', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Hyundai Palisade (CR2450)',
oemBrand: 'Battery spec', oemPart: 'CR2450 (3V lithium coin cell)',
rows: [
{ brand: 'Battery spec', part: 'CR2450', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Battery spec', part: 'CR2450', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the smart-key section of BOTH 2026 US manuals states <b>Battery type: CR2450</b>. <b>Trap:</b> this is a CHANGE from the 2020–2025 Palisade, whose fob takes a CR2032 (see that entry) — the CR2032 is thinner and does NOT substitute for the CR2450 the 2026 key is built around. One cell per key. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Ford', model: 'Expedition', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Ford Expedition (Intelligent Access Key — CR2450, 3 V)',
oemBrand: 'Ford spec', oemPart: 'CR2450 (3 V lithium coin cell)',
rows: [
{ brand: 'Ford spec', part: 'CR2450 coin battery', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'CR2450 coin battery', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The push-button-start <b>Intelligent Access key</b> takes <b>one coin-type 3 V lithium CR2450</b>, + facing upward, and replacing it does not erase the programmed key — the figure the Expedition manual family prints through 2025 (live 2018-2025 entry), carried forward at 2026 scope with that basis stated plainly; the 2026 book\'s keys section was not page-read this run. <b>Trap:</b> CR2032 is for Ford\'s Integrated Keyhead Transmitter, a different remote — generic Ford key-battery advice will sell you the thinner, wrong cell. Grey rows.'
}
], [6276,15309]);
RPF_REGISTER("g|843", [
{
partId: 'transmission-filter', make: 'Chevrolet', model: 'Colorado', engine: '2.7L Turbo', y0: 2025, y1: 2025,
title: 'Transmission Filter — 2025 Chevrolet Colorado (2.7L TurboMax, 8-Speed Automatic — ACDelco TF922 / GM 24295812; Pan Gasket GM 24260071)',
oemBrand: 'ACDelco', oemPart: 'TF922 (GM 24295812); pan gasket GM 24260071',
rows: [
{ brand: 'ACDelco', part: 'TF922 (GM 24295812)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'TF922 (GM 24295812)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Pan-drop service filter for the 8-speed automatic. The 2025 manual\'s severe-service schedule calls for the <b>automatic transmission fluid AND filter at 45,000 mi</b>, filled with DEXRON-HP only (see the transmission-fluid entry). Service data for this truck\'s Gen-2 8L80 names the filter as <b>ACDelco TF922 / GM 24295812</b> with pan gasket <b>GM 24260071</b>, and GM\'s own bulletin N252517790 confirms the 2025–2026 Colorado runs the 8L80/8L90 family. <b>Conflict, disclosed:</b> Chevrolet Pressroom\'s 2025 spec sheet prints the transmission as "8L90" while GM bulletin/service data call the Colorado unit the 8L80 — the TF922/24295812 filter crosses both 8-speeds, but <b>confirm your transmission RPO and match the old filter\'s shape before ordering</b>. There is no dipstick — the level is set by the temperature/check-plug procedure. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-filter', make: 'Chevrolet', model: 'Colorado', engine: '2.7L Turbo', y0: 2026, y1: 2026,
title: 'Transmission Filter — 2026 Chevrolet Colorado (8-Speed Automatic — ACDelco TF922 / GM 24295812 Carried, GM Bulletin Spans 2025-2026; Pan Gasket GM 24260071)',
oemBrand: 'ACDelco', oemPart: 'TF922 (GM 24295812); pan gasket GM 24260071',
rows: [
{ brand: 'ACDelco', part: 'TF922 (GM 24295812); pan gasket GM 24260071', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'TF922 (GM 24295812); pan gasket GM 24260071', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Carried, basis stated plainly:</b> <b>ACDelco TF922 / GM 24295812</b> with pan gasket <b>GM 24260071</b>, carried from this catalog\'s 2025 Colorado entry and labelled carried for 2026. The carry basis is stronger than a model-year guess: GM bulletin <b>N252517790 expressly covers the 2025-2026 Colorado</b> and confirms this truck runs the 8L80/8L90 family the TF922 service data names, and the genuine <b>2026 manual\'s Severe Service schedule itself calls for automatic transmission fluid AND filter at 45,000 mi</b> (verified first-hand this run), filled with DEXRON-HP only. No 2026-dated catalog line printing the filter number was read, so the number stays labelled carried — <b>confirm your transmission RPO and match the old filter\'s shape before ordering</b>. There is no dipstick. Grey rows.'
},
{
partId: 'transmission-filter', make: 'GMC', model: 'Canyon', engine: '2.7L Turbo', y0: 2026, y1: 2026,
title: 'Transmission Filter — 2026 GMC Canyon (8-Speed Automatic — ACDelco TF922 / GM 24295812 CARRIED, GM Bulletin Spans 2025-2026; Pan Gasket GM 24260071)',
oemBrand: 'ACDelco', oemPart: 'TF922 (GM 24295812); pan gasket GM 24260071',
rows: [
{ brand: 'ACDelco', part: 'TF922 (GM 24295812); pan gasket GM 24260071', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'TF922 (GM 24295812); pan gasket GM 24260071', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Carried, basis stated plainly:</b> <b>ACDelco TF922 / GM 24295812</b> with pan gasket <b>GM 24260071</b>, carried from this catalog\'s verified Colorado/Canyon 8-speed service record and labelled carried for the 2026 Canyon. The carry basis: GM bulletin <b>N252517790 expressly covers the 2025-2026 Colorado/Canyon family</b> and confirms this truck runs the 8L80 family the TF922 service data names, and the genuine <b>2026 Canyon manual\'s Severe Service schedule itself calls for automatic transmission fluid AND filter at 45,000 mi</b> (verified first-hand this run), filled with DEXRON-HP only. No 2026-dated Canyon catalog line printing the filter number was read, so the number stays labelled carried — <b>confirm your transmission RPO and match the old filter\'s shape before ordering</b>. There is no dipstick. Grey rows.'
}
], [6548,19042,20301]);
RPF_REGISTER("g|1070", [
{
partId: 'transfer-case-fluid', make: 'Ram', model: '2500', motor: 'Diesel', engine: '6.7L Diesel', y0: 2025, y1: 2025,
title: 'Transfer Case Fluid — 2025 Ram 2500 6.7L Cummins (Mopar BW44-44 Fluid)',
oemBrand: 'Mopar spec', oemPart: 'Mopar BW44-44 Transfer Case Fluid — capacity HELD',
rows: [
{ brand: 'Mopar spec', part: 'Mopar BW44-44 transfer case fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar spec', part: 'Mopar BW44-44 transfer case fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.387 diesel wording is narrower: <b>Mopar BW44-44 Transfer Case Fluid</b> — 44-45 is not named in diesel table, so gas/diesel case interchange <b>NEEDS CONFIRMATION</b>. P.340 level to bottom of filler hole; plan p.320 inspect/change lines for 4x4 (column interval not invented). Capacity HELD. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Ram', model: '2500', engine: '6.7L Diesel', y0: 2026, y1: 2026,
title: 'Transfer Case Fluid — 2026 Ram 2500 6.7L Cummins (Mopar BW44-44 Transfer Case Fluid, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'Mopar spec', oemPart: 'Mopar BW44-44 Transfer Case Fluid — capacity HELD',
rows: [
{ brand: 'Mopar spec', part: 'Mopar BW44-44 Transfer Case Fluid — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar spec', part: 'Mopar BW44-44 Transfer Case Fluid — capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026 in the 2026 manual\'s diesel chassis table</b> (p.353): <b>Mopar BW44-44 Transfer Case Fluid</b>. The diesel Maintenance Plan (pp.292-293) carries inspect and change lines, with change required for police, taxi, fleet or frequent trailer towing. Note the diesel book line names BW44-44 only — do not substitute the gas table\'s 44-44/44-45 lubricant wording across engines. Capacity HELD. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Ram', model: '3500', engine: '6.7L Diesel', y0: 2026, y1: 2026,
title: 'Transfer Case Fluid — 2026 Ram 3500 6.7L Cummins (Mopar BW44-44 Transfer Case Fluid, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'Mopar spec', oemPart: 'Mopar BW44-44 Transfer Case Fluid — capacity HELD',
rows: [
{ brand: 'Mopar spec', part: 'Mopar BW44-44 Transfer Case Fluid — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar spec', part: 'Mopar BW44-44 Transfer Case Fluid — capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026 in the 2026 manual\'s diesel chassis table</b> (p.353): <b>Mopar BW44-44 Transfer Case Fluid</b>. The diesel Maintenance Plan (pp.292-293) carries inspect and change lines, with change required for police, taxi, fleet or frequent trailer towing. Note the diesel book line names BW44-44 only — do not substitute the gas table\'s 44-44/44-45 lubricant wording across engines. Capacity HELD. Grey rows.'
}
], [11946,19536,19578]);
RPF_REGISTER("g|1458", [
{
partId: 'engine-oil', make: 'BMW', model: 'X7', engine: '4.4L V8 (S68)', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 BMW X7 M60i (BMW Longlife-01 FE ONLY — Longlife-22 FE++ NOT Suitable for the 60i, Capacity HELD)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-01 FE — Longlife-22 FE++ expressly NOT suitable for the 60i gasoline engine, capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'Longlife-01 FE motor oil (grade per engine-compartment sign)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Longlife-01 FE motor oil (grade per engine-compartment sign)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.385, read first-hand this run (mirror — see batch header): the book\'s top-up list is Longlife-01 FE and Longlife-22 FE++, and it states in the same section <b>the BMW Longlife-22 FE++ oil specification is not suitable for the 60i gasoline engine</b> — so for the M60i the book-supported fill is <b>Longlife-01 FE</b>, full stop. The XB7 is not the 60i in the book\'s wording and its oil is ordered by VIN through ALPINA/BMW channels; no XB7 oil spec is asserted here. As on the six-cylinder car, the 2025 book prints no viscosity list (grade on the engine-compartment sign) and no capacity — fill by the electronic measurement. <b>Trap:</b> a 0W-12 LL-22 FE++ oil bought for a 40i must never go into the M60i on the strength of the shared book page. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: 'X6', engine: '4.4L V8 (S68)', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 BMW X6 M60i (BMW Longlife-01 FE ONLY — Longlife-22 FE++ NOT Suitable for the 60i, Capacity HELD)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-01 FE — Longlife-22 FE++ expressly NOT suitable for the 60i gasoline engine, capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'Longlife-01 FE motor oil (grade per engine-compartment sign)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Longlife-01 FE motor oil (grade per engine-compartment sign)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner\'s Manual, printed p.369, read first-hand this run (mirror — see batch header): the book\'s top-up list is Longlife-01 FE and Longlife-22 FE++, and it states in the same section <b>the BMW Longlife-22 FE++ oil specification is not suitable for the 60i gasoline engine</b> — so for the M60i the book-supported fill is <b>Longlife-01 FE</b>, full stop. As on the six-cylinder car, the 2025 book prints no viscosity list (grade on the engine-compartment sign) and no capacity — fill by the electronic measurement. <b>Trap:</b> a 0W-12 LL-22 FE++ oil bought for a 40i must never go into the M60i on the strength of the shared book page. Grey rows.'
},
{
partId: 'engine-oil', make: 'BMW', model: '7 Series', engine: '4.4L V8 (S68)', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 BMW 760i xDrive (BMW Longlife-01 FE ONLY — Longlife-22 FE++ NOT Suitable for the 60i, Capacity HELD)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-01 FE — Longlife-22 FE++ expressly NOT suitable for the 60i gasoline engine, capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'Longlife-01 FE motor oil (grade per engine-compartment sign)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Longlife-01 FE motor oil (grade per engine-compartment sign)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 Owner\'s Manual, printed pp.368-369, read first-hand this run (mirror — see batch header): the book\'s top-up list is Longlife-01 FE and Longlife-22 FE++, and it states in the same section <b>the BMW Longlife-22 FE++ oil specification is not suitable for the 60i gasoline engine</b> — the 760i is that 60i car, so for this car the book-supported fill is <b>Longlife-01 FE</b>, full stop. If no suitable oil is available, up to 1 US quart of API SL / SM / SN may be added. As on the six-cylinder cars, the 2025 book prints no viscosity list (grade on the engine-compartment sign) and no capacity — fill by the electronic measurement. <b>Trap:</b> a 0W-12 LL-22 FE++ oil bought for a 740i must never go into the 760i on the strength of the shared book page. Grey rows.'
}
], [15478,15699,16576]);
RPF_REGISTER("g|1545", [
{
partId: 'complete-transmission', make: 'Ford', model: 'Explorer', y0: 2026, y1: 2026,
title: 'Transmission — 2026 Ford Explorer (10-Speed Automatic, MERCON ULV — Assembly Number HELD)',
oemBrand: 'Ford spec', oemPart: '10-speed automatic transmission assembly (each, by VIN) — number HELD',
rows: [
{ brand: 'Ford spec', part: '10-speed automatic transmission assembly (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: '10-speed automatic transmission assembly (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Verified:</b> every 2026 retail Explorer uses a <b>10-speed automatic</b> (Ford.com and order-guide data read this run) taking MERCON ULV (own entry), with the scheduled fluid change at 150,000 mi. <b>Held honestly:</b> no assembly number, ratio set or verified dry-fill capacity for the 2026 unit was read on a Ford primary page this run — secondary sources name the unit \'10R60\' with a 12.9 qt total fill, but that is NOT headlined until a Ford page confirms it. Assembly, converter and calibration are by VIN; 2.3L/3.0L and RWD/4WD interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'complete-transmission', make: 'Toyota', model: 'Tundra', engine: '3.4L Twin-Turbo V6', motor: 'Gas', y0: 2026, y1: 2026,
title: 'Transmission — 2026 Toyota Tundra i-FORCE (10-Speed Automatic ECT-i — Assembly Number HELD)',
oemBrand: 'Toyota', oemPart: '10-speed automatic transmission assembly (each, by VIN) — number HELD',
rows: [
{ brand: 'Toyota', part: '10-speed automatic transmission assembly (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota', part: '10-speed automatic transmission assembly (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Verified:</b> every 2026 Tundra teams its engine with a <b>10-speed Electronically Controlled Automatic Transmission with intelligence (ECT-i)</b>, sequential shift mode and TOW/HAUL modes (Toyota USA Newsroom, July 22, 2025). <b>Held honestly:</b> no assembly number or ratio set for the 2026 unit was read on a Toyota primary page this run, so none is printed. Assembly, converter and calibration are by VIN. Grey rows.'
}
], [17294,17582]);
RPF_REGISTER("g|1576", [
{
partId: 'spark-plugs', make: 'Honda', model: 'Odyssey', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Honda Odyssey (3.5L V6 — NGK DILZKR7B11G, Set of 6, Verified for 2026 in the Owner Manual)',
oemBrand: 'Honda (OEM)', oemPart: 'NGK DILZKR7B11G (Honda 12290-R9P-A01) — set of 6',
rows: [
{ brand: 'Honda (OEM)', part: 'NGK DILZKR7B11G (Honda 12290-R9P-A01) — set of 6', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'NGK DILZKR7B11G (Honda 12290-R9P-A01) — set of 6', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Verified for 2026</b>: the 2026 Owner\'s Manual specifications (read first-hand this run) name the specified plug as <b>NGK DILZKR7B11G</b>, with no gap printed in the manual (the live 2018-2022 entry records the factory gap as 0.044 in from the earlier book). The Honda-box number <b>12290-R9P-A01</b> (the same NGK Laser Iridium plug, NGK 95350, in a Honda box) is <b>carried</b> from this catalog\'s live 2018-2022 Odyssey entry and labelled carried for 2026. Job quantity is a <b>set of 6</b>. Replacement is Maintenance Minder sub item 4. Counterfeit caution applies to iridium plugs — buy traceable. No verified specific listing in this entry — grey rows.'
},
{
partId: 'spark-plugs', make: 'Honda', model: 'Ridgeline', engine: '3.5L V6', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Honda Ridgeline (3.5L V6, NGK DILZKR7B11G, Set of 6, Plug Type Verified for 2026)',
oemBrand: 'Honda', oemPart: 'NGK DILZKR7B11G (Honda 12290-R9P-A01) — set of 6',
rows: [
{ brand: 'Honda', part: 'NGK DILZKR7B11G (Honda 12290-R9P-A01) — set of 6', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'NGK DILZKR7B11G (Honda 12290-R9P-A01) — set of 6', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 6. The plug TYPE is <b>verified for 2026</b>: <b>NGK DILZKR7B11G</b> is printed for the 2026 Ridgeline in Honda dealer service material reproducing the 2026 Owner\'s Manual (read first-hand this run). The Honda-box number <b>12290-R9P-A01</b> and the factory gap <b>0.044 in</b> are <b>carried</b> from this catalog\'s live 2017-2025 Ridgeline entries (DENSO cross-reference / owner\'s manuals there) and labelled carried for 2026. Maintenance Minder sub item 4, with the timing belt. <b>Trap:</b> 12290-R70-A01 / NGK ILZKR7B11 (7751) is the 2006-2014 first-generation plug — it does not fit. Counterfeit caution on iridium plugs — buy traceable. Grey rows.'
}
], [18458,18537]);
RPF_REGISTER("g|1736", [
{
partId: 'rear-brake-rotors', make: 'Infiniti', model: 'QX80', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Infiniti QX80 — HELD (No Number Verified for 2026)',
oemBrand: 'Infiniti Genuine Parts', oemPart: 'Rear brake rotor (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'Infiniti Genuine Parts', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti Genuine Parts', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no rear rotor number or specification naming the 2026 QX80 was verified in a primary source this run. Rotors are serviced in <b>axle pairs</b>; measure the rotor removed and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Hyundai', model: 'Ioniq 5', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Hyundai Ioniq 5 (Verified on Hyundai USA)',
oemBrand: 'Hyundai spec', oemPart: 'Rear brake rotor (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Hyundai USA 2026 IONIQ 5 Specifications page (hyundaiusa.com compare-specs, read first-hand this run): <b>4-wheel disc brakes standard, plus an Electronic Parking Brake (EPB)</b> — rear rotors carry the EPB function, so rear service follows the EPB service procedure, never forced pistons. Rotor numbers and dimensions HELD by VIN; do not borrow EV6 or Ioniq 6 rear rotors on E-GMP similarity. Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Subaru', model: 'Solterra', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Extension — 2026 Subaru Solterra Electric AWD (Number HELD — No Subaru Catalog Line Verified)',
oemBrand: 'Subaru spec', oemPart: 'Rear brake rotor (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'Subaru spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no rear rotor number or dimension for the 2026 car was verified this run. On an EV the rear rotors corrode from disuse as often as they wear — inspect before condemning. Job label <b>pair</b> where both sides are replaced.'
},
{
partId: 'rear-brake-rotors', make: 'Cadillac', model: 'Optiq', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Cadillac Optiq (17 in / 432 mm — Verified on Cadillac Pressroom; Number HELD)',
oemBrand: 'GM spec', oemPart: 'Rear brake rotor (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Rear brake rotor (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear brake rotor (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Cadillac Pressroom 2026 OPTIQ Specifications (read first-hand this run): <b>brake rotor size 17 in (432 mm) front / 17 in rear</b> — the rear rotors are the same headline diameter as the fronts on this car, which is exactly why a generic \'smaller rear rotor\' crossover listing must never be trusted for it. The 2026 Owner Manual (p.284) brake inspection covers rear rotors with the rest of the system (surface condition, uneven wear, resurface or replace as needed). Rotor number, minimum thickness and hat/vent splits HELD by VIN. Grey rows.'
},
{
partId: 'rear-brake-rotors', make: 'Chrysler', model: 'Pacifica', motor: 'Gas', engine: '3.6L V6', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Chrysler Pacifica 3.6L V6 Gas (Number HELD — No Primary Source Verified)',
oemBrand: 'Mopar spec', oemPart: 'Rear brake rotor (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'Mopar spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Chrysler/Mopar catalog line pinning a rear rotor number or diameter to the 2026 Pacifica was verified this run. Rear rotors live with the electric parking brake — budget the EPB service procedure, and measure the rotor coming off (diameter/thickness) or confirm by VIN. Do not borrow Grand Caravan or Town & Country rear brake hardware: different vans, different brakes. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Toyota', model: 'bZ4X', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Toyota bZ4X (Number HELD)',
oemBrand: 'Toyota spec', oemPart: 'Rear brake rotor (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'Toyota spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Toyota primary source read this run prints a rear rotor number or diameter for the 2026 car. Regenerative braking does much of the rear braking work on this EV, so rear rotors corrode as often as they wear — inspect before selling. Numbers HELD by VIN; do not borrow Solterra or earlier-bZ4X rear rotors on platform similarity. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Chevrolet', model: 'Equinox EV', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Chevrolet Equinox EV',
oemBrand: 'GM spec', oemPart: 'Rear brake rotor (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no GM primary source read this run prints a rear rotor number or diameter for the 2026 car. Chevrolet Canada verifies <b>4-wheel disc brakes with DuraLife rotors</b> for 2026 — this EV is a four-wheel-disc car, not a rear-drum car. Regenerative braking does much of the rear braking work, so rear rotors corrode as often as they wear — inspect before selling. Numbers HELD by VIN; do not borrow gas-Equinox or Blazer EV rear rotors. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Ford', model: 'Mustang Mach-E', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Ford Mustang Mach-E (Number HELD)',
oemBrand: 'Ford spec', oemPart: 'Rear brake rotor (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'Ford spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Ford primary source read this run prints a rear rotor number or diameter for the 2026 car. Regenerative braking does much of the rear braking work on this EV, so rear rotors corrode as often as they wear — inspect before selling. Numbers HELD by VIN; do not borrow an earlier-year Mach-E rotor on name similarity. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Genesis', model: 'Electrified GV70', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Genesis Electrified GV70 (Number HELD)',
oemBrand: 'Genesis spec', oemPart: 'Rear brake rotor (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'Genesis spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Genesis primary source read this run prints a rear rotor number or diameter for the 2026 car. Dimensions are service data, HELD by VIN — a gas-GV70 or pre-facelift rotor is never borrowed on platform similarity. Job label <b>pair</b> where both sides are replaced. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Volkswagen', model: 'Golf GTI', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Volkswagen Golf GTI (12.2-in. / 310 mm Vented Verified; Number HELD)',
oemBrand: 'Volkswagen spec', oemPart: 'Rear brake rotor (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'Volkswagen spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volkswagen spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Volkswagen of America 2026 Golf GTI Press Kit (VW Newsroom, media.vw.com, read first-hand this run): rear brakes are <b>12.2-inch (310 mm) vented discs</b> on the 2026 GTI — diameter verified, part number HELD. Measure the disc on the actual car and confirm by VIN before ordering; rotors are replaced in <b>pairs</b>. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Ford', model: 'Transit', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 Ford Transit (12.1 in Outer / 7.9 in Inner Verified; Number HELD)',
oemBrand: 'Ford spec', oemPart: 'Rear brake rotor (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'Ford spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford spec', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Ford 2026 Technical Specifications: rear brakes are <b>power anti-lock discs with 12.1 in outer / 7.9 in inner rotors</b> and an integrated-caliper parking brake — dimensions verified, part number HELD. The parking-brake split by GVWR (see the rear pads entry) changes rear hardware, so measure the disc on the actual van and confirm by VIN and SRW/DRW before ordering; rotors are replaced in <b>pairs</b>. Grey rows, hunts owed.'
},
{
partId: 'rear-brake-rotors', make: 'Toyota', model: 'bZ4X', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Rear Brake Rotors — 2025 Toyota bZ4X (Electric — Number HELD)',
oemBrand: 'Toyota', oemPart: 'Rear brake rotor (each / pair, by VIN) — number HELD',
rows: [
{ brand: 'Toyota', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota', part: 'Rear brake rotor (each / pair, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no rear brake rotor part number, diameter or minimum-thickness figure naming the 2025 bZ4X was verified in a primary Toyota source read first-hand this run, so none is printed. <b>Context:</b> regenerative braking does much of the rear braking work on this EV, so rear rotors corrode as often as they wear — inspect before selling — and the rear axle carries the electric parking brake (the live 2023-2026 rear-brake-pads entry records the service-mode rule before the rear pistons are pushed back). <b>Carried, labelled:</b> the live 2026 bZ4X layer holds this same part HELD on this same basis; carried as corroboration only, never as a 2025 source — a 2026 or Subaru Solterra rear rotor is <b>NEEDS CONFIRMATION</b> for this car, never assumed. Confirm by VIN. Grey rows are placeholders only.'
}
], [20977,22054,22105,22138,22180,22217,22417,22503,22543,22685,22725,25731]);
RPF_REGISTER("g|1748", [
{
partId: 'oil-filter', make: 'Lexus', model: 'ES', engine: 'ES 350h Hybrid', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Lexus ES 350h — Number HELD',
oemBrand: 'Lexus spec', oemPart: 'Oil filter (each, by VIN) — number HELD for 2026',
rows: [
{ brand: 'Lexus spec', part: 'Oil filter (each, by VIN) — number HELD for 2026', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: 'Oil filter (each, by VIN) — number HELD for 2026', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The 2026 ES 350h Owner Manual prints the oil grade and capacity but <b>no oil filter part number</b>, and no Lexus parts catalog number for the new-generation car was verified this run — the filter number is <b>HELD for 2026</b>. The cartridge number carried on the 2019-2025 ES entries belongs to the previous generation book and is <b>not extended</b> to the sixth-generation hybrid, whose transaxle and intake hardware are new. Order by VIN and match the filter coming off the car. Grey rows.'
},
{
partId: 'oil-filter', make: 'Lexus', model: 'UX 300h', motor: 'Hybrid', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Lexus UX 300h — Number HELD (Held In The Live 2025 Layer Too; No 2026 Primary Source Prints One)',
oemBrand: 'Lexus spec', oemPart: 'Oil filter (each, by VIN) — number HELD for 2026',
rows: [
{ brand: 'Lexus spec', part: 'Oil filter (each, by VIN) — number HELD for 2026', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: 'Oil filter (each, by VIN) — number HELD for 2026', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026, exactly as the live layer held it for 2025: the 2025 UX 300h Owner Manual pages read print <b>no oil filter part number</b>, and no 2026 Lexus primary source read this run prints one either — HELD by VIN for 2026. The Toyota cartridge/spin-on numbers carried in this catalog for the sibling NX 350h and RX 350h hybrids are <b>not extended to the UX 300h</b> here, however likely they look — the M20A-FXS installation has not been verified against a primary catalog. Confirm by VIN before ordering. Grey rows.'
}
], [21742,23747]);
RPF_REGISTER("g|2001", [
{
partId: 'rear-axle-fluid', make: 'Lexus', model: 'RX 450h', y0: 2011, y1: 2011,
title: 'Rear Axle Fluid - 2011 Lexus RX 450h 3.5L V6 2GR-FXE Hybrid (HELD)',
oemBrand: 'Lexus', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Lexus', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the rear drive on the AWD car is the rear electric motor transaxle (MGR), not a conventional rear axle - its fluid is covered in the rear transaxle fluid entry already in this catalog; no separate rear-axle fluid specification is printed here, so a rear fluid service is ordered from that entry, never from a generic gear-oil listing. Held honestly: no number for this part was verified in a primary Lexus/Toyota source read in this build (the 2026-12-18 whole-car research for batches 1404-1407: Lexus USA Newsroom 2011 RX 450h release via pressroom.lexus.com, the Lexus 2011 RX brochure specifications, the RX 450h owner\'s-manual specification pages, and Lexus dealer catalog searches via parts.lexus.com, which returned no number tied to this car for this part type). Numbers circulating in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Subaru', model: 'Forester', y0: 2017, y1: 2017,
title: 'Rear Axle Fluid - 2017 Subaru Forester 2.5L FB25 (HELD)',
oemBrand: 'Subaru', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Subaru', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this tree listing maps to the same rear differential gear-oil service covered by the rear-differential-fluid entry below; no separate number or figure is printed here, so the same fill is not double-bought under two names. Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-18 whole-car research for batches 1413-1427: the 2017 Forester Owner\'s Manual A8220BE-A specification pages and the Subaru 2017 Forester media specifications, and Subaru dealer catalog searches via parts.subaru.com, which returned no number tied to this car for this part type). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Subaru', model: 'Forester', y0: 2015, y1: 2015,
title: 'Rear Axle Fluid - 2015 Subaru Forester 2.5L FB25 (HELD)',
oemBrand: 'Subaru', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Subaru', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this overlaps the rear differential fluid entry in batch 1442 on this car; no separate spec is printed here, so the same fluid is not double-bought under two names. Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-18 whole-car research for batches 1438-1442, and Subaru dealer catalog searches via parts.subaru.com, which returned no number tied to this car for this part type). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Kia', model: 'Sorento', y0: 2018, y1: 2018,
title: 'Rear Axle Fluid - 2018 Kia Sorento 2.4L GDI (HELD)',
oemBrand: 'Kia', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Kia', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a rear axle fluid applies only if this car is the AWD version; its drive configuration was not verified in this build, so no fluid spec is printed - confirm AWD hardware on the car first. Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-18 whole-car research for batches 1501-1505). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Kia', model: 'Sorento', y0: 2020, y1: 2020,
title: 'Rear Axle Fluid - 2020 Kia Sorento 3.3L V6 (HELD)',
oemBrand: 'Kia', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Kia', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this duplicate-view part type is counted separately in the coverage tree; on AWD cars the rear axle takes the rear differential fluid - see the rear-differential-fluid entry for this car; its spec was not verified in this build. Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-19 whole-car research for batches 1529-1533). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Lexus', model: 'TX 350', engine: '2.4L Turbo', y0: 2024, y1: 2026,
title: 'Rear Axle Fluid - 2024-2026 Lexus TX 350 2.4L Turbo (T24A-FTS) (HELD)',
oemBrand: 'Lexus', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Lexus', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a rear axle fluid product was not verified in this build - the fluid type and capacity are read from the owner manual for this car before buying; cross-referred with the rear differential fluid entry, not double-bought. Held honestly: no number for this part was verified in a primary Lexus/Toyota source read in this build (the 2026-12-19 whole-car research for batches 1594-1598, TX 350 cooling/transmission/suspension). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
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
partId: 'rear-axle-fluid', make: 'Audi', model: 'A4', y0: 2009, y1: 2016,
title: 'Rear Axle Fluid - 2009-2016 Audi A4 (2.0T) (HELD)',
oemBrand: 'Genuine VW/Audi', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Genuine VW/Audi', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> DUPLICATE VIEW caution: rear-axle lubrication on this car is the quattro rear differential, covered in the rear-differential-fluid entries - order/spec once, from those entries. Held honestly: no number for this part was verified in a primary VW/Audi source read in this build (the 2026-12-21 whole-car research for batches 1691-1695). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Ford', model: 'F-150', y0: 2021, y1: 2024,
title: 'Rear Axle Fluid - 2021-2024 Ford F-150 (HELD)',
oemBrand: 'Ford (OEM)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Ford (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> GENERAL VIEW: rear axle fluid for this truck is covered in the rear-differential-fluid and rear-differential-fluid-lsd entries by axle type - order from those entries. This general view exists so the fluid is findable under either tree name; the axle actually fitted (size, ratio and locker type) is the referee for grade, capacity and friction-modifier needs. (engines differ - 3.3L V6, 2.7L / 3.5L EcoBoost V6, 5.0L V8, 3.5L PowerBoost hybrid, Raptor and Lightning forms - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary Ford source read in this build (the 2026-12-22 whole-car research for batches 1784-1788). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Chevrolet', model: 'Silverado 1500', y0: 2019, y1: 2024,
title: 'Rear Axle Fluid - 2019-2024 Chevrolet Silverado 1500 (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> rear axle (differential) fluid IS used on every form in this range (specification follows the axle and locker form fitted - the automatic locking differential forms take their own specified fluid); no specification was verified in this build, so none is printed - the axle fitted to the actual truck is the referee. (engines differ - 2.7L Turbo L3B, 4.3L V6 LV3, 5.3L V8 L82/L84, 6.2L V8 L87, 3.0L Duramax diesel LM2/LZ0 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-22 whole-car research for batches 1792-1796). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Ram', model: '1500', y0: 2019, y1: 2024,
title: 'Rear Axle Fluid - 2019-2024 Ram 1500 (HELD)',
oemBrand: 'Mopar (OEM)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Mopar (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> GENERAL VIEW: rear axle fluid is also covered in the rear-differential-fluid entries. This view exists so the fluid is findable under either tree name; no figure is printed as settled here. (engines differ - 3.6L V6 Pentastar eTorque, 5.7L V8 HEMI / eTorque, 6.2L supercharged V8 TRX 2021-2024, 3.0L EcoDiesel V6 2020-2023 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary Mopar source read in this build (the 2026-12-22 whole-car research for batches 1820-1824). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'GMC', model: 'Sierra 1500', y0: 2019, y1: 2024,
title: 'Rear Axle Fluid - 2019-2024 GMC Sierra 1500 (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> GENERAL VIEW: rear axle fluid for this truck rides with the rear-differential-fluid entry - order from that entry. This general view exists so the fluid is findable under either tree name. (engines differ - 2.7L Turbo L3B, 4.3L V6 LV3, 5.3L V8 L82/L84, 6.2L V8 L87, 3.0L Duramax diesel LM2/LZ0 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-22 whole-car research for batches 1838-1842). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Nissan', model: 'Rogue', y0: 2021, y1: 2025,
title: 'Rear Axle Fluid - 2021-2025 Nissan Rogue (HELD)',
oemBrand: 'Nissan (OEM)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Nissan (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> rear axle (differential) fluid serves the rear differential on AWD forms in this range and is the same service as the differential-fluid entry (FWD forms have no rear axle); no fluid specification was verified in a primary Nissan source read in this build, so none is printed - fluid type and capacity are confirmed by VIN / the owner manual for the actual vehicle before any fill. (engines differ - 2.5L PR25DD for 2021, and 1.5L VC-Turbo KR15DDT for 2022-2025 in the US range catalogued here; AWD/FWD and trim differ - the engine and driveline fitted to the actual vehicle are the referee) Held honestly: no number for this part was verified in a primary Nissan source read in this build (the 2026-12-22 whole-car research for batches 1861-1863). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Toyota', model: 'Tacoma', y0: 2016, y1: 2023,
title: 'Rear Axle Fluid - 2016-2023 Toyota Tacoma (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> rear axle (rear differential) fluid IS used on every form in this range; no fluid specification was verified in this build, so none is printed - the grade and capacity are taken from the owner manual for the actual vehicle, and this is the same sump as the rear differential entry, never double-filled under two names. (engines differ - 2.7L 2TR-FE four-cylinder and 3.5L 2GR-FKS V6 in the US range catalogued here; both are chain-driven and naturally aspirated; 2WD/4WD and trim differ - the engine fitted to the actual vehicle is the referee) Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-23 whole-car research for batches 1884-1887). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Ford', model: 'F-150', y0: 2015, y1: 2020,
title: 'Rear Axle Fluid - 2015-2020 Ford F-150 (HELD)',
oemBrand: 'Ford (OEM)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Ford (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this is a specification entry, not a single buyable part: every form in this range carries a live rear axle with its own fluid specification, and the grade follows the axle fitted; no Ford specification line was verified first-hand in this build, so no grade or capacity figure is printed as settled - the owner manual and axle tag on the actual vehicle are the referees. (engines differ - 3.5L V6 2015-2017 / 3.3L V6 2018-2020, 2.7L EcoBoost V6, 3.5L EcoBoost V6, 5.0L V8 and 3.0L Power Stroke diesel V6 2018-2020 in the US range catalogued here; turbocharged forms are the EcoBoost and diesel engines only; no hybrid form exists in this range - the hybrid PowerBoost arrives for 2021; 2WD/4WD and trim differ - the engine fitted to the actual vehicle is the referee) Held honestly: no number for this part was verified in a primary Ford source read in this build (the 2026-12-23 whole-car research for batches 1904-1907). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Honda', model: 'CR-V', y0: 2017, y1: 2022,
title: 'Rear Axle Fluid - 2017-2022 Honda CR-V (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the rear axle on AWD forms is the rear differential, serviced with Honda\'s specified rear differential fluid; FWD cars have no driven rear axle and no fluid to service. The exact fluid call is confirmed against the driveline fitted before ordering. (engines differ - 2.4L naturally aspirated I4 on the 2017-2019 LX, 1.5L turbocharged I4 on most 2017-2022 forms, and the 2.0L two-motor hybrid on 2020-2022 Hybrid forms in the US range catalogued here; FWD and AWD differ - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-23 continuation research for batches 1938-1942). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Chevrolet', model: 'Silverado 1500', y0: 1999, y1: 2006,
title: 'Rear Axle Fluid — 1999–2006 Chevrolet Silverado 1500',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2086-2089). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this is the same service point as the rear-differential-fluid entry (the rear axle IS the rear differential housing); the entries are kept together so no one buys the same fluid twice - spec and locker notes are on the differential entry. (1999-2006 Chevrolet Silverado 1500, GMT800 generation, 4.3L V6 / 4.8L / 5.3L / 6.0L gasoline V8, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Rear Axle Fluid — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2098-2101). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this is the same service point as the rear-differential-fluid entry (the rear axle IS the rear differential housing); the entries are kept together so no one buys the same fluid twice - spec and locker notes are on the differential entry. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Rear Axle Fluid — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2118-2121). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear axle fluid splits by axle form (single vs dually housings and locker vs open); the glovebox axle code is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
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
partId: 'rear-axle-fluid', make: 'Toyota', model: 'Highlander', y0: 2020, y1: 2024,
title: 'Rear Axle Fluid — 2020–2024 Toyota Highlander',
oemBrand: 'Toyota (OEM reference)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Toyota (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Toyota source read in this build (2026-12-26 Highlander research, batches 2212-2216). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year and engine in this range - 2020-2022 V6, 2023-2024 turbo, and Hybrid take different parts for many types, and the vehicle fitted is the referee, proven before ordering. (2020-2024 Toyota Highlander (XU70), 3.5L 2GR-FKS V6 GAS (2020-2022), 2.4L T24A-FTS turbo GAS (2023-2024) or 2.5L A25A-FXS Hybrid GAS, FWD or AWD, 8-speed automatic (gas) / eCVT (hybrid) as catalogued in this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Honda', model: 'CR-V', y0: 2023, y1: 2025,
title: 'Rear Axle Fluid — 2023–2025 Honda CR-V',
oemBrand: 'Honda (OEM reference)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Honda (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Honda source read in this build (2026-12-26 CR-V research, batches 2217-2221). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, engine and drivetrain in this range - 1.5L turbo gas and 2.0L Hybrid take different parts for many types, FWD vs AWD likewise, and the vehicle fitted is the referee, proven before ordering. (2023-2025 Honda CR-V (6th generation), 1.5L L15BE turbo GAS or 2.0L Hybrid GAS (e:HEV), FWD or AWD, CVT (gas) / eCVT (hybrid) as catalogued in this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Honda', model: 'Accord', y0: 2018, y1: 2022,
title: 'Rear Axle Fluid \u2014 2018\u20132022 Honda Accord',
oemBrand: 'Honda (OEM reference)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Honda (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Honda source read in this build (2026-12-26 Accord 10th-generation research, batches 2247-2251). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, engine and trim in this range - 1.5T, 2.0T and Hybrid take different parts for many types, and the vehicle fitted is the referee, proven before ordering. (2018-2022 Honda Accord sedan (10th generation), 1.5L Turbo GAS (CVT or 6-speed manual 2018-2020) / 2.0L Turbo GAS (10-speed automatic or 6-speed manual 2018-2020) / 2.0L Hybrid GAS-electric (e-CVT, 2018-2022), front-wheel drive as catalogued in this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Chevrolet', model: 'Tahoe', y0: 2021, y1: 2024,
title: 'Rear Axle Fluid \u2014 2021\u20132024 Chevrolet Tahoe',
oemBrand: 'GM (OEM reference)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-26 Tahoe T1XX research, batches 2252-2256). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, engine and trim in this range - 5.3L GAS, 6.2L GAS and 3.0L Duramax DIESEL take different parts for many types, and the vehicle fitted is the referee, proven before ordering. (2021-2024 Chevrolet Tahoe full-size SUV (T1XX), 5.3L EcoTec3 V8 GAS (L84) / 6.2L EcoTec3 V8 GAS (L87) / 3.0L Duramax I6 DIESEL (LM2 2021-2022, LZ0 2023-2024), rear-wheel drive or 4WD, 10-speed automatic only as catalogued in this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Toyota', model: '4Runner', y0: 2010, y1: 2024,
title: 'Rear Axle Fluid \u2014 2010\u20132024 Toyota 4Runner',
oemBrand: 'Toyota (OEM reference)', oemPart: 'Rear Axle Fluid - number HELD',
rows: [
{ brand: 'Toyota (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM reference)', part: 'Rear Axle Fluid - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Toyota source read in this build (2026-12-26 4Runner N280 research, batches 2257-2261). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, trim and drivetrain in this range - 2WD vs 4WD, KDSS/X-REAS suspension options and the rare 2010 2.7L take different parts for many types, and the vehicle fitted is the referee, proven before ordering. (2010-2024 Toyota 4Runner body-on-frame SUV (N280), 4.0L V6 GAS (1GR-FE) as catalogued for this range (a rare 2010-only 2.7L I4 GAS was dropped after 2010), 5-speed automatic only, rear-wheel drive or part-time/full-time 4WD) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [26673,26874,27028,27688,27901,28541,28993,29486,30384,30463,30787,30980,31180,31366,31549,31872,34155,34390,34694,36286,36572,36847,37747,38205,38517]);
RPF_REGISTER("g|2025", [
{
partId: 'intercooler-coolant', make: 'Lexus', model: 'TX 350', engine: '2.4L Turbo', y0: 2024, y1: 2026,
title: 'Intercooler Coolant - 2024-2026 Lexus TX 350 2.4L Turbo (T24A-FTS) (HELD)',
oemBrand: 'Lexus', oemPart: 'Intercooler Coolant - number HELD',
rows: [
{ brand: 'Lexus', part: 'Intercooler Coolant - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus', part: 'Intercooler Coolant - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> intercooler coolant applies only if this car uses a liquid-cooled intercooler; that form was not verified in this build - do not buy intercooler coolant until the intercooler form on this car is confirmed. The verified engine coolant entry for this car is the coolant/antifreeze entry. Held honestly: no number for this part was verified in a primary Lexus/Toyota source read in this build (the 2026-12-19 whole-car research for batches 1589-1593, TX 350 engine/cooling). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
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
partId: 'intercooler-coolant', make: 'Chevrolet', model: 'Silverado 1500', y0: 2019, y1: 2024,
title: 'Intercooler Coolant - 2019-2024 Chevrolet Silverado 1500 (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Intercooler Coolant - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Intercooler Coolant - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Intercooler Coolant - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> intercooler coolant applies only to forms with a liquid charge-air cooling circuit in this range; no specification was verified in this build, so none is printed - the circuit on the actual truck is the referee. (engines differ - 2.7L Turbo L3B, 4.3L V6 LV3, 5.3L V8 L82/L84, 6.2L V8 L87, 3.0L Duramax diesel LM2/LZ0 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-22 whole-car research for batches 1797-1801). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intercooler-coolant', make: 'GMC', model: 'Sierra 1500', y0: 2019, y1: 2024,
title: 'Intercooler Coolant - 2019-2024 GMC Sierra 1500 (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Intercooler Coolant - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Intercooler Coolant - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Intercooler Coolant - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> intercooler coolant applies only to forms with a liquid charge-air cooling circuit in this range; no specification was verified in this build, so none is printed - the circuit on the actual truck is the referee. (engines differ - 2.7L Turbo L3B, 4.3L V6 LV3, 5.3L V8 L82/L84, 6.2L V8 L87, 3.0L Duramax diesel LM2/LZ0 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-22 whole-car research for batches 1828-1832). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intercooler-coolant', make: 'Toyota', model: 'Highlander', y0: 2020, y1: 2024,
title: 'Intercooler Coolant — 2020–2024 Toyota Highlander',
oemBrand: 'Toyota (OEM reference)', oemPart: 'Intercooler Coolant - number HELD',
rows: [
{ brand: 'Toyota (OEM reference)', part: 'Intercooler Coolant - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM reference)', part: 'Intercooler Coolant - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Toyota source read in this build (2026-12-26 Highlander research, batches 2212-2216). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year and engine in this range - 2020-2022 V6, 2023-2024 turbo, and Hybrid take different parts for many types, and the vehicle fitted is the referee, proven before ordering. (2020-2024 Toyota Highlander (XU70), 3.5L 2GR-FKS V6 GAS (2020-2022), 2.4L T24A-FTS turbo GAS (2023-2024) or 2.5L A25A-FXS Hybrid GAS, FWD or AWD, 8-speed automatic (gas) / eCVT (hybrid) as catalogued in this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intercooler-coolant', make: 'Honda', model: 'CR-V', y0: 2023, y1: 2025,
title: 'Intercooler Coolant — 2023–2025 Honda CR-V',
oemBrand: 'Honda (OEM reference)', oemPart: 'Intercooler Coolant - number HELD',
rows: [
{ brand: 'Honda (OEM reference)', part: 'Intercooler Coolant - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM reference)', part: 'Intercooler Coolant - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Honda source read in this build (2026-12-26 CR-V research, batches 2217-2221). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, engine and drivetrain in this range - 1.5L turbo gas and 2.0L Hybrid take different parts for many types, FWD vs AWD likewise, and the vehicle fitted is the referee, proven before ordering. (2023-2025 Honda CR-V (6th generation), 1.5L L15BE turbo GAS or 2.0L Hybrid GAS (e:HEV), FWD or AWD, CVT (gas) / eCVT (hybrid) as catalogued in this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intercooler-coolant', make: 'Honda', model: 'Accord', y0: 2018, y1: 2022,
title: 'Intercooler Coolant \u2014 2018\u20132022 Honda Accord',
oemBrand: 'Honda (OEM reference)', oemPart: 'Intercooler Coolant - number HELD',
rows: [
{ brand: 'Honda (OEM reference)', part: 'Intercooler Coolant - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM reference)', part: 'Intercooler Coolant - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Honda source read in this build (2026-12-26 Accord 10th-generation research, batches 2247-2251). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, engine and trim in this range - 1.5T, 2.0T and Hybrid take different parts for many types, and the vehicle fitted is the referee, proven before ordering. (2018-2022 Honda Accord sedan (10th generation), 1.5L Turbo GAS (CVT or 6-speed manual 2018-2020) / 2.0L Turbo GAS (10-speed automatic or 6-speed manual 2018-2020) / 2.0L Hybrid GAS-electric (e-CVT, 2018-2022), front-wheel drive as catalogued in this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intercooler-coolant', make: 'Chevrolet', model: 'Tahoe', y0: 2021, y1: 2024,
title: 'Intercooler Coolant \u2014 2021\u20132024 Chevrolet Tahoe',
oemBrand: 'GM (OEM reference)', oemPart: 'Intercooler Coolant - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Intercooler Coolant - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Intercooler Coolant - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-26 Tahoe T1XX research, batches 2252-2256). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Fitment splits by year, engine and trim in this range - 5.3L GAS, 6.2L GAS and 3.0L Duramax DIESEL take different parts for many types, and the vehicle fitted is the referee, proven before ordering. (2021-2024 Chevrolet Tahoe full-size SUV (T1XX), 5.3L EcoTec3 V8 GAS (L84) / 6.2L EcoTec3 V8 GAS (L87) / 3.0L Duramax I6 DIESEL (LM2 2021-2022, LZ0 2023-2024), rear-wheel drive or 4WD, 10-speed automatic only as catalogued in this range) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [28510,28912,30519,30899,36477,36764,37749,38094]);
RPF_REGISTER("g|2052", [
{
partId: 'turbo-coolant-washer', make: 'Chevrolet', model: 'Silverado 1500', y0: 2019, y1: 2024,
title: 'Turbo Coolant Washer - 2019-2024 Chevrolet Silverado 1500 (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Turbo Coolant Washer - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Turbo Coolant Washer - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Turbo Coolant Washer - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> turbo coolant line washers apply to the water-cooled turbocharger forms in this range (the 2.7L Turbo form); no washer size or number was verified in this build, so none is printed - the turbo on the actual truck is the referee, and disturbed coolant fittings get new washers, never reused ones. (engines differ - 2.7L Turbo L3B, 4.3L V6 LV3, 5.3L V8 L82/L84, 6.2L V8 L87, 3.0L Duramax diesel LM2/LZ0 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-22 whole-car research for batches 1792-1796). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-coolant-washer', make: 'GMC', model: 'Sierra 1500', y0: 2019, y1: 2024,
title: 'Turbo Coolant Washer - 2019-2024 GMC Sierra 1500 (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Turbo Coolant Washer - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Turbo Coolant Washer - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Turbo Coolant Washer - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> turbo coolant line washers apply to the water-cooled turbocharger forms in this range (the 2.7L Turbo form); no washer size or number was verified in this build, so none is printed - the turbo on the actual truck is the referee, and disturbed coolant fittings get new washers, never reused ones. (engines differ - 2.7L Turbo L3B, 4.3L V6 LV3, 5.3L V8 L82/L84, 6.2L V8 L87, 3.0L Duramax diesel LM2/LZ0 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-22 whole-car research for batches 1828-1832). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-coolant-washer', make: 'Nissan', model: 'Rogue', y0: 2021, y1: 2025,
title: 'Turbo Coolant Washer - 2021-2025 Nissan Rogue (HELD)',
oemBrand: 'Nissan (OEM)', oemPart: 'Turbo Coolant Washer - number HELD',
rows: [
{ brand: 'Nissan (OEM)', part: 'Turbo Coolant Washer - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Turbo Coolant Washer - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> turbo coolant sealing washers ARE fitted where the KR15DDT turbo is coolant-cooled (2022-2025) and do not exist on the PR25DD (2021); no washer number was verified in this build, so none is printed - crush washers are one-time-use hardware, renewed every time the joint is opened. (engines differ - 2.5L PR25DD for 2021, and 1.5L VC-Turbo KR15DDT for 2022-2025 in the US range catalogued here; AWD/FWD and trim differ - the engine and driveline fitted to the actual vehicle are the referee) Held honestly: no number for this part was verified in a primary Nissan source read in this build (the 2026-12-22 whole-car research for batches 1852-1854). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [30511,30892,31108]);
RPF_REGISTER("g|2117", [
{
partId: 'vacuum-pump-gasket', make: 'Toyota', model: 'Tacoma', y0: 1995, y1: 2004,
title: 'Vacuum Pump Gasket — 1995–2004 Toyota Tacoma (NOT EQUIPPED)',
oemBrand: 'Toyota (OEM)', oemPart: 'Vacuum Pump Gasket - NOT EQUIPPED',
rows: [
{ brand: 'Toyota (OEM)', part: 'Vacuum Pump Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Vacuum Pump Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified negative: these gasoline engines have no engine-driven vacuum pump - brake booster vacuum comes from the intake manifold. No vacuum pump, and therefore no vacuum pump gasket, exists on any Gen1 Tacoma engine. Verified negative: this vehicle does not take this part in this form, as fitted. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'vacuum-pump-gasket', make: 'Chevrolet', model: 'Silverado 1500', y0: 1999, y1: 2006,
title: 'Vacuum Pump Gasket — 1999–2006 Chevrolet Silverado 1500 (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Vacuum Pump Gasket - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Vacuum Pump Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Vacuum Pump Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no standalone vacuum pump on this vehicle - brake boost is by vacuum booster off engine vacuum or by hydroboost off the power steering pump, depending on the truck; neither uses a vacuum pump of this form, so there is no pump gasket to buy. (1999-2006 Chevrolet Silverado 1500, GMT800 generation, 4.3L V6 / 4.8L / 5.3L / 6.0L gasoline V8, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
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
}
], [33442,34186,36172]);
