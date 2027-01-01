RPF_REGISTER("nissan|maxima", [
{
partId: 'oil-filter', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Oil Filter — 2016–2023 Nissan Maxima (3.5L V6)',
oemBrand: 'Nissan (OEM)', oemPart: '15208-65F0E',
rows: [
{ brand: 'Nissan (OEM)', part: '15208-65F0E', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00HKSM1A2?tag=redemptionm06-20' },
{ brand: 'WIX', part: '51365XP', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00C5TCEMG?tag=redemptionm06-20' },
{ brand: 'FRAM', part: 'PH6607', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/373463596630?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Nissan (OEM)', part: '15208-65F0E', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/154653624293?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
qualifier: {
question: 'When was your Maxima built?',
helpText: 'The build month and year are on the driver\'s door-jamb label. Nissan bulletin <b>NPSB/24-808</b> puts Maxima (A36) cars <b>built Oct 2020 – Jul 2022</b> on a different oil filter — <b>15208-65F1B</b>, whose relief valve opens at 250 kPa — and says the usual 15208-65F0E (98 kPa) is <b>not a valid replacement</b> on those cars and may cause premature engine wear. The window covers most 2021–2022 cars, but the build date governs, not the model year.',
options: [
{ label: 'Built before Oct 2020, or Aug 2022 or later', useEntry: true },
{ label: 'Built Oct 2020 – Jul 2022', oemBrand: 'Nissan (OEM)', oemPart: '15208-65F1B',
rows: [
{ brand: 'Nissan (OEM)', part: '15208-65F1B', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=2016+Nissan+Maxima+Oil+Filter+15208-65F1B+Nissan&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Nissan Value Advantage', part: 'A5208-65F1PNW', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/198815768734?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
note: 'Cars built Oct 2020 – Jul 2022 take <b>15208-65F1B</b> (Value Advantage A5208-65F1PNW is Nissan\'s approved equivalent) — its bypass relief valve opens at <b>250 kPa</b>. The common 65F0E-spec crosses (FRAM PH6607, WIX 51365XP) are built to the 98 kPa spec and are <b>not</b> published for this variant until the makers confirm a cross for this number — the same hold as the Rogue 65F1E entry. <b>Trap:</b> 15208-65F1E is the Rogue\'s number, not this car\'s.' }
]
},
companion: 'Spin-on filter — Nissan <b>15208-65F0E</b> for Maximas built outside the Oct 2020 – Jul 2022 window (maker data names the Maxima for the PH6607 / WIX 51365XP crosses). <b>Build date matters:</b> cars built Oct 2020 – Jul 2022 take 15208-65F1B instead — answer the build-date question above. <b>Warnings:</b> FRAM PH7317 / WIX 57356 does NOT fit this car, and 15208-9E01A is the Titan/Armada V8 filter.'
},
{
partId: 'engine-air-filter', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Engine Air Filter — 2016–2023 Nissan Maxima (3.5L V6)',
oemBrand: 'Nissan (OEM)', oemPart: '16546-V0100 family (confirm current suffix by VIN)',
rows: [
{ brand: 'FRAM', part: 'CA4309', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0009H51MG?tag=redemptionm06-20' },
{ brand: 'WIX', part: '46116', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/145873003977?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'CA4309', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=2016+Nissan+Maxima+Engine+Air+Filter+CA4309+FRAM&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Panel filter — FRAM\'s fitment data names the Maxima for every year 2016–2023 for <b>CA4309</b>, and WIX <b>46116</b> crosses the same element; both maker rows are verified for this car. FRAM Amazon row first. The makers cross these rows to Nissan\'s 16546-V0100 family, but the current Nissan suffix could not be confirmed from a Nissan catalog — confirm it by VIN before ordering the OEM box rather than guessing. <b>Warnings:</b> 16546-4BA1A is the Rogue element and 16500-4RA0A is this car\'s air-cleaner housing, not the filter.'
},
{
partId: 'cabin-air-filter', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Cabin Air Filter — 2016–2023 Nissan Maxima',
oemBrand: 'Nissan (OEM)', oemPart: '27277-3JC1A',
rows: [
{ brand: 'EPAuto', part: 'CP776', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07MBR7G7R?tag=redemptionm06-20' },
{ brand: 'Nissan (OEM)', part: '27277-3JC1A', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=2016+Nissan+Maxima+Cabin+Air+Filter+27277-3JC1A+Nissan&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'CF11776', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=2016+Nissan+Maxima+Cabin+Air+Filter+CF11776+FRAM&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Behind the glove box — Nissan <b>27277-3JC1A</b> (suffixes -3JC1B/-3JC1C/-3JC2A/-9NM0A are the same filter); the EPAuto CP776 listing names the Maxima 2016–2023 against this exact OEM number, and FRAM <b>CF11776</b> / WIX WP10009 cross it in maker data. EPAuto Amazon row first. <b>Trap:</b> 27277-4M400 / FRAM CF10140 is the 2004–2008 Maxima filter.'
},
{
partId: 'spark-plugs', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Spark Plugs — 2016–2023 Nissan Maxima (3.5L V6)',
oemBrand: 'Nissan (OEM)', oemPart: 'FXE22HR-11 (DENSO type — Nissan box number held)',
rows: [
{ brand: 'DENSO', part: '3442 (FXE22HR11)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/298639302410?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'DENSO', part: 'FXE22HR-11', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/298639302410?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'DENSO', part: '3442 (FXE22HR11) (each — spark plug sold individually; buy 6 for the V6 job)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fspark-plug%2Fdenso%2Fnp3442' }
],
companion: 'Set of 6, iridium, gap 0.043 in. (1.1 mm), 105,000-mile interval. The Maxima owner\'s manual (2017 and 2023 read directly) specifies plug type <b>FXE22HR11</b> for the VQ35DE across the whole run, and DENSO\'s catalog pairs it with stock <b>3442</b>; the Nissan boxed number is held rather than guessed, and no NGK row is published until an NGK finder read verifies one for this car. <b>Traps:</b> FXE24HR11 is a different heat range, and 22401-1LA1C / DILKAR7B11 is the Armada/Titan V8 plug — neither fits this car.'
},
// Batch 319: Nissan Maxima 2016-2023 depth (10) + Toyota Avalon depth (12) — built 2026-12-08.
{
partId: 'engine-oil', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Engine Oil — 2016–2023 Nissan Maxima (3.5L V6, 0W-20)',
oemBrand: 'Nissan spec', oemPart: 'Genuine Nissan Motor Oil SAE 0W-20',
rows: [
{ brand: 'Nissan spec', part: '0W-20 (API certified)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: '0W-20 (API certified)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>SAE 0W-20</b> (API SN in the 2016–2020 manuals, SP in the 2023 manual), capacity <b>5-1/8 US qt (4.8 L) with filter</b> / 4-3/4 US qt (4.5 L) without, per the Maxima owner\'s manuals\' capacities tables — every year checked agrees. The 2016 manual also lists SAE 5W-30 conventional as an alternative. <b>Ignore</b> the 5.4 qt and 6.4 qt figures on aggregator pages — both contradict the manual. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Coolant / Antifreeze — 2016–2023 Nissan Maxima (Long Life Blue)',
oemBrand: 'Nissan (OEM)', oemPart: 'Genuine Nissan Long Life Antifreeze/Coolant (blue, pre-diluted) — product number held',
rows: [
{ brand: 'Nissan (OEM)', part: 'Long Life Blue coolant (pre-diluted)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Long Life Blue coolant (pre-diluted)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Maxima manuals specify <b>pre-diluted Genuine Nissan Long Life Antifreeze/Coolant (blue)</b> or equivalent; capacity <b>9.2 L (2-3/8 US gal) with reservoir</b>, factory-fill life 105,000 mi / 7 years. <b>Held:</b> the gallon product number (999MP-LB20P) could not be verified on a Nissan primary page this pass, so no number is printed. Do not mix with green coolant. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Transmission Fluid — 2016–2023 Nissan Maxima (CVT NS-3)',
oemBrand: 'Nissan (OEM)', oemPart: 'Genuine Nissan CVT Fluid NS-3',
rows: [
{ brand: 'Nissan (OEM)', part: 'CVT Fluid NS-3', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'CVT Fluid NS-3', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>Genuine Nissan CVT Fluid NS-3 only</b>; the manuals prohibit mixing and prohibit ATF/MTF in this CVT outright. <b>Held — capacity:</b> Nissan\'s manual lists no CVT capacity in any year checked, and the secondary figures in circulation (4.8 qt vs 9.2 qt) contradict each other, so no capacity is printed. Severe service (2023 manual): replace every 60,000 mi under rough/muddy/car-top-carrier use, or per CONSULT deterioration data. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Brake Fluid — 2016–2023 Nissan Maxima (DOT 3)',
oemBrand: 'Nissan spec', oemPart: 'Genuine Nissan Super Heavy Duty Brake Fluid / DOT 3',
rows: [
{ brand: 'Nissan spec', part: 'DOT 3 brake fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'DOT 3 brake fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Maxima manuals specify <b>Genuine Nissan Super Heavy Duty Brake Fluid or equivalent DOT 3</b>. Reservoir capacity differs slightly by year in the manual tables (0.43 L in the 2016 manual, 0.49 L in 2018/2019) — a real year-to-year difference, not an error. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Front Brake Pads — 2016–2023 Nissan Maxima (FMSI D1374)',
oemBrand: 'Nissan (OEM)', oemPart: 'OEM pad-set number held — verified shape: FMSI D1374',
rows: [
{ brand: 'PowerStop', part: 'Z17-1374 (D1374)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'PowerStop', part: 'Z17-1374 (D1374)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: 'P 56 058 (cross — see note)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'PowerStop', part: '17-1374 (front axle set, 2-wheel — Z17 series, FMSI D1374)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fpowerstop%2Fp15171374' }
],
companion: 'The front pad shape consensus across independent kit catalogs for 2016–2023 is <b>FMSI D1374</b> (PowerStop Z17-1374 family; front+rear coated kit CRK8059 covers this car), and no trim split (SR vs others) was found in any catalog searched. <b>Held:</b> the Nissan pad-set number — D1060-9N00A recurs in cross-references (with Brembo P 56 058) but was not verified on a Nissan Parts listing for this car, and cross sources also pair a D1338 shape against the same OE family, a conflict the makers\' own catalogs have not yet settled here — confirm the pad number and shape by VIN before ordering genuine pads. Rear pads, for reference from the same kit data: FMSI D905. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-rotors', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Front Brake Rotors — 2016–2023 Nissan Maxima (320 mm)',
oemBrand: 'Nissan (OEM)', oemPart: '320 mm x 28 mm vented — OEM rotor number cross-only (see note)',
rows: [
{ brand: 'Brembo', part: '09.B266.11 (320 mm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Brembo', part: '09.B266.11 (320 mm)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Brembo', part: '09.B266.11 (front rotor, sold each — order 2 for both sides; 320 mm)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-disc%2Fbrembo%2Fbr09b26611' }
],
companion: 'The front rotor is <b>320 × 28 mm</b> vented, 5×114.3, 68 mm bore — NiBK maker data and Brembo\'s <b>09.B266.11</b> (listed for this car) agree on the size. <b>Conflict disclosed:</b> discard/minimum thickness is <b>26 mm per NiBK vs 26.5 mm per Brembo</b> — measure and use the figure stamped on your rotor. The Nissan rotor numbers in the cross lists (40206-9N00A family) come from cross-reference data only, not a Nissan primary listing, so no single OEM number is printed as verified. Priced each — rotors are replaced in pairs. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: '12V Battery — 2016–2023 Nissan Maxima (Group 35, then Group 47/H5 from 2019)',
oemBrand: 'Nissan spec', oemPart: 'BCI Group 35 (2016–2018)',
rows: [
{ brand: 'Interstate', part: 'Group 35 battery (2016–2018)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Interstate', part: 'Group 35 battery (2016–2018)', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'What year is your Maxima?',
helpText: 'Nissan changed this car\'s battery group mid-generation: 2016–2018 cars take Group 35, 2019–2023 cars take the larger Group 47 / H5 case. Roundup pages claiming every 2016–2023 Maxima takes Group 35 are wrong for the later cars.',
options: [
{ label: '2016–2018 — Group 35', useEntry: true },
{ label: '2019–2023 — Group 47 / H5', oemBrand: 'Nissan spec', oemPart: 'BCI Group 47 (H5) (2019–2023)',
rows: [
{ brand: 'Interstate', part: 'Group 47 / H5 battery (2019–2023)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Interstate', part: 'Group 47 / H5 battery (2019–2023)', price: '—', where: 'eBay', nolisting: true }
],
note: '2019–2023 cars take <b>BCI Group 47 / H5</b> (OE rating 550 CCA in catalog data).' }
]
},
companion: 'Fitment entry — the year split (<b>Group 35 for 2016–2018, Group 47/H5 for 2019–2023</b>, OE 550 CCA both) is verified in AutoZone and PartsGeek fitment/catalog data. <b>Held:</b> a specific Interstate SKU per year — Interstate\'s own fitment line for this generation was not retrieved this pass, so the rows name the group, not an Interstate part number. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Front Wiper Blades — 2016–2023 Nissan Maxima (28″ driver / 16″ passenger)',
oemBrand: 'Nissan (OEM)', oemPart: '28 in driver / 16 in passenger (no rear wiper)',
rows: [
{ brand: 'Bosch', part: 'ICON 28A / 16A (front pair)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Bosch', part: 'ICON 28A / 16A (front pair)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Bosch', part: '28A (each — single 28 in blade, DRIVER side only; the passenger blade is a separate part)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fwiper-blade%2Fbosch%2Fbs28a' }
],
companion: 'Sizes from Bosch\'s own vehicle page for the 3.5L Maxima: <b>28 in driver (ICON 28A), 16 in passenger (ICON 16A)</b> — the sedan has no rear wiper. <b>Trap:</b> the often-guessed 17 in passenger size is wrong per Bosch — it is 16 in. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Key Fob Battery — 2016–2023 Nissan Maxima (CR2032)',
oemBrand: 'Nissan spec', oemPart: 'CR2032 (lithium)',
rows: [
{ brand: 'Nissan spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Maxima owner\'s manuals specify <b>CR2032 or equivalent</b> for the Intelligent Key, + side facing the bottom of the lower case (2023 manual wording, same in earlier manuals). No verified specific listing yet — grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Power Steering Fluid — 2016–2023 Nissan Maxima (Nissan E-PSF)',
oemBrand: 'Nissan (OEM)', oemPart: 'Genuine Nissan E-PSF — product number held',
rows: [
{ brand: 'Nissan (OEM)', part: 'E-PSF power steering fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'E-PSF power steering fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — this car\'s steering is <b>electro-hydraulic, not fully electric</b>: there is a power steering reservoir in the engine bay, and the manuals specify <b>Genuine Nissan E-PSF or equivalent</b>, warning that any other fluid will prevent the system from operating properly. Nissan lists no capacity (top up to the marks). <b>Held:</b> the E-PSF product number (999MP-EPSF00P) appeared only on a secondary site and is not printed as verified. No verified specific listing yet — grey rows.'
},
// Batch 592: Nissan Maxima 2016-2023 depth — built 2026-12-10.
{
partId: 'engine-specs', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Engine Specifications — 2016–2023 Nissan Maxima (3.5L VQ35DE V6, DOHC, Timing Chain)',
oemBrand: 'Nissan spec', oemPart: 'VQ35DE 3.5L 60-degree V6, DOHC, 3,498 cm3, bore x stroke 95.5 x 81.4 mm, firing order 1-2-3-4-5-6, timing chain',
rows: [
{ brand: 'Nissan spec', part: 'Engine specifications (VQ35DE)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Engine specifications (VQ35DE)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — 2016 Nissan manual (owners.nissanusa.com, 9-9) lists <b>VQ35DE, gasoline 4-cycle DOHC, 6-cylinder V-block slanted 60 degrees, 95.5 x 81.4 mm, 3,498 cm3, firing order 1-2-3-4-5-6, spark plug FXE22HR11 gap 0.043 in (1.1 mm), camshaft operation timing chain</b>; 2021/2023 manuals still name 3.5L 6 cylinder VQ35DE with 95.5 x 81.4 mm. One US engine all run — catalog carries no engine field for Maxima, matching existing entries. <b>Year changes elsewhere:</b> oil-filter build-date window Oct 2020-Jul 2022, battery group 2019, refrigerant 2021. China 2.5L is not this car. No verified specific listing — grey rows.'
},
{
partId: 'fuel', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Fuel — 2016–2023 Nissan Maxima (Premium 91 AKI RECOMMENDED, 87 Permitted — 18 gal)',
oemBrand: 'Nissan spec', oemPart: 'Unleaded premium at least 91 AKI recommended; at least 87 AKI regular may be used if premium not available, with possible decreased performance — tank 68 L (18 gal)',
rows: [
{ brand: 'Nissan spec', part: 'Fuel (91 AKI recommended)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Fuel (91 AKI recommended)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, wording exact: <b>premium is a RECOMMENDATION, not a requirement</b>. 2016 manual 9-5 and 2023 manual 10-4 both: Nissan recommends unleaded premium <b>at least 91 AKI</b> (RON 96); if not available, <b>you may use regular at least 87 AKI</b> (RON 91), but may notice decreased performance. Tank <b>68 L / 18 gal</b>. <b>Ethanol year change:</b> 2016 book says do not use E-15 or E-85; 2023 book prohibits fuel with <b>more than 15% ethanol</b> — follow YOUR year manual, never E85/leaded. Aggregator premium-required labels overstate the manual. No verified specific listing — grey rows.'
},
{
partId: 'washer-fluid', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Windshield Washer Fluid — 2016–2023 Nissan Maxima (4.2 L)',
oemBrand: 'Nissan spec', oemPart: 'Genuine Nissan Windshield Washer Concentrate Cleaner & Antifreeze fluid or equivalent — 4.2 L (1-1/8 gal)',
rows: [
{ brand: 'Nissan spec', part: 'Washer fluid (4.2 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Washer fluid (4.2 L)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — 2016 manual 9-4, 2021 and 2023 fluid tables all print <b>4.2 L (1-1/8 US gal), Genuine Nissan Windshield Washer Concentrate Cleaner & Antifreeze or equivalent</b>. Freeze-rate for your region; never coolant or household cleaner. No bottle number printed. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Lug Nuts / Wheel Nuts — 2016–2023 Nissan Maxima (83 ft-lb / 113 N·m)',
oemBrand: 'Nissan spec', oemPart: 'Wheel nut tightening torque 83 ft-lb (113 N·m)',
rows: [
{ brand: 'Nissan spec', part: 'Lug nuts (83 ft-lb)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Lug nuts (83 ft-lb)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — 2016 manual 8-38/39 and 2020/2023 manuals print <b>83 ft-lb (113 N·m)</b>; retighten after <b>600 miles (1,000 km)</b>, check at rotation (5,000 mi in 2016 book). <b>Conflict note:</b> a secondary torque site claims some early books print 112 N·m — the 2016 Nissan PDF read direct prints 113, so 113 is headlined; 83 ft-lb agrees. Nut thread/seat/part number not in manuals, none guessed. No verified specific listing yet — grey rows.'
},
{
partId: 'chassis-lubrication', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2016,
title: 'Chassis / Multi-Purpose Grease — 2016 Nissan Maxima (NLGI No. 2 Lithium Soap)',
oemBrand: 'Nissan spec', oemPart: 'Multi-purpose grease: NLGI No. 2 (lithium soap base)',
rows: [
{ brand: 'Nissan spec', part: 'Multi-purpose grease (NLGI No. 2)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Multi-purpose grease (NLGI No. 2)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry scoped 2016, the book read direct: fluids table 9-3, <b>multi-purpose grease — NLGI No. 2 (lithium soap base)</b>, no capacity. Not extended to later years without their grease line read. This is not CVT NS-3, E-PSF, or brake-caliper lubricant by assumption. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2020,
title: 'A/C Refrigerant — 2016–2020 Nissan Maxima (HFC-134a / R-134a)',
oemBrand: 'Nissan spec', oemPart: 'HFC-134a (R-134a) — charge amount on underhood label, not in manual',
rows: [
{ brand: 'Nissan spec', part: 'R-134a refrigerant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'R-134a refrigerant', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — <b>split at 2021</b>. 2016 manual 9-3/9-8, 2019 and 2020 manuals: must be charged with <b>HFC-134a (R-134a)</b>. Capacity printed as dashes — read the A/C specification label under the hood, no charge guessed. <b>Trap:</b> generic sites claiming 2017+ R-1234yf contradict the 2019/2020 Maxima manuals. Licensed recovery/recharge only. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Nissan', model: 'Maxima', y0: 2021, y1: 2023,
title: 'A/C Refrigerant — 2021–2023 Nissan Maxima (HFO-1234yf / R-1234yf)',
oemBrand: 'Nissan spec', oemPart: 'HFO-1234yf (R-1234yf) — charge amount on underhood label, not in manual',
rows: [
{ brand: 'Nissan spec', part: 'R-1234yf refrigerant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'R-1234yf refrigerant', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — 2021 manual (10-7), 2022 and 2023 manuals: <b>HFO-1234yf (R-1234yf)</b>, trained/certified service (SAE J2845 in late books), only new SAE J2842 evaporators where stated. Capacity dashes in manual — underhood label governs. Never R-134a cans or adapters. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2020,
title: 'A/C Compressor Oil — 2016–2020 Nissan Maxima (ND-OIL8, R-134a System)',
oemBrand: 'Nissan spec', oemPart: 'Genuine Nissan A/C System oil ND-OIL8 or equivalent',
rows: [
{ brand: 'Nissan spec', part: 'ND-OIL8 A/C oil', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'ND-OIL8 A/C oil', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — 2016 manual: <b>ND-OIL8 or equivalent</b> with R-134a; 2020: PAG Type ND-OIL8. <b>Wording note:</b> 2019 book read says Genuine Nissan A/C System Oil Type PAG without the ND number in the section retrieved — do not substitute ND-OIL12 from 2021+ cars. Amount not in owner manual. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Nissan', model: 'Maxima', y0: 2021, y1: 2023,
title: 'A/C Compressor Oil — 2021–2023 Nissan Maxima (ND-OIL12 PAG, R-1234yf)',
oemBrand: 'Nissan spec', oemPart: 'Genuine Nissan A/C System Oil Type ND-OIL12 (PAG) or equivalent',
rows: [
{ brand: 'Nissan spec', part: 'ND-OIL12 PAG A/C oil', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'ND-OIL12 PAG A/C oil', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — 2021, 2022, 2023 manuals all pair R-1234yf with <b>ND-OIL12 (PAG)</b>. ND-OIL8 belongs to the earlier R-134a scope; ND-OIL11 electric-compressor text in other Nissan manuals is not this car. Amount by component/service data, not guessed. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Tires — 2016–2023 Nissan Maxima (245/45R18 or 245/40R19 By Equipment)',
oemBrand: 'Nissan spec', oemPart: '245/45R18 or 245/40R19 (245/40WR19 shown in 2016 table) — confirm door placard',
rows: [
{ brand: 'Nissan spec', part: 'Tires (18 or 19 in)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Tires (18 or 19 in)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — 2016 manual 9-10 and 2023 manual 10-10 both list <b>245/45R18 and 245/40R19</b>. <b>Wheel change:</b> 2016 aluminum 18x8.5J / 19x8.5J, offset 50 mm; 2023 lists 18x8.0J, 19x8.0J and 19x8.5J, offset 50 mm — tire size alone does not prove wheel interchange. Confirm size, load/speed and pressure on YOUR placard; same size/design/speed/load as originally equipped. No tire chains per 2016 book. No verified specific listing yet — grey rows.'
},
{
partId: 'spare-tire-kit', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Spare Tire — 2016–2023 Nissan Maxima (T145/80D17 Temporary; Check Equipment)',
oemBrand: 'Nissan spec', oemPart: 'Temporary spare T145/80D17 on 17 x 4T steel, 60 psi — equipment varies, see note',
rows: [
{ brand: 'Nissan spec', part: 'Spare tire (T145/80D17 temp)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Spare tire (T145/80D17 temp)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — 2016 (9-10) and 2023 (10-10) list <b>T145/80D17, 17x4T steel</b>; 2016 book: temporary spare <b>60 psi (420 kPa), max 50 MPH, one at a time, no chains/trailer</b>, TPMS excludes spare. <b>Equipment trap:</b> 2016 table also lists an aluminum 19x8.5J spare wheel / 245/40R19 line, while 2023 retrieved table shows temporary steel only — look in YOUR trunk before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2016,
title: 'Exterior Light Bulbs — 2016 Nissan Maxima (Type A Halogen H11/H9 vs Type B LED Low)',
oemBrand: 'Nissan spec', oemPart: 'Type A: low H11 55W, high H9 65W; Type B: high H9, LED low (no bulb no.); turn 7444NA, fog H16 19W, W5W markers/plate, W21W stop/turn, W16W backup',
rows: [
{ brand: 'Nissan spec', part: 'Exterior bulbs (Type A vs B)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Exterior bulbs (Type A vs B)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry scoped 2016 only — manual 8-28 chart read direct. <b>Type A:</b> high H9 65W, low H11 55W. <b>Type B:</b> high H9, low/DRL dashes (LED, dealer). Turn <b>7444NA 28/8W</b>, side marker and license <b>W5W 5W</b>, fog <b>H16 19W</b>, rear stop/turn <b>W21W 21W</b>, backup <b>W16W 16W</b>; tail/side/high-mount dashes. 2019 refresh lamps not assumed — later years need their own chart. Identify Type A/B first. No verified specific listing yet — grey rows.'
},
{
partId: 'fuses-relays', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2016,
title: 'Fuses & Relays — 2016 Nissan Maxima (Engine + Passenger Blocks; Fusible Links Genuine Only)',
oemBrand: 'Nissan spec', oemPart: 'Fuse blocks in engine and passenger compartments plus fusible links — exact amperage on cover',
rows: [
{ brand: 'Nissan spec', part: 'Fuses (match cover rating)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Fuses (match cover rating)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified-context, 2016 book 8-22 to 8-24: engine-compartment fuse box, passenger fuse box, fuse puller in passenger block center; <b>never higher or lower amperage than cover</b>; melted fusible links replace with <b>only Genuine Nissan parts</b>. Form factor not named in text read, so photograph the fuse (leg length traps) and use YOUR cover map. Later years not extended. No verified specific listing yet — grey rows.'
},
{
partId: 'timing-chain', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Timing Chain — 2016–2023 Nissan Maxima — HELD (Chain Verified; Kit Number Not Verified)',
oemBrand: 'Nissan (OEM)', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Nissan (OEM)', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no chain/kit number printed. <b>Verified:</b> 2016 specs say <b>camshaft operation: timing chain</b> — there is no timing belt interval to sell. A real job needs chains, guides, tensioners, seals and one-time hardware by VIN, plus oil-pressure diagnosis; VQ35DE kits span many generations and Altima/Murano/Pathfinder crosses are not proof for A36. Nissan OEM catalog line not verified this pass. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Rear Brake Pads — 2016–2023 Nissan Maxima — HELD (OEM Number Not Verified)',
oemBrand: 'Nissan (OEM)', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Nissan (OEM)', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Nissan pad-set number printed. Existing front-pads entry notes kit data suggesting rear FMSI D905, but that was reference kit data, not a Nissan catalog or pad-maker line verified for this entry, so it is not promoted to a verified shape here. Confirm by VIN, parking-brake design and pad photo; include hardware/clips. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Rear Brake Rotors — 2016–2023 Nissan Maxima — HELD (Diameter/Number Not Verified)',
oemBrand: 'Nissan (OEM)', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Nissan (OEM)', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> manuals publish no rotor diameter/thickness and no Nissan catalog rotor line was verified. Front is 320 mm in the existing entry — never carry that rearward. Measure diameter, thickness, hat/parking-brake surface and confirm by VIN; replace in pairs. Grey rows are placeholders only.'
},
{
partId: 'drive-belt', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Drive Belt — 2016–2023 Nissan Maxima — HELD (Number/Length Not Verified)',
oemBrand: 'Nissan (OEM)', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Nissan (OEM)', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> 2016 manual shows drive-belt location (8-18) and service guide says check wear/fraying/cracking/tension, but no number or length. VQ35DE belts differ by application/accessories. Photograph routing, record belt printing, confirm by VIN, inspect tensioner/idlers. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Thermostat — 2016–2023 Nissan Maxima — HELD (Conflicting Cross Numbers; Metal Hunt Owed)',
oemBrand: 'Nissan (OEM)', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Nissan (OEM)', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> secondary guides list multiple OE families across 2003-2023 Maxima and disagree on integrated housing; none verified on a Nissan catalog line for A36, so no number/temperature printed. <b>Verified context:</b> blue Long Life coolant, 9.2 L with reservoir. <b>Metal-over-plastic:</b> housing material hunt not done, no no-metal claim. Include seal/gasket. Grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Ignition Coils — 2016–2023 Nissan Maxima — HELD (Cross-Only 22448 Families)',
oemBrand: 'Nissan (OEM)', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Nissan (OEM)', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> marketplace crosses circulate several 22448-JA1x suffixes and UF550 across 2009-2023 Maxima/Murano/Pathfinder, with other VQ coils (8J115, JA00x) mixed in — cross-only, no Nissan catalog line verified, so no suffix printed as verified. Six coil-on-plug; plugs are FXE22HR11. Diagnose misfire/coil swap, confirm connector and VIN. Grey rows are placeholders only.'
},
{
partId: 'transmission-filter', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Transmission Filter — 2016–2023 Nissan Maxima CVT — HELD (NS-3; Filter Not Verified)',
oemBrand: 'Nissan (OEM)', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Nissan (OEM)', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no filter/strainer number printed. <b>Verified:</b> CVT fluid is <b>Genuine Nissan CVT Fluid NS-3 only, do not mix</b> (2016 9-3; 2023 table), capacity dashes in manuals. Manuals do not name a serviceable pan filter or seal set; do not buy ATF, NS-2, or a generic Jatco kit by resemblance. Confirm unit, filter, pan gasket/O-rings and level procedure by VIN before draining. Grey rows are placeholders only.'
},
// Batch 2902: engine/transmission assemblies (340-tree reopen) - 2026-12-31
{
partId: 'engine-assembly', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Engine Assembly (Complete / Long Block) \u2014 2016-2023 Nissan Maxima',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Nissan source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2902-2906). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This pick takes ONE engine for 2016-2023, per this catalog\'s verified entries: the 3.5L V6 (the oil-filter, air-filter and spark-plug entries are all scoped to that 3.5L V6; plug type FXE22HR-11 DENSO type). No other engine is catalogued for this pick - do not substitute a 2.5L or a V8 assembly. Order by the VIN and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2902: engine/transmission assemblies (340-tree reopen) - 2026-12-31
{
partId: 'transmission-assembly', make: 'Nissan', model: 'Maxima', y0: 2016, y1: 2023,
title: 'Transmission Assembly (Complete) \u2014 2016-2023 Nissan Maxima',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Nissan source read in this build (2026-12-31 engine/transmission assembly stocking, batches 2902-2906). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this car actually takes, per this catalog\'s verified fluid entry: a CVT on Genuine Nissan CVT Fluid NS-3 only - the manuals prohibit mixing and prohibit ATF/MTF in this CVT outright, and no CVT capacity is printed in this catalog because Nissan\'s manual lists none and secondary figures contradict each other. No conventional automatic or manual is catalogued for this pick. Order by the VIN, and CVT programming / adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [709,710,711,712,3747,3748,3749,3750,3751,3752,3753,3754,3755,3756,9189,9190,9191,9192,9193,9194,9195,9196,9197,9198,9199,9200,9201,9202,9203,9204,9205,9206,9207,9208,54681,54682]);
