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
], [2065,2513,15379]);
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
], [3925,6923]);
RPF_REGISTER("g|827", [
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
], [6267,15300]);
RPF_REGISTER("g|842", [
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
], [6539,19033,20292]);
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
], [11937,19527,19569]);
RPF_REGISTER("g|1460", [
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
], [15469,15690,16567]);
RPF_REGISTER("g|1548", [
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
], [17285,17573]);
RPF_REGISTER("g|1580", [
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
], [18449,18528]);
RPF_REGISTER("g|1742", [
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
], [20968,22045,22096,22129,22171,22208,22408,22494,22534,22676,22716,25717]);
RPF_REGISTER("g|1755", [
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
], [21733,23738]);
RPF_REGISTER("g|1923", [
{
partId: 'blower-motor', make: 'Toyota', model: 'Prius', submodel: 'Prius', motor: 'Hybrid', y0: 2010, y1: 2015,
title: 'Blower Motor — 2010–2015 Toyota Prius (Number HELD)',
oemBrand: 'Toyota', oemPart: 'Blower motor — number HELD',
rows: [
{ brand: 'Toyota', part: 'Blower motor — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota', part: 'Blower motor — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> the HVAC blower motor exists (passenger-side HVAC case), but no Toyota-tier number was read first-hand this run, so none is printed. A noisy or intermittent blower is checked for leaf debris in the intake and voltage at the motor before replacement. Grey rows.'
},
{
partId: 'blower-motor', make: 'Ford', model: 'F-250 Super Duty', y0: 2000, y1: 2000,
title: 'Blower Motor — 2000 Ford F-250 Super Duty 7.3L Power Stroke Diesel (HELD)',
oemBrand: 'Ford', oemPart: 'Blower Motor — number HELD',
rows: [
{ brand: 'Ford', part: 'Blower Motor — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford', part: 'Blower Motor — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no blower motor number was verified in a primary Ford source read this run; the Owner Guide verifies only that the fan speed control sets the volume of air circulated, for both the heater-only and A/C climate systems. Retailer cross-references for the 1999-2007 Super Duty blower are in the research file and are NOT printed as verified — and the F-150 / light-duty blower family is a different part, so do not order by that cross. Confirm by VIN in the Ford catalog. Grey rows are placeholders only.'
},
{
partId: 'blower-motor', make: 'Hyundai', model: 'Elantra', y0: 2013, y1: 2013,
title: 'Blower Motor — 2013 Hyundai Elantra Sedan 1.8L Nu MPI (HELD)',
oemBrand: 'Hyundai', oemPart: 'Blower Motor — number HELD',
rows: [
{ brand: 'Hyundai', part: 'Blower Motor — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Blower Motor — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an HVAC blower motor IS fitted under the dash, moving air for heat and A/C. The sources read in this build print no part number for it, so none is printed. A dead blower is checked at the fuses and the blower resistor/control module before the motor is condemned. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (sources read in the 2026-12-17 whole-car research for these batches: the 2013 Elantra sedan Owner’s Manual (US edition, Hyundai Motor America) and the 2013 Elantra (MD) Hyundai service manual Body Specifications, as cited on the face of each entry) — no Hyundai catalog page tying a number to the 2013 Elantra 1.8L was read, so no number is printed rather than guessed. Grey rows are placeholders only — live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Honda', model: 'CR-V', y0: 2016, y1: 2016,
title: 'Blower Motor - 2016 Honda CR-V 2.4L K24W9 (HELD)',
oemBrand: 'Honda', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Honda', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted - it drives cabin airflow for the heating and air conditioning fitted to every 2016 CR-V trim (Honda Newsroom 2016 CR-V Specifications & Features: air conditioning on every trim, Rear-Seat Heater Ducts on every trim). Blower motor numbers circulating in secondary/aftermarket sources for the 2012-2016 cars were not read on a Honda dealer catalog page tying them to the US 2016 CR-V 2.4L in this build - the AutoNation Parts blower pages surfaced in this build were for other Honda models (e.g. HR-V) - and no Honda source read in this build names a blower motor number for this car, so no number is printed. Confirm by VIN before ordering. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-17 whole-car research for these batches: Honda Newsroom 2016 CR-V Specifications & Features, American Honda TSB 14-063, American Honda TSBs 23-039/23-040 via NHTSA, and Honda dealer catalog pages via AutoNation Parts searched) - no Honda catalog page tying a number to the 2016 CR-V 2.4L was read, so no number is printed rather than guessed. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Lexus', model: 'RX 450h', y0: 2011, y1: 2011,
title: 'Blower Motor - 2011 Lexus RX 450h 3.5L V6 2GR-FXE Hybrid (HELD)',
oemBrand: 'Lexus', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Lexus', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted (dual-zone automatic climate control); its number and whether the blower control module is integral were not verified in this build, so none is printed - a blower-speed complaint is diagnosed between motor, resistor/control module and power supply before ordering. Held honestly: no number for this part was verified in a primary Lexus/Toyota source read in this build (the 2026-12-18 whole-car research for batches 1396-1399: Lexus USA Newsroom 2011 RX 450h release via pressroom.lexus.com, and Lexus dealer catalog searches via parts.lexus.com, which returned no number tied to this car for this part type). Numbers circulating in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Subaru', model: 'Forester', y0: 2017, y1: 2017,
title: 'Blower Motor - 2017 Subaru Forester 2.5L FB25 (HELD)',
oemBrand: 'Subaru', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Subaru', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted; its number was not verified in this build - a blower fault is proven by power/ground and resistor/control checks at the motor before ordering. Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-18 whole-car research for batches 1413-1437: the 2017 Forester Owner\'s Manual A8220BE-A specification pages and the Subaru 2017 Forester media specifications, and Subaru dealer catalog searches via parts.subaru.com, which returned no number tied to this car for this part type). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Subaru', model: 'Forester', y0: 2015, y1: 2015,
title: 'Blower Motor - 2015 Subaru Forester 2.5L FB25 (HELD)',
oemBrand: 'Subaru', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Subaru', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted; its number was not verified in this build - a blower fault is proven by power/ground and resistor/control checks at the motor before ordering. Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-18 whole-car research for batches 1453-1455, and Subaru dealer catalog searches via parts.subaru.com, which returned no number tied to this car for this part type). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Honda', model: 'Accord', y0: 2013, y1: 2013,
title: 'Blower Motor - 2013 Honda Accord 2.4L (HELD)',
oemBrand: 'Honda', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Honda', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted; its number was not verified in this build - a motor fault is proven by power/ground and speed-signal testing and by ruling out the resistor/control module first. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-18 whole-car research for batches 1471-1475). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Honda', model: 'Accord', y0: 2017, y1: 2017,
title: 'Blower Motor - 2017 Honda Accord 2.4L (HELD)',
oemBrand: 'Honda', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Honda', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted; its number was not verified in this build - a motor fault is proven by power/ground and speed-signal testing and by ruling out the resistor/control module first. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-18 whole-car research for batches 1491-1495). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Kia', model: 'Sorento', y0: 2018, y1: 2018,
title: 'Blower Motor - 2018 Kia Sorento 2.4L GDI (HELD)',
oemBrand: 'Kia', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Kia', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted; its number was not verified in this build - a blower fault is proven by power, ground and resistor/control-module testing before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-19 whole-car research for batches 1511-1515). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Kia', model: 'Sorento', y0: 2020, y1: 2020,
title: 'Blower Motor - 2020 Kia Sorento 3.3L V6 (HELD)',
oemBrand: 'Kia', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Kia', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted; its number was not verified in this build - a blower fault is proven to be the motor and not the resistor/control or a blocked intake first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-19 whole-car research for batches 1534-1538). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Toyota', model: 'Corolla', y0: 1998, y1: 1998,
title: 'Blower Motor - 1998 Toyota Corolla 1.8L (HELD)',
oemBrand: 'Toyota', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Toyota', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted; its number was not verified in this build - a motor fault is proven by power, ground and resistor/control testing before the motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-19 whole-car research for batches 1559-1563). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Chevrolet', model: 'Monte Carlo', y0: 1998, y1: 1998,
title: 'Blower Motor - 1998 Chevrolet Monte Carlo 3.1L (HELD)',
oemBrand: 'Chevrolet', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted; its number was not verified in this build - a motor fault is proven by power, ground and resistor/control testing before the motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Chevrolet source read in this build (the 2026-12-19 whole-car research for batches 1584-1587, Monte Carlo wipers/batteries/heating/wheels). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Lexus', model: 'TX 350', engine: '2.4L Turbo', y0: 2024, y1: 2026,
title: 'Blower Motor - 2024-2026 Lexus TX 350 2.4L Turbo (T24A-FTS) (HELD)',
oemBrand: 'Lexus', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Lexus', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted; its number was not verified in this build - a motor is condemned only after power, ground, resistor/control and circuit testing first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Lexus/Toyota source read in this build (the 2026-12-19 whole-car research for batches 1599-1603, TX 350 suspension/fuel/filters/exhaust/heating/brakes). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Dodge', model: 'Grand Caravan', engine: '3.6L V6', y0: 2011, y1: 2020,
title: 'Blower Motor - 2011-2020 Dodge Grand Caravan 3.6L V6 (Pentastar) (HELD)',
oemBrand: 'Dodge', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Dodge', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Dodge', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted; its number was not verified in this build (front, and rear where fitted) - a blower fault is proven by power, ground and resistor/module testing before the motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Mopar/FCA source read in this build (the 2026-12-20 whole-car research for batches 1624-1628, Grand Caravan fuel/HVAC/lighting/wipers/batteries/wheels + year-scoped brakes/electrical). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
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
partId: 'blower-motor', make: 'Lexus', model: 'CT 200h', motor: 'Hybrid', y0: 2011, y1: 2017,
title: 'Blower Motor — 2011–2017 Lexus CT 200h (1.8L Hybrid) (HELD)',
oemBrand: 'Lexus (OEM)', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Lexus (OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus (OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted; its number was not verified in this build - a motor fault is proven by power, ground and speed-control testing after a blocked cabin filter is ruled out first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Toyota/Lexus source read in this build (the 2026-12-20 whole-car research for batches 1664-1668, CT 200h 2ZR-FXE belts/hoses, wipers/glass, batteries, HVAC, filters, lighting and wheels). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Blower Motor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a cabin blower motor IS fitted; its number was not verified in this build - a motor is condemned on proven power/ground and resistor/control testing before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Audi', model: 'A4', y0: 2009, y1: 2016,
title: 'Blower Motor - 2009-2016 Audi A4 (2.0T) (HELD)',
oemBrand: 'Genuine VW/Audi', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Genuine VW/Audi', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted in the HVAC case; its number was not verified in this build - a motor is condemned on proven power, ground and control-signal testing, with the resistor/regulator proven before the motor is blamed. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary VW/Audi source read in this build (the 2026-12-21 whole-car research for batches 1701-1705). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Toyota', model: 'Camry', y0: 2018, y1: 2024,
title: 'Blower Motor - 2018-2024 Toyota Camry (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted in the HVAC case; its number was not verified in this build - a motor is condemned on proven power, ground and resistor/control testing, never on a dead-fan complaint alone, because the control side imitates a dead motor. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-21 whole-car research for batches 1721-1725). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Honda', model: 'Civic', y0: 2016, y1: 2021,
title: 'Blower Motor - 2016-2021 Honda Civic (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a cabin blower motor IS fitted under the dash (its resistor/control module differs by climate-system form - manual and automatic climate cars differ); its number was not verified in this build - a blower is condemned on proven command-versus-speed testing after its fuse, control module and cabin filter are proven, and a clogged cabin filter imitates a weak blower. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-21 whole-car research for batches 1741-1746). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Toyota', model: 'RAV4', y0: 2019, y1: 2025,
title: 'Blower Motor - 2019-2025 Toyota RAV4 (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted in the HVAC case; its number was not verified in this build - a blower is condemned on proven command-versus-operation testing after its fuse, resistor / controller and cabin filter are proven, by speed complaint. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-21 whole-car research for batches 1767-1769). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Ford', model: 'F-150', y0: 2021, y1: 2024,
title: 'Blower Motor - 2021-2024 Ford F-150 (HELD)',
oemBrand: 'Ford (OEM)', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Ford (OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted on every form in this range (speed control is electronic on these trucks - there is no old-style resistor pack assumption); no blower number was verified in this build - a blower is condemned on proven power, ground and control-signal testing, and a noisy blower is checked for cabin-filter debris in the housing before it is blamed. When assembling any electrical connection, add dielectric grease to prevent corrosion. (engines differ - 3.3L V6, 2.7L / 3.5L EcoBoost V6, 5.0L V8, 3.5L PowerBoost hybrid, Raptor and Lightning forms - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary Ford source read in this build (the 2026-12-22 whole-car research for batches 1789-1791). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Chevrolet', model: 'Silverado 1500', y0: 2019, y1: 2024,
title: 'Blower Motor - 2019-2024 Chevrolet Silverado 1500 (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted on every form in this range; no motor number was verified in this build, so none is printed - a motor is condemned on proven power, ground and resistor / module evidence at every speed before the motor is blamed. When assembling any electrical connection, add dielectric grease to prevent corrosion. (engines differ - 2.7L Turbo L3B, 4.3L V6 LV3, 5.3L V8 L82/L84, 6.2L V8 L87, 3.0L Duramax diesel LM2/LZ0 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-22 whole-car research for batches 1807-1809). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Ram', model: '1500', y0: 2019, y1: 2024,
title: 'Blower Motor - 2019-2024 Ram 1500 (HELD)',
oemBrand: 'Mopar (OEM)', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Mopar (OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a blower motor IS fitted on every form in this range; no number was verified in this build, so none is printed - condemned on proven motor evidence with resistor / control and power / ground causes ruled out first. When assembling any electrical connection, add dielectric grease to prevent corrosion. (engines differ - 3.6L V6 Pentastar eTorque, 5.7L V8 HEMI / eTorque, 6.2L supercharged V8 TRX 2021-2024, 3.0L EcoDiesel V6 2020-2023 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary Mopar source read in this build (the 2026-12-22 whole-car research for batches 1825-1827). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [25448,25894,26245,26479,26556,26896,27113,27286,27551,27717,27929,28187,28390,28547,28771,28976,29188,29378,29503,29738,29946,30163,30384,30581,30778]);
RPF_REGISTER("g|2029", [
{
partId: 'fuel-pump-flange-seal', make: 'Ford', model: 'F-250 Super Duty', y0: 2000, y1: 2000,
title: 'Fuel Pump Flange Seal — 2000 Ford F-250 Super Duty 7.3L Power Stroke Diesel (HELD)',
oemBrand: 'Ford', oemPart: 'Fuel Pump Flange Seal — number HELD',
rows: [
{ brand: 'Ford', part: 'Fuel Pump Flange Seal — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford', part: 'Fuel Pump Flange Seal — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the fuel pump and injector numbers themselves are held — descriptions verified, numbers not read (batches 1332-1335) — and no flange seal number was verified in a primary Ford source read in this build, so none is printed. Held honestly: no number for this part was verified in a primary Ford source read in the whole-car build (Ford 7.3L Diesel Supplement (c)2000 and 2000 Super Duty Owner Guide, read first-hand in batches 1328-1339) — no Ford catalog page tying a number to the 2000 F-250 7.3L was read, so no number is printed rather than guessed. Grey rows are placeholders only — live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Hyundai', model: 'Elantra', y0: 2013, y1: 2013,
title: 'Fuel Pump Flange Seal — 2013 Hyundai Elantra Sedan 1.8L Nu MPI (HELD)',
oemBrand: 'Hyundai', oemPart: 'Fuel Pump Flange Seal — number HELD',
rows: [
{ brand: 'Hyundai', part: 'Fuel Pump Flange Seal — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Fuel Pump Flange Seal — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump module sealing arrangement IS fitted — the in-tank pump module closes the top of the 48-litre tank under a pump plate cover whose installation bolts carry a tightening torque in the MD service manual — so a flange/packing seal exists at that joint. The sources read in this build print no part number for that seal and do not settle whether it is serviced separately from the module, so no number is printed. Any fuel smell or leak at the tank top starts with inspecting this seal and the plate. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (sources read in the 2026-12-17 whole-car research for these batches: the 2013 Elantra sedan Owner\'s Manual (US edition), the 2013 Elantra (MD) Hyundai service manual — Fuel System, Engine Control, CVVT and Automatic Transaxle sections — and Hyundai\'s 2013 Elantra releases and TSB 13-FL-002, as cited on the face of each entry) — no Hyundai catalog page tying a number to the 2013 Elantra 1.8L was read, so no number is printed rather than guessed. Grey rows are placeholders only — live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Honda', model: 'CR-V', y0: 2016, y1: 2016,
title: 'Fuel Pump Flange Seal - 2016 Honda CR-V 2.4L K24W9 (HELD)',
oemBrand: 'Honda', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Honda', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> stated in Honda terminology: the low-pressure pump is the in-tank FUEL TANK UNIT / fuel pump module - Honda Newsroom 2015 CR-V Powertrain (Fuel System section) confirms a fuel pump housed inside the 15.3-gallon tank with a returnless fuel supply system and a lifetime fuel filter. That module seals to the top of the tank at its flange, but no flange-seal / lock-ring gasket number for the 2016 CR-V was read on a Honda dealer catalog page in this build, so none is printed under this name. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-17 whole-car research for these batches: Honda Newsroom 2015 CR-V Powertrain release and 2016 CR-V Specifications & Features, the 2016 CR-V Owners Manual Ver.3 00X31-T0A-6401, American Honda TSB 14-039, and Honda dealer catalog pages via AutoNation Parts) - no Honda catalog page tying a number to the 2016 CR-V 2.4L was read, so no number is printed rather than guessed. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Lexus', model: 'RX 450h', y0: 2011, y1: 2011,
title: 'Fuel Pump Flange Seal - 2011 Lexus RX 450h 3.5L V6 2GR-FXE Hybrid (HELD)',
oemBrand: 'Lexus', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Lexus', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the in-tank pump module seals at the tank flange with a gasket/O-ring; its number for this application was not verified in this build, so none is printed - the flange seal is replaced new whenever the module is removed. Held honestly: no number for this part was verified in a primary Lexus/Toyota source read in this build (the 2026-12-18 whole-car research for batches 1400-1403: Lexus USA Newsroom 2011 RX 450h release via pressroom.lexus.com, and Lexus dealer catalog searches via parts.lexus.com, which returned no number tied to this car for this part type). Numbers circulating in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Subaru', model: 'Forester', y0: 2017, y1: 2017,
title: 'Fuel Pump Flange Seal - 2017 Subaru Forester 2.5L FB25 (HELD)',
oemBrand: 'Subaru', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Subaru', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump module flange seal IS fitted at the tank access flange; its number was not verified in this build - the seal is renewed whenever the module is removed, matched off the old seal. Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-18 whole-car research for batches 1413-1427: the 2017 Forester Owner\'s Manual A8220BE-A specification pages and the Subaru 2017 Forester media specifications, and Subaru dealer catalog searches via parts.subaru.com, which returned no number tied to this car for this part type). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Subaru', model: 'Forester', y0: 2015, y1: 2015,
title: 'Fuel Pump Flange Seal - 2015 Subaru Forester 2.5L FB25 (HELD)',
oemBrand: 'Subaru', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Subaru', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump flange / tank-unit seal IS fitted at the tank access; its number was not verified in this build - the seal is renewed whenever the tank unit is removed; a leak is proven by clean-and-retest at the flange. Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-18 whole-car research for batches 1443-1447, and Subaru dealer catalog searches via parts.subaru.com, which returned no number tied to this car for this part type). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Honda', model: 'Accord', y0: 2013, y1: 2013,
title: 'Fuel Pump Flange Seal - 2013 Honda Accord 2.4L (HELD)',
oemBrand: 'Honda', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Honda', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump flange / tank-unit seal IS fitted at the tank access; its number was not verified in this build - the seal is renewed whenever the tank unit is removed; a leak is proven by clean-and-retest at the flange. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-18 whole-car research for batches 1466-1470). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Honda', model: 'Accord', y0: 2017, y1: 2017,
title: 'Fuel Pump Flange Seal - 2017 Honda Accord 2.4L (HELD)',
oemBrand: 'Honda', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Honda', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump module flange seal IS fitted; its number was not verified in this build - renewed whenever the module is removed, and the tank area is checked for leaks after. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-18 whole-car research for batches 1486-1490). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Kia', model: 'Sorento', y0: 2018, y1: 2018,
title: 'Fuel Pump Flange Seal - 2018 Kia Sorento 2.4L GDI (HELD)',
oemBrand: 'Kia', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Kia', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump module flange seal/O-ring IS fitted at the tank opening and renewed whenever the module is removed; its size/number was not verified in this build - match it off the removed seal. Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-19 whole-car research for batches 1506-1510). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Kia', model: 'Sorento', y0: 2020, y1: 2020,
title: 'Fuel Pump Flange Seal - 2020 Kia Sorento 3.3L V6 (HELD)',
oemBrand: 'Kia', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Kia', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump flange seal IS fitted; its number was not verified in this build - the seal is renewed whenever the pump module is removed. Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-19 whole-car research for batches 1534-1538). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Toyota', model: 'Corolla', y0: 1998, y1: 1998,
title: 'Fuel Pump Flange Seal - 1998 Toyota Corolla 1.8L (HELD)',
oemBrand: 'Toyota', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Toyota', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump flange seal form was not verified in this build - a seal is renewed whenever the pump module is removed, and an EVAP or fuel smell fault is proven by testing first. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-19 whole-car research for batches 1554-1558). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Chevrolet', model: 'Monte Carlo', y0: 1998, y1: 1998,
title: 'Fuel Pump Flange Seal - 1998 Chevrolet Monte Carlo 3.1L (HELD)',
oemBrand: 'Chevrolet', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump flange / tank seal form was not verified in this build - the seal is renewed whenever the pump module is removed and is matched by size and form to the seal removed. Held honestly: no number for this part was verified in a primary Chevrolet source read in this build (the 2026-12-19 whole-car research for batches 1579-1583, Monte Carlo fuel/exhaust/transmission/filters/belts/lighting). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Lexus', model: 'TX 350', engine: '2.4L Turbo', y0: 2024, y1: 2026,
title: 'Fuel Pump Flange Seal - 2024-2026 Lexus TX 350 2.4L Turbo (T24A-FTS) (HELD)',
oemBrand: 'Lexus', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Lexus', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump flange seal form was not verified in this build - the seal is matched to the one removed when the module is serviced. Held honestly: no number for this part was verified in a primary Lexus/Toyota source read in this build (the 2026-12-19 whole-car research for batches 1599-1603, TX 350 suspension/fuel/filters/exhaust/heating/brakes). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Dodge', model: 'Grand Caravan', engine: '3.6L V6', y0: 2011, y1: 2020,
title: 'Fuel Pump Flange Seal - 2011-2020 Dodge Grand Caravan 3.6L V6 (Pentastar) (HELD)',
oemBrand: 'Dodge', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Dodge', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Dodge', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump flange seal IS fitted at the tank module; its number was not verified in this build - the seal is renewed whenever the module is removed, and the seal removed is matched before buying. Held honestly: no number for this part was verified in a primary Mopar/FCA source read in this build (the 2026-12-20 whole-car research for batches 1624-1628, Grand Caravan fuel/HVAC/lighting/wipers/batteries/wheels + year-scoped brakes/electrical). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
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
partId: 'fuel-pump-flange-seal', make: 'Lexus', model: 'CT 200h', motor: 'Hybrid', y0: 2011, y1: 2017,
title: 'Fuel Pump Flange Seal — 2011–2017 Lexus CT 200h (1.8L Hybrid) (HELD)',
oemBrand: 'Lexus (OEM)', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Lexus (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump flange seal IS fitted; its number was not verified in this build - the seal is renewed whenever the pump module is removed, and the removed seal is matched before buying. Held honestly: no number for this part was verified in a primary Toyota/Lexus source read in this build (the 2026-12-20 whole-car research for batches 1659-1663, CT 200h 2ZR-FXE transmission, fuel, exhaust and filters/fluids). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Fuel Pump Flange Seal - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump module flange seal IS fitted; its number was not verified in this build - the seal is renewed whenever the module is removed and matched on removal before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Toyota', model: 'Camry', y0: 2018, y1: 2024,
title: 'Fuel Pump Flange Seal - 2018-2024 Toyota Camry (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump module flange seal (tank gasket) IS fitted under the module lock ring; its number was not verified in this build - the seal is renewed whenever the module comes out, never reused, and the joint is leak-checked with the tank pressurized by the EVAP test after service. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-21 whole-car research for batches 1716-1720). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Honda', model: 'Civic', y0: 2016, y1: 2021,
title: 'Fuel Pump Flange Seal - 2016-2021 Honda Civic (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump module flange seal (tank O-ring) IS fitted at the pump module joint; its number was not verified in this build - the seal is renewed whenever the module comes out, never reused once compressed, because a reused seal imitates a bad sender as a fuel smell or leak. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-21 whole-car research for batches 1736-1740). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Toyota', model: 'RAV4', y0: 2019, y1: 2025,
title: 'Fuel Pump Flange Seal - 2019-2025 Toyota RAV4 (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump module flange / tank seal IS fitted; its number was not verified in this build - the seal is renewed whenever the module comes out, never reused, and a fuel smell after module work is proven to this seal first. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-21 whole-car research for batches 1757-1761). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Ford', model: 'F-150', y0: 2021, y1: 2024,
title: 'Fuel Pump Flange Seal - 2021-2024 Ford F-150 (HELD)',
oemBrand: 'Ford (OEM)', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Ford (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the in-tank pump module flange seal IS fitted on the gasoline/hybrid forms and is renewed whenever the module is lifted (seal form follows the tank and module on the actual truck); no seal number was verified in this build, so none is printed - a disturbed flange seal that is reused is an EVAP and fuel-smell fault waiting to happen. (engines differ - 3.3L V6, 2.7L / 3.5L EcoBoost V6, 5.0L V8, 3.5L PowerBoost hybrid, Raptor and Lightning forms - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary Ford source read in this build (the 2026-12-22 whole-car research for batches 1779-1783). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Chevrolet', model: 'Silverado 1500', y0: 2019, y1: 2024,
title: 'Fuel Pump Flange Seal - 2019-2024 Chevrolet Silverado 1500 (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> fuel pump module flange sealing IS fitted at the tank in this range; no seal number was verified in this build, so none is printed - every disturbed module gets a new flange seal, and the tank surface is cleaned before the module seats. (engines differ - 2.7L Turbo L3B, 4.3L V6 LV3, 5.3L V8 L82/L84, 6.2L V8 L87, 3.0L Duramax diesel LM2/LZ0 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-22 whole-car research for batches 1802-1806). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Ram', model: '1500', y0: 2019, y1: 2024,
title: 'Fuel Pump Flange Seal - 2019-2024 Ram 1500 (HELD)',
oemBrand: 'Mopar (OEM)', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Mopar (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump flange seal IS fitted at the in-tank module on the gasoline forms (EcoDiesel form differs); no seal number was verified in this build, so none is printed - every disturbed module gets a new seal, never reuse the old one. (engines differ - 3.6L V6 Pentastar eTorque, 5.7L V8 HEMI / eTorque, 6.2L supercharged V8 TRX 2021-2024, 3.0L EcoDiesel V6 2020-2023 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary Mopar source read in this build (the 2026-12-22 whole-car research for batches 1820-1824). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'GMC', model: 'Sierra 1500', y0: 2019, y1: 2024,
title: 'Fuel Pump Flange Seal - 2019-2024 GMC Sierra 1500 (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> GENERAL VIEW: the fuel pump module flange seal for this truck rides with the fuel-pump entry - order from that entry. This general view exists so the seal is findable under either tree name; a disturbed module always gets a new flange seal. (engines differ - 2.7L Turbo L3B, 4.3L V6 LV3, 5.3L V8 L82/L84, 6.2L V8 L87, 3.0L Duramax diesel LM2/LZ0 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-22 whole-car research for batches 1833-1837). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [26010,26168,26414,26602,26812,27044,27261,27470,27693,27904,28129,28330,28520,28766,28922,29141,29330,29673,29870,30076,30297,30516,30701,30893]);
RPF_REGISTER("g|2121", [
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
}
], [26639,26835,26989,27639,27852,28482,28934,29422,30320,30399,30723,30916]);
RPF_REGISTER("g|2148", [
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
}
], [28451,28853,30455,30835]);
RPF_REGISTER("g|2174", [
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
}
], [30447,30828]);
