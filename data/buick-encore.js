RPF_REGISTER("buick|encore", [
{
partId: 'oil-filter', make: 'Buick', model: 'Encore', engine: '1.4L Turbo (LUV)', y0: 2013, y1: 2022,
title: 'Oil Filter — 2013–2022 Buick Encore (1.4L Turbo LUV)',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF2257G (GM 55594651)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'PF2257G', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B002E51W06?tag=redemptionm06-20' },
{ brand: 'WIX', part: '57674', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=WIX+57674+oil+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
qualifier: {
question: 'What does your oil filter cap look like?',
helpText: 'GM bulletin 17-NA-184: this car was built with two oil-filter housings and the elements are <b>NOT interchangeable</b> — the VIN alone cannot tell which one your car has. The <b>Hengst</b> housing has a black, smooth cap marked HENGST; the <b>UFI</b> housing has a dark brown, ribbed cap marked UFI. Check the cap before ordering.',
options: [
{ label: 'Black smooth cap — Hengst housing', useEntry: true },
{ label: 'Dark brown ribbed cap — UFI housing', oemBrand: 'ACDelco (OEM)', oemPart: 'PF2263G (GM 25195785)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'PF2263G', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B01FRF81G2?tag=redemptionm06-20' }
],
note: 'The UFI-housing element — ribbed element with O-ring seal and the bypass valve in the filter itself.' }
]
},
companion: 'Cartridge element — answer the cap question above first. The Hengst-housing element is ACDelco <b>PF2257G</b> (GM 55594651; the 2013 manual prints the earlier GM number 93185674), and WIX 57674 is verified for the Encore on the Hengst housing only. GM bulletin 17-NA-184 names the Encore for this split. <b>Warnings:</b> the two elements are not interchangeable; the LE2 engine offered in some 2016–2019 Encores takes a spin-on PF64 instead, and the Encore GX is a different vehicle with different parts throughout.'
},
{
partId: 'engine-air-filter', make: 'Buick', model: 'Encore', y0: 2013, y1: 2022,
title: 'Engine Air Filter — 2013–2022 Buick Encore',
oemBrand: 'GM (OEM)', oemPart: '95021102 / ACDelco A3184C',
rows: [
{ brand: 'GM (OEM)', part: '95021102', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=GM+95021102+air+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: 'WA10255', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=WIX+WA10255+air+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Panel filter — GM <b>95021102</b> / ACDelco <b>A3184C</b> from the genuine Encore manuals (2013, 2018 and 2020 read), with WIX WA10255 from a catalog listing naming the 2013–2022 Encore against this GM number. <b>Trap:</b> the Sonic — a platform sibling — uses a different air filter; do not import Sonic air numbers onto this car.'
},
{
partId: 'cabin-air-filter', make: 'Buick', model: 'Encore', y0: 2013, y1: 2022,
title: 'Cabin Air Filter — 2013–2022 Buick Encore',
oemBrand: 'GM (OEM)', oemPart: '13271190 / ACDelco CF181',
rows: [
{ brand: 'GM (OEM)', part: '13271190', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=GM+13271190+cabin+air+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '24590', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=WIX+24590+cabin+air+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Behind the glove box. GM <b>13271190</b> / ACDelco <b>CF181</b> from the genuine Encore manuals, all years; WIX 24590 fitment names the 2013–2022 Encore. <b>Traps:</b> CF184 and CF185 are not this car — CF185 belongs to the Encore GX.'
},
{
partId: 'spark-plugs', make: 'Buick', model: 'Encore', engine: '1.4L Turbo (LUV)', y0: 2013, y1: 2022,
title: 'Spark Plugs — 2013–2022 Buick Encore (1.4L Turbo LUV)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-121 (GM 55576026)',
rows: [
{ brand: 'NGK', part: '91039 (IFR7X7G)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=NGK+91039+IFR7X7G+spark+plug&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'ACDelco (OEM)', part: '41-121', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=ACDelco+41-121+spark+plug&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 4, gap 0.024–0.028 in, preset — do not re-gap. ACDelco <b>41-121</b> (GM 55576026; the 2013 manual\'s GM 55585517 is superseded to it) from the genuine Encore manuals; NGK\'s spec sheet states its IFR7X7G / 91039 replaces ACDelco 41-121. <b>Trap:</b> the LE2 engine in some 2016–2019 Encores uses a physically different 12 mm plug — if your Encore is an LE2 (VIN 8th digit M), these plugs do not fit.'
},
{
partId: 'oil-filter', make: 'Buick', model: 'Encore', engine: '1.4L Turbo (LE2)', y0: 2016, y1: 2017,
title: 'Oil Filter — 2016–2017 Buick Encore (1.4L Turbo LE2)',
oemBrand: 'ACDelco (OEM)', oemPart: 'UPF64R (GM 12670058)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'UPF64R', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=ACDelco+UPF64R+oil+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: 'WL10290', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=WIX+WL10290+oil+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'PH12060', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=FRAM+PH12060+oil+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter — the LE2 (VIN 8th digit M) does NOT use the base engine\'s cartridge. The genuine 2016 and 2017 Encore manuals specify ACDelco <b>UPF64R</b> (GM 12670058), the Ultraguard version of the PF64 family. WIX WL10290 is from WIX\'s own Encore application data; FRAM PH12060 is FRAM\'s PF64 equivalent naming the Encore. <b>Traps:</b> FRAM PH10060 looks identical but bypasses at a much lower pressure — never substitute; the LUV cartridge filters (PF2257G/PF2263G) do not fit this engine at all.'
},
{
partId: 'oil-filter', make: 'Buick', model: 'Encore', engine: '1.4L Turbo (LE2)', y0: 2018, y1: 2019,
title: 'Oil Filter — 2018–2019 Buick Encore (1.4L Turbo LE2)',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF64',
rows: [
{ brand: 'ACDelco (OEM)', part: 'PF64', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B094YWQCNT?tag=redemptionm06-20' },
{ brand: 'WIX', part: 'WL10290', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=WIX+WL10290+oil+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'PH12060', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=FRAM+PH12060+oil+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter — ACDelco <b>PF64</b> from the genuine Encore manuals for the LE2 engine (GM 12640445 in 2018, superseded to 12683286 in 2019 — the ACDelco number stays PF64). WIX WL10290 is from WIX\'s own Encore application data. <b>Traps:</b> FRAM PH10060 bypasses at a much lower pressure — never substitute; 2016–2017 LE2 cars take the UPF64R instead; the LUV cartridge filters do not fit this engine.'
},
{
partId: 'spark-plugs', make: 'Buick', model: 'Encore', engine: '1.4L Turbo (LE2)', y0: 2016, y1: 2016,
title: 'Spark Plugs — 2016 Buick Encore (1.4L Turbo LE2)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-123 (GM 12637199)',
rows: [
{ brand: 'NGK', part: '91970 (ILNAR8B7G)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=NGK+91970+ILNAR8B7G+spark+plug&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'ACDelco (OEM)', part: '41-123', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=ACDelco+41-123+spark+plug&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 4, gap 0.024–0.028 in, preset — do not re-gap. ACDelco <b>41-123</b> (GM 12637199) from the genuine 2016 Encore manual — 2016 ONLY: 2017–2018 LE2 cars take 41-153 and 2019 takes 41-157. NGK\'s ILNAR8B7G / 91970 is the maker cross for this application. <b>Trap:</b> these are 12 mm plugs — the base LUV engine\'s 14 mm 41-121 plugs cannot thread into this head.'
},
{
partId: 'spark-plugs', make: 'Buick', model: 'Encore', engine: '1.4L Turbo (LE2)', y0: 2017, y1: 2018,
title: 'Spark Plugs — 2017–2018 Buick Encore (1.4L Turbo LE2)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-153 (GM 12673527)',
rows: [
{ brand: 'NGK', part: '91970 (ILNAR8B7G)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=NGK+91970+ILNAR8B7G+spark+plug&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'ACDelco (OEM)', part: '41-153', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=ACDelco+41-153+spark+plug&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 4, gap 0.024–0.028 in, preset — do not re-gap. ACDelco <b>41-153</b> (GM 12673527) from the genuine 2017 and 2018 Encore manuals for the LE2 engine. NGK\'s ILNAR8B7G / 91970 is the maker cross. <b>Traps:</b> 2016 LE2 cars take 41-123 and 2019 takes 41-157 — the LE2 plug number changes by year; the LUV engine\'s 41-121 is a different 14 mm plug.'
},
{
partId: 'spark-plugs', make: 'Buick', model: 'Encore', engine: '1.4L Turbo (LE2)', y0: 2019, y1: 2019,
title: 'Spark Plugs — 2019 Buick Encore (1.4L Turbo LE2)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-157 (GM 12686362)',
rows: [
{ brand: 'ACDelco (OEM)', part: '41-157', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=ACDelco+41-157+spark+plug&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 4, gap 0.024–0.028 in, preset — do not re-gap. ACDelco <b>41-157</b> (GM 12686362) from the genuine 2019 Encore manual for the LE2 engine. OEM row only — no NGK or DENSO number was verified for the 2019 Encore LE2 by name. <b>Traps:</b> 2017–2018 LE2 cars take 41-153 and 2016 takes 41-123; the LUV engine\'s 41-121 does not fit.'
},
// Batch 581: Buick Encore original 1.4L depth — built 2026-12-10.
{
partId: 'engine-specs', make: 'Buick', model: 'Encore', engine: '1.4L Turbo (LUV)', y0: 2013, y1: 2021,
title: 'Engine Specifications — 2013–2021 Buick Encore 1.4L Turbo (LUV, VIN B — 138 hp)',
oemBrand: 'Buick/GM spec', oemPart: 'ECOTEC 1.4L Turbo DOHC I-4 (LUV, VIN code B) — 138 hp @ 4,900 rpm, 148 lb-ft @ 1,850 rpm; bore x stroke 72.5 x 82.6 mm; spark plug gap 0.60–0.70 mm (0.024–0.028 in)',
rows: [
{ brand: 'Buick/GM spec', part: 'Engine specifications (1.4L LUV)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'Engine specifications (1.4L LUV)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — confirm the eighth VIN character before ordering. Genuine Encore manuals (2019 GMNA 12163005; 2021 GMNA 14607636) list the <b>1.4L L4 (LUV), VIN B</b>, plug gap <b>0.60–0.70 mm (0.024–0.028 in)</b>. Buick pressroom 2019 specifications add <b>138 hp @ 4,900 rpm, 148 lb-ft @ 1,850 rpm, bore x stroke 72.5 x 82.6 mm, cast-iron block, cast-aluminum head, sequential multi-port injection</b>; GM bulletin PI0901 for the 2013 Encore likewise names the LUV/six-speed automatic at an estimated 138 hp. <b>Traps:</b> this is NOT the LE2 (VIN M, direct injection, different filter/plugs/oil grade in later years), NOT the Encore GX 1.2/1.3L three-cylinders, and the <b>2022 Encore manual (GMNA 15498924) lists LE2 only</b> — so this scope stops at 2021. No verified specific listing — grey rows.'
},
{
partId: 'engine-specs', make: 'Buick', model: 'Encore', engine: '1.4L Turbo (LE2)', y0: 2016, y1: 2019,
title: 'Engine Specifications — 2016–2019 Buick Encore 1.4L Turbo (LE2, VIN M — 153 hp, Direct Injection)',
oemBrand: 'Buick/GM spec', oemPart: 'ECOTEC 1.4L Turbo DOHC VVT DI I-4 (LE2, VIN code M) — 153 hp @ 5,600 rpm, 177 lb-ft @ 2,000 rpm; bore x stroke 74 x 81.3 mm; spark plug gap 0.60–0.70 mm (0.024–0.028 in)',
rows: [
{ brand: 'Buick/GM spec', part: 'Engine specifications (1.4L LE2)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'Engine specifications (1.4L LE2)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2019 Encore manual (GMNA 12163005) lists the <b>1.4L L4 (LE2), VIN M</b>, automatic, plug gap <b>0.60–0.70 mm (0.024–0.028 in)</b>; prior genuine-manual research (Batch 80) verified LE2 in the 2016–2019 original Encore. Buick pressroom 2019 adds <b>153 hp @ 5,600 rpm, 177 lb-ft @ 2,000 rpm, bore x stroke 74 x 81.3 mm, cast-aluminum block and head, direct injection</b>. <b>Traps:</b> same 1.4L badge as the LUV, almost nothing serviceable shared — spin-on filter vs cartridge, different plugs by year; the LE2 also appears in the 2021 book and is the only engine in the 2022 book, handled in the later LE2 entries here, not flattened into this scope. Never import Encore GX numbers. No verified specific listing — grey rows.'
},
{
partId: 'engine-oil', make: 'Buick', model: 'Encore', engine: '1.4L Turbo (LUV)', y0: 2013, y1: 2021,
title: 'Engine Oil — 2013–2021 Buick Encore 1.4L Turbo LUV (dexos1 SAE 5W-30 — 4.2 qt With Filter)',
oemBrand: 'Buick/GM spec', oemPart: 'Oil meeting dexos1, SAE 5W-30 (0W-30 may be used below -29 °C / -20 °F) — 4.0 L (4.2 qt) with filter',
rows: [
{ brand: 'Buick/GM spec', part: 'Engine oil (dexos1 5W-30, 4.2 qt)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'Engine oil (dexos1 5W-30, 4.2 qt)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2013 Encore manual says <b>SAE 5W-30</b> with the dexos specification and <b>4.0 L (4.2 qt) with filter</b>; the 2019 (GMNA 12163005), 2020 (GMNA 13710474) and 2021 (GMNA 14607636) books keep the LUV (VIN B) on <b>full synthetic dexos1, SAE 5W-30, 4.2 qt</b>, with 0W-30 allowed in extreme cold below -29 °C (-20 °F) in the books read. <b>Traps:</b> the later LE2 in the same car takes 0W-20 — a single Encore oil listing that does not name VIN B vs M is incomplete; aggregator pages calling every Encore 0W-20 contradict GM\'s own LUV books and were rejected. Mind the Hengst/UFI cartridge split on the existing oil-filter entry. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Buick', model: 'Encore', engine: '1.4L Turbo (LE2)', y0: 2021, y1: 2022,
title: 'Engine Oil — 2021–2022 Buick Encore 1.4L Turbo LE2 (dexos1 SAE 0W-20 — 4.2 qt With Filter)',
oemBrand: 'Buick/GM spec', oemPart: 'Full synthetic meeting dexos1, SAE 0W-20 — 4.0 L (4.2 qt) with filter',
rows: [
{ brand: 'Buick/GM spec', part: 'Engine oil (dexos1 0W-20, 4.2 qt)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'Engine oil (dexos1 0W-20, 4.2 qt)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry with a YEAR TRAP disclosed. The 2021 Encore manual (GMNA 14607636) says: <b>LE2 - VIN M, SAE 0W-20; LUV - VIN B, SAE 5W-30</b>, full synthetic dexos1; the 2022 book (GMNA 15498924, LE2 only) says <b>SAE 0W-20</b> and <b>4.0 L (4.2 qt) with filter</b>. The 2019 LE2 book also read 0W-20 — but the <b>2016 book (GMNA 9234779) said SAE 5W-30 for the car, LE2 included</b>, so early LE2 years are deliberately NOT in this scope; use your year book or oil cap there. Same 4.2 qt volume as the LUV does not mean same grade. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Buick', model: 'Encore', engine: '1.4L Turbo (LE2)', y0: 2022, y1: 2022,
title: 'Oil Filter — 2022 Buick Encore (1.4L Turbo LE2 — ACDelco PF64)',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF64 (GM 12706595)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'PF64 (GM 12706595)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: 'PF64 (GM 12706595)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'From this car\'s own book: the 2022 Encore manual (GMNA 15498924) Maintenance Replacement Parts table lists <b>Engine Oil Filter 12706595 / PF64</b>, and its Engine Specifications table lists only the <b>1.4L L4 (LE2), VIN M</b>. <b>Flag/trap:</b> that means a 2022 original Encore does NOT take the LUV Hengst/UFI cartridge (PF2257G/PF2263G) — the live LUV entry scoped through 2022 needs its tail corrected, and this entry is the verified 2022 answer. PF64-family bypass/thread look-alikes were documented in Batch 80 (low-bypass and GX PF66 thread traps); match the PF64 specification, not just the can. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Buick', model: 'Encore', engine: '1.4L Turbo (LE2)', y0: 2022, y1: 2022,
title: 'Spark Plugs — 2022 Buick Encore (1.4L Turbo LE2 — ACDelco 41-156)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-156 (GM 12683541) — gap 0.60–0.70 mm (0.024–0.028 in), preset',
rows: [
{ brand: 'ACDelco (OEM)', part: '41-156 (GM 12683541)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: '41-156 (GM 12683541)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'From this car\'s own book: the 2022 Encore manual (GMNA 15498924) lists <b>Spark Plugs 12683541 / 41-156</b>, LE2 VIN M only, gap <b>0.60–0.70 mm (0.024–0.028 in)</b>, preset — re-gapping is not recommended. <b>Flag/trap:</b> not the LUV 41-121 and not the 2016–2019 LE2 year-split plugs (41-123 / 41-153 / 41-157, already cataloged); the same 41-156 number appearing in an Encore GX book is a coincidence verified here from the original Encore\'s own manual, not an import. Four plugs. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'Buick', model: 'Encore', y0: 2019, y1: 2022,
title: 'Fuel — 2019–2022 Buick Encore (Regular Unleaded 87 AKI — 14 gal; No E85)',
oemBrand: 'Buick/GM spec', oemPart: 'Regular unleaded, ASTM D4814, posted octane (R+M)/2 of 87 or greater — tank 53 L (14 gal); no E85/FlexFuel, no ethanol over 15%',
rows: [
{ brand: 'Buick/GM spec', part: 'Fuel (87 AKI or greater)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'Fuel (87 AKI or greater)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2019 (GMNA 12163005) and 2020 (GMNA 13710474) Encore manuals require <b>regular unleaded meeting ASTM D4814, 87 or higher</b>, <b>no E85/FlexFuel and no ethanol over 15% by volume</b>; the 2022 book (GMNA 15498924) again recommends 87 (R+M)/2 or greater. Capacities tables 2019–2022: <b>53 L (14 gal)</b>, also the Buick pressroom 2019 figure. Turbocharged does not mean premium required in these books. TOP TIER detergent gasoline is GM\'s recommendation. No verified specific listing — grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'Buick', model: 'Encore', y0: 2019, y1: 2022,
title: 'Fuel Filler Cap — 2019–2022 Buick Encore (CHECK YOURS: Capless and Capped Fills Both Documented)',
oemBrand: 'Buick/GM spec', oemPart: 'Split documented in GM manuals — capless (no fuel cap) and capped fuel fill sections; identify at the fuel door before ordering',
rows: [
{ brand: 'Buick/GM spec', part: 'Fuel filler (check capped vs capless)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'Fuel filler (check capped vs capless)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified-split entry — do not order from the year alone. The 2019 Encore manual says <b>the vehicle has a capless refueling system and does not have a fuel cap</b>, with a funnel adapter under the rear load floor; the 2022 book is likewise capless. But the <b>2021 book (GMNA 14607636) carries BOTH Filling the Tank (Capless Fuel Fill) and (Capped Fuel Fill)</b> — and the 2013 car had a tethered screw cap — so equipment, not the badge, decides. How to tell: open the fuel door; a tethered cap that turns counterclockwise is capped, a bare latched filler neck is capless. No GM cap number is published in the manuals read, so none is printed. No verified specific listing — grey rows.'
},
{
partId: 'wiper-blades', make: 'Buick', model: 'Encore', y0: 2019, y1: 2022,
title: 'Wiper Blades — 2019–2022 Buick Encore (GM 94531969 / 95915127 / 95915137)',
oemBrand: 'GM (OEM)', oemPart: 'Driver 94531969 — 65.0 cm (25.6 in); passenger 95915127 — 38.0 cm (15.0 in); rear 95915137 — 26.5 cm (10.4 in)',
rows: [
{ brand: 'GM (OEM)', part: '94531969 / 95915127 / 95915137', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: '94531969 / 95915127 / 95915137', price: '—', where: 'eBay', nolisting: true },
],
companion: 'From the Maintenance Replacement Parts tables in this car\'s own manuals — identical numbers in 2019 (GMNA 12163005) and 2022 (GMNA 15498924, which rounds the inches to 26/15/10): driver <b>94531969, 65.0 cm</b>, passenger <b>95915127, 38.0 cm</b>, rear <b>95915137, 26.5 cm</b>. <b>Traps:</b> long/short asymmetric fronts; retailer 26/14/10 sets short the passenger side against GM\'s 38.0 cm; Encore GX wipers (42709497 family) are a different car and were not imported. Match the connector on your arms. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Buick', model: 'Encore', y0: 2019, y1: 2022,
title: 'Coolant / Antifreeze — 2019–2022 Buick Encore (DEX-COOL 50/50 — 7.7 qt System)',
oemBrand: 'Buick/GM spec', oemPart: 'DEX-COOL coolant, 50/50 with clean drinkable water (GM Standard GMW3420 in the 2020 book) — cooling system 7.3 L (7.7 qt)',
rows: [
{ brand: 'Buick/GM spec', part: 'Coolant (DEX-COOL 50/50, 7.7 qt)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'Coolant (DEX-COOL 50/50, 7.7 qt)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — fluids tables in the 2019 (GMNA 12163005) and 2022 (GMNA 15498924) Encore manuals: <b>50/50 mixture of clean, drinkable water and use only DEX-COOL Coolant</b>; capacities 2019, 2020 and 2022 all print <b>7.3 L (7.7 qt)</b>. The 2020 book adds GM Standard <b>GMW3420</b>. <b>Conflict disclosed:</b> the 2013 manual printed <b>6.5 L (6.9 qt)</b> — an earlier-car figure, which is why this scope starts at 2019 instead of flattening 2013–2022. Never plain water, never open the surge tank hot. Metal-over-plastic house note: if a plastic cooling part is being replaced on this job, hunt a verified metal version first — none is claimed here. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Buick', model: 'Encore', y0: 2013, y1: 2022,
title: 'Brake Fluid — 2013–2022 Buick Encore (GM Approved DOT 4)',
oemBrand: 'Buick/GM spec', oemPart: 'DOT 4 hydraulic brake fluid (2019 book: GM Part No. 19299570)',
rows: [
{ brand: 'Buick/GM spec', part: 'Brake fluid (DOT 4)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'Brake fluid (DOT 4)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2013 Encore manual says the reservoir is filled with <b>DOT 4</b>; the 2019 book (GMNA 12163005) says <b>GM approved DOT 4</b> and its fluids table names <b>GM Part No. 19299570</b>; the 2022 fluids table (GMNA 15498924) still lists <b>DOT 4 Hydraulic Brake Fluid</b>. Use only from a clean, sealed container; brake fluid absorbs water over time, so replace at the schedule interval in your year book. <b>Trap:</b> do not downgrade to DOT 3 on a generic GM assumption — every Encore book read says DOT 4. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Buick', model: 'Encore', y0: 2019, y1: 2022,
title: 'Transmission Fluid — 2019–2022 Buick Encore (DEXRON-VI, 6-Speed Automatic)',
oemBrand: 'Buick/GM spec', oemPart: 'DEXRON-VI Automatic Transmission Fluid',
rows: [
{ brand: 'Buick/GM spec', part: 'Transmission fluid (DEXRON-VI)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'Transmission fluid (DEXRON-VI)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — Recommended Fluids tables in the 2019 (GMNA 12163005) and 2022 (GMNA 15498924) Encore manuals list one automatic transmission fluid: <b>DEXRON-VI</b>. Buick pressroom 2019 lists a <b>six-speed automatic</b> for both 1.4L engines. <b>Traps:</b> no CVT and no 9-speed in the original Encore — those are Encore GX transmissions, and GX CVT fluid must never go in this car; the owner manuals print no transmission capacity in the capacities table and say level checking is not necessary in normal service, so no volume is headlined. Change at your year schedule interval. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Buick', model: 'Encore', y0: 2013, y1: 2022,
title: 'Lug Nuts / Wheel Nuts — 2013–2022 Buick Encore (Wheel Nut Torque 100 lb ft / 140 N·m)',
oemBrand: 'Buick/GM spec', oemPart: 'Wheel nut torque 140 N·m (100 lb ft)',
rows: [
{ brand: 'Buick/GM spec', part: 'Lug nuts (torque 100 lb ft)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'Lug nuts (torque 100 lb ft)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry, cross-checked across the run: Capacities and Specifications in the 2013, 2019 (GMNA 12163005), 2020 (GMNA 13710474) and 2022 (GMNA 15498924) Encore manuals all print <b>wheel nut torque 140 (N·m), 100 lb ft</b> — a single book figure, not a range. Tighten evenly in a crisscross/star sequence with a torque wrench and re-check after a roadside change; improper torque can cause brake pulsation per GM. The nut\'s own GM number, thread and seat are not in the owner manuals read, so none is printed — match the hardware coming off. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Buick', model: 'Encore', y0: 2019, y1: 2022,
title: 'Key Fob Battery — 2019–2022 Buick Encore (CR2032)',
oemBrand: 'Buick/GM spec', oemPart: 'CR2032 or equivalent (positive side facing the back cover)',
rows: [
{ brand: 'Buick/GM spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The 2019 Encore manual (GMNA 12163005) and the 2022 book (GMNA 15498924) both say replace the transmitter battery with a <b>CR2032 or equivalent, positive side facing the back cover</b>, pushed down until held in place. A fob still not detected after a fresh CR2032 is a key, antenna or programming diagnosis, not a second battery. Keep coin cells away from children. No verified specific listing yet — grey rows.'
},
{
partId: 'spare-tire-kit', make: 'Buick', model: 'Encore', y0: 2019, y1: 2022,
title: 'Spare Tire — 2019–2022 Buick Encore (Compact Spare If Equipped — 60 psi)',
oemBrand: 'Buick/GM spec', oemPart: 'Compact spare tire, if equipped — 420 kPa (60 psi) cold; temporary use only',
rows: [
{ brand: 'Buick/GM spec', part: 'Spare tire (compact, if equipped)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'Spare tire (compact, if equipped)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2019 Encore manual: do not forget the compact spare, if the vehicle has one; <b>cold compact spare pressure 420 kPa (60 psi)</b>, temporary use only, and on AWD the system detects the compact spare and disables AWD to protect itself. The 2022 book carries the same 420 kPa (60 psi) figure. <b>Traps:</b> equipment varies — check under your load floor before ordering; the spare has no TPMS sensor, so nobody warns you it went flat; one compact spare at a time and observe the manual speed limit. No spare size is printed in the sections read — read the size molded on YOUR spare. No verified specific listing yet — grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Buick', model: 'Encore', y0: 2019, y1: 2022,
title: 'Power Steering Fluid — 2019–2022 Buick Encore (Electric Steering — No Fluid)',
oemBrand: 'Buick/GM spec', oemPart: 'Electric power steering (column-mounted, rack-and-pinion per Buick pressroom 2019) — no power steering fluid, pump or reservoir',
rows: [
{ brand: 'Buick/GM spec', part: 'Electric steering (no fluid)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'Electric steering (no fluid)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified-context entry — do not buy power steering fluid for this car. Buick pressroom 2019 specifications list <b>column-mounted electric power steering; rack-and-pinion</b>, the 2022 manual states <b>the vehicle has electric power steering</b>, and the fluids tables carry no steering fluid line. Heavy steering or a warning here is electrical, tire, alignment or rack diagnosis — check battery voltage and tires first — not a top-off. Any Encore power-steering-fluid listing for these years is a generic catalog error. No verified specific listing — grey rows.'
},
{
partId: 'fuses-relays', make: 'Buick', model: 'Encore', y0: 2019, y1: 2022,
title: 'Fuses & Relays — 2019–2022 Buick Encore (Match Identical Size and Rating; Use Your Year Map)',
oemBrand: 'Buick/GM spec', oemPart: 'Engine compartment, instrument panel (and rear compartment where fitted) fuse blocks per the manual maps — identical size and rating only',
rows: [
{ brand: 'Buick/GM spec', part: 'Fuses (match type + amperage)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'Fuses (match type + amperage)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified-context entry — the 2019 Encore manual (GMNA 12163005) maps engine compartment, instrument panel and rear compartment fuse blocks and warns to replace a fuse with one of the <b>identical size and rating</b>; the 2022 book carries its own engine-compartment and instrument-panel maps. <b>Trap:</b> positions and usage change by year and equipment (LUV vs LE2, AWD, options) — use YOUR year map and the cover label, never a generic Encore diagram, and check the actual fuse form factor by photo before buying a kit; a fuse that blows again is a circuit fault, not a bigger fuse. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Buick', model: 'Encore', y0: 2019, y1: 2022,
title: 'A/C Refrigerant — 2019–2022 Buick Encore — HELD (Manual Defers to Underhood Label)',
oemBrand: 'Buick/GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Buick/GM spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no refrigerant type or charge weight is printed here, on purpose. Capacities and Specifications in the 2019 (GMNA 12163005), 2020 and 2022 (GMNA 15498924) Encore manuals all say, for air conditioning refrigerant type and charge amount, to <b>see the refrigerant label under the hood</b> — GM deliberately does not publish the figure in the book, and this run spans years where assuming one refrigerant would be exactly the guess this catalog refuses. Read YOUR car\'s underhood label; A/C charging is weighed, licensed work. Do not import a GX, Trax or aggregator charge. Grey rows are placeholders only.'
},
{
partId: 'transfer-case-fluid', make: 'Buick', model: 'Encore', y0: 2019, y1: 2022,
title: 'Transfer Case Fluid — 2019–2022 Buick Encore AWD — HELD (0.36 qt Capacity; Fluid Not Named)',
oemBrand: 'Buick/GM spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'Buick/GM spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Buick/GM spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> capacity verified, fluid not named, so no fluid is headlined. Capacities tables in the 2019, 2020 and 2022 Encore manuals print <b>transfer case 0.35 L (0.36 qt)</b> — a very small sump, AWD only — while the Recommended Fluids tables read list no transfer-case specification, and the 2019 book says under normal conditions the fluid does not require maintenance unless there is a leak or unusual noise, serviced by the dealer. GM also warns not to power wash transfer case or axle output seals. With 0.36 qt total, contamination matters fast; confirm the exact GM fluid by VIN before draining. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'Buick', model: 'Encore', y0: 2019, y1: 2022,
title: 'Front Brake Pads — 2019–2022 Buick Encore — HELD (No GM Catalog Number Verified)',
oemBrand: 'GM (OEM)', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM (OEM)', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no front pad kit number is printed yet, on purpose: the owner manuals publish no brake pad numbers, and this pass verified no GM dealer-catalog or ACDelco primary page naming a kit for this car. <b>Verified context:</b> Buick pressroom 2019 lists <b>four-wheel disc with four-channel ABS; front rotors 300 x 26 mm ventilated, rear 268 x 12 mm solid</b>, and GM manuals say brake linings are replaced as <b>complete axle sets</b> with built-in wear indicators. Confirm the kit by VIN/RPO at a GM parts counter and match pad shape and hardware against the old pads; do not borrow Trax, Sonic or Encore GX pads on sibling assumption. Grey rows are placeholders only.'
}
], [764,765,766,767,768,769,770,771,772,8960,8961,8962,8963,8964,8965,8966,8967,8968,8969,8970,8971,8972,8973,8974,8975,8976,8977,8978,8979]);
