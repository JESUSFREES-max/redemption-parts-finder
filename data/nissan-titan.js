RPF_REGISTER("nissan|titan", [
{
partId: 'oil-filter', make: 'Nissan', model: 'Titan', y0: 2017, y1: 2024,
title: 'Oil Filter — 2017–2024 Nissan Titan (5.6L V8)',
oemBrand: 'Nissan (OEM)', oemPart: '15208-9E01A',
rows: [
{ brand: 'Nissan (OEM)', part: '15208-9E01A', price: 'See today’s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00ESTFM8Y?tag=redemptionm06-20' },
{ brand: 'WIX', part: '57356XP', price: 'See today’s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00C5SZN9S?tag=redemptionm06-20' },
{ brand: 'FRAM', part: 'PH7317', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/itm/327066641328?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Nissan (OEM)', part: '15208-9E01A', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/itm/154653615067?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter. The Titan 5.6L takes <b>15208-9E01A</b> (replacing 15208-9E000). FRAM’s own catalog lists its 7317 family for the 2017–2024 Titan; WIX’s application data gives 57356/57356XP for this truck (its generic PH7317 interchange points to a different-height filter — the application number is the one to order). <b>Do NOT use 15208-65F0E</b> — that smaller filter fits Nissan’s 4-cylinder/V6 cars, not this V8.'
},
{
partId: 'engine-air-filter', make: 'Nissan', model: 'Titan', y0: 2017, y1: 2023,
title: 'Engine Air Filter — 2017–2023 Nissan Titan (5.6L V8)',
oemBrand: 'Nissan (OEM)', oemPart: '16546-EZ31A',
rows: [
{ brand: 'Nissan (OEM)', part: '16546-EZ31A', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=2017+Nissan+Titan+Engine+Air+Filter+16546-EZ31A+Nissan&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'CA12168', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=2017+Nissan+Titan+Engine+Air+Filter+CA12168+FRAM&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Champion', part: 'WAF5273', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Champion Laboratories’ application guide lists <b>16546-EZ31A</b> for the 2017 Titan 5.6L. <b>One letter matters:</b> Titan XD gas takes 16546-EZ31<b>B</b> and the XD diesel takes 16546-EZ40A — neither fits this truck. 16546-7S000 is the old 2004–2015 Titan filter. The 2024 model year is not published yet — its air filter was not confirmed in a primary Nissan source this pass.'
},
{
partId: 'spark-plugs', make: 'Nissan', model: 'Titan', y0: 2017, y1: 2024,
title: 'Spark Plugs — 2017–2024 Nissan Titan (5.6L V8)',
oemBrand: 'Nissan (OEM)', oemPart: '22401-1LA1C',
rows: [
{ brand: 'NGK', part: 'DILKAR7B11', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/itm/364066642178?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Nissan (OEM)', part: '22401-1LA1C', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/itm/820422712666?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 8, gap 0.043 in (1.1 mm). Nissan’s Titan manuals specify the NGK <b>DILKAR7B11</b> for the 5.6L VK56VD — the plug Nissan sells as <b>22401-1LA1C</b> (cross-verified on the same engine in the QX80). The Titan XD diesel has no spark plugs.'
},
// Batch 268: Nissan Titan/Armada depth (20) — built 2026-12-08.
{
partId: 'engine-oil', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2017, y1: 2024,
title: 'Engine Oil — 2017–2024 Nissan Titan (5.6L V8, 0W-20, 6-7/8 qt)',
oemBrand: 'Nissan spec', oemPart: 'SAE 0W-20 SN / SP (GF-6)',
rows: [
{ brand: 'Nissan spec', part: '0W-20 engine oil', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: '0W-20 engine oil', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Titan Owner\'s Manual (Technical Information, capacities table) specifies <b>Genuine NISSAN Motor Oil 0W-20</b> or equivalent for the 5.6L VK56VD. <b>Capacity: 6.5 L / 6-7/8 qt with filter</b> (6.2 L / 6-1/2 qt without), identical in the 2020 and 2023 manuals. <b>Grade note:</b> the 2020 manual prints API SN, the 2023 manual prints SP — the viscosity never changed, so any 0W-20 meeting SN/SP is the manual fill. Do NOT use the old first-gen Titan\'s 5W-30 habit on this engine. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Nissan', model: 'Titan', y0: 2017, y1: 2024,
title: 'Coolant / Antifreeze — 2017–2024 Nissan Titan (Nissan Blue Long Life, 999MP-L25500P)',
oemBrand: 'Nissan (OEM)', oemPart: '999MP-L25500P (Blue Long Life, pre-diluted)',
rows: [
{ brand: 'Nissan (OEM)', part: '999MP-L25500P', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '999MP-L25500P', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Owner\'s Manual specifies <b>pre-diluted Genuine NISSAN Long Life Antifreeze/Coolant (blue)</b> or equivalent; the genuine product is <b>999MP-L25500P</b>, a 50/50 pre-mix (that number is Nissan\'s Blue Long Life coolant in Nissan\'s own TSB parts tables, NTB15-020 / NTB23-064B) — do not add water. <b>Capacity:</b> 13.4 L / 3-1/2 gal with reservoir for the regular Titan (Titan XD is 13.2 L), per the manual. Never mix with green conventional coolant. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Nissan', model: 'Titan', y0: 2017, y1: 2019,
title: 'Transmission Fluid — 2017–2019 Nissan Titan (7-speed auto, Matic S ATF)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN Matic S ATF',
rows: [
{ brand: 'Nissan spec', part: 'Matic S ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Matic S ATF', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2017–2019 truck\'s 7-speed automatic (RE7R01B) takes <b>Genuine NISSAN Matic S ATF ONLY</b>, per the 2017 Owner\'s Manual, which warns non-equivalent fluid may damage the transmission. <b>Trap:</b> the 2020+ Titan\'s 9-speed takes Matic P — the two fluids are NOT interchangeable, so check the year before ordering. Nissan prints no ATF capacity in the owner\'s manual, so none is stated here. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Nissan', model: 'Titan', y0: 2020, y1: 2024,
title: 'Transmission Fluid — 2020–2024 Nissan Titan (9-speed auto, Matic P ATF)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN Matic P ATF',
rows: [
{ brand: 'Nissan spec', part: 'Matic P ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Matic P ATF', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2020+ truck\'s 9-speed automatic (GE9R01A) takes <b>Genuine NISSAN Matic P ATF or equivalent ONLY</b>, per the 2020 and 2023 Owner\'s Manuals. <b>Trap:</b> the 2017–2019 Titan\'s 7-speed takes Matic S — Matic S is NOT the 9-speed fill, whatever a generic listing says. Nissan prints no ATF capacity in the owner\'s manual, so none is stated here. No verified specific listing yet — grey rows.'
},
{
partId: 'differential-fluid', make: 'Nissan', model: 'Titan', y0: 2020, y1: 2024,
title: 'Differential Fluid — 2020–2024 Nissan Titan (Synthetic GL-5 75W-85)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN Differential Oil Synthetic GL-5 75W-85',
rows: [
{ brand: 'Nissan spec', part: 'GL-5 75W-85 synthetic gear oil', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'GL-5 75W-85 synthetic gear oil', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — per the 2020 and 2023 Owner\'s Manuals, both axles take <b>Genuine NISSAN Differential Oil Synthetic GL-5 75W-85</b>. <b>Capacities (regular Titan):</b> front 1.25 L / 2-5/8 pt, rear 2.3 L / 4-7/8 pt (Titan XD is larger — 1.51 L front / 2.6 L rear — and takes the same spec). <b>Year split, honestly:</b> the 2017 manual specified Hypoid Super-CT Synthetic GL-5 <b>75W-90</b> for the 2017–2019 trucks — if your truck is 2017–2019, its manual\'s 75W-90 spec is the one to follow. 2WD trucks have the rear axle only. No verified specific listing yet — grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Nissan', model: 'Titan', y0: 2017, y1: 2024,
title: 'Transfer Case Fluid — 2017–2024 Nissan Titan 4WD (ATF D3M, 1.5 L)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN ATF D3M',
rows: [
{ brand: 'Nissan spec', part: 'ATF D3M', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'ATF D3M', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — 4WD trucks only: the transfer case takes <b>Genuine NISSAN ATF D3M</b> or equivalent, <b>1.5 L / 1-5/8 qt</b> for the regular Titan (Titan XD 1.8 L / 1-7/8 qt), per the 2017, 2020 and 2023 Owner\'s Manuals. It is an ATF fill, NOT gear oil — do not use the differential oil here, and ignore any listing claiming this case takes Matic S; three manuals say D3M. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Nissan', model: 'Titan', y0: 2017, y1: 2024,
title: 'Brake Fluid — 2017–2024 Nissan Titan (DOT 3)',
oemBrand: 'Nissan spec', oemPart: 'DOT 3 (Nissan Super Heavy Duty Brake Fluid)',
rows: [
{ brand: 'Nissan spec', part: 'DOT 3 brake fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'DOT 3 brake fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>Genuine NISSAN Super Heavy Duty Brake Fluid or equivalent DOT 3</b>, per the Titan Owner\'s Manual fluids table (2023 manual read directly). Top up only from a sealed container; brake fluid absorbs water and Nissan schedules replacement on time, not just condition. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Nissan', model: 'Titan', y0: 2017, y1: 2024,
title: 'Cabin Air Filter — 2017–2024 Nissan Titan (WIX 24479)',
oemBrand: 'WIX', oemPart: '24479',
rows: [
{ brand: 'WIX', part: '24479', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'WIX', part: '24479', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CF10743', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Single panel behind the glove box. WIX application data names the <b>Titan 2017–2020</b> (and Titan XD 2016–2019) for <b>WIX 24479</b> (charcoal version 24479XP), and WIX interchange data crosses 24479 directly to <b>FRAM CF10743</b>, whose application listings run the Titan to 2024 — the same verified pair this catalog publishes for the Armada. <b>Held, honestly:</b> Nissan\'s own catalog number is NOT published here — two OEM families (27277-EG025 vs 27277-1CA0A / 27277-4HH0A) appear in cross listings for these trucks and the conflict is unresolved. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2017, y1: 2024,
title: 'Front Brake Pads — 2017–2024 Nissan Titan (5.6L V8, FMSI D1509)',
oemBrand: 'Bendix', oemPart: 'CFC1509 (FMSI D1509)',
rows: [
{ brand: 'Bendix', part: 'CFC1509 Priority1', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Bendix', part: 'CFC1509 Priority1', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Bosch', part: 'BP1509 QuietCast', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front shape <b>FMSI D1509</b> — Bendix Priority1 <b>CFC1509</b> application data names the Titan across the run (2017, 2019, 2021, 2022, 2024 listed), and Bosch QuietCast <b>BP1509</b> / Bosch Blue BE1509H are the same D1509 shape — the pad family this catalog already verifies on the Armada and QX80. <b>Held:</b> Nissan\'s own pad-kit number for this truck was not verified in a Nissan catalog this pass, so none is printed — order by the D1509 shape and compare the old pads before fitting. This is a heavy truck — use proper lifting equipment. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2017, y1: 2024,
title: 'Rear Brake Pads — 2017–2024 Nissan Titan (5.6L V8, FMSI D2032)',
oemBrand: 'Power Stop', oemPart: '16-2032 (FMSI D2032)',
rows: [
{ brand: 'Power Stop', part: '16-2032 Z16', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Power Stop', part: '16-2032 Z16', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Raybestos', part: 'EHT2032H Element3', price: '—', where: 'eBay', nolisting: true },
{ brand: 'PowerStop', part: '16-2032 (rear axle set — FMSI D2032)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fpowerstop%2Fp15162032' }
],
companion: 'Rear shape <b>FMSI D2032</b> — Power Stop catalogs its Z16 <b>16-2032</b> (truck version Z36-2032) for the 2017–2024 Titan, and Raybestos Element3 <b>EHT2032H</b> covers the shape for 2017–2019. <b>Do not confuse</b> this with the Armada\'s rear D1510 shape — same engine family, different rear brakes. <b>Held:</b> Nissan\'s own rear pad number was not verified in a Nissan catalog this pass, so none is printed. Compare shape against the old pads before fitting. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Nissan', model: 'Titan', y0: 2017, y1: 2024,
title: 'Wiper Blades — 2017–2024 Nissan Titan (24 in driver / 21 in passenger)',
oemBrand: 'Bosch', oemPart: '24 in (driver) / 21 in (passenger)',
rows: [
{ brand: 'Bosch', part: '24 in beam blade (driver)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Bosch', part: '21 in beam blade (passenger)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Pair of two different sizes: <b>24 in driver side, 21 in passenger side</b>, J-hook fitting — Bosch blade application data for the Titan / Titan XD lists a 24 in front-left and a 21 in front-right, corroborated by multiple fitment listings for the 2017–2024 truck. One secondary article claims a 20 in passenger blade for the XD — the Bosch application data says 21 in, and 21 in is what is published here. No rear wiper (pickup). No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Nissan', model: 'Titan', y0: 2017, y1: 2024,
title: '12V Battery — 2017–2024 Nissan Titan (Group 48 / H6 — match the old label)',
oemBrand: 'Interstate fitment', oemPart: 'Group 48 / H6 (AGM/EFB)',
rows: [
{ brand: 'Interstate', part: 'MTX-48/H6-EFB (Group 48/H6)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Interstate', part: 'MTX-48/H6-EFB (Group 48/H6)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Battery group <b>48 / H6</b> — Interstate Batteries\' own fitment data lists its <b>MTX-48/H6-EFB</b> for every Titan year 2017–2024, and independent fitment services citing Interstate data agree on H6. <b>Conflict disclosed:</b> many blogs and retailers claim 24F, 27F or H7 for these trucks — those trace to first-gen (2004–2015) Titan data carried forward; the manufacturer fitment for THIS generation is H6/48. Nissan\'s own battery part number is held (candidates rest on secondary cross-references only). MATCH the group size and terminal layout on your old battery\'s label before ordering. No verified specific listing yet — grey rows.'
},
// Batch 566: Nissan Titan 2020-2024 5.6L V8 depth — built 2026-12-10.
{
partId: 'engine-specs', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Engine Specifications — 2020–2024 Nissan Titan 5.6L (VK56VD — 5,552 cc / 11.2:1)',
oemBrand: 'Nissan spec', oemPart: 'VK56VD (5.6 L, DOHC 32-valve V8, direct injection) — displacement 5,552 cc; bore × stroke 98.0 × 92.0 mm; compression ratio 11.2:1; firing order 1-8-7-3-6-5-4-2; rated 400 hp @ 5,800 rpm and 413 lb-ft @ 4,000 rpm on premium fuel (2020–2024)',
rows: [
{ brand: 'Nissan spec', part: 'Engine specifications (VK56VD 5.6L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Engine specifications (VK56VD 5.6L)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — use this entry to confirm WHICH engine a Titan has before ordering from any other entry. The 2020–2024 Titan\'s only engine is the <b>VK56VD 5.6 L Endurance V8</b>: 5,552 cc, 98 × 92 mm, 11.2:1, direct injection with VVEL/CVTCS, timing-chain drive, rated <b>400 hp / 413 lb-ft on premium fuel</b> for this whole run and paired only with the 9-speed automatic. <b>Traps:</b> the 2017–2019 rating (390 hp) and its 7-speed do not apply here, and there is NO diesel, V6 or hybrid Titan in 2020–2024 — the old Titan XD Cummins diesel ended after 2019. The Titan was discontinued after 2024, so no 2025+ scope exists. No part number applies to a specification. No verified specific listing — grey rows.'
},
{
partId: 'fuel', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Fuel — 2020–2024 Nissan Titan 5.6L (Premium 91 AKI Recommended — 26 US gal)',
oemBrand: 'Nissan spec', oemPart: 'Unleaded gasoline, premium 91 AKI recommended for the full 400 hp rating — tank 98.4 L (26 US gal)',
rows: [
{ brand: 'Nissan spec', part: 'Fuel (91 AKI premium recommended)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Fuel (91 AKI premium recommended)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the manuals\' fuel and capacities data give this truck a <b>98.4 L (26 US gal)</b> tank, and the 400 hp / 413 lb-ft ratings for 2020–2024 are quoted <b>on premium fuel (91 AKI)</b>; the 2023 manual\'s fuel guidance is to use premium rated at least 91 AKI. <b>Never use E-15, E-85 or leaded gasoline</b> in this direct-injection V8. No fuel part number exists or is printed. No verified specific listing — grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Power Steering Fluid — 2020–2024 Nissan Titan 5.6L (Genuine NISSAN PSF II — No Capacity Printed)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN PSF II or equivalent (no capacity printed — fill to the reservoir COLD/HOT marks)',
rows: [
{ brand: 'Nissan spec', part: 'Power steering fluid (PSF II)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Power steering fluid (PSF II)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the fluids table in the 2020 manual (confirmed in the 2022 and 2023 books) specifies <b>Genuine NISSAN PSF II or equivalent</b> and prints NO capacity. The DIY section sets the level by temperature: between <b>COLD MAX and COLD MIN at 32–86°F</b>, or at the <b>HOT MAX line at 122–176°F</b>, checked with the engine stopped. <b>Traps:</b> this truck keeps HYDRAULIC power steering — do not assume electric steering from newer Nissans — and do not reuse drained fluid or overfill. No verified specific listing yet — grey rows.'
},
{
partId: 'washer-fluid', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Windshield Washer Fluid — 2020–2024 Nissan Titan 5.6L (Reservoir 4.5 L / 1-1/4 gal)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN Windshield Washer Concentrate Cleaner & Antifreeze or equivalent — reservoir 4.5 L (1-1/4 US gal)',
rows: [
{ brand: 'Nissan spec', part: 'Windshield washer fluid (4.5 L reservoir)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Windshield washer fluid (4.5 L reservoir)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — unlike many cars, the Titan manual DOES print this one: the fluids table gives the windshield-washer reservoir at <b>4.5 L (1-1/4 US gal)</b> and calls for <b>Genuine NISSAN Windshield Washer Concentrate Cleaner &amp; Antifreeze or equivalent</b>. Use a winter-rated fluid where temperatures freeze; never plain water in a freezing climate. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'A/C Refrigerant — 2020–2024 Nissan Titan 5.6L (HFO-1234yf / R-1234yf — Charge on Underhood Label)',
oemBrand: 'Nissan spec', oemPart: 'HFO-1234yf (R-1234yf) or equivalent (no charge quantity printed in the owner manual — the underhood A/C label governs)',
rows: [
{ brand: 'Nissan spec', part: 'A/C refrigerant (R-1234yf)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'A/C refrigerant (R-1234yf)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the manuals\' refrigerant recommendations state the system <b>must be charged with HFO-1234yf (R-1234yf)</b> and the matching PAG oil (see the A/C compressor oil entry), warning that any other refrigerant or oil may cause severe damage requiring replacement of all A/C components. <b>Held within a verified entry:</b> the owner manuals print NO gram charge, so none is stated — the authority for YOUR truck is its <b>underhood A/C label</b>. R-1234yf and R-134a fittings and oils do not interchange. A/C charging is weighed, licensed work. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-compressor-oil', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'A/C Compressor Oil — 2020–2024 Nissan Titan 5.6L (Genuine NISSAN A/C System Oil Type PAG — VC100yf)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN A/C System Oil Type PAG (VC100yf oil) or equivalent',
rows: [
{ brand: 'Nissan spec', part: 'A/C compressor oil (PAG VC100yf)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'A/C compressor oil (PAG VC100yf)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the fluids table and the refrigerant recommendations in the 2020 manual (same wording family in later books) specify <b>Genuine NISSAN A/C System Oil Type PAG (VC100yf oil) or equivalent</b>, paired only with R-1234yf refrigerant. <b>Trap:</b> the PAG oils sold for R-134a systems are NOT this oil — mixing refrigerant/oil families can destroy the whole system, per the manual\'s own caution. Add oil only by the service procedure when components are replaced. No verified specific listing yet — grey rows.'
},
{
partId: 'chassis-lubrication', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Chassis Lubrication — 2020–2024 Nissan Titan 5.6L (Multi-Purpose Grease NLGI No. 2, Lithium Soap Base)',
oemBrand: 'Nissan spec', oemPart: 'Multi-purpose grease — NLGI No. 2 (Lithium Soap base) or equivalent',
rows: [
{ brand: 'Nissan spec', part: 'Chassis grease (NLGI No. 2 lithium)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Chassis grease (NLGI No. 2 lithium)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the fluids table in the Titan manuals lists <b>multi-purpose grease NLGI No. 2 (Lithium Soap base) or equivalent</b> as this truck\'s chassis-lubrication spec, with no quantity printed. Apply only at the fittings the service procedure names; most joints on this generation are sealed — do not invent grease points that are not there. No verified specific listing yet — grey rows.'
},
{
partId: 'front-differential-fluid', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Front Differential Gear Oil — 2020–2024 Nissan Titan 5.6L 4WD (Synthetic GL-5 75W-85 — 1.25 L, Non-XD)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN Differential Oil Synthetic GL-5 75W-85 — front differential (non-XD) 1.25 L (2-5/8 pt)',
rows: [
{ brand: 'Nissan spec', part: 'Front differential gear oil (GL-5 75W-85, 1.25 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Front differential gear oil (GL-5 75W-85, 1.25 L)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — 4WD trucks only. Per the 2020 and 2023 manuals, the front differential takes <b>Genuine NISSAN Differential Oil Synthetic GL-5 75W-85 ONLY</b> at <b>1.25 L (2-5/8 pt)</b> for the regular (non-XD) Titan; Nissan warns non-equivalent fluid may damage the differential and is not warranty-covered. <b>Traps:</b> the XD figure is 1.51 L — a different truck — and the 2017–2019 spec was 75W-90, not this 75W-85. This entry splits the front fill out of this catalog\'s combined differential-fluid entry at the 5.6L scope. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-differential-fluid', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Rear Differential Gear Oil — 2020–2024 Nissan Titan 5.6L (Synthetic GL-5 75W-85 — 2.3 L, Non-XD)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN Differential Oil Synthetic GL-5 75W-85 — rear differential (non-XD) 2.3 L (4-7/8 pt)',
rows: [
{ brand: 'Nissan spec', part: 'Rear differential gear oil (GL-5 75W-85, 2.3 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Rear differential gear oil (GL-5 75W-85, 2.3 L)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — every Titan (2WD and 4WD) has this fill: <b>Genuine NISSAN Differential Oil Synthetic GL-5 75W-85 ONLY</b> at <b>2.3 L (4-7/8 pt)</b> for the regular (non-XD) Titan, per the 2020 and 2023 manuals, with the same do-not-mix / warranty warning as the front axle. <b>Traps:</b> the XD rear takes 2.6 L, and web roundups printing roughly 3.5 L or 0.8 L for this axle contradict the manual — follow the book\'s 2.3 L line and the level plug. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Lug Nuts / Wheel Nut Torque — 2020–2024 Nissan Titan 5.6L (Non-XD: 98 ft-lb / 133 N·m)',
oemBrand: 'Nissan spec', oemPart: 'Wheel nut tightening torque — non-XD models 98 ft-lb (133 N·m); XD models 131 ft-lb (177 N·m) (spec entry — match the nuts on YOUR truck)',
rows: [
{ brand: 'Nissan spec', part: 'Lug nuts (torque 98 ft-lb, non-XD)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Lug nuts (torque 98 ft-lb, non-XD)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the manuals\' wheels-and-tires guidance states the wheel-nut torque plainly: <b>non-XD models 98 ft-lb (133 N·m), XD models 131 ft-lb (177 N·m)</b>, tightened with a torque wrench as soon as possible after any wheel work and re-checked at each tire rotation (Nissan recommends rotation every 7,500 miles). <b>Trap:</b> generic web charts printing a single ~130 ft-lb figure for every Titan are printing the XD number — on a regular Titan that over-torques the studs by a third. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Tires — 2020–2024 Nissan Titan 5.6L (Sizes & Cold Pressures per Manual Table — Door Label Governs)',
oemBrand: 'Nissan spec', oemPart: 'Original sizes include P265/70R18 (36 psi), P275/60R20 (36 psi), P275/70R18 (35 psi), 265/70R18 (39 psi) and LT sizes to 65 psi — cold, front and rear per the manual table; the Tire and Loading Information label on YOUR truck governs',
rows: [
{ brand: 'Nissan spec', part: 'Tire (match size + pressure on door label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Tire (match size + pressure on door label)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2023 manual\'s tire-pressure table (Do-it-yourself pp.8-37–8-38) prints cold pressures BY SIZE, front and rear alike for the P-metric sizes: <b>P265/70R18 36 psi (250 kPa), P275/60R20 36 psi, P275/70R18 35 psi (240 kPa), 265/70R18 39 psi (270 kPa)</b>, with the LT fitments far higher (LT275/65R18 65 psi; LT245/75R17 65 front / 73 rear). <b>Traps:</b> there is no single Titan tire pressure — anyone quoting one number for all trims is guessing — and secondary guides inventing sizes like 265/75R18 are not the manual. The door-jamb Tire and Loading Information label is the final authority for your truck. Wheel-nut torque is 98 ft-lb non-XD (see the lug-nuts entry). No verified specific listing yet — grey rows.'
},
{
partId: 'spare-tire-kit', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Spare Tire & Jack Kit — 2020–2024 Nissan Titan 5.6L (Full-Size Spare, Underbody Crank-Down)',
oemBrand: 'Nissan spec', oemPart: 'Full-size spare tire stored underbody on a crank-down winch, with jack and tool kit stored in the cab (per the manual\'s Flat Tire section)',
rows: [
{ brand: 'Nissan spec', part: 'Spare tire & jack kit (full-size underbody)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Spare tire & jack kit (full-size underbody)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the manuals\' Flat Tire section (In Case of Emergency) documents a <b>full-size spare</b> carried under the bed on a <b>crank-down winch</b>: assemble the jack rod, pass its T-end through the oval opening above the license plate, and turn counterclockwise to lower the tire; the jack and tool kit live in the cab. Spare cold pressures are printed in the same tire table as the road tires (match YOUR size — see the tire entry). <b>Trap:</b> there is no compact temporary spare and no sealant kit on this truck — a listing selling a donut spare for a Titan is the wrong part. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Key Fob Battery — 2020–2024 Nissan Titan 5.6L (Intelligent Key — CR2032)',
oemBrand: 'Nissan spec', oemPart: 'CR2032 or equivalent (Intelligent Key battery, per the owner manuals)',
rows: [
{ brand: 'Nissan spec', part: 'Key fob battery (CR2032)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Key fob battery (CR2032)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The 2024 Titan manual\'s Intelligent Key battery procedure — corroborated by a Nissan dealer table compiled from the 2020–2024 Titan manuals — names a <b>CR2032 or equivalent</b>: remove the mechanical key, separate the case at the slit with a cloth-protected screwdriver, fit the new cell with the <b>+ side facing the bottom of the case</b>, hold the cell by its edges only, close firmly and test the buttons. <b>Trap:</b> the Armada key of the same years takes the thinner CR2025 — same showroom, different cell; the number printed on YOUR old cell is the final word. No reprogramming is needed for a battery swap. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2024, y1: 2024,
title: 'Engine Air Filter — 2024 Nissan Titan 5.6L — HELD (2024 Year Extension Not Verified in a Primary Nissan Source)',
oemBrand: 'Nissan spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Nissan spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this catalog\'s verified Titan air-filter entry stops at 2023 because, in its own words, the 2024 model year was not confirmed in a primary Nissan source — and this pass found the same wall: secondary listings and maker crosses extend <b>16546-EZ31A</b> to 2024, but no Nissan primary source read this pass names the 2024 truck, so the extension is NOT published as verified. <b>Verified context:</b> 16546-EZ31A is the verified 2017–2023 regular-Titan element (Titan XD gas takes EZ31<b>B</b>, XD diesel EZ40A — neither fits). A 2024 owner should match the number printed on the old element before ordering. Grey rows are placeholders only.'
},
{
partId: 'serpentine-belt', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Serpentine / Drive Belt — 2020–2024 Nissan Titan 5.6L — HELD (Routing Verified, No Belt Number in Owner Manual)',
oemBrand: 'Nissan spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Nissan spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the owner manuals print NO belt part number or length — they show only the drive-belt routing diagram (2022 manual, Do-it-yourself: power steering pump pulley, automatic belt tensioner, water pump, cooling fan, A/C compressor, crankshaft and generator pulleys, in that layout) and refer belt replacement to the maintenance schedule. No Nissan OEM catalog number for this belt was verified this pass, so none is guessed from a maker cross. <b>Verified context:</b> the belt is automatically tensioned — there is no manual adjustment — and a cracked or glazed belt is replaced, not dressed. Grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Ignition Coils — 2020–2024 Nissan Titan 5.6L — HELD (No Coil Number Verified)',
oemBrand: 'Nissan spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Nissan spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Nissan primary source read this pass names an ignition-coil part number for the VK56VD in this scope, and the owner manuals do not print one, so no coil number is headlined from a secondary cross. <b>Verified context:</b> this engine uses <b>eight individual coils</b> (one per cylinder, coil-on-plug — there are no plug wires), firing the verified DILKAR7B11 plugs at a 0.043 in gap (see this catalog\'s Titan spark-plugs entry). Diagnose a suspect coil by swapping it to another cylinder and watching the misfire move before buying. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Front Brake Rotors — 2020–2024 Nissan Titan 5.6L — HELD (No OE Rotor Number Verified)',
oemBrand: 'Nissan spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Nissan spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> Nissan\'s own front rotor number for this truck was not verified in a Nissan catalog this pass, so none is printed. <b>Verified context:</b> the matching front PAD shape is verified in this catalog as <b>FMSI D1509</b> (see the Titan front-brake-pads entry) — order rotors by that brake system and compare diameter, thickness and hat height against the old rotor before fitting; Titan XD rotors are heavier-duty and are not assumed interchangeable. This is a heavy truck — use proper lifting equipment. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Rear Brake Rotors — 2020–2024 Nissan Titan 5.6L — HELD (No OE Rotor Number Verified)',
oemBrand: 'Nissan spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Nissan spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> Nissan\'s own rear rotor number was not verified in a Nissan catalog this pass, so none is printed. <b>Verified context:</b> the matching rear PAD shape is verified in this catalog as <b>FMSI D2032</b> (see the Titan rear-brake-pads entry) — and NOT the Armada\'s D1510, the standing trap on this platform. Compare the old rotor\'s diameter and venting before fitting, and confirm the parking-brake drum-in-hat arrangement matches. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Thermostat — 2020–2024 Nissan Titan 5.6L — HELD (No Thermostat Number or Opening Temperature Verified)',
oemBrand: 'Nissan spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Nissan spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> neither a Nissan thermostat part number nor an opening temperature for the VK56VD in this scope was verified in a primary Nissan source this pass — the owner manuals cover coolant level and overheating warnings but print no thermostat spec — so no temperature is guessed from a parts-store listing. <b>Verified context:</b> the cooling system it regulates is verified: pre-diluted Nissan Blue Long Life coolant, 13.4 L with reservoir, non-XD (see this catalog\'s Titan coolant entry). Diagnose a suspected thermostat from temperature behaviour before replacing. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'Nissan', model: 'Titan', engine: '5.6L V8', y0: 2020, y1: 2024,
title: 'Water Pump — 2020–2024 Nissan Titan 5.6L — HELD (No Pump Number Verified)',
oemBrand: 'Nissan spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Nissan spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Nissan water-pump part number for the 2020–2024 Titan was verified in a Nissan catalog this pass, so none is printed from a secondary listing. <b>Verified context:</b> the pump is <b>belt-driven off the serpentine drive</b> — it appears as a pulley in the manuals\' own belt-routing diagram — not electric and not timing-driven, so a pump job does not open the timing case; budget the belt inspection and the verified 13.4 L blue coolant refill with it. Grey rows are placeholders only.'
},
// Batch 3001: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'engine-assembly', make: 'Nissan', model: 'Titan', y0: 2020, y1: 2024,
title: 'Engine Assembly (Complete / Long Block) \u2014 2020-2024 Nissan Titan',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Nissan source read in this build (2027-01-01 engine/transmission assembly stocking, batches 2997-3001). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This pick is single-engine, per this catalog\'s verified entries: the VK56VD 5.6L Endurance V8 - 5,552 cc, 98 x 92 mm, 11.2:1, direct injection with VVEL/CVTCS, timing-chain drive, rated 400 hp / 413 lb-ft on premium fuel for this whole run. It takes 0W-20 at 6-7/8 qt per this catalog\'s Titan oil entry. Traps carried from the catalog: the 2017-2019 rating (390 hp) does not apply here, there is NO diesel, V6 or hybrid Titan in 2020-2024 (the Titan XD Cummins diesel ended after 2019), and the Titan was discontinued after 2024 so no 2025+ scope exists. Order by the VIN; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 3001: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'transmission-assembly', make: 'Nissan', model: 'Titan', y0: 2020, y1: 2024,
title: 'Transmission Assembly (Complete) \u2014 2020-2024 Nissan Titan',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Nissan source read in this build (2027-01-01 engine/transmission assembly stocking, batches 2997-3001). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this truck actually takes, per this catalog\'s verified entries: the 9-speed automatic (GE9R01A) on Genuine NISSAN Matic P ATF or equivalent ONLY - Nissan prints no ATF capacity in the owner\'s manual, so none is stated here. Trap carried from the catalog: the 2017-2019 Titan\'s 7-speed takes Matic S - Matic S is NOT the 9-speed fill. The 4WD transfer case is a separate assembly with its own fluid entry (ATF D3M, 1.5 L). Order by VIN and driveline; TCM programming / adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [282,283,284,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,8667,8668,8669,8670,8671,8672,8673,8674,8675,8676,8677,8678,8679,8680,8681,8682,8683,8684,8685,8686,54879,54880]);
