RPF_REGISTER("g|3", [
{
partId: 'spark-plugs', make: 'Toyota', model: 'Prius', submodel: 'Prius', motor: 'Hybrid', y0: 2010, y1: 2015,
title: 'Spark Plugs — 2010–2015 Toyota Prius (1.8L Hybrid)',
oemBrand: 'Toyota (OEM)', oemPart: '90919-01253',
rows: [
{ brand: 'DENSO', part: 'SC20HR11 (4-Pack — whole job, qty 4)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00MYO7HE2?tag=redemptionm06-20' },
{ brand: 'NGK', part: '4912 ILKAR7B11 Laser Iridium (ONE plug — buy 4)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B005NBD8V4?tag=redemptionm06-20' },
{ brand: 'DENSO', part: 'SC20HR11 (ONE plug — buy 4)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B002FOO8JS?tag=redemptionm06-20' },
{ brand: 'Toyota (OEM)', part: '90919-01253', price: '—', where: 'eBay', nolisting: true },
{ brand: 'DENSO', part: '3444 (SC20HR11) (each — Iridium Long Life spark plug sold individually; buy 4 for the job. Sources say Toyota later superseded this plug to a hotter SC16 heat range, so confirm the heat range your car calls for before ordering)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fspark-plug%2Fdenso%2Fnp3444' }
],
companion: 'The factory plug is the <b>DENSO SC20HR11</b> iridium (Toyota 90919-01253 is the same plug in a Toyota box). <b>This job takes 4 plugs</b> — the 4-pack row is the whole job; the single-plug rows say so, buy 4. The <b>NGK 4912 ILKAR7B11</b> Laser Iridium is the OE-grade value alternative (cheaper each than the DENSO single when checked 2026-12-10). Factory gap: 0.043 in. Toyota later superseded it with a hotter plug (90919-01275 / DENSO SC16HR11) — either is a correct service plug for this engine. <b>Counterfeit warning:</b> genuine iridium plugs for this car ran about $12–$17 EACH from legitimate sellers when checked 2026-12-10, so a “genuine” set of 4 around $25–$30 is far below legitimate wholesale — treat it as counterfeit-risk and do not buy it; check who the seller is. That is why there is no eBay row here until an established dealer seller at a sane price verifies.'
},
{
partId: 'spark-plugs', make: 'Toyota', model: 'Corolla', y0: 2009, y1: 2016,
title: 'Spark Plugs — 2009–2016 Toyota Corolla (1.8L)',
oemBrand: 'Toyota (OEM)', oemPart: '90919-01253',
rows: [
{ brand: 'DENSO', part: 'SC20HR11', price: '—', where: 'eBay', nolisting: true },
{ brand: 'DENSO', part: 'SC20HR11', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B002FOO8JS?tag=redemptionm06-20' },
{ brand: 'DENSO', part: 'SC20HR11 (4-Pack)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00MYO7HE2?tag=redemptionm06-20' },
{ brand: 'Toyota (OEM)', part: '90919-01253', price: '—', where: 'eBay', nolisting: true },
{ brand: 'DENSO', part: '3444 (SC20HR11) (each — Iridium Long Life spark plug sold individually; buy 4 for the job. Sources say Toyota later superseded this plug to a hotter SC16 heat range, so confirm the heat range your car calls for before ordering)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fspark-plug%2Fdenso%2Fnp3444' }
],
companion: 'The factory plug is the <b>DENSO SC20HR11</b> iridium (Toyota 90919-01253 is the same plug in a Toyota box) — the same plug as the Prius 1.8L. Set of 4. Factory gap: 0.043 in. Covers the LE Eco (2ZR-FAE) too. <b>2017–2019 Corollas use a different plug</b> — see the entry below.'
},
{
partId: 'spark-plugs', make: 'Toyota', model: 'Prius', submodel: 'Prius v', motor: 'Hybrid', y0: 2012, y1: 2017,
title: 'Spark Plugs — 2012–2017 Toyota Prius v (1.8L Hybrid)',
oemBrand: 'Toyota (OEM)', oemPart: '90919-01253',
rows: [
{ brand: 'DENSO', part: 'SC20HR11', price: '—', where: 'eBay', nolisting: true },
{ brand: 'DENSO', part: 'SC20HR11', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B002FOO8JS?tag=redemptionm06-20' }
],
qualifier: {
question: 'When was your Prius v built?',
helpText: 'Toyota changed the Prius v plug in <b>April 2015 production</b> (Toyota EPC). The build month is on the driver-door jamb sticker. Both plugs are iridium, set of 4, gap 0.043 in — do not adjust the gap.',
options: [
{ label: 'Built before April 2015', useEntry: true },
{ label: 'Built April 2015 or later', oemBrand: 'Toyota (OEM)', oemPart: '90919-01275',
rows: [
{ brand: 'DENSO', part: 'SC16HR11', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B06XD6VRLM?tag=redemptionm06-20' },
{ brand: 'DENSO', part: 'SC16HR11', price: '—', where: 'eBay', nolisting: true }
],
note: 'The later plug is <b>90919-01275 = DENSO SC16HR11</b> (a hotter plug). Toyota\'s EPC interchanges 01253 to 01275 from June 2015, so 01275 is also the current service plug for earlier cars. No verified listing yet — grey rows.' }
]
},
companion: 'The early factory plug is the <b>DENSO SC20HR11</b> (Toyota 90919-01253), named in the Prius v owner\'s manual.'
},
{
partId: 'spark-plugs', make: 'Lexus', model: 'CT 200h', motor: 'Hybrid', y0: 2011, y1: 2017,
title: 'Spark Plugs — 2011–2017 Lexus CT 200h (1.8L Hybrid)',
oemBrand: 'Lexus (OEM)', oemPart: '90919-01253',
rows: [
{ brand: 'DENSO', part: 'SC20HR11', price: '—', where: 'eBay', nolisting: true },
{ brand: 'DENSO', part: 'SC20HR11', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B002FOO8JS?tag=redemptionm06-20' },
{ brand: 'DENSO', part: '3444 (SC20HR11) (each — Iridium Long Life spark plug sold individually; buy 4 for the job. Sources say Toyota later superseded this plug to a hotter SC16 heat range, so confirm the heat range your car calls for before ordering)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fspark-plug%2Fdenso%2Fnp3444' }
],
companion: 'The CT 200h owner\'s manuals name the <b>DENSO SC20HR11</b> (Toyota 90919-01253); the 2016–2017 manuals ALSO list the hotter <b>SC16HR11</b> (90919-01275) — Toyota superseded the plug, so either is a correct service plug; check what is fitted if matching exactly. Set of 4, iridium, gap 0.043 in — do not re-gap.'
},
{
partId: 'spark-plugs', make: 'Toyota', model: 'Prius', submodel: 'Prius Plug-In', motor: 'Plug-In Hybrid', y0: 2012, y1: 2015,
title: 'Spark Plugs — 2012–2015 Toyota Prius Plug-In (1.8L Plug-In Hybrid)',
oemBrand: 'Toyota (OEM)', oemPart: '90919-01253',
rows: [
{ brand: 'DENSO', part: 'SC20HR11', price: '—', where: 'eBay', nolisting: true },
{ brand: 'DENSO', part: 'SC20HR11', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B002FOO8JS?tag=redemptionm06-20' },
{ brand: 'DENSO', part: '3444 (SC20HR11) (each — Iridium Long Life spark plug sold individually; buy 4 for the job. Sources say Toyota later superseded this plug to a hotter SC16 heat range, so confirm the heat range your car calls for before ordering)', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fspark-plug%2Fdenso%2Fnp3444' }
],
companion: 'The Plug-In\'s own owner\'s manuals (2012, 2013, 2014 and 2015 books all checked) name the <b>DENSO SC20HR11</b> (Toyota 90919-01253) for the whole run — no mid-run plug change on this car. Set of 4, iridium, gap 0.043 in — do not adjust the gap. Toyota later superseded it with the hotter 90919-01275 / SC16HR11, which is also a correct service plug.'
}
], [8,21,1826,1843,1859]);
RPF_REGISTER("g|44", [
{
partId: 'spark-plugs', make: 'Toyota', model: 'Corolla', y0: 2020, y1: 2024,
title: 'Spark Plugs — 2020–2024 Toyota Corolla (2.0L)',
oemBrand: 'Toyota (OEM)', oemPart: '90919-01297',
rows: [
{ brand: 'DENSO', part: 'FC20HR-Q8', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/860052318352?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Toyota (OEM)', part: '90919-01297', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/147644651866?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'The factory plug is the <b>DENSO FC20HR-Q8</b> iridium (Toyota 90919-01297 is the same plug in a Toyota box). Set of 4. Factory gap: 0.032 in (0.8 mm). The 1.8L Corolla uses a different plug (FC16HR-Q8) — do not mix them.'
},
{
partId: 'spark-plugs', make: 'Toyota', model: 'Corolla Cross', y0: 2022, y1: 2025,
title: 'Spark Plugs — 2022–2025 Toyota Corolla Cross (2.0L Gas)',
oemBrand: 'Toyota (OEM)', oemPart: '90919-01297',
rows: [
{ brand: 'DENSO', part: 'FC20HR-Q8', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/860052318352?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Toyota (OEM)', part: '90919-01297', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=Toyota+90919-01297+Spark+Plugs&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 4. Toyota\'s spark-plug chart names <b>90919-01297 = DENSO FC20HR-Q8</b> for the gas M20A-FKS. <b>Big trap:</b> most listings push 90919-01289 / FC16HR-Q8 for \'Corolla Cross\' — that is the HYBRID (M20A-FXS) plug and is WRONG for the gas car. No NGK row — no NGK primary-catalog pairing to this plug was verified.'
}
], [77,467]);
RPF_REGISTER("g|64", [
// Batch 20 (Mazda CX-5 + GMC Sierra 1500) added 2026-11-25.
{
partId: 'oil-filter', make: 'Mazda', model: 'CX-5', y0: 2017, y1: 2022,
title: 'Oil Filter — 2017–2022 Mazda CX-5 (2.5L Non-Turbo)',
oemBrand: 'Mazda (OEM)', oemPart: 'PE01-14-302A',
rows: [
{ brand: 'Mazda (OEM)', part: 'PE01-14-302A', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/128067924738?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '57002', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/145873070781?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'MANN-FILTER', part: 'W 6018', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=MANN-FILTER+W+6018+Oil+Filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter for the naturally aspirated 2.5L Skyactiv-G. Mazda also sells this filter as <b>1WPE-14-302</b> (its value-line number) — same application. <b>Turbo owners:</b> the 2.5T takes a different filter (PY8W-14-302 / 1WPY-14-302) — do not use this one.'
},
{
partId: 'oil-filter', make: 'Mazda', model: 'Mazda3', y0: 2014, y1: 2018,
title: 'Oil Filter — 2014–2018 Mazda Mazda3 (2.0L / 2.5L SkyActiv)',
oemBrand: 'Mazda (OEM)', oemPart: 'PE01-14-302A',
rows: [
{ brand: 'Mazda (OEM)', part: 'PE01-14-302A', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00KWELWOW?tag=redemptionm06-20' },
{ brand: 'Mazda (OEM)', part: 'PE01-14-302A', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=Mazda+PE01-14-302A+Oil+Filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '57002', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/145873070781?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'MANN-FILTER', part: 'W 6018', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=MANN-FILTER+W+6018+Oil+Filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter — one filter serves both SkyActiv engines (the same <b>PE01-14-302A</b> this catalog verifies for the CX-5; Bosch\'s maker catalog crosses the PE01-14-302 family for the Mazda3). Use the SkyActiv-spec filter, not the older Mazda3 filter.'
},
{
partId: 'oil-filter', make: 'Mazda', model: 'Mazda6', y0: 2014, y1: 2018,
title: 'Oil Filter — 2014–2018 Mazda Mazda6 (2.5L SkyActiv-G, Non-Turbo)',
oemBrand: 'Mazda (OEM)', oemPart: 'PE01-14-302A',
rows: [
{ brand: 'Mazda (OEM)', part: 'PE01-14-302A', price: 'See today’s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00KWELWOW?tag=redemptionm06-20' },
{ brand: 'Mazda (OEM)', part: 'PE01-14-302A', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=Mazda+PE01-14-302A+Oil+Filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '57002', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/itm/145873070781?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'MANN-FILTER', part: 'W 6018', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=MANN-FILTER+W+6018+Oil+Filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
],
companion: 'Spin-on filter. MANN-FILTER’s catalog lists the <b>PE01-14-302</b> family as the OE numbers for the Mazda6 2.5 SkyActiv-G — the same filter this catalog verifies for the CX-5 and Mazda3. Use the SkyActiv-spec filter (WIX 57002 is the SkyActiv-specific WIX). <b>2018 2.5T turbo cars take a different filter (PY8W-14-302) — not this one.</b>'
},
{
partId: 'oil-filter', make: 'Mazda', model: 'CX-50', y0: 2023, y1: 2024,
title: 'Oil Filter — 2023–2024 Mazda CX-50 (2.5L Non-Turbo)',
oemBrand: 'Mazda (OEM)', oemPart: 'PE01-14-302A',
rows: [
{ brand: 'Mazda (OEM)', part: 'PE01-14-302A', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00KWELWOW?tag=redemptionm06-20' },
{ brand: 'Mazda (OEM)', part: 'PE01-14-302A', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=Mazda+PE01-14-302A+Oil+Filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '57002', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/145873070781?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter — Mazda <b>PE01-14-302A</b>, also sold under the current US number <b>1WPE-14-302</b> (one genuine Mazda listing carries both), named for the CX-50 2.5L in Mazda dealer data. WIX 57002 is the SkyActiv-spec cross. <b>Traps:</b> the 2.5T takes PY8W-14-302 / 1WPY-14-302, and the 2025+ CX-50 Hybrid uses a Toyota-pattern filter — neither fits this car.'
}
], [170,245,263,665]);
RPF_REGISTER("g|114", [
{
partId: 'oil-filter', make: 'Chevrolet', model: 'Colorado', engine: '3.6L V6', y0: 2017, y1: 2022,
title: 'Oil Filter (Cartridge) — 2017–2022 Chevrolet Colorado (3.6L V6 LGZ)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF2257G',
rows: [
{ brand: 'ACDelco', part: 'PF2257G (GM 55594651)', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/itm/305440208023?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'CARTRIDGE element (not a spin-on). GM’s own Colorado owner manuals (2019 and 2022 read directly) list <b>55594651 / ACDelco PF2257G</b> for the 3.6L LGZ. <b>Do NOT use PF2129 or PF2130</b> — those cartridges fit the 2015–2016 LFX engine only — and do not use a PF63 spin-on.'
},
{
partId: 'oil-filter', make: 'GMC', model: 'Canyon', engine: '3.6L V6', y0: 2017, y1: 2022,
title: 'Oil Filter (Cartridge) — 2017–2022 GMC Canyon (3.6L V6 LGZ)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF2257G',
rows: [
{ brand: 'ACDelco', part: 'PF2257G (GM 55594651)', price: 'See today’s price', where: 'eBay',
url: 'https://www.ebay.com/itm/305440208023?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'CARTRIDGE element (not a spin-on). GM’s own 2017 Canyon owner manual lists <b>55594651 / ACDelco PF2257G</b> for the 3.6L LGZ, and GM’s Colorado manuals (2019, 2022) confirm the same number across the LGZ years. <b>Do NOT use PF2130</b> — that cartridge fits the 2015–2016 LFX Canyon only.'
}
], [285,289]);
RPF_REGISTER("g|204", [
{
partId: 'spark-plugs', make: 'Chevrolet', model: 'Blazer', engine: '3.6L V6', y0: 2019, y1: 2024,
title: 'Spark Plugs — 2019–2024 Chevrolet Blazer (3.6L V6)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-130 (GM 12646780)',
rows: [
{ brand: "ACDelco (OEM)", part: "41-130", price: "See today's price", where: "eBay",
url: 'https://www.ebay.com/itm/377722322849?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 6, gap 0.031–0.035 in, preset — do not re-gap. ACDelco <b>41-130</b> (GM 12646780) from the genuine Blazer manuals for the 3.6L LGX, unchanged across all years. OEM row only — no NGK or DENSO equivalent was verified in maker catalogs. <b>Trap:</b> the Traverse 3.6L takes 41-109 — a different plug that does NOT fit this engine, even though the Traverse is the platform sibling.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2017, y1: 2024,
title: 'Spark Plugs — 2017–2024 Cadillac XT5 (3.6L V6)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-130 (GM 12646780)',
rows: [
{ brand: 'ACDelco (OEM)', part: '41-130', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: '41-130', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 6 — <b>ACDelco 41-130 / GM 12646780</b> per the XT5 manuals; gap <b>0.031–0.035 in</b>, preset; 97,500-mile interval. <b>Traps:</b> 41-109 is the Traverse plug, not this one; generic GM 3.6L tables printing a 0.043 gap are for the older LFX engine. NGK cross held — NGK own chart lists no XT5 3.6L cross.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'XT6', engine: '3.6L V6', y0: 2020, y1: 2024,
title: 'Spark Plugs — 2020–2024 Cadillac XT6 (3.6L V6)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-130 (GM 12646780)',
rows: [
{ brand: 'ACDelco (OEM)', part: '41-130', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: '41-130', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 6 — <b>ACDelco 41-130 / GM 12646780</b>; gap <b>0.031–0.035 in</b> per the XT6 manual, preset. <b>Trap:</b> generic GM 3.6L tables printing 0.043 in are for the older LFX engine. NGK/DENSO crosses held.'
}
], [799,1685,1704]);
RPF_REGISTER("g|405", [
{
partId: 'front-brake-pads', make: 'Subaru', model: 'Legacy', y0: 2020, y1: 2024,
title: 'Front Brake Pads — 2020–2024 Subaru Legacy (2.5L & 2.4L Turbo)',
oemBrand: 'Subaru (OEM)', oemPart: '26296AN04A',
rows: [
{ brand: 'Subaru (OEM)', part: '26296AN04A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru (OEM)', part: '26296AN04A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front pad kit <b>26296AN04A</b> — Subaru TSB 06-91-24R (front brake pad design change), applicable to 2020–24 Legacy & Outback, lists "PAD KIT-FRONT DISK BRAKE — <b>26296AN04A</b>" with no engine split, so one kit serves the 2.5L and the 2.4L Turbo. Brembo catalog data for the same pad shape lists the earlier OE family (26296AN00A / AN020) that AN04A supersedes in service. <b>Scope note:</b> 2025 front pads were not confirmed in a primary source and are held. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Subaru', model: 'Outback', y0: 2020, y1: 2024,
title: 'Front Brake Pads — 2020–2024 Subaru Outback (2.5L & 2.4L Turbo)',
oemBrand: 'Subaru (OEM)', oemPart: '26296AN04A',
rows: [
{ brand: 'Subaru (OEM)', part: '26296AN04A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru (OEM)', part: '26296AN04A', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Front pad kit <b>26296AN04A</b> — Subaru TSB 06-91-24R (front brake pad design change), applicable to 2020–24 Legacy & Outback, lists \"PAD KIT-FRONT DISK BRAKE — <b>26296AN04A</b>\" with no engine split, so one kit serves the 2.5L and the 2.4L Turbo. <b>Scope note:</b> 2025 front pads were not confirmed in a primary source and are held. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Subaru', model: 'Outback', engine: '2.4L Turbo', y0: 2020, y1: 2025,
title: 'Front Brake Pads — 2020–2025 Subaru Outback 2.4L Turbo XT / Wilderness (Subaru 26296AN04A)',
oemBrand: 'Subaru (OEM)', oemPart: '26296AN04A',
rows: [
{ brand: 'Subaru (OEM)', part: '26296AN04A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru (OEM)', part: '26296AN04A', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>26296AN04A</b> is carried from this catalog\'s existing verified unscoped 2020–2024 Outback front-pad entry, whose title covers both engines (2.5L & 2.4L Turbo) and which the 2.5L-scoped entry ties to Subaru TSB 06-91-24R — the turbo cars share this front pad kit; the owner manuals print no pad number. <b>Scope honesty:</b> the source entries are titled 2020–2024; no 2025-specific pad source was read this pass, so a 2025 car should confirm this kit by VIN before ordering. This car has an electronic parking brake at the REAR — rear pad service needs the service-mode wind-back procedure (see the rear-brake-pads entries); the front calipers are conventional. Bed new pads gently and re-check wheel-nut torque (120 N·m) after the first drive. No verified specific listing yet — grey rows.'
}
], [2318,4649,8599]);
RPF_REGISTER("g|673", [
{
partId: 'cabin-air-filter', make: 'Genesis', model: 'GV80', y0: 2021, y1: 2025,
title: 'Cabin Air Filter — 2021–2025 Genesis GV80 (number HELD, see note)',
oemBrand: 'Hyundai/Genesis (OEM)', oemPart: 'Filter number HELD (see note)',
rows: [
{ brand: 'Hyundai/Genesis (OEM)', part: 'Cabin air filter (number held — confirm by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai/Genesis (OEM)', part: 'Cabin air filter (number held — confirm by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Behind the glove box (the manual\'s cabin air filter, arrow facing down on fitting). <b>HELD:</b> no 97133-series number was primary-verified for the GV80 this pass — the G70\'s 97133-J5000 is <b>NOT</b> assumed to carry across to the larger GV80 housing. <b>Match the old element\'s size and confirm by VIN before ordering.</b> No verified specific listing yet — grey rows.'
},
{
partId: 'hybrid-battery-fan-filter', make: 'Toyota', model: 'Prius', submodel: 'Prius Prime', motor: 'Plug-In Hybrid', y0: 2023, y1: 2026,
title: 'Hybrid Battery Cooling Filter — 2023–2026 Toyota Prius Prime (number HELD — see note)',
oemBrand: 'Toyota (OEM)', oemPart: 'Filter number HELD (see note)',
rows: [
{ brand: 'Toyota (OEM)', part: 'Hybrid battery fan filter (number held — confirm by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Hybrid battery fan filter (number held — confirm by VIN)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — the Prime\'s traction battery breathes through an intake vent and filter like the liftback\'s, and the liftback\'s filter entry is live — but <b>no primary source names the Prime\'s filter number</b>, so it is not borrowed. A clogged filter is the first check for battery-temperature warnings and a noisy cooling fan; the filter is a clean-or-replace service item. Confirm by VIN. No verified specific listing yet — grey rows.'
}
], [4241,4264]);
RPF_REGISTER("g|760", [
{
partId: 'lug-nuts', make: 'Toyota', model: 'Land Cruiser', y0: 2024, y1: 2025,
title: 'Wheel Nuts — 2024–2025 Toyota Land Cruiser (Torque 97 ft·lbf / 131 N·m)',
oemBrand: 'Toyota spec', oemPart: 'Wheel nut torque 97 ft·lbf (131 N·m, 13.4 kgf·m)',
rows: [
{ brand: 'Toyota (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, verified in the 2024 owner\'s manual Tires and Wheels table (p.639): <b>wheel nut torque 97 ft·lbf (131 N·m)</b> — the same figure for all three factory wheel fitments (20-inch and both 18-inch). <b>Trap:</b> 154 ft·lbf (209 N·m) figures circulating for "Land Cruiser" belong to the 70-series truck, not this 250 — over-torquing by nearly 60% risks stretched studs and warped rotors. The manual does not print the nut thread size, so it is not claimed here — match the nuts on the truck. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Toyota', model: 'Land Cruiser', y0: 2025, y1: 2025,
title: 'Wheel Nuts — 2025 Toyota Land Cruiser (Torque 97 ft-lbf / 131 Nm)',
oemBrand: 'Toyota spec', oemPart: 'Wheel nut torque 97 ft-lbf (131 Nm, 13.4 kgf-m)',
rows: [
{ brand: 'Toyota (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: '2025 Owner Manual, Tires and wheels p.637, read first-hand: <b>wheel nut torque 97 ft-lbf (131 Nm, 13.4 kgf-m)</b> — the same figure printed for all three factory wheel fitments (20-inch and both 18-inch). Related book instruction (p.566): when rotating, repairing or changing tires, <b>check that the wheel nuts are still tight after driving 1000 miles (1600 km)</b>, and use only Toyota wheel nuts and wrenches designed for your aluminum wheels. <b>Trap:</b> 154 ft-lbf figures circulating for Land Cruiser belong to the 70-series truck, not this 250. The manual does not print the nut thread size, so it is not claimed here. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Lexus', model: 'GX 550', y0: 2025, y1: 2025,
title: 'Lug Nuts / Wheel Nut Torque — 2025 Lexus GX 550 (97 ft·lbf)',
oemBrand: 'Lexus spec', oemPart: 'Wheel nut torque 97 ft·lbf (131 N·m, 13.4 kgf·m)',
rows: [
{ brand: 'Lexus spec', part: 'Wheel nuts (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: 'Wheel nuts (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Lexus GX 550 Owner Manual, viewer p.567 (printed p.564), read first-hand: <b>wheel nut torque 97 ft·lbf (131 N·m, 13.4 kgf·m)</b> in the 22-inch table, the same figure the book prints for every wheel size on this truck. Do not borrow the lighter Lexus car figure (76 ft·lbf class) — this body-on-frame truck takes 97. Tighten in a star pattern and re-check after any wheel service. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Lexus', model: 'GX 550', y0: 2026, y1: 2026,
title: 'Lug Nuts / Wheel Nut Torque — 2026 Lexus GX 550 (97 ft·lbf / 131 N·m)',
oemBrand: 'Lexus spec', oemPart: 'Wheel nut torque 97 ft·lbf (131 N·m, 13.4 kgf·m)',
rows: [
{ brand: 'Lexus spec', part: 'Wheel nut torque specification', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: 'Wheel nut torque specification', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Verified first-hand in the 2026 owner\'s manual (printed p.564): wheel nut torque 97 ft·lbf (131 N·m, 13.4 kgf·m)</b> in the 22-inch and 20-inch tire tables alike — the same figure this book family prints for every wheel size on the truck, 18-inch included (live 2024-2025 entry). <b>Trap:</b> do not borrow the lighter Lexus/Toyota car figure (76 ft·lbf class) — this body-on-frame truck takes 97. Tighten in a star pattern and re-check after any wheel service. No Lexus wheel-nut part number is headlined — match thread and seat off the nut that comes off the truck. No verified specific listing pinned this run — grey rows.'
}
], [5192,15052,15082,16794]);
RPF_REGISTER("g|846", [
{
partId: 'key-fob-battery', make: 'Honda', model: 'Odyssey', y0: 2018, y1: 2025,
title: 'Key Fob Battery — 2018–2025 Honda Odyssey (CR2032)',
oemBrand: 'Honda spec', oemPart: 'CR2032 button battery',
rows: [
{ brand: 'Honda spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the owner\'s manual\'s remote-transmitter service page states it plainly: <b>\'Battery type: CR2032\'</b> — remove the built-in key, pry the upper half of the cover off with a cloth-wrapped coin, and mind the polarity. A weak fob battery on this van shows up as the \'To Start, Hold Remote Near Start Button\' message; holding the fob against the ENGINE START/STOP button starts the van with a dead fob battery. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Kia', model: 'Sorento', engine: '2.5L Turbo', y0: 2021, y1: 2025,
title: 'Key Fob (Smart Key) Battery — 2021–2025 Kia Sorento 2.5L Turbo (CR2032)',
oemBrand: 'Kia spec', oemPart: 'CR2032 (button battery)',
rows: [
{ brand: 'Kia spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified from the car\'s own book and carried in this catalog\'s existing verified MQ4 key-fob entry: the Sorento owner\'s manual\'s smart-key battery replacement procedure reads <b>\'Replace the smart key cover with a new battery (CR2032)\'</b> — read in both the 2021 and the 2023 manuals, and the fourth-generation smart key carries through the 2024 facelift unchanged, so the turbo trims take the same cell as every other MQ4. Detach the mechanical key, pry the cover open, and fit the new cell with the <b>positive (+) side up</b> as the manual shows. A battery swap does not unpair the key. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Hyundai', model: 'Venue', engine: '1.6L', y0: 2020, y1: 2025,
title: 'Key Fob Battery — 2020–2025 Hyundai Venue 1.6L (CR2032 — Remote Key AND Smart Key)',
oemBrand: 'Hyundai spec', oemPart: 'CR2032 (button battery)',
rows: [
{ brand: 'Hyundai spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The 2022 Venue manual states <b>\'Battery Type: CR2032\'</b> in BOTH key sections — the remote key\'s Battery Replacement section and, separately, the Smart Key\'s Battery Replacement section — so unlike cars that split cells by key type, every Venue fob in this run takes the same <b>CR2032</b>. On the remote key, pry the cover at its slot and lift the battery cover with a screwdriver; on the Smart Key, remove the mechanical key first, then pry the rear cover open with a slim tool. Mind the battery position as the old cell comes out, and test lock/unlock before you call it done. A fob that still will not start the car after a fresh cell is a key-registration or antenna problem, not a second battery problem. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Acura', model: 'RDX', engine: '3.5L V6', y0: 2014, y1: 2017,
title: 'Key Fob / Remote Transmitter Battery — 2014–2017 Acura RDX (CR2032)',
oemBrand: 'Acura spec', oemPart: 'CR2032 button battery',
rows: [
{ brand: 'Acura spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Acura spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: '2014 manual and 2017 manual pp.384-385, both remote types. <b>Two-way remote trap (2017):</b> it also contains an integral non-replaceable rechargeable battery — Acura says replace the CR2032 every 3-4 years to prevent permanent damage to it. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Subaru', model: 'WRX', y0: 2025, y1: 2025,
title: 'Key Fob Battery — 2025 Subaru WRX (Access Key Fob CR2032)',
oemBrand: 'Subaru spec', oemPart: 'CR2032 button battery',
rows: [
{ brand: 'Subaru spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.457: access key fob <b>button battery CR2032 or equivalent</b>. The 2025 book replacing-battery section lists the access fob only — no keyed-transmitter CR1620/CR2025 section found in it, so those older cells are not carried forward; if your key is not an access fob, read the old cell. Fob number HELD. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Honda', model: 'Odyssey', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Honda Odyssey (CR2032 — Carried from the Live Catalog 2018–2025 Entry)',
oemBrand: 'Honda spec', oemPart: 'CR2032 button battery',
rows: [
{ brand: 'Honda spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Carried, stated plainly:</b> <b>battery type CR2032</b>, carried from this catalog\'s live 2018-2025 Odyssey entry (the Owner\'s Manual remote-transmitter service page states it plainly there) and labelled carried for 2026 — confirm against the cell that comes out of YOUR fob. Remove the built-in key, pry the upper half of the cover off with a cloth-wrapped coin, and mind the polarity. A weak fob battery on this van shows up as the \'To Start, Hold Remote Near Start Button\' message; holding the fob against the ENGINE START/STOP button starts the van with a dead fob battery. No verified specific listing yet — grey rows.'
}
], [6607,8620,8733,9782,11972,18474]);
RPF_REGISTER("g|869", [
{
partId: 'brake-fluid', make: 'Toyota', model: 'RAV4', engine: '2.5L', y0: 2019, y1: 2024,
title: 'Brake Fluid — 2019–2024 Toyota RAV4 (2.5L Gas: DOT 3 or DOT 4)',
oemBrand: 'Toyota (OEM)', oemPart: '00475-1BF03 (DOT 3) — DOT 4 / SAE J1704 also printed in the manual',
rows: [
{ brand: 'Toyota (OEM)', part: '00475-1BF03 (DOT 3)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: '00475-1BF03 (DOT 3)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2020 manual\'s Brakes table (§9-1) prints BOTH fluid families for this car: <b>FMVSS No.116 DOT 3 or SAE J1703, or FMVSS No.116 DOT 4 or SAE J1704</b>. The genuine Toyota DOT 3 bottle is <b>00475-1BF03</b>, already verified in this catalog. The same table prints the service limits that belong with any brake job on this car: <b>brake pad wear limit 0.04 in. (1.0 mm)</b>, <b>pedal clearance 5.1 in. (129 mm) minimum</b> and <b>pedal free play 0.04–0.24 in. (1.0–6.0 mm)</b>. Never use DOT 5 (silicone) in either family. No capacity is printed in the owner manual, so none is stated. No verified specific listing — grey rows.'
},
{
partId: 'brake-fluid', make: 'Toyota', model: 'Venza', engine: '2.5L', motor: 'Hybrid', y0: 2021, y1: 2024,
title: 'Brake Fluid — 2021–2024 Toyota Venza (2.5L Hybrid: DOT 3 or DOT 4)',
oemBrand: 'Toyota (OEM)', oemPart: '00475-1BF03 (DOT 3) — DOT 4 / SAE J1704 also printed in the manual',
rows: [
{ brand: 'Toyota (OEM)', part: '00475-1BF03 (DOT 3)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: '00475-1BF03 (DOT 3)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the manuals\' Brakes table prints BOTH fluid families for this car: <b>FMVSS No.116 DOT 3 or SAE J1703, or FMVSS No.116 DOT 4 or SAE J1704</b>. The genuine Toyota DOT 3 bottle is <b>00475-1BF03</b>, already verified in this catalog. The same table prints the service limits that belong with any brake job on this car: <b>brake pad wear limit 0.04 in. (1.0 mm)</b>, <b>pedal clearance 5.1 in. (129 mm) minimum</b> and <b>pedal free play 0.04–0.24 in. (1.0–6.0 mm)</b>. Never use DOT 5 (silicone). No capacity is printed in the owner manual, so none is stated. No verified specific listing — grey rows.'
}
], [7890,7994]);
RPF_REGISTER("g|873", [
{
partId: 'brake-fluid', make: 'Subaru', model: 'Outback', engine: '2.5L', y0: 2020, y1: 2024,
title: 'Brake Fluid — 2020–2024 Subaru Outback (2.5L: FMVSS No.116 DOT 3 or DOT 4)',
oemBrand: 'Subaru spec', oemPart: 'FMVSS No. 116, DOT 3 or DOT 4 brake fluid (no capacity printed — reservoir filled to mark)',
rows: [
{ brand: 'Subaru spec', part: 'Brake fluid (DOT 3 or DOT 4)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'Brake fluid (DOT 3 or DOT 4)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the Fluids table (2022 Specifications) specifies <b>FMVSS No. 116, DOT 3 or DOT 4</b> brake fluid for this car, with no capacity printed (the reservoir is filled to its mark, not by volume). Subaru warns against mixing DOT 3 and DOT 4 even of the same brand, and DOT 5 silicone is never used. <b>Bottle number, flagged as a non-manual Subaru source:</b> Subaru Bulletin 01-167-08R names <b>SOA868V9221</b> (12 oz) as Subaru Genuine Brake Fluid — the number this catalog\'s broader Outback brake-fluid entry carries. Use a fresh sealed bottle — brake fluid absorbs water from the air — and match whichever of DOT 3 / DOT 4 is already in YOUR car rather than blending the two. No verified specific listing in this entry — grey rows.'
},
{
partId: 'brake-fluid', make: 'Subaru', model: 'Outback', engine: '2.4L Turbo', y0: 2020, y1: 2025,
title: 'Brake Fluid — 2020–2025 Subaru Outback 2.4L Turbo XT / Wilderness (FMVSS No.116 DOT 3 or DOT 4)',
oemBrand: 'Subaru spec', oemPart: 'FMVSS No. 116, DOT 3 or DOT 4 brake fluid (no capacity printed — reservoir filled to mark)',
rows: [
{ brand: 'Subaru spec', part: 'Brake fluid (DOT 3 or DOT 4, FMVSS No.116)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'Brake fluid (DOT 3 or DOT 4, FMVSS No.116)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the Fluids table in the 2024 manual (Specifications p.570, identical wording in the 2025 book) specifies <b>FMVSS No. 116, DOT 3 or DOT 4 brake fluid</b> for this car and prints no capacity — the reservoir is filled to its mark. The fluid spec does not split by engine: the XT and Wilderness take the same DOT 3 / DOT 4 callout as the 2.5L cars. Use fresh fluid from a sealed container, never DOT 5 silicone, and keep it off paint. (This catalog\'s unscoped Outback brake-fluid entry carries the bottled Subaru number SOA868V9221; the manuals themselves print only the FMVSS spec, so that is what is headlined here.) No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Subaru', model: 'Ascent', engine: '2.4L Turbo', y0: 2023, y1: 2025,
title: 'Brake Fluid — 2023–2025 Subaru Ascent 2.4L Turbo (FMVSS No.116 DOT 3 or DOT 4)',
oemBrand: 'Subaru spec', oemPart: 'FMVSS No. 116, DOT 3 or DOT 4 brake fluid (no capacity printed — reservoir filled to mark)',
rows: [
{ brand: 'Subaru spec', part: 'Brake fluid (DOT 3 or DOT 4, FMVSS No.116)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'Brake fluid (DOT 3 or DOT 4, FMVSS No.116)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the Fluids table in the 2024 Ascent manual (Specifications; identical wording in the 2025 book) specifies <b>FMVSS No. 116, DOT 3 or DOT 4 brake fluid</b> for this car and prints no capacity — the reservoir is filled to its mark. The manual cautions against mixing DOT 3 and DOT 4 and against mixing brands. Use fresh fluid from a sealed container, never DOT 5 silicone, and keep it off paint. (This catalog\'s broader Subaru entries carry the bottled Subaru number SOA868V9221; the Ascent manuals themselves print only the FMVSS spec, so that is what is headlined here.) No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Subaru', model: 'Impreza', engine: '2.0L', y0: 2024, y1: 2025,
title: 'Brake Fluid — 2024–2025 Subaru Impreza 2.0L (FMVSS No.116 DOT 3 or DOT 4)',
oemBrand: 'Subaru spec', oemPart: 'FMVSS No. 116, DOT 3 or DOT 4 brake fluid (no capacity printed — reservoir filled to mark)',
rows: [
{ brand: 'Subaru spec', part: 'Brake fluid (DOT 3 or DOT 4, FMVSS No.116)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'Brake fluid (DOT 3 or DOT 4, FMVSS No.116)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the Fluids table in the 2024 Impreza manual (Specifications) specifies <b>FMVSS No. 116, DOT 3 or DOT 4 brake fluid</b> for this car and prints no capacity — the reservoir is filled to its mark. The manual cautions against mixing DOT 3 and DOT 4 and against mixing brands. Bottle <b>SOA868V9221</b> (12 oz) is Subaru Genuine Brake Fluid per Service Bulletin 01-167-08R, carried from this catalog\'s verified GU entry. Use fresh fluid from a sealed container, never DOT 5 silicone, and keep it off paint. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Subaru', model: 'Outback', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Subaru Outback (FMVSS No.116 DOT 3 or DOT 4 — Verified in the 2026 Manual; Replace Every 30,000 mi)',
oemBrand: 'Subaru spec', oemPart: 'FMVSS No. 116, DOT 3 or DOT 4 brake fluid (no capacity printed — reservoir filled to mark)',
rows: [
{ brand: 'Subaru spec', part: 'FMVSS No. 116, DOT 3 or DOT 4 brake fluid (no capacity printed — reservoir filled to mark)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'FMVSS No. 116, DOT 3 or DOT 4 brake fluid (no capacity printed — reservoir filled to mark)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Verified in the 2026 Outback owner\'s manual Fluids table (p.516), read first-hand this run: FMVSS No. 116, DOT 3 or DOT 4 brake fluid</b> — no system capacity is printed; the reservoir is filled to its mark. <b>Schedule verified</b> from Subaru\'s 2026 Warranty and Maintenance Booklet: <b>replace every 30,000 mi</b> (every 15,000 mi in high-humidity or mountainous use). Use a fresh sealed bottle — brake fluid absorbs water from the air. The bottled Subaru number in the live 2020-2025 entry is not re-verified for 2026 and is not headlined. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Subaru', model: 'Ascent', engine: '2.4L Turbo', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Subaru Ascent (2.4L Turbo: FMVSS No.116 DOT 3 or DOT 4, Carried)',
oemBrand: 'Subaru spec', oemPart: 'FMVSS No. 116, DOT 3 or DOT 4 brake fluid (no capacity printed — reservoir filled to mark)',
rows: [
{ brand: 'Subaru spec', part: 'FMVSS No. 116, DOT 3 or DOT 4 brake fluid (no capacity printed — reservoir filled to mark)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'FMVSS No. 116, DOT 3 or DOT 4 brake fluid (no capacity printed — reservoir filled to mark)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Carried, stated plainly:</b> <b>FMVSS No. 116, DOT 3 or DOT 4</b>, no capacity printed (reservoir filled to its mark), carried from this catalog\'s live 2023–2025 Ascent entry — labelled carried for 2026. Do not mix DOT 3 and DOT 4 or brands per the live entry\'s manual caution; use fresh fluid from a sealed container, never DOT 5 silicone, and keep it off paint. Grey rows.'
}
], [7969,8589,8711,8816,17167,18166]);
RPF_REGISTER("g|1207", [
{
partId: 'tire', make: 'Buick', model: 'Enclave', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Tires — 2025 Buick Enclave (Placard Sizes, All-Season)',
oemBrand: 'GM spec', oemPart: 'Tires (set of 4, by placard) — sizes HELD',
rows: [
{ brand: 'GM spec', part: 'Tires (set of 4, by placard) — sizes HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Tires (set of 4, by placard) — sizes HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.166: equipped with all-season tires, not a full off-road vehicle; tires pp.286-300, pressures and sizes by the vehicle placard and certification label. This book prints no trim size table in pages read, so no 18/20/22 in size is claimed and 2023-2024 sizes are not carried over. AWD: matched set discipline, compact spare reduces AWD performance p.184. Grey rows.'
},
{
partId: 'tire', make: 'Cadillac', model: 'Escalade', y0: 2025, y1: 2025,
title: 'Tires — 2025 Cadillac Escalade (Placard Sizes; All-Season Or Low-Profile)',
oemBrand: 'GM spec', oemPart: 'Tires (set of 4, by placard) — sizes HELD',
rows: [
{ brand: 'GM spec', part: 'Tires (set of 4, by placard) — sizes HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Tires (set of 4, by placard) — sizes HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.363 may come with all-season tires, low-profile p.364, pressures/sizes by placard and certification label; rotation and required services every 7,500 mi p.411, first rotation most important. No trim size table in pages read, so no wheel diameter claimed and 2021-2024 sizes not carried over. Matched-set discipline on 4WD. Grey rows.'
},
{
partId: 'tire', make: 'Jeep', model: 'Grand Cherokee', y0: 2025, y1: 2025,
title: 'Tires — 2025 Jeep Grand Cherokee (Placard Sizes Only)',
oemBrand: 'Mopar spec', oemPart: 'Tires (set of 4, by placard) — sizes HELD',
rows: [
{ brand: 'Mopar spec', part: 'Tires (set of 4, by placard) — sizes HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar spec', part: 'Tires (set of 4, by placard) — sizes HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tire safety pp.394-409: size, load and pressures from the <b>driver B-pillar placard / certification label pp.190, 398</b>; example sizes in the sizing chart (P215/65R15 etc.) are illustrations, never this vehicle. Rotate at first irregular wear even before the oil indicator. No trim size table printed; matched set discipline on 4WD. Grey rows.'
}
], [12989,13320,13386]);
RPF_REGISTER("g|1269", [
{
partId: 'headlight-assembly', make: 'Nissan', model: 'Rogue', y0: 2025, y1: 2025,
title: 'Headlight Assemblies — 2025 Nissan Rogue (Fog Inside Lens Can Be Normal)',
oemBrand: 'Nissan spec', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Nissan spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Lights pp.526-527; p.526: <b>fog may temporarily form inside exterior light lenses in rain or a car wash from temperature difference — not a malfunction</b>. Serviceable bulbs are the live exterior-bulbs entry; assembly trim/LED splits, modules and aim procedure HELD by VIN. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Toyota', model: 'RAV4', motor: 'Gas', y0: 2025, y1: 2025,
title: 'Headlight Assemblies — 2025 Toyota RAV4 Gas (LED, Types A/B/C Front)',
oemBrand: 'Toyota spec', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Toyota spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Headlights are dealer-replaced LED pp.433-434; front lamp layouts <b>type A, B and C</b> pp.432-433, LED projector cover headlights named for aim p.431 (bolts A and B turned equal turns/direction p.432). Temporary lens condensation is not a malfunction pp.433-434; large drops/standing water are. Trim/module splits HELD. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Toyota', model: 'Tacoma', motor: 'Turbo', engine: '2.4L Turbo', y0: 2025, y1: 2025,
title: 'Headlight Assemblies — 2025 Toyota Tacoma (LED, Dealer Replacement)',
oemBrand: 'Toyota spec', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Toyota spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.554: headlights, DRLs and LED front turn/parking are <b>dealer-replacement lights</b>; the only owner bulb is bulb-type front turn/parking <b>7444NA 28/8 W</b> p.620 (live bulbs entry) — bulb vs LED trucks split. Temporary lens condensation is not a malfunction p.554. Trim/AHB splits HELD. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Honda', model: 'Accord Hybrid', motor: 'Hybrid', engine: '2.0L Hybrid', y0: 2025, y1: 2025,
title: 'Headlight Assemblies — 2025 Honda Accord Hybrid (LED, Factory Aim)',
oemBrand: 'Honda spec', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Honda spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.526: headlights, parking/DRL, front turn and front side marker are <b>LED type — dealer inspect and replace the light assembly</b>; aim is factory-set, readjusted only for regular heavy trunk loads. Trim, module and connector splits HELD by VIN; gas-car interchange <b>NEEDS CONFIRMATION</b> even where the lens looks the same. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Hyundai', model: 'Tucson', motor: 'Gas', engine: '2.5L', y0: 2025, y1: 2025,
title: 'Headlight Assemblies — 2025 Hyundai Tucson Gas (All LED Front, Facelift)',
oemBrand: 'Hyundai spec', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'P.10-3 front is <b>entirely LED: high, low, DRL/parking, turn, side marker, mirror repeater</b> — no serviceable front bulb, and facelift lamps make 2022-2024 interchange <b>NEEDS CONFIRMATION</b> at best. Replacement pp.9-59-9-61; High Beam Assist ch.5. Trim/module splits and aim HELD by VIN. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Toyota', model: 'Corolla', motor: 'Gas', engine: '2.0L', y0: 2025, y1: 2025,
title: 'Headlight Assemblies — 2025 Toyota Corolla Gas (LED, Bulb Or LED Markers)',
oemBrand: 'Toyota spec', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Toyota spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Pp.334-335: lights other than the listed bulbs <b>consist of a number of LEDs</b>; headlights/DRL, parking and front turn on side-turn-signal cars, and LED front markers are dealer-replaced. Aim bolts A/B p.333 only for bulb-marker cars as printed. Two front designs (with/without side turn signals) — by VIN, interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Subaru', model: 'Crosstrek', motor: 'Gas', engine: '2.5L', y0: 2025, y1: 2025,
title: 'Headlight Assemblies — 2025 Subaru Crosstrek 2.5L (LED, Steering Responsive)',
oemBrand: 'Subaru spec', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Subaru spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Steering Responsive Headlight p.238, LED headlights and replacement p.494, aim adjustment p.497, bulb chart p.511. Factory LED low/high means no H11/HB3 bulb sale from older Crosstrek charts. Trim, fog-lamp and module splits HELD by VIN; aim after replacement. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Subaru', model: 'Crosstrek', motor: 'Gas', engine: '2.0L', y0: 2025, y1: 2025,
title: 'Headlight Assemblies — 2025 Subaru Crosstrek 2.0L Base (LED, Steering Responsive)',
oemBrand: 'Subaru spec', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Subaru spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Steering Responsive Headlight p.238, LED headlights and replacement p.494, aim adjustment p.497, bulb chart p.511. Subaru\'s 2025 release lists <b>LED steering responsive headlights as standard range-wide, Base included</b>. Factory LED low/high means no H11/HB3 bulb sale from older Crosstrek charts. Trim, fog-lamp and module splits HELD by VIN; aim after replacement. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Honda', model: 'Civic', motor: 'Gas', engine: '2.0L', y0: 2025, y1: 2025,
title: 'Headlight Assemblies — 2025 Honda Civic 2.0L (Full LED)',
oemBrand: 'Honda spec', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Honda spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Bulb chart p.762: <b>headlights low and high beam LED, parking/daytime running, front side marker and front turn signal all LED</b> — there is no H11/HB3 bulb sale for a 2025 gas Civic from older Civic charts. Trim and module splits HELD by VIN; aim after replacement. Grey rows. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Hyundai', model: 'Elantra', motor: 'Gas', engine: '2.0L', y0: 2025, y1: 2025,
title: 'Headlight Assemblies — 2025 Hyundai Elantra 2.0L (Type A HB3 / Type B LED Split)',
oemBrand: 'Hyundai spec', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Hyundai spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'P.10-4 bulb wattage: <b>Type A headlight — HB3 60 W high and HB3 60 W low (replaceable bulbs); Type B headlight — LED high and LED low</b>; DRL/parking LED on both; front turn PY21W 21 W, side marker W5W 5 W or LED. The book does not map Type A/B to trims in the pages read, so the trim split is HELD — check the lamp on the car before selling a bulb or an assembly. Headlight section 9-56 per the picture index. Aim after replacement. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Chevrolet', model: 'Trax', motor: 'Gas', engine: '1.2L Turbo', y0: 2025, y1: 2025,
title: 'Headlight Assemblies — 2025 Chevrolet Trax 1.2L Turbo (LED, Desiccant)',
oemBrand: 'GM spec', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'P.239: the car has an <b>LED high/low-beam headlamp and DRL in the headlamp assembly</b>, several LED lamps are dealer-replacement assemblies, and headlamp aim is preset p.238. The book also prints a <b>headlamp desiccant</b> note p.238 — lasting internal fogging is a desiccant/service issue, not a bulb. The only serviceable exterior bulbs in the chart p.239 are back-up <b>W16W</b>, front turn <b>WY28/8W</b> and tail/stop/turn <b>W21W LL</b> (live bulb entries). Base versus uplevel lamp splits HELD by side and VIN; never an aftermarket LED bulb swap, p.238 caution. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Toyota', model: 'Camry', motor: 'Hybrid', engine: '2.5L Hybrid', y0: 2025, y1: 2025,
title: 'Headlight Assemblies — 2025 Toyota Camry Hybrid (No Bulb Printed, Assembly Held)',
oemBrand: 'Toyota spec', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Toyota spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'P.492 prints <b>no headlight bulb</b> for this car — the only front bulb on the chart is the <b>7444NA turn/parking bulb</b> — so the headlight itself is an assembly-level part here, with side, trim and number HELD by VIN. Do not sell an HB3, H11 or any older-generation Camry headlight bulb for a 2025 car on the strength of the old chart. Aim and condensation guidance follows the book lighting chapter for this car only. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Nissan', model: 'Altima', motor: 'Gas', engine: '2.5L', y0: 2025, y1: 2025,
title: 'Headlight Assemblies — 2025 Nissan Altima 2.5L (LED, No Replaceable Bulb)',
oemBrand: 'Nissan spec', oemPart: 'Headlight assembly (each, by side / VIN) — numbers HELD',
rows: [
{ brand: 'Nissan spec', part: 'Headlight assembly (each, by side / VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Headlight assembly (each, by side / VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'P.469: <b>Replacing the LED headlight bulb — if LED headlight bulb replacement is required, NISSAN recommends a dealer visit</b>, and the bulb chart lists the headlight assembly low/high, park/turn/daytime running and side marker positions with <b>no wattage and no bulb number (dashes)</b> — LED assembly positions, not bulb sales. Assembly numbers and trim splits are HELD by side and VIN. Aim after replacement. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Nissan', model: 'Rogue', y0: 2026, y1: 2026,
title: 'Headlight Assemblies — 2026 Nissan Rogue (LED — Numbers HELD; Fog Inside the Lens Can Be Normal)',
oemBrand: 'Nissan spec', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'Nissan spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no headlight assembly number for the 2026 Rogue was verified from a Nissan primary source this run — the same hold as this catalog\'s live 2025 Rogue entry — so none is printed. <b>Verified system context:</b> LED low/high beam headlamps on every 2026 gas Rogue (Nissan USA specifications, carried in Batch 870\'s exterior-light-bulbs entry) — there is no replaceable headlight bulb; a failed headlamp is an assembly, split by side and trim. <b>Diagnosis note carried from the live entry (owner\'s manual):</b> fog may temporarily form inside exterior light lenses in rain or a car wash from the temperature difference — that is not a malfunction and not a reason to replace an assembly. Trim/LED splits, modules and the aim procedure are held by VIN. Serviceable rear bulbs are the Batch 870 bulbs entry. Grey rows are placeholders only.'
},
{
partId: 'headlight-assembly', make: 'Chevrolet', model: 'Trax', engine: '1.2L Turbo', y0: 2026, y1: 2026,
title: 'Headlight Assemblies — 2026 Chevrolet Trax — HELD (No Number Verified for 2026)',
oemBrand: 'GM Genuine Parts', oemPart: 'Headlight assembly (each, by side/VIN) — numbers HELD',
rows: [
{ brand: 'GM Genuine Parts', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'Headlight assembly (each, by side/VIN) — numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No headlight assembly number naming the 2026 Trax was verified this run. Left and right are separate numbers; confirm by side, VIN and trim before ordering, and note the manual\'s headlamp desiccant is a separate service item from the A/C desiccant. Grey rows are placeholders only.'
}
], [13518,13590,13624,13652,13726,13825,13928,13962,13995,14018,14064,14093,14164,17775,20607]);
RPF_REGISTER("g|1552", [
{
partId: 'key-fob-battery', make: 'Chevrolet', model: 'Traverse', engine: '2.5L Turbo', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Chevrolet Traverse (CR2450 Lithium — Verified in the 2026 Manual)',
oemBrand: 'Lithium coin cell', oemPart: 'CR2450 Lithium (one, 3V)',
rows: [
{ brand: 'Lithium coin cell', part: 'CR2450 Lithium', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lithium coin cell', part: 'CR2450 Lithium', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Verified for 2026</b> from the 2026 manual\'s remote-key Battery Replacement procedure (p.12), read first-hand this run: <b>\'Replace with a CR2450 Lithium or equivalent battery\'</b>, positive side facing up, after pressing the side button, pulling the mechanical key out and separating the remote-key halves with the key blade. Replace the battery when the Driver Information Center displays REPLACE BATTERY IN REMOTE KEY. 2026 also adds a credit-card-sized <b>Key Card</b> in the Driver Confidence Package (standard on RS and High Country, available on LT and Z71, per Chevrolet dealer launch data) — the card is a separate access device, not this fob cell. <b>Trap — generation change carried from the live entry:</b> the 2018-2023 fob takes a CR2032; this car\'s larger CR2450 does not substitute. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Chevrolet', model: 'Silverado 1500', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Chevrolet Silverado 1500 (CR2450 Lithium — Verified in the 2026 Manual)',
oemBrand: 'Lithium coin cell', oemPart: 'CR2450 Lithium (one, 3V)',
rows: [
{ brand: 'Lithium coin cell', part: 'CR2450 Lithium (one, 3V)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lithium coin cell', part: 'CR2450 Lithium (one, 3V)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Verified for 2026</b> from the 2026 GM Silverado 1500 Owner Manual 86595939 C (GMNA 19411156) remote-key battery replacement procedure, read first-hand this run: <b>replace with a CR2450 Lithium or equivalent battery</b>, positive side facing up. Replace the cell when the Driver Information Center displays REPLACE BATTERY IN REMOTE KEY. <b>Trap — carried from the live entries:</b> pre-refresh trucks (2019-2021 and the 2022 LTD) take a CR2032; the refreshed truck\'s larger CR2450 does not substitute backwards. No verified specific listing yet — grey rows.'
}
], [17354,17513]);
RPF_REGISTER("g|1572", [
{
partId: 'rear-differential-fluid', make: 'Mazda', model: 'CX-5', engine: '2.5L', y0: 2026, y1: 2026,
title: 'Rear Differential Oil (AWD) — 2026 Mazda CX-5 2.5L (SG1, 0.37 Qt — Carried from the Live Catalog\'s 2025 Entry)',
oemBrand: 'Mazda spec', oemPart: 'Mazda Long Life Hypoid Gear Oil SG1 — 0.35 L (0.37 US qt), carried',
rows: [
{ brand: 'Mazda spec', part: 'Mazda Long Life Hypoid Gear Oil SG1 — 0.35 L (0.37 US qt), carried', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mazda spec', part: 'Mazda Long Life Hypoid Gear Oil SG1 — 0.35 L (0.37 US qt), carried', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Carried, stated plainly: <b>Mazda Long Life Hypoid Gear Oil SG1, 0.35 L (0.37 US qt)</b>, carried from this catalog\'s live 2025 CX-5 2.5L entry — labelled carried for 2026, confirm by VIN. The 2025 turbo entry carried a different transfer figure but the SAME 0.35 L rear-differential figure, which is why the rear figure is the one carried here. Fill to the level plug; a carried capacity is a shopping quantity, not a fill instruction. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Mazda', model: 'CX-30', y0: 2026, y1: 2026,
title: 'Transfer Case Oil — 2026 Mazda CX-30 AWD (SG1, 0.35 L, Carried from the Live 2025 Entry)',
oemBrand: 'Mazda spec', oemPart: 'Mazda Long Life Hypoid Gear Oil SG1 — 0.35 L (0.37 US qt), carried',
rows: [
{ brand: 'Mazda spec', part: 'Mazda Long Life Hypoid Gear Oil SG1 — 0.35 L (0.37 US qt), carried', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mazda spec', part: 'Mazda Long Life Hypoid Gear Oil SG1 — 0.35 L (0.37 US qt), carried', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Carried, stated plainly:</b> <b>SG1, 0.35 L (0.37 US qt)</b>, carried from the live 2025 CX-30 entry (2025 manual) and labelled carried for 2026. What IS verified for 2026 is that every U.S. car is AWD (Mazda Newsroom), so this applies to all of them. SG1 is not ATF and no generic viscosity is substituted. Bottle number HELD. Grey rows.'
},
{
partId: 'rear-differential-fluid', make: 'Mazda', model: 'CX-30', y0: 2026, y1: 2026,
title: 'Rear Differential Oil — 2026 Mazda CX-30 AWD (SG1, 0.35 L, Carried from the Live 2025 Entry)',
oemBrand: 'Mazda spec', oemPart: 'Mazda Long Life Hypoid Gear Oil SG1 — 0.35 L (0.37 US qt), carried',
rows: [
{ brand: 'Mazda spec', part: 'Mazda Long Life Hypoid Gear Oil SG1 — 0.35 L (0.37 US qt), carried', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mazda spec', part: 'Mazda Long Life Hypoid Gear Oil SG1 — 0.35 L (0.37 US qt), carried', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Carried, stated plainly:</b> <b>SG1, 0.35 L (0.37 US qt)</b>, carried from the live 2025 entry and labelled carried for 2026. Do not import a larger CX-5/CX-9 capacity because the engine family is shared. Coupling, seals and bottle number HELD. Grey rows.'
}
], [17876,18704,18705]);
RPF_REGISTER("g|1636", [
{
partId: 'intercooler-coolant', make: 'Chevrolet', model: 'Silverado 2500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Low-Temperature Cooling Circuit — 2026 Chevrolet Silverado 2500HD Duramax (Separate 2.0 qt Reservoir, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL 50/50 — low temperature cooling circuit 2.0 qt (1.9 L), separate reservoir',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL 50/50 — low temperature cooling circuit 2.0 qt (1.9 L), separate reservoir', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL 50/50 — low temperature cooling circuit 2.0 qt (1.9 L), separate reservoir', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Duramax supplement labels a separate <b>low temperature cooling circuit coolant reservoir and pressure cap</b> beside the engine surge tank (p.51), gives the circuit its own cooling chapter (p.53), and lists it separately in Capacities (p.64) at <b>1.9 L / 2.0 qt</b> on top of the 29.0 qt engine circuit, on the same DEX-COOL 50/50 fluid. Two reservoirs means check both levels. Pump, reservoir and cap numbers HELD. Grey rows.'
},
{
partId: 'intercooler-coolant', make: 'Chevrolet', model: 'Silverado 3500HD', motor: 'Diesel', engine: '6.6L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Low-Temperature Cooling Circuit — 2026 Chevrolet Silverado 3500HD Duramax (Separate 2.0 qt Reservoir, Verified for 2026 in the 2026 Duramax Supplement)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL 50/50 — low temperature cooling circuit 2.0 qt (1.9 L), separate reservoir',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL 50/50 — low temperature cooling circuit 2.0 qt (1.9 L), separate reservoir', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL 50/50 — low temperature cooling circuit 2.0 qt (1.9 L), separate reservoir', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>verified for 2026</b>: the genuine 2026 Duramax supplement labels a separate <b>low temperature cooling circuit coolant reservoir and pressure cap</b> beside the engine surge tank (p.51), gives the circuit its own cooling chapter (p.53), and lists it separately in Capacities (p.64) at <b>1.9 L / 2.0 qt</b> on top of the 29.0 qt engine circuit, on the same DEX-COOL 50/50 fluid. Two reservoirs means check both levels. Pump, reservoir and cap numbers HELD. Grey rows.'
}
], [19617,19785]);
RPF_REGISTER("g|1697", [
{
partId: 'transmission-filter', make: 'GMC', model: 'Sierra 3500HD', y0: 2026, y1: 2026,
title: 'Transmission Filter — 2026 GMC Sierra 3500HD (Severe-Service Fluid and Filter Change Verified in the 2026 Owner\'s Manual; Filter Number HELD)',
oemBrand: 'GMC spec', oemPart: 'DEXRON ULV automatic transmission fluid — filter number HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'DEXRON ULV automatic transmission fluid — filter number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'DEXRON ULV automatic transmission fluid — filter number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Service <b>verified for 2026, filter number held</b>: the genuine 2026 owner\'s manual (86595935 C, read first-hand this run) requires, under <b>Additional Required Services — Severe Service, every 45,000 mi: change automatic transmission fluid and filter</b> (p.371), specifies <b>DEXRON ULV automatic transmission fluid</b> (Recommended Fluids, p.373) and notes the truck has <b>no transmission dipstick — fluid check/change is a special procedure</b> (p.288). The Duramax supplement (86595977 C, p.61) specifies the same DEXRON ULV for the diesel\'s transmission. Filter number is printed in neither book — held by VIN and transmission. Grey rows.'
},
{
partId: 'transmission-filter', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2026, y1: 2026,
title: 'Transmission Filter — 2026 Chevrolet Silverado 3500HD (Severe-Service Fluid and Filter Change Verified in the 2026 Owner\'s Manual; Filter Number HELD)',
oemBrand: 'Chevrolet spec', oemPart: 'DEXRON ULV automatic transmission fluid — filter number HELD, see companion',
rows: [
{ brand: 'Chevrolet spec', part: 'DEXRON ULV automatic transmission fluid — filter number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet spec', part: 'DEXRON ULV automatic transmission fluid — filter number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Service <b>verified for 2026, filter number held</b>: the genuine 2026 Owner\'s Manual (86595931 C, read first-hand this run) requires, under <b>Additional Required Services — Severe Service, every 45,000 mi: change automatic transmission fluid and filter</b> (p.366), and specifies <b>DEXRON ULV automatic transmission fluid</b> (Recommended Fluids, p.368). The 6.6L Duramax supplement (86595977 C, read first-hand this run) (p.61) specifies the same DEXRON ULV for the diesel\'s transmission. Filter number is printed in neither book — held by VIN and transmission. Grey rows.'
}
], [20224,20243]);
RPF_REGISTER("g|1819", [
{
partId: 'water-pump', make: 'Volvo', model: 'XC40', y0: 2026, y1: 2026,
title: 'Water Pump — 2026 Volvo XC40 B4 / B5 — HELD (No XC40 Primary Number Verified)',
oemBrand: 'Volvo spec', oemPart: 'Water pump (by VIN) — 2026 number HELD',
rows: [
{ brand: 'Volvo spec', part: 'Water pump (by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volvo spec', part: 'Water pump (by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Volvo primary source read this run pins a coolant pump number to the 2026 XC40, so none is printed. The electric pump number verified in this catalog for the XC60 (31368715) belongs to that car\'s verification — it is NOT carried across models, and the B4 / B5 mild-hybrid pump situation must not be guessed from it. Confirm the pump type and number by VIN and engine code before ordering; vacuum-fill the cooling system after pump work. Grey rows are placeholders only.'
},
{
partId: 'water-pump', make: 'Subaru', model: 'BRZ', y0: 2026, y1: 2026,
title: 'Water Pump — 2026 Subaru BRZ — HELD (No BRZ Primary Number Verified)',
oemBrand: 'Subaru spec', oemPart: 'Water pump (by VIN) — 2026 number HELD',
rows: [
{ brand: 'Subaru spec', part: 'Water pump (by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru spec', part: 'Water pump (by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Subaru primary source read this run pins a water pump number to the 2026 BRZ, so none is headlined rather than borrowed from the Toyota GR86 twin, another Subaru, or a retailer fit list — GR86 and cross-model numbers are NOT verified for the BRZ. This item was likewise HELD at the 2025 scope in this catalog. Confirm by VIN in the Subaru parts catalog before ordering, and plan the coolant and the seals the job disturbs with it. Grey rows are placeholders only.'
}
], [22754,22795]);
RPF_REGISTER("g|1839", [
{
partId: 'ac-refrigerant', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 Audi Q3 (Type and Charge HELD — Sticker Governs)',
oemBrand: 'Audi spec', oemPart: 'Refrigerant type and charge HELD — sticker governs, see companion',
rows: [
{ brand: 'Audi spec', part: 'Refrigerant type and charge HELD — sticker governs, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Refrigerant type and charge HELD — sticker governs, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 refrigerant type or charge, so neither is asserted and the prior-generation type is NOT re-headlined for 2026. Read the type and charge from the sticker in the engine compartment of the actual car and charge by weight, never by pressure alone. Pressurised system — qualified technicians only. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 Audi A3 (Type and Charge HELD — Sticker Governs)',
oemBrand: 'Audi spec', oemPart: 'Refrigerant type and charge HELD — sticker governs, see companion',
rows: [
{ brand: 'Audi spec', part: 'Refrigerant type and charge HELD — sticker governs, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Refrigerant type and charge HELD — sticker governs, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 refrigerant type or charge, so neither is asserted. Read the type and charge from the sticker in the engine compartment of the actual car and charge by weight, never by pressure alone. Pressurised system — qualified technicians only. Grey rows are placeholders only.'
}
], [22874,23194]);
RPF_REGISTER("g|2135", [
{
partId: 'grille', make: 'Honda', model: 'CR-V', y0: 2017, y1: 2022,
title: 'Grille - 2017-2022 Honda CR-V (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a front grille IS fitted on every form in this range; grille form follows the trim fitted; no grille number was verified in this build, so none is printed. (engines differ - 2.4L naturally aspirated I4 on the 2017-2019 LX, 1.5L turbocharged I4 on most 2017-2022 forms, and the 2.0L two-motor hybrid on 2020-2022 Hybrid forms in the US range catalogued here; FWD and AWD differ - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-23 taxonomy-expansion research for batches 1924-1927). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Toyota', model: 'Prius', y0: 2010, y1: 2015,
title: 'Grille - 2010-2015 Toyota Prius (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> Toyota carries a Radiator Grill group for this car on its own Prius parts index (autoparts.toyota.com) and a Radiator Grille group (5301) in the ZVW30 Toyota parts catalogue, but the grille is not one number across 2010-2015: the car was facelifted for 2012, so the 2010-2011 front end and the 2012-2015 front end take different grille pieces, and each splits further into upper and lower grille pieces with fog-lamp opening variants. Secondary sources circulate lower-grille numbers in the 53102-470 family for the facelift cars, but no grille number was read on a primary Toyota product page in this build, so none is printed - year and piece (upper vs lower) are matched by VIN first. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-23 research for batch 1949). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Honda', model: 'CR-V', y0: 2016, y1: 2016,
title: 'Grille - 2016 Honda CR-V (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the grille is specific to the 2015-2016 facelift (the 2012-2014 grille does not fit the facelift bumper and lamps) and splits by trim finish; no grille number was verified in a primary Honda catalog in this build. The year fitted is the referee - facelift parts do not interchange with pre-facelift by appearance. (2016 Honda CR-V, 4th generation, 2.4L K24W9 Earth Dreams, CVT - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-23 research for batches 1955-1958). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Lexus', model: 'RX 450h', y0: 2011, y1: 2011,
title: 'Grille - 2011 Lexus RX 450h (HELD)',
oemBrand: 'Lexus (OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Lexus (OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus (OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the grille on this generation is the fixed upper grille panel carrying the Lexus emblem - there is no active shutter behind it (see Grille Shutter). Grille finish splits by this generation\'s facelift years, so the year fitted is matched before ordering. (2011 Lexus RX 450h, 3rd generation AL10, 3.5L 2GR-FXE V6 Atkinson-cycle hybrid, e-CVT, FWD or AWD E-Four - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Lexus source read in this build (the 2026-12-23 research for batches 1963-1966). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Lexus', model: 'CT 200h', motor: 'Hybrid', y0: 2011, y1: 2017,
title: 'Grille - 2011-2017 Lexus CT 200h (HELD)',
oemBrand: 'Lexus (OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Lexus (OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus (OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the grille is the spindle-form upper grille in the front cover, splitting by facelift (the 2014 facelift grille differs); a grille is matched by its mounting form before ordering. (2011-2017 Lexus CT 200h, ZWA10, 1.8L 2ZR-FXE Atkinson-cycle hybrid, e-CVT, FWD 5-door hatchback - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Lexus source read in this build (the 2026-12-24 research for batches 1971-1975). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Lexus', model: 'TX 350', engine: '2.4L Turbo', y0: 2024, y1: 2026,
title: 'Grille - 2024-2026 Lexus TX 350 (HELD)',
oemBrand: 'Lexus (OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Lexus (OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus (OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the grille splits by trim and by camera/sensor equipment (the TX grille forms differ by grade); it is matched by the front camera and emblem/sensor equipment fitted. (2024-2026 Lexus TX 350, GA10, 2.4L T24A-FTS turbo, 8-speed automatic, FWD/AWD 3-row SUV - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Lexus source read in this build (the 2026-12-24 research for batches 1980-1983). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Subaru', model: 'Forester', y0: 2014, y1: 2018,
title: 'Grille - 2014-2018 Subaru Forester (HELD)',
oemBrand: 'Subaru (OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Subaru (OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru (OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the grille splits by the 2014-2016 vs 2017-2018 facelift form and by trim finish; the grille fitted is the referee. (2014-2018 Subaru Forester, SJ, 2.5L FB25 naturally aspirated, CVT or 6-speed manual, AWD wagon - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-24 research for batches 1988-1991). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Audi', model: 'A4', y0: 2009, y1: 2016,
title: 'Grille - 2009-2016 Audi A4 (2.0T) (HELD)',
oemBrand: 'Audi (OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Audi (OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the single-frame grille splits by generation, S-line form and plate-holder form; the grille is matched to the generation and trim fitted. (2009-2016 Audi A4, B8/B8.5, 2.0L TFSI gasoline, quattro AWD or FWD, sedan or Avant wagon - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Audi source read in this build (the 2026-12-24 research for batches 1996-1999). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Honda', model: 'Accord', y0: 2013, y1: 2017,
title: 'Grille - 2013-2017 Honda Accord (2.4L) (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the grille splits sharply by facelift: 2013-2015 and 2016-2017 grilles do not interchange, and sedan vs coupe differ; the year and body fitted are the referee. (2013-2017 Honda Accord, 9th generation, 2.4L K24W gasoline, CVT or manual, front-wheel drive, sedan or coupe - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-24 research for batch 2006). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Kia', model: 'Sorento', y0: 2016, y1: 2020,
title: 'Grille - 2016-2020 Kia Sorento (HELD)',
oemBrand: 'Kia (OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Kia (OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> grilles split by pre-facelift vs facelift form and by camera/sensor fitment; the grille fitted is the referee. (2016-2020 Kia Sorento, UM generation, 2.4L GDI, 2.0L turbo or 3.3L V6 gasoline, automatic, front-wheel drive or all-wheel drive, 5- or 7-seat SUV - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-24 research for batch 2014). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Hyundai', model: 'Elantra', y0: 2013, y1: 2013,
title: 'Grille - 2013 Hyundai Elantra (HELD)',
oemBrand: 'Hyundai (OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Hyundai (OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the grille is matched to the sedan vs coupe fascia form; its clips and any emblem form are counted with it. (2013 Hyundai Elantra, MD generation, 1.8L Nu MPI gasoline, automatic or manual, front-wheel drive, sedan or coupe - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-24 research for batches 2020-2023). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Ford', model: 'F-250 Super Duty', y0: 2000, y1: 2000,
title: 'Grille - 2000 Ford F-250 Super Duty (7.3L Power Stroke) (HELD)',
oemBrand: 'Ford (OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Ford (OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the grille is the 1999-2004 Super Duty form (this truck predates the 2005 facelift grille); grille form and finish split by trim, and the mounting clips are counted with it. (2000 Ford F-250 Super Duty, first-generation Super Duty, 7.3L Power Stroke V8 turbo diesel, 4R100 automatic or ZF 6-speed manual, 2WD or 4WD, regular cab / SuperCab / Crew Cab, short or long bed - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Ford source read in this build (the 2026-12-24 research for batches 2028-2031). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Chevrolet', model: 'Monte Carlo', engine: '3.1L V6', y0: 1995, y1: 1999,
title: 'Grille - 1995-1999 Chevrolet Monte Carlo (3.1L V6) (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the grille splits by LS vs Z34 trim and by year styling; grille work counts its clips and fasteners, which break on removal. (1995-1999 Chevrolet Monte Carlo, W-body, 3.1L 3100 V6 (VIN M) gasoline, 4-speed automatic, front-wheel drive, 2-door coupe - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-24 research for batches 2036-2039). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Dodge', model: 'Grand Caravan', y0: 2011, y1: 2020,
title: 'Grille - 2011-2020 Dodge Grand Caravan (3.6L V6) (HELD)',
oemBrand: 'Mopar (OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Mopar (OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the grille splits by trim finish form across the years; the grille is matched to the trim on the van before ordering. (2011-2020 Dodge Grand Caravan, RT platform, 3.6L Pentastar V6 gasoline, 6-speed 62TE automatic, front-wheel drive, minivan - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Mopar source read in this build (the 2026-12-24 research for batches 2045-2048). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Toyota', model: 'Corolla', y0: 1998, y1: 1998,
title: 'Grille - 1998 Toyota Corolla (1.8L) (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the grille splits by the 1998-2000 E110 facelift form; the grille form on the car is the referee. (1998 Toyota Corolla, E110 platform, 1.8L 1ZZ-FE gasoline 4-cylinder, front-wheel drive, 4-door sedan - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-24 research for batches 2053-2056). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Chevrolet', model: 'Silverado 1500', y0: 1999, y1: 2006,
title: 'Grille — 1999–2006 Chevrolet Silverado 1500 (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 opening research, batches 2070-2073). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Grille — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. grilles split by year form (2001-2002 vs the 2003-2006 facelift, whose grille and lamp forms changed together) and by trim finish; the grille fitted is the referee. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Grille — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. grilles split by year/form across the run (the range carries more than one front-end form); the grille fitted is matched by year and trim - the truck is the referee. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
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
partId: 'grille', make: 'Nissan', model: 'Rogue', y0: 2021, y1: 2025,
title: 'Grille — 2021–2025 Nissan Rogue',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Rogue research, batches 2156-2159). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Grilles split by trim and by front-camera provision - the camera form is not interchangeable with the plain form; clips break at removal and are renewed with the job. (2021-2025 Nissan Rogue, T33 generation, 2021 2.5L PR25DD GAS or 2022-2025 1.5L KR15DDT VC-Turbo GAS, CVT, FWD or AWD crossover SUV - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Toyota', model: 'Camry', y0: 2018, y1: 2024,
title: 'Grille — 2018–2024 Toyota Camry',
oemBrand: 'Toyota (OEM reference)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Toyota (OEM reference)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM reference)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Toyota source read in this build (2026-12-25 Camry research, batches 2163-2168). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Grilles split sharply by trim - LE/XLE bar form versus SE/XSE sport mesh, and by front-camera provision on higher trims; the forms are not interchangeable, and clips break at removal and are renewed with the job. (2018-2024 Toyota Camry, XV70 generation, 2.5L A25A-FKS GAS 4-cylinder as catalogued - Hybrid 2.5L and 3.5L V6 trims exist in this range and the engine/trim fitted is the referee, 8-speed automatic, FWD sedan; AWD sold 2020-2024 on 2.5L trims) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Toyota', model: 'RAV4', y0: 2019, y1: 2025,
title: 'Grille — 2019–2025 Toyota RAV4',
oemBrand: 'Toyota (OEM reference)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Toyota (OEM reference)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM reference)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Toyota source read in this build (2026-12-25 RAV4 research, batches 2169-2174). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Grilles differ by trim in this range (LE/XLE vs Adventure/TRD Off-Road, and radar-emblem fitment) - the trim fitted is the referee. (2019-2025 Toyota RAV4, XA50 generation, 2.5L A25A-FKS GAS 4-cylinder as catalogued - Hybrid 2.5L eCVT and RAV4 Prime plug-in hybrid trims exist in this range and the engine/trim fitted is the referee, 8-speed automatic, FWD/AWD SUV) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Honda', model: 'Civic', y0: 2022, y1: 2025,
title: 'Grille — 2022–2025 Honda Civic',
oemBrand: 'Honda (OEM reference)', oemPart: 'Grille - number HELD',
rows: [
{ brand: 'Honda (OEM reference)', part: 'Grille - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM reference)', part: 'Grille - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Honda source read in this build (2026-12-25 Civic research, batches 2175-2180). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2022-2025 Honda Civic, 11th generation FE/FL, 2.0L K20C2 GAS 4-cylinder as catalogued - 1.5L L15 turbo GAS and 2025 2.0L Hybrid trims exist in this range and the engine/body fitted is the referee, CVT or 6-speed manual, FWD sedan or hatchback) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [31738,31975,32084,32192,32294,32396,32498,32600,32702,32804,32906,33009,33111,33220,33328,33879,34464,34760,34867,35052,35197,35311,35419,35527]);
RPF_REGISTER("g|2142", [
{
partId: 'window-regulator', make: 'Honda', model: 'CR-V', y0: 2017, y1: 2022,
title: 'Window Regulator - 2017-2022 Honda CR-V (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> power window regulators ARE fitted on every form in this range; no regulator number was verified in this build, so none is printed - regulators are ordered by door and condemned on proven lift failure at that door after its motor and switch are proven. When assembling any electrical connection, add dielectric grease to prevent corrosion. (engines differ - 2.4L naturally aspirated I4 on the 2017-2019 LX, 1.5L turbocharged I4 on most 2017-2022 forms, and the 2.0L two-motor hybrid on 2020-2022 Hybrid forms in the US range catalogued here; FWD and AWD differ - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-23 taxonomy-expansion research for batches 1928-1932). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Toyota', model: 'Prius', y0: 2010, y1: 2015,
title: 'Window Regulator - 2010-2015 Toyota Prius (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the regulator is split by door - front LH, front RH, rear LH and rear RH are four different assemblies (Toyota catalogues Front Door Window Regulator & Hinge and Rear Door Window Regulator & Hinge as separate groups for this car), and Toyota sells the regulator with and without the motor depending on the door - diagnose which has failed (a dropped glass or a snapped cable is the regulator; a dead motor with a sound mechanism is the motor entry) before ordering either. Regulator numbers circulating in used/aftermarket listings for earlier Prius generations (e.g. the 69801-/69803-47010 family listed for a 2003 car) are NOT verified for the 2010-2015 ZVW30 car and are NOT printed. Held honestly: no number for this part was verified in a primary Toyota source read in this build (2026-12-23 research for batch 1950). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN and door position before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Honda', model: 'CR-V', y0: 2016, y1: 2016,
title: 'Window Regulator - 2016 Honda CR-V (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> window regulators split by door (front regulators carry the auto up/down function on higher trims) and are serviced with or without the motor depending on the failure; no regulator number was verified in a primary Honda catalog in this build. A slow window is checked in the run channel first (see Window Run Channel Seal) before a regulator is ordered. (2016 Honda CR-V, 4th generation, 2.4L K24W9 Earth Dreams, CVT - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-23 research for batches 1955-1958). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Lexus', model: 'RX 450h', y0: 2011, y1: 2011,
title: 'Window Regulator - 2011 Lexus RX 450h (HELD)',
oemBrand: 'Lexus (OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Lexus (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> window regulators split by door and side and carry the motor on power windows (all positions on this car). A slow or tilting window is the regulator or a dry run channel first - see Window Run Channel Seal - before the motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2011 Lexus RX 450h, 3rd generation AL10, 3.5L 2GR-FXE V6 Atkinson-cycle hybrid, e-CVT, FWD or AWD E-Four - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Lexus source read in this build (the 2026-12-23 research for batches 1963-1966). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Lexus', model: 'CT 200h', motor: 'Hybrid', y0: 2011, y1: 2017,
title: 'Window Regulator - 2011-2017 Lexus CT 200h (HELD)',
oemBrand: 'Lexus (OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Lexus (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> regulators split by door and are cable-drive units on this car; a slow or tilting window is the run channel cleaned first, then the regulator - the motor transfers or is counted per the form fitted. (2011-2017 Lexus CT 200h, ZWA10, 1.8L 2ZR-FXE Atkinson-cycle hybrid, e-CVT, FWD 5-door hatchback - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Lexus source read in this build (the 2026-12-24 research for batches 1971-1975). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Lexus', model: 'TX 350', engine: '2.4L Turbo', y0: 2024, y1: 2026,
title: 'Window Regulator - 2024-2026 Lexus TX 350 (HELD)',
oemBrand: 'Lexus (OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Lexus (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> regulators split by door and are matched with their motor form; a slow window is the regulator and its guides proven before the motor. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2024-2026 Lexus TX 350, GA10, 2.4L T24A-FTS turbo, 8-speed automatic, FWD/AWD 3-row SUV - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Lexus source read in this build (the 2026-12-24 research for batches 1980-1983). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Subaru', model: 'Forester', y0: 2014, y1: 2018,
title: 'Window Regulator - 2014-2018 Subaru Forester (HELD)',
oemBrand: 'Subaru (OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Subaru (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> regulators split by door and are cable-drive on this car; a window that tilts or drops is the regulator cables/guides proven with the trim off before the motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2014-2018 Subaru Forester, SJ, 2.5L FB25 naturally aspirated, CVT or 6-speed manual, AWD wagon - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-24 research for batches 1988-1991). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Audi', model: 'A4', y0: 2009, y1: 2016,
title: 'Window Regulator - 2009-2016 Audi A4 (2.0T) (HELD)',
oemBrand: 'Audi (OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Audi (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> window regulators split by door and carry the cable-drive form; a dropped window is the regulator cables/guides proven before the motor is blamed. (2009-2016 Audi A4, B8/B8.5, 2.0L TFSI gasoline, quattro AWD or FWD, sedan or Avant wagon - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Audi source read in this build (the 2026-12-24 research for batches 1996-1999). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Honda', model: 'Accord', y0: 2013, y1: 2017,
title: 'Window Regulator - 2013-2017 Honda Accord (2.4L) (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> regulators split by door and by sedan vs coupe, with the motor separate on most forms; a slow or dropped window is the regulator cables/guides and the motor proven in that order. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2013-2017 Honda Accord, 9th generation, 2.4L K24W gasoline, CVT or manual, front-wheel drive, sedan or coupe - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-24 research for batch 2007). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Kia', model: 'Sorento', y0: 2016, y1: 2020,
title: 'Window Regulator - 2016-2020 Kia Sorento (HELD)',
oemBrand: 'Kia (OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Kia (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> regulators split by door and by motor-integrated vs separate build; a slow window is the channel seals and motor proven before the regulator is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2016-2020 Kia Sorento, UM generation, 2.4L GDI, 2.0L turbo or 3.3L V6 gasoline, automatic, front-wheel drive or all-wheel drive, 5- or 7-seat SUV - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-24 research for batch 2015). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Hyundai', model: 'Elantra', y0: 2013, y1: 2013,
title: 'Window Regulator - 2013 Hyundai Elantra (HELD)',
oemBrand: 'Hyundai (OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Hyundai (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> regulators split by door and by manual vs power form; glass that drops, tilts or grinds is the regulator and its cables/pulleys proven before the motor is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2013 Hyundai Elantra, MD generation, 1.8L Nu MPI gasoline, automatic or manual, front-wheel drive, sedan or coupe - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-24 research for batches 2020-2023). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Ford', model: 'F-250 Super Duty', y0: 2000, y1: 2000,
title: 'Window Regulator - 2000 Ford F-250 Super Duty (7.3L Power Stroke) (HELD)',
oemBrand: 'Ford (OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Ford (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> regulators split by door and by manual vs power form; a window that drops or grinds is the regulator and the motor proven separately before either is ordered. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2000 Ford F-250 Super Duty, first-generation Super Duty, 7.3L Power Stroke V8 turbo diesel, 4R100 automatic or ZF 6-speed manual, 2WD or 4WD, regular cab / SuperCab / Crew Cab, short or long bed - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Ford source read in this build (the 2026-12-24 research for batches 2028-2031). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Chevrolet', model: 'Monte Carlo', engine: '3.1L V6', y0: 1995, y1: 1999,
title: 'Window Regulator - 1995-1999 Chevrolet Monte Carlo (3.1L V6) (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> window regulators split by door and by power vs manual form; a slow or dropped window is the regulator, the motor and the guides proven together before either is blamed. When assembling any electrical connection, add dielectric grease to prevent corrosion. (1995-1999 Chevrolet Monte Carlo, W-body, 3.1L 3100 V6 (VIN M) gasoline, 4-speed automatic, front-wheel drive, 2-door coupe - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-24 research for batches 2036-2039). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Dodge', model: 'Grand Caravan', y0: 2011, y1: 2020,
title: 'Window Regulator - 2011-2020 Dodge Grand Caravan (3.6L V6) (HELD)',
oemBrand: 'Mopar (OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Mopar (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> regulators split by door and by power form - the front doors are power, the sliding-door windows on this van are fixed or pop-out on most trims, so the regulator form is matched to the exact door. (2011-2020 Dodge Grand Caravan, RT platform, 3.6L Pentastar V6 gasoline, 6-speed 62TE automatic, front-wheel drive, minivan - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Mopar source read in this build (the 2026-12-24 research for batches 2049-2052). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Toyota', model: 'Corolla', y0: 1998, y1: 1998,
title: 'Window Regulator - 1998 Toyota Corolla (1.8L) (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> regulators split by door and by power vs manual form fitted; a slow or dropped window is the regulator, the motor (on power cars) and the guides proven together. When assembling any electrical connection, add dielectric grease to prevent corrosion. (1998 Toyota Corolla, E110 platform, 1.8L 1ZZ-FE gasoline 4-cylinder, front-wheel drive, 4-door sedan - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-24 research for batches 2057-2060). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Chevrolet', model: 'Silverado 1500', y0: 1999, y1: 2006,
title: 'Window Regulator — 1999–2006 Chevrolet Silverado 1500 (HELD)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-24 GMT800 opening research, batches 2070-2073). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Window Regulator — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2102-2105). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. regulators split by door and by manual vs power form - the cable-driven power regulators on these trucks fail by frayed cable, and the regulator and motor are judged together at the same teardown. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Window Regulator — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2122-2125). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. regulators split by door and by manual vs power form - the cable-drive power regulators are the known GMT800 failure (a snapped cable is the regulator, not the motor, on evidence). When assembling any electrical connection, add dielectric grease to prevent corrosion. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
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
partId: 'window-regulator', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Window Regulator — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. regulators split by door and side; a slow or dropped window is the regulator, motor and run channel proven together before any one is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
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
partId: 'window-regulator', make: 'Nissan', model: 'Rogue', y0: 2021, y1: 2025,
title: 'Window Regulator — 2021–2025 Nissan Rogue',
oemBrand: 'Nissan (OEM reference)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Nissan (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Nissan source read in this build (2026-12-25 Rogue research, batches 2156-2159). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Regulators split by door and are judged with the motor - a slow or tilted window is proven to regulator cables/guides versus the motor before either is ordered. (2021-2025 Nissan Rogue, T33 generation, 2021 2.5L PR25DD GAS or 2022-2025 1.5L KR15DDT VC-Turbo GAS, CVT, FWD or AWD crossover SUV - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Toyota', model: 'Camry', y0: 2018, y1: 2024,
title: 'Window Regulator — 2018–2024 Toyota Camry',
oemBrand: 'Toyota (OEM reference)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Toyota (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Toyota source read in this build (2026-12-25 Camry research, batches 2163-2168). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Regulators split by door and are judged with the motor - a slow or tilted window is proven to regulator cables/guides versus the motor before either is ordered. (2018-2024 Toyota Camry, XV70 generation, 2.5L A25A-FKS GAS 4-cylinder as catalogued - Hybrid 2.5L and 3.5L V6 trims exist in this range and the engine/trim fitted is the referee, 8-speed automatic, FWD sedan; AWD sold 2020-2024 on 2.5L trims) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Toyota', model: 'RAV4', y0: 2019, y1: 2025,
title: 'Window Regulator — 2019–2025 Toyota RAV4',
oemBrand: 'Toyota (OEM reference)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Toyota (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Toyota source read in this build (2026-12-25 RAV4 research, batches 2169-2174). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Regulators are door-specific - the door being repaired is matched, and a dead window is proven to the regulator versus the motor and switch first. (2019-2025 Toyota RAV4, XA50 generation, 2.5L A25A-FKS GAS 4-cylinder as catalogued - Hybrid 2.5L eCVT and RAV4 Prime plug-in hybrid trims exist in this range and the engine/trim fitted is the referee, 8-speed automatic, FWD/AWD SUV) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Honda', model: 'Civic', y0: 2022, y1: 2025,
title: 'Window Regulator — 2022–2025 Honda Civic',
oemBrand: 'Honda (OEM reference)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Honda (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Honda source read in this build (2026-12-25 Civic research, batches 2175-2180). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2022-2025 Honda Civic, 11th generation FE/FL, 2.0L K20C2 GAS 4-cylinder as catalogued - 1.5L L15 turbo GAS and 2025 2.0L Hybrid trims exist in this range and the engine/body fitted is the referee, CVT or 6-speed manual, FWD sedan or hatchback) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [31749,31986,32095,32203,32305,32407,32509,32611,32713,32815,32917,33020,33122,33231,33339,33884,34475,34771,34878,34982,35081,35208,35322,35430,35538]);
RPF_REGISTER("g|2185", [
{
partId: 'brake-drum', make: 'Toyota', model: 'Prius', y0: 2010, y1: 2015,
title: 'Brake Drum - 2010-2015 Toyota Prius (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Brake Drum - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the Gen 3 Prius service brake is four-wheel disc (ventilated front, solid rear), and the rear rotor incorporates a small drum-in-hat surface that the parking-brake shoes work against - so there IS a drum surface, but it is machined into the rear brake rotor and is serviced as the rotor, not as a standalone brake drum. No standalone drum number is printed until a Toyota catalog is read showing a separate drum for this car; if the parking shoes are worn, the parts in play are the rear rotor and the parking-brake shoe set, each on its own entry. (1.8L 2ZR-FXE gasoline hybrid, front-wheel drive, ZVW30 - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-23 research for batch 1947). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'Honda', model: 'Accord', y0: 2013, y1: 2017,
title: 'Brake Drum - 2013-2017 Honda Accord (2.4L) (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'Brake Drum - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> rear service brakes on this car are discs, with a drum-in-hat parking brake inside the rear rotor on most trims; a parking-brake hold fault is the shoes, cables and the drum surface inside the rotor proven in that order. (2013-2017 Honda Accord, 9th generation, 2.4L K24W gasoline, CVT or manual, front-wheel drive, sedan or coupe - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-24 research for batch 2004). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'Kia', model: 'Sorento', y0: 2016, y1: 2020,
title: 'Brake Drum - 2016-2020 Kia Sorento (HELD)',
oemBrand: 'Kia (OEM)', oemPart: 'Brake Drum - number HELD',
rows: [
{ brand: 'Kia (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the service rear brake on this generation is a disc; the drum form on this car is the drum-in-hat parking brake inside the rear rotor - a parking-brake complaint is the shoes, hardware and cable proven before the rotor/drum is condemned. (2016-2020 Kia Sorento, UM generation, 2.4L GDI, 2.0L turbo or 3.3L V6 gasoline, automatic, front-wheel drive or all-wheel drive, 5- or 7-seat SUV - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-24 research for batch 2012). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'Hyundai', model: 'Elantra', y0: 2013, y1: 2013,
title: 'Brake Drum - 2013 Hyundai Elantra (HELD)',
oemBrand: 'Hyundai (OEM)', oemPart: 'Brake Drum - number HELD',
rows: [
{ brand: 'Hyundai (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> rear brake form splits by market and trim on this platform - the US 2013 sedan is a rear-disc car; where a drum form is fitted, the drum is matched to that form and the shoes, hardware and cylinders are counted with it. (2013 Hyundai Elantra, MD generation, 1.8L Nu MPI gasoline, automatic or manual, front-wheel drive, sedan or coupe - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-24 research for batches 2020-2023). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'Ford', model: 'F-250 Super Duty', y0: 2000, y1: 2000,
title: 'Brake Drum - 2000 Ford F-250 Super Duty (7.3L Power Stroke) (HELD)',
oemBrand: 'Ford (OEM)', oemPart: 'Brake Drum - number HELD',
rows: [
{ brand: 'Ford (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the 2000 F-250 Super Duty is a four-wheel disc truck - the only drum on it is the drum-in-hat parking brake inside the rear rotors; a parking-brake complaint is the in-hat shoes and hardware proven with the rotor off before parts are ordered. (2000 Ford F-250 Super Duty, first-generation Super Duty, 7.3L Power Stroke V8 turbo diesel, 4R100 automatic or ZF 6-speed manual, 2WD or 4WD, regular cab / SuperCab / Crew Cab, short or long bed - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Ford source read in this build (the 2026-12-24 research for batches 2028-2031). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'Chevrolet', model: 'Monte Carlo', engine: '3.1L V6', y0: 1995, y1: 1999,
title: 'Brake Drum - 1995-1999 Chevrolet Monte Carlo (3.1L V6) (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Brake Drum - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> rear brake form splits by year/trim on this platform - many cars are rear-disc; where a drum form is fitted, the drum is matched to that form and the shoes, hardware and cylinders are counted with it. (1995-1999 Chevrolet Monte Carlo, W-body, 3.1L 3100 V6 (VIN M) gasoline, 4-speed automatic, front-wheel drive, 2-door coupe - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-24 research for batches 2036-2039). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'Dodge', model: 'Grand Caravan', y0: 2011, y1: 2020,
title: 'Brake Drum - 2011-2020 Dodge Grand Caravan (3.6L V6) (HELD)',
oemBrand: 'Mopar (OEM)', oemPart: 'Brake Drum - number HELD',
rows: [
{ brand: 'Mopar (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> rear brakes on this van split by year and trim - most of the run is rear disc, and drum forms apply only where fitted; the brake form on the van is the referee. (2011-2020 Dodge Grand Caravan, RT platform, 3.6L Pentastar V6 gasoline, 6-speed 62TE automatic, front-wheel drive, minivan - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Mopar source read in this build (the 2026-12-24 research for batches 2045-2048). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'Toyota', model: 'Corolla', y0: 1998, y1: 1998,
title: 'Brake Drum - 1998 Toyota Corolla (1.8L) (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Brake Drum - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the rear brakes on this car are drums on the standard form - drums split by the exact rear brake form fitted; a drum is measured for maximum diameter before it is reused, and shoes and hardware are counted with it. (1998 Toyota Corolla, E110 platform, 1.8L 1ZZ-FE gasoline 4-cylinder, front-wheel drive, 4-door sedan - the vehicle fitted is the referee) Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-24 research for batches 2053-2056). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
// Batch 2080: GMT800 Chevrolet Silverado 1500 - 2026-12-25 (GMT800 continuation; Prius stocking hunt first - 0 merge-ready live rows, see project.md).
{
partId: 'brake-drum', make: 'Chevrolet', model: 'Silverado 1500', y0: 1999, y1: 2006,
title: 'Brake Drum — 1999–2006 Chevrolet Silverado 1500',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Drum - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2078-2081). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Rear brake form splits: many GMT800 1500s use rear disc, base/work-truck applications use rear drums - verify the truck\'s rear brake form before ordering. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'Chevrolet', model: 'Silverado 2500HD', y0: 2001, y1: 2006,
title: 'Brake Drum — 2001–2006 Chevrolet Silverado 2500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Drum - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 research, batches 2094-2097). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. brake drum split by engine (6.0L / 8.1L GAS vs 6.6L Duramax DIESEL), drive and cab/bed form where it applies; the part fitted is proven on the truck before ordering. (2001-2006 Chevrolet Silverado 2500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Brake Drum — 2001–2006 Chevrolet Silverado 3500HD',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Brake Drum - number HELD',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Brake Drum - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary GM source read in this build (2026-12-25 GMT800 3500HD research, batches 2114-2117). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [31940,32668,32770,32872,32974,33078,33183,33291,34017,34315,34625]);
RPF_REGISTER("g|2241", [
{
partId: 'turbo-feed-washer', make: 'Chevrolet', model: 'Silverado 1500', y0: 1999, y1: 2006,
title: 'Turbo Banjo Washer (12 mm) — 1999–2006 Chevrolet Silverado 1500 (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this vehicle has no turbocharger and no turbo banjo fittings - all engines in this range are naturally aspirated, so there are no turbo banjo washers to buy. (1999-2006 Chevrolet Silverado 1500, GMT800 generation, 4.3L V6 / 4.8L / 5.3L / 6.0L gasoline V8, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'turbo-feed-washer', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Turbo Banjo Washer (12 mm) — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> no separate turbo feed washer service part is catalogued for this slot as a standalone buy - sealing rides with the turbocharger / line assembly entries; the gasoline engines have no turbo at all. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
}
], [34187,34601]);
RPF_REGISTER("g|2244", [
{
partId: 'breather-flange-gasket', make: 'Chevrolet', model: 'Silverado 1500', y0: 1999, y1: 2006,
title: 'Breather Tube Flange Gasket — 1999–2006 Chevrolet Silverado 1500 (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Breather Tube Flange Gasket - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Breather Tube Flange Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Breather Tube Flange Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> there is no breather tube flange gasket of this form on this vehicle - crankcase ventilation on these engines is by the PCV system in the valve cover/intake form, which is the pcv-valve entry. (1999-2006 Chevrolet Silverado 1500, GMT800 generation, 4.3L V6 / 4.8L / 5.3L / 6.0L gasoline V8, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'breather-flange-gasket', make: 'Chevrolet', model: 'Silverado 3500HD', y0: 2001, y1: 2006,
title: 'Breather Tube Flange Gasket — 2001–2006 Chevrolet Silverado 3500HD (NOT EQUIPPED)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'Breather Tube Flange Gasket - NOT EQUIPPED',
rows: [
{ brand: 'ACDelco (GM OEM)', part: 'Breather Tube Flange Gasket - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (GM OEM)', part: 'Breather Tube Flange Gasket - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this engine family does not use the European-style separate breather flange with a replaceable gasket as a service part - crankcase ventilation sealing rides with the PCV / valve-cover entries. (2001-2006 Chevrolet Silverado 3500HD, GMT800 generation, 6.0L / 8.1L gasoline V8 GAS or 6.6L Duramax DIESEL, automatic or manual, 2WD or 4WD, regular/extended/crew cab pickup, including dual-rear-wheel - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this truck, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
}
], [34191,34605]);
