RPF_REGISTER("chevrolet|sonic", [
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Sonic', y0: 2012, y1: 2020,
title: 'Oil Filter — 2012–2020 Chevrolet Sonic',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF2257G (GM 55594651)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'PF2257G', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B002E51W06?tag=redemptionm06-20' },
{ brand: 'WIX', part: '57674', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=WIX+57674+oil+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'CH10246', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=FRAM+CH10246+oil+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
qualifier: {
question: 'What does your oil filter cap look like?',
helpText: 'GM bulletin 17-NA-184: the Sonic was built with two oil-filter housings and the elements are <b>NOT interchangeable</b> — the VIN alone cannot tell which one your car has. The <b>Hengst</b> housing has a black, smooth cap marked HENGST; the <b>UFI</b> housing has a dark brown, ribbed cap marked UFI. Check the cap before ordering.',
options: [
{ label: 'Black smooth cap — Hengst housing', useEntry: true },
{ label: 'Dark brown ribbed cap — UFI housing', oemBrand: 'ACDelco (OEM)', oemPart: 'PF2263G (GM 25195785)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'PF2263G', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B01FRF81G2?tag=redemptionm06-20' },
{ brand: 'WIX', part: 'WL10283', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=WIX+WL10283+oil+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'CH12246', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=FRAM+CH12246+oil+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
note: 'The UFI-housing element — ribbed element with O-ring seal and the bypass valve in the filter itself.' }
]
},
companion: 'Cartridge element — answer the cap question above first. The Hengst-housing element is ACDelco <b>PF2257G</b> (GM 55594651; the 2012–2013 manuals print the earlier GM number 93185674), with WIX 57674 and FRAM CH10246 as the maker crosses. GM\'s manuals list PF2257G alone for 2012–2017 and PF2263G alone for 2018–2019, and both for 2020 — but the cap, not the year, decides. <b>Warning:</b> the two elements are not interchangeable and the wrong one can be bypassed entirely.'
},
{
partId: 'engine-air-filter', make: 'Chevrolet', model: 'Sonic', y0: 2012, y1: 2020,
title: 'Engine Air Filter — 2012–2020 Chevrolet Sonic',
oemBrand: 'GM (OEM)', oemPart: '96950990',
rows: [
{ brand: 'FRAM', part: 'CA11222', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=FRAM+CA11222+air+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'GM (OEM)', part: '96950990', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=GM+96950990+air+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Panel filter — GM <b>96950990</b> in every Sonic owner manual from 2012 through 2020, both engines; GM prints the ACDelco number <b>A3229C</b> for it from 2018 on. FRAM CA11222 is the maker cross for this GM number. No WIX row is published — two conflicting WIX numbers circulate for this filter. <b>Trap:</b> ACDelco A3140C is sold as a GM OE air filter but no GM source ties it to the Sonic.'
},
{
partId: 'cabin-air-filter', make: 'Chevrolet', model: 'Sonic', y0: 2012, y1: 2015,
title: 'Cabin Air Filter — 2012–2015 Chevrolet Sonic',
oemBrand: 'GM (OEM)', oemPart: '13271190 / ACDelco CF181',
rows: [
{ brand: 'GM (OEM)', part: '13271190', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=GM+13271190+cabin+air+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '24191', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=WIX+24191+cabin+air+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'CF10775', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=FRAM+CF10775+cabin+air+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Behind the glove box. GM <b>13271190</b> / ACDelco <b>CF181</b> from the Sonic owner manuals for 2012–2015, with WIX 24191 and FRAM CF10775 as the crosses for this GM number. <b>Trap:</b> from 2016 the Sonic takes CF184 instead — listings that show one cabin filter for all 2012–2020 Sonics blur a real split.'
},
{
partId: 'cabin-air-filter', make: 'Chevrolet', model: 'Sonic', y0: 2016, y1: 2020,
title: 'Cabin Air Filter — 2016–2020 Chevrolet Sonic',
oemBrand: 'GM (OEM)', oemPart: '13356914 / ACDelco CF184',
rows: [
{ brand: 'ACDelco (OEM)', part: 'CF184', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00KUL790S?tag=redemptionm06-20' },
{ brand: 'GM (OEM)', part: '13356914', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=GM+13356914+cabin+air+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Behind the glove box. GM <b>13356914</b> / ACDelco <b>CF184</b> from the genuine Sonic manuals for 2016–2020 (the split is at 2016, not 2017). No aftermarket row is published — the FRAM and Bosch numbers circulating for this filter are listing-grade only. <b>Trap:</b> CF181 fits 2012–2015 only; pages quoting the recycled 2015 manual get 2016+ cars wrong.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Sonic', engine: '1.8L', y0: 2015, y1: 2015,
title: 'Spark Plugs — 2015 Chevrolet Sonic (1.8L)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-120 (GM 55580961)',
rows: [
{ brand: 'ACDelco (OEM)', part: '41-120', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=ACDelco+41-120+spark+plug&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
qualifier: {
question: 'What is the 8th character of your VIN?',
helpText: 'The 2015 Sonic manual splits the 1.8L plug by engine code: VIN <b>H</b> is the LUW engine, VIN <b>G</b> is the LWE engine. The 8th character of the VIN (stamped at the base of the windshield) is the engine code.',
options: [
{ label: 'H — 1.8L LUW engine', useEntry: true },
{ label: 'G — 1.8L LWE engine', oemBrand: 'ACDelco (OEM)', oemPart: '41-122 (GM 55585534)',
rows: [
{ brand: 'ACDelco (OEM)', part: '41-122', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=ACDelco+41-122+spark+plug&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
note: 'The LWE engine takes 41-122 from 2015 on — the same plug the whole 1.8L range moved to for 2016.' }
]
},
companion: 'Set of 4, gap 0.024–0.028 in, preset — do not re-gap. The 2015 Sonic manual splits the 1.8L by engine code — answer the VIN question above. LUW (VIN H) takes ACDelco <b>41-120</b> (GM 55580961); LWE (VIN G) takes 41-122. OEM rows only — no aftermarket plug was verified in a maker catalog for this engine. The 2012–2014 1.8L plug assignment is not published yet: the early manuals print a single plug line that cannot be assigned by engine code, and one of them pairs this GM number with a different ACDelco number.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Sonic', engine: '1.8L', y0: 2016, y1: 2018,
title: 'Spark Plugs — 2016–2018 Chevrolet Sonic (1.8L)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-122 (GM 55585534)',
rows: [
{ brand: 'ACDelco (OEM)', part: '41-122', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=ACDelco+41-122+spark+plug&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 4, gap 0.024–0.028 in, preset — do not re-gap. ACDelco <b>41-122</b> (GM 55585534) from the Sonic manuals for 2016–2018 — GM moved the LUW engine to the LWE plug for 2016, so both 1.8L codes take this plug in these years. OEM row only. <b>Trap:</b> 41-120 is the 2015-and-earlier LUW plug, and the turbo car\'s hotter-running plug family is a different heat range — never swap 1.8 and 1.4T plugs.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Sonic', engine: '1.4L Turbo', y0: 2015, y1: 2020,
title: 'Spark Plugs — 2015–2020 Chevrolet Sonic (1.4L Turbo)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-121 (GM 55585517)',
rows: [
{ brand: 'NGK', part: '91039 (IFR7X7G)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=NGK+91039+IFR7X7G+spark+plug&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'ACDelco (OEM)', part: '41-121', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=ACDelco+41-121+spark+plug&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 4, gap 0.024–0.028 in, preset — do not re-gap. ACDelco <b>41-121</b> from the Sonic manuals for the 1.4L turbo (GM 55585517; the 2020 manual supersedes the GM number to 55576026 with the same ACDelco plug). NGK\'s cross data ties its IFR7X7G / 91039 to this ACDelco number and to the 2020 GM number. <b>Trap:</b> the 1.8L plug is a different heat range — never swap them. The 2012–2014 turbo plug is not published yet: the early manuals print no engine-split plug line.'
},
// Batch 376: Chevrolet Sonic depth — built 2026-12-08.
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Sonic', engine: '1.4L Turbo', y0: 2012, y1: 2020,
title: 'Engine Oil — 2012–2020 Chevrolet Sonic (1.4L Turbo — SAE 5W-30 dexos1, 4.2 qt)',
oemBrand: 'ACDelco spec', oemPart: 'SAE 5W-30 dexos1 — 4.2 qt (4.0 L) with filter',
rows: [
{ brand: 'ACDelco', part: 'dexos1 5W-30', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'dexos1 5W-30', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — verified across the whole run: the 2012 manual (Sec. 10-10) says <b>SAE 5W-30 is the best viscosity grade for the vehicle</b> and warns against 10W-30, 10W-40 or 20W-50; the 2020 book repeats the same 5W-30 line. Oil must be <b>licensed to the dexos1 specification</b>, and the capacity with filter is <b>4.0 L (4.2 qt)</b> in every book checked — 2012, 2013, 2014, 2015, 2017 and 2020. Below -29 C (-20 F), SAE 0W-30 dexos oil may be used for easier cold starting. <b>Wording drift, disclosed:</b> early books recommend ACDelco dexos1 Synthetic Blend; the 2020 book recommends dexos1 <b>full synthetic</b> — the spec and grade never change, only the blend wording. <b>Trap:</b> the 1.8L car takes MORE oil (4.8 qt) on the same grade — do not swap the capacities. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Chevrolet', model: 'Sonic', engine: '1.8L', y0: 2012, y1: 2017,
title: 'Engine Oil — 2012–2017 Chevrolet Sonic (1.8L — SAE 5W-30 dexos1, 4.8 qt)',
oemBrand: 'ACDelco spec', oemPart: 'SAE 5W-30 dexos1 — 4.8 qt (4.5 L) with filter',
rows: [
{ brand: 'Castrol', part: 'EDGE Extended Performance 5W-30 — 5-quart jug', dePick: true, price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00IPS3GMI?tag=redemptionm06-20' },
{ brand: 'Castrol', part: 'EDGE Extended Performance 5W-30 — 5-quart jug', dePick: true, price: '—', where: 'CarParts.com', nolisting: true },
{ brand: 'Castrol', part: 'EDGE Extended Performance 5W-30 — 5-quart jug', dePick: true, price: '—', where: 'ECS Tuning', nolisting: true },
{ brand: 'ACDelco', part: 'dexos1 5W-30', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'dexos1 5W-30', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the naturally aspirated 1.8L runs the same oil story as the turbo car, one size bigger: <b>SAE 5W-30 licensed to dexos1, 4.5 L (4.8 qt) with filter</b>, printed identically in the 2012, 2013, 2014, 2015 and 2017 manuals. Range is held to 2017, the last book checked that lists this engine — the 2020 book drops the 1.8L entirely (the engine was discontinued before 2020), so no later year is claimed here. <b>Trap:</b> filling this engine to the 1.4L turbo figure underfills it by over half a quart. <b>De\'s Pick:</b> Castrol EDGE Extended Performance 5W-30 is the oil De prefers to install — the Amazon row above is the verified 5-quart jug. Castrol rates it up to 25,000 miles; that 25,000-mile figure is Castrol\'s claim, and De\'s interval is 6,000 miles. One 5-quart jug covers the 4.8 qt fill with filter. Rows with no verified specific listing pinned stay grey.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Sonic', engine: '1.4L Turbo', y0: 2012, y1: 2020,
title: 'Coolant / Antifreeze — 2012–2020 Chevrolet Sonic (1.4L Turbo — DEX-COOL 50/50, 6.9 qt)',
oemBrand: 'ACDelco spec', oemPart: 'DEX-COOL 50/50 — system 6.9 qt (6.5 L)',
rows: [
{ brand: 'ACDelco', part: 'DEX-COOL Coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'DEX-COOL Coolant', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — every book checked (2012 through 2020) specifies a <b>50/50 mixture of clean, drinkable water and DEX-COOL coolant only</b>, and the 1.4L turbo system capacity is <b>6.5 L (6.9 qt)</b> in all of them, including the 2020 book where this is the only engine left. Never mix green conventional coolant into DEX-COOL. Capacities are system totals — fill to the reservoir marks and recheck after a heat cycle. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Chevrolet', model: 'Sonic', engine: '1.8L', y0: 2012, y1: 2017,
title: 'Coolant / Antifreeze — 2012–2017 Chevrolet Sonic (1.8L — DEX-COOL 50/50, 6.3 qt)',
oemBrand: 'ACDelco spec', oemPart: 'DEX-COOL 50/50 — system 6.3 qt (6.0 L)',
rows: [
{ brand: 'ACDelco', part: 'DEX-COOL Coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'DEX-COOL Coolant', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — same coolant as the turbo car (<b>50/50 clean drinkable water + DEX-COOL only</b>), smaller system: <b>6.0 L (6.3 qt)</b> in the 2012, 2013, 2014, 2015 and 2017 manuals. Range held to 2017, the last book listing this engine. <b>Trap:</b> the two Sonic engines differ by 0.6 qt of coolant — a chart that prints one Sonic capacity is wrong for one of the cars. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Chevrolet', model: 'Sonic', y0: 2012, y1: 2013,
title: 'Brake Fluid — 2012–2013 Chevrolet Sonic (DOT 3, GM 88863461)',
oemBrand: 'GM spec', oemPart: 'DOT 3 Hydraulic Brake Fluid — GM 88863461 (Canada 88863462)',
rows: [
{ brand: 'ACDelco', part: 'DOT 3 Brake Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'DOT 3 Brake Fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2012 and 2013 manuals list <b>DOT 3 Hydraulic Brake Fluid, GM Part No. 88863461 (Canada 88863462)</b> for the hydraulic brake/clutch system. The fluid itself never changes on this car — only the GM bottle number does (see the 2014–2017 and 2020 entries). Any fresh DOT 3 from a sealed container meeting the spec serves. Never substitute DOT 5 (silicone). No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Chevrolet', model: 'Sonic', y0: 2014, y1: 2017,
title: 'Brake Fluid — 2014–2017 Chevrolet Sonic (DOT 3, GM 19299818)',
oemBrand: 'GM spec', oemPart: 'DOT 3 Hydraulic Brake Fluid — GM 19299818 (Canada 19299819)',
rows: [
{ brand: 'ACDelco', part: 'DOT 3 Brake Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'DOT 3 Brake Fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2014, 2015 and 2017 manuals all list <b>DOT 3 Hydraulic Brake Fluid, GM Part No. 19299818 (Canada 19299819)</b> — a new bottle number for the same DOT 3 the early cars take (GM 88863461 in the 2012–2013 books). Any fresh DOT 3 from a sealed container meeting the spec serves. Never substitute DOT 5 (silicone). No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Chevrolet', model: 'Sonic', y0: 2020, y1: 2020,
title: 'Brake Fluid — 2020 Chevrolet Sonic (DOT 3, GM 19353126)',
oemBrand: 'GM spec', oemPart: 'DOT 3 Hydraulic Brake Fluid — GM 19353126 (Canada 19353127)',
rows: [
{ brand: 'ACDelco', part: 'DOT 3 Brake Fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'DOT 3 Brake Fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2020 manual (p.287) lists <b>DOT 3 Hydraulic Brake Fluid, GM Part No. 19353126 (Canada 19353127)</b>, the third bottle number of the run for the same DOT 3 fluid. Range is held to 2020, the year verified — the 2018–2019 books were not read this pass, so the change year from 19299818 is not claimed. Any fresh DOT 3 from a sealed container meeting the spec serves. Never substitute DOT 5 (silicone). No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Chevrolet', model: 'Sonic', y0: 2012, y1: 2020,
title: 'Transmission Fluid — 2012–2020 Chevrolet Sonic (Auto DEXRON-VI; Manual GM 19259104 from 2013)',
oemBrand: 'ACDelco spec', oemPart: 'Automatic: DEXRON-VI — Manual (2013+ books): GM 19259104 (Canada 19259105)',
rows: [
{ brand: 'ACDelco', part: 'Transmission Fluid (type by gearbox — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'Transmission Fluid (type by gearbox — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the automatic is simple and stable: <b>DEXRON-VI Automatic Transmission Fluid</b> in every book from 2012 to 2020. The manual gearbox has a disclosed wrinkle: the <b>2012 book prints no part number at all — its fluids table says only See your dealer</b> — while the 2013, 2014, 2015 and 2017 books specify <b>Manual Transmission Fluid, GM Part No. 19259104 (Canada 19259105)</b>. The 2020 book lists no manual-transmission fluid row. <b>Never put DEXRON-VI in the manual box or manual fluid in the automatic.</b> No dipstick service is presented as a routine owner top-up in these books. No verified specific listing yet — grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Chevrolet', model: 'Sonic', y0: 2012, y1: 2020,
title: 'Power Steering Fluid — 2012–2020 Chevrolet Sonic (NONE: Electric EPS)',
oemBrand: 'GM spec', oemPart: 'No power steering fluid — electric power steering (EPS)',
rows: [
{ brand: 'GM spec', part: 'Power steering fluid (none — electric steering)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Power steering fluid (none — electric steering)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'There is <b>no power steering fluid to buy or top up</b> on any Sonic: the 2012 manual (Sec. 9-4) states it directly — <b>Your vehicle has electric power steering. It does not have power steering fluid. Regular maintenance is not required.</b> No steering fluid appears in any year of the Recommended Fluids table, and the same EPS section is in the 2015 book. There is no steering reservoir under the hood. Heavy steering on this car is an electrical diagnosis, never a fluid top-up. Grey rows are placeholders only — there is nothing to buy.'
},
{
partId: 'washer-fluid', make: 'Chevrolet', model: 'Sonic', y0: 2012, y1: 2020,
title: 'Windshield Washer Fluid — 2012–2020 Chevrolet Sonic (Fill As Required)',
oemBrand: 'GM spec', oemPart: 'Automotive windshield washer fluid meeting regional freeze protection requirements',
rows: [
{ brand: 'GM spec', part: 'Washer fluid (fill as required)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Washer fluid (fill as required)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — one wording across the run: the Recommended Fluids tables (2012 Sec. 11-12 through the 2020 book, p.287) specify <b>automotive windshield washer fluid that meets regional freeze protection requirements</b>. <b>No reservoir capacity is printed in these books, so none is claimed.</b> Never put engine coolant in the washer reservoir. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Chevrolet', model: 'Sonic', y0: 2012, y1: 2020,
title: 'Key Fob (RKE Transmitter) Battery — 2012–2020 Chevrolet Sonic (CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2032 (3V lithium coin) or equivalent',
rows: [
{ brand: 'CR2032', part: 'CR2032 coin cell', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'CR2032', part: 'CR2032 coin cell', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified at both ends of the run: the 2012 manual (Sec. 2-4) says <b>Replace with a CR2032 or equivalent battery</b>, fitted <b>positive side facing up</b>, and the 2020 book repeats the same CR2032 instruction. A swap does not unpair the transmitter. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Chevrolet', model: 'Sonic', y0: 2012, y1: 2020,
title: 'Wheel Nuts — 2012–2020 Chevrolet Sonic (Torque 100 lb-ft / 140 N·m)',
oemBrand: 'GM spec', oemPart: 'Wheel nut torque 100 lb-ft (140 N·m)',
rows: [
{ brand: 'GM (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, cross-checked across SIX manual years — the capacities tables of the <b>2012, 2013, 2014, 2015, 2017 and 2020 Sonic manuals all print wheel nut torque 140 N·m (100 lb-ft)</b>, no split anywhere in the run. The nut thread size and hex are NOT printed in these manuals, so they are not claimed here — match the nuts on the car before ordering replacements. No verified specific listing yet — grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Chevrolet', model: 'Sonic', y0: 2012, y1: 2012,
title: 'Exterior Light Bulbs — 2012 Chevrolet Sonic (Low-Beam H11; Table in Note)',
oemBrand: 'GM spec', oemPart: 'Low-beam H11 / High-beam 9005LL — full bulb table in note',
rows: [
{ brand: 'GM spec', part: 'Exterior bulb set (see note for numbers)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Exterior bulb set (see note for numbers)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the Replacement Bulbs table of the 2012 Sonic manual (Sec. 10-32): <b>Low-Beam Headlamp H11; High-Beam Headlamp 9005LL; Front Parking/Turn Signal 7444NA; Rear Turn Signal 4157NAK; Stoplamp/Taillamp 7444LL; Back-Up Lamp 921; License Plate Lamp W5W LL; Rear Sidemarker 194LL</b>. <b>Held within the entry:</b> the fog lamp is NOT in the 2012 table — the table closes by sending unlisted bulbs to the dealer, so no fog number is claimed. Range is held to 2012, the book actually read — later-year tables were not retrieved this pass. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Chevrolet', model: 'Sonic', y0: 2012, y1: 2020,
title: 'A/C Refrigerant — 2012–2020 Chevrolet Sonic (Charge HELD, Label Governs; R-134a Named 2012–2013 Only)',
oemBrand: 'GM spec', oemPart: 'Refrigerant charge HELD — see the refrigerant label under the hood; type printed as R-134a in 2012–2013 books only',
rows: [
{ brand: 'GM spec', part: 'A/C refrigerant (spec held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'A/C refrigerant (spec held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Part-held entry, stated plainly. <b>Charge: held for every year</b> — all books checked defer it: <b>For the air conditioning system refrigerant type and charge amount, see the refrigerant label under the hood</b> (2014, 2015, 2017 and 2020 books, capacities sections). <b>Type: printed only early</b> — the 2012 and 2013 books head the row <b>Air Conditioning Refrigerant R134a</b> while still deferring the charge to the label. <b>No Sonic manual checked names R-1234yf</b>, so no changeover year is claimed either way: <b>read the label under the hood of the car in front of you before any A/C service</b> — it, not a chart, governs. A/C charging is weighed, licensed work. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Sonic', y0: 2012, y1: 2012,
title: 'Spark Plugs — 2012 Chevrolet Sonic (GM 55580961 / ACDelco 41-120 — Book Prints No Engine Split)',
oemBrand: 'GM (OEM)', oemPart: '55580961 (ACDelco 41-120) — gap 0.7 mm (0.028 in)',
rows: [
{ brand: 'ACDelco', part: '41-120', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: '41-120', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the 2012 manual Maintenance Replacement Parts table (Sec. 11-14): a SINGLE spark plug line, <b>GM 55580961 / ACDelco 41-120</b>, with the plug gap at <b>0.7 mm (0.028 in)</b> in the capacities section. <b>Disclosed limit:</b> the 2012 table does NOT split the plug by engine — the split first appears in the 2015 book (where 55580961 lines up with the 1.8L), but that later split is NOT back-dated here as fact for 2012; confirm the plug against the engine in the car before ordering. This entry fills the year gap ahead of the existing 2015+ Sonic plug entries. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Sonic', y0: 2013, y1: 2013,
title: 'Spark Plugs — 2013 Chevrolet Sonic (GM 55580961 / ACDelco 41-117 — ACDelco Number Differs From 2012 Book)',
oemBrand: 'GM (OEM)', oemPart: '55580961 (ACDelco 41-117 per the 2013 book) — gap 0.7 mm (0.028 in)',
rows: [
{ brand: 'ACDelco', part: '41-117', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: '41-117', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the 2013 manual Maintenance Replacement Parts table (Sec. 11-14), with a book-to-book conflict disclosed rather than flattened: the GM number is unchanged at <b>55580961</b>, but the 2013 book prints <b>ACDelco 41-117</b> where the 2012 book printed <b>41-120</b> for the same GM number. Both book figures are on record (see the 2012 entry); when the two disagree, <b>the GM number 55580961 is the safer ordering key</b>. Gap: <b>0.7 mm (0.028 in)</b> per the 2013 capacities section. Like the 2012 book, the 2013 table prints one plug line with no engine split — no engine is assigned here. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Sonic', y0: 2014, y1: 2014,
title: 'Spark Plugs — 2014 Chevrolet Sonic (GM 55585534 / ACDelco 41-122 — Book Prints No Engine Split)',
oemBrand: 'GM (OEM)', oemPart: '55585534 (ACDelco 41-122) — gap 0.60–0.70 mm (0.024–0.028 in)',
rows: [
{ brand: 'ACDelco', part: '41-122', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: '41-122', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the 2014 manual Maintenance Replacement Parts table (Sec. 11-14, read in the GM PDF itself): a single plug line, <b>GM 55585534 / ACDelco 41-122</b>, and the gap widens on paper to a range — <b>0.60–0.70 mm (0.024–0.028 in)</b> — where the 2012–2013 books printed a flat 0.7 mm. <b>Disclosed limit:</b> the 2014 table still prints no engine split; the 2015 book later lines 55585534 up with an 1.8L variant, but no engine is assigned to the 2014 number here. This entry completes the 2012–2014 plug gap ahead of the existing 2015+ entries. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel-filter', make: 'Chevrolet', model: 'Sonic', y0: 2012, y1: 2020,
title: 'Fuel Filter — 2012–2020 Chevrolet Sonic (HELD: No Service Spec in the Owner Books)',
oemBrand: 'GM spec', oemPart: 'Fuel filter spec HELD — no replacement part or interval printed in the owner manuals checked',
rows: [
{ brand: 'GM spec', part: 'Fuel filter (spec held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel filter (spec held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no fuel filter part number or service interval is printed here, on purpose:</b> the term fuel filter does not appear in the 2012 manual at all, it is absent from every Maintenance Replacement Parts table checked (2012–2020 books), and no fuel-filter replacement appears in the maintenance schedules read. That absence is consistent with a non-serviceable in-tank filter, but <b>no manual states that in words, so it is not claimed as fact here</b> — an OEM catalog or service-manual check is the route to settle it. Do not order a Sonic fuel filter off a generic chart. Grey rows are placeholders only.'
},
{
partId: 'serpentine-belt', make: 'Chevrolet', model: 'Sonic', y0: 2012, y1: 2020,
title: 'Serpentine (Accessory Drive) Belt — 2012–2020 Chevrolet Sonic (HELD: No Part Number in the Owner Books)',
oemBrand: 'GM spec', oemPart: 'Belt part number HELD — manuals print routing diagrams and an inspection note only',
rows: [
{ brand: 'GM spec', part: 'Accessory drive belt (spec held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Accessory drive belt (spec held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no belt part number is printed in any Sonic owner manual checked</b> (2012–2020 books print Engine Drive Belt Routing diagrams — separate diagrams for the 1.8L with A/C, 1.8L without A/C, and the 1.4L — but no number). What the books DO say, from the maintenance schedule: <b>visually inspect the accessory drive belts; inspect for fraying, excessive cracking, or damage and replace if needed</b>. Belt length differs by engine and A/C fitment, so match the belt on the car or an OEM catalog number before ordering — never a generic Sonic belt. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Chevrolet', model: 'Sonic', y0: 2012, y1: 2020,
title: 'Car Battery (12V) — 2012–2020 Chevrolet Sonic (HELD: Books Defer to the Battery Label)',
oemBrand: 'GM spec', oemPart: 'Battery group size HELD — see the replacement number on the original battery label',
rows: [
{ brand: 'GM spec', part: '12V battery (spec held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '12V battery (spec held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no battery group size is claimed here:</b> the 2012 manual Battery section (Sec. 10-23) says only <b>Refer to the replacement number shown on the original battery label when a new battery is needed</b>, and no book checked prints a BCI group size. Copy the number off the battery in the car, and match terminal layout and hold-down before buying — a wrong-group battery that almost fits is the classic Sonic parts-counter mistake. Grey rows are placeholders only.'
}
], [750,751,752,753,754,755,756,4939,4940,4941,4942,4943,4944,4945,4946,4947,4948,4949,4950,4951,4952,4953,4954,4955,4956,4957,4958]);
