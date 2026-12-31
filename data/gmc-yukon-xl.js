RPF_REGISTER("gmc|yukon xl", [
{
partId: 'oil-filter', make: 'GMC', model: 'Yukon XL', y0: 2021, y1: 2021,
title: 'Oil Filter — 2021 GMC Yukon XL (5.3L V8)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF63E (GM 12690385)',
rows: [
{ brand: 'ACDelco', part: 'PF63E', price: '—', where: 'eBay', nolisting: true },
{ brand: 'ACDelco', part: 'PF63', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20' },
{ brand: 'WIX', part: 'WL10255', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/375522297176?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter. The GMC Yukon/Yukon XL owner manual (read directly for each year 2021–2024) lists GM <b>12690385</b> / ACDelco <b>PF63E</b> for 2021 — the PF63 family carries straight over from the 2015–2020 truck; WIX WL10255 is the maker cross, verified for this vehicle by name. GM lists the same filter for the 6.2L V8. <b>Trap:</b> PF48/PF48E does NOT fit — lower bypass pressure (GM bulletin 17-NA-157). 2022 and newer trucks print plain PF63 — see that entry.'
},
{
partId: 'oil-filter', make: 'GMC', model: 'Yukon XL', y0: 2022, y1: 2024,
title: 'Oil Filter — 2022–2024 GMC Yukon XL (5.3L V8)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF63 (GM 12707246)',
rows: [
{ brand: 'ACDelco', part: 'PF63', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/236489362072?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'ACDelco', part: 'PF63', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20' },
{ brand: 'WIX', part: 'WL10255', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/375522297176?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter. The GMC Yukon/Yukon XL owner manual (read directly for each year 2021–2024) lists GM <b>12707246</b> / ACDelco <b>PF63</b> for 2022–2024 — same PF63 family as 2021, with the E suffix dropped and a new GM number. WIX WL10255 is the maker cross. GM lists the same filter for the 6.2L V8. <b>Trap:</b> PF48/PF48E does NOT fit — lower bypass pressure (GM bulletin 17-NA-157).'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Yukon XL', y0: 2021, y1: 2024,
title: 'Engine Air Filter — 2021–2024 GMC Yukon XL (5.3L V8)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3244C (GM 84121219)',
rows: [
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07J5LR4XV?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/860135047928?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: 'WA10942', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/377170259360?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
qualifier: {
question: 'Does your Yukon XL have the high-capacity air cleaner?',
helpText: 'The 2021–2024 tables split this filter by air-cleaner option: WITH the high-capacity air cleaner the filter is ACDelco A3244C (GM 84121219); WITHOUT it, A3246C (GM 84121217). Check the option label / RPO list or compare the old element\'s number before ordering — the two are not interchangeable. Not sure? Both are shown below.',
options: [
{ label: 'With high-capacity air cleaner — A3244C', useEntry: true },
{ label: 'Without high-capacity air cleaner — A3246C', oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3246C',
rows: [
{ brand: 'ACDelco', part: 'A3246C (GM 84121217)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07JBBDFSV?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'A3246C (GM 84121217)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/236894282993?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
] }
]
},
companion: 'Panel filter. The GMC Yukon/Yukon XL owner manual (read directly for each year 2021–2024) lists TWO filters by air-cleaner option — <b>A3244C</b> (high-capacity) and <b>A3246C</b> (standard) — in every year 2021–2024, so this entry asks which your truck has. WIX WA10942 is the WIX cross for the 84121219 element, attached to the high-capacity branch. GM lists the same filters for the 6.2L V8. <b>Trap:</b> A3181C from the 2015–2020 truck does NOT fit this housing.'
},
{
partId: 'cabin-air-filter', make: 'GMC', model: 'Yukon XL', y0: 2021, y1: 2021,
title: 'Cabin Air Filter — 2021 GMC Yukon XL (5.3L V8)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'CF185 (GM 13508023)',
rows: [
{ brand: 'ACDelco', part: 'CF185', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00KUL71CE?tag=redemptionm06-20' },
{ brand: 'FRAM', part: 'CF11966', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/306776942129?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '24211', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/257815507585?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'ACDelco', part: 'CF185 (GM 13508023)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/157929799649?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Behind the glove box. The GMC Yukon/Yukon XL owner manual (read directly for each year 2021–2024) lists GM <b>13508023</b> / ACDelco <b>CF185</b> for 2021; FRAM CF11966 and WIX 24211 are the maker crosses for this panel family. <b>Note:</b> 2022 and newer trucks changed to CF206C — see that entry. The 2015–2020 CF188 does NOT fit this truck.'
},
{
partId: 'cabin-air-filter', make: 'GMC', model: 'Yukon XL', y0: 2022, y1: 2024,
title: 'Cabin Air Filter — 2022–2024 GMC Yukon XL (5.3L V8)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'CF206C (GM 13540923)',
rows: [
{ brand: 'ACDelco', part: 'CF206C', price: '—', where: 'eBay', nolisting: true },
{ brand: 'GM (OEM)', part: '13540923', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/198609512759?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'CF11966', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/306776942129?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '24211', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/257815507585?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Behind the glove box. The GMC Yukon/Yukon XL owner manual (read directly for each year 2021–2024) lists GM <b>13540923</b> / ACDelco <b>CF206C</b> for 2022–2024 — a real change from the 2021 CF185 headline, though the FRAM CF11966 / WIX 24211 panel family serves both. <b>Trap:</b> do not confuse CF206C with the plain CF206 listed for the Buick Envision — this truck takes the C-suffix filter.'
},
{
partId: 'spark-plugs', make: 'GMC', model: 'Yukon XL', y0: 2021, y1: 2024,
title: 'Spark Plugs — 2021–2024 GMC Yukon XL (5.3L V8)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '41-114 (GM 12622441)',
rows: [
{ brand: 'ACDelco', part: '41-114', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/407351963198?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'ACDelco', part: '41-114 (ONE plug — buy 8)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00DU255AU?tag=redemptionm06-20' },
{ brand: 'GM (OEM)', part: '12622441', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/198350728619?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 8, iridium, gap 0.037–0.043 in preset (do not re-gap), 97,500-mile interval. The GMC Yukon/Yukon XL owner manual (read directly for each year 2021–2024) lists GM <b>12622441</b> / ACDelco <b>41-114</b> in every year 2021–2024 — the same plug as the 2015–2020 truck, verified year by year. GM lists the same plug and gap for the 6.2L V8.'
},
{
partId: 'oil-filter', make: 'GMC', model: 'Yukon XL', y0: 2015, y1: 2016,
title: 'Oil Filter — 2015–2016 GMC Yukon XL (5.3L V8)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF63',
rows: [
{ brand: 'ACDelco', part: 'PF63', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/236489362072?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'ACDelco', part: 'PF63', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20' }
],
companion: 'Spin-on filter. GMC\'s 2015 and 2016 Yukon manuals list GM <b>89017525</b> / ACDelco <b>PF63</b> for the 5.3L. <b>Do NOT use PF48/PF48E</b> — it threads on but its bypass valve is 15 PSI against this engine\'s 22 PSI spec (GM bulletin 17-NA-157) and can damage bearings. The 2017–2020 Yukon takes PF63E — see that entry.'
},
{
partId: 'oil-filter', make: 'GMC', model: 'Yukon XL', y0: 2017, y1: 2020,
title: 'Oil Filter — 2017–2020 GMC Yukon XL (5.3L V8)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'PF63E',
rows: [
{ brand: 'ACDelco', part: 'PF63E', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on filter. GMC\'s Yukon manuals list ACDelco <b>PF63E</b> for the 5.3L in 2017–2020 (GM 19330000 for 2017–2019, GM 12690385 for 2020). <b>Do NOT use PF48/PF48E</b> — it threads on but its bypass valve is 15 PSI against this engine\'s 22 PSI spec (GM bulletin 17-NA-157) and can damage bearings. The 2015–2016 Yukon takes plain PF63 — see that entry.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Yukon XL', y0: 2015, y1: 2020,
title: 'Engine Air Filter — 2015–2020 GMC Yukon XL (5.3L V8)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'A3181C',
rows: [
{ brand: 'ACDelco', part: 'A3181C', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/326484815766?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'ACDelco', part: 'A3181C', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00PM374FO?tag=redemptionm06-20' },
{ brand: 'GM (OEM)', part: '22845992', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/305257517277?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'ACDelco A3181C is GM part number <b>22845992</b> — the same filter two ways, listed identically in every GMC Yukon XL manual from 2015 through 2020. The 2021 and newer Yukon takes a different filter.'
},
{
partId: 'cabin-air-filter', make: 'GMC', model: 'Yukon XL', y0: 2015, y1: 2020,
title: 'Cabin Air Filter — 2015–2020 GMC Yukon XL (5.3L V8)',
oemBrand: 'ACDelco (GM OEM)', oemPart: 'CF188',
rows: [
{ brand: 'ACDelco', part: 'CF188', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/157680005220?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'GM (OEM)', part: '22808781', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=2015+GMC+Yukon+XL+Cabin+Air+Filter+22808781+GM&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'GM (OEM)', part: '23281440', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/327336121268?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'ACDelco <b>CF188</b> covers the whole 2015–2020 run, but the GM number on the box splits by year: <b>22808781</b> for 2015–2016 and <b>23281440</b> for 2017–2020 (per GMC\'s own manuals) — either GM row is the same CF188 element for its years. The 2021 Yukon takes CF185 and the 2022 and newer Yukon takes CF206C instead — see those entries.'
},
{
partId: 'spark-plugs', make: 'GMC', model: 'Yukon XL', y0: 2015, y1: 2020,
title: 'Spark Plugs — 2015–2020 GMC Yukon XL (5.3L V8)',
oemBrand: 'ACDelco (GM OEM)', oemPart: '41-114',
rows: [
{ brand: 'ACDelco', part: '41-114', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/407351963198?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'ACDelco', part: '41-114 (ONE plug — buy 8)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00DU255AU?tag=redemptionm06-20' },
{ brand: 'GM (OEM)', part: '12622441', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/198350728619?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Set of 8, iridium, factory gap 0.037–0.043 in (plugs are preset — GMC does not recommend re-gapping). Every Yukon manual from 2015 through 2020 lists GM <b>12622441</b> / ACDelco <b>41-114</b> for the 5.3L — the same plug this site lists for the Tahoe and Sierra.'
},
{
partId: 'engine-oil', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 GMC Yukon XL (5.3L L84 / 6.2L L87 — SAE 0W-20 dexos1, 8.0 US qt With Filter)',
oemBrand: 'ACDelco', oemPart: 'SAE 0W-20 full synthetic meeting dexos1, 8.0 US qt (7.6 L) with filter',
rows: [
{ brand: 'ACDelco', part: 'SAE 0W-20 dexos1', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'SAE 0W-20 dexos1', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2025 owner book is a single <b>Yukon/Yukon XL/Denali</b> manual (GMNA 17942154), and its figures were read in that book, not borrowed from a Tahoe or short-Yukon entry: <b>use full-synthetic engine oil meeting the dexos1 specification, SAE 0W-20 viscosity grade</b> (Selecting the Right Engine Oil, p.327; fluids table p.407 names ACDelco dexos1 full synthetic as recommended), <b>capacity 8.0 US qt (7.6 L) with filter</b> (capacities table, p.411 — one gasoline-V8 row covering both wheelbases). Follow the Oil Life System; the oil and filter must be changed at least once a year (schedule p.404). The matching filter is the ACDelco PF63 family (Yukon entries in this batch; the XL takes the same V8 filter application — confirm by VIN). No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'GMC', model: 'Yukon XL', engine: '3.0L Duramax Diesel', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 GMC Yukon XL (3.0L Duramax Diesel LZ0 — SAE 0W-20 dexosD, 7.0 US qt With Filter)',
oemBrand: 'ACDelco', oemPart: 'SAE 0W-20 meeting dexosD, 7.0 US qt (6.6 L) with filter',
rows: [
{ brand: 'ACDelco', part: 'SAE 0W-20 dexosD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'SAE 0W-20 dexosD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — with a sourcing note stated plainly: the 2025 Yukon/Yukon XL owner manual itself <b>defers every diesel figure to the Duramax diesel supplement</b> (its fluids section, p.407, and capacities table, p.411, both say so), so the figures here are from GM\'s 2025 3.0L Duramax supplement as published: <b>SAE 0W-20 meeting the dexosD specification, capacity 7.0 US qt (6.6 L) with filter</b>. <b>Year trap — read it before servicing:</b> the SUV diesel changed for 2025 — 2021–2024 Yukon XLs carry the LM2, but the <b>2025 truck carries the updated LZ0</b> (GM application data); oil spec and capacity are the same for both, which is why this figure verifies, but diesel hard parts do NOT all carry over. <b>Never</b> use gasoline dexos1 oil in this engine — dexosD is a different, low-ash specification made for the DPF. The matching filter is ACDelco PF66 (own Yukon entry, scoped 2021–2025). No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2025, y1: 2025,
title: 'Coolant / Antifreeze — 2025 GMC Yukon XL (DEX-COOL 50/50 — 5.3L 15.6 US qt / 6.2L 15.1 US qt)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL coolant, 50/50 mixture with clean, drinkable water',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL coolant', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — read directly from the 2025 Yukon/Yukon XL manual: the Recommended Fluids table (p.407) specifies a <b>50/50 mixture of clean, drinkable water and only DEX-COOL coolant</b>, and the capacities table (p.411) prints the cooling-system capacities <b>by engine, not by wheelbase</b> — <b>5.3L V8: 15.6 US qt (14.8 L); 6.2L V8: 15.1 US qt (14.3 L)</b> — so the long-wheelbase XL takes the same fill as the short truck with the same engine, and the 6.2L holds about half a quart LESS than the 5.3L. Drain and fill every 150,000 mi or six years (schedule p.404). <b>Trap:</b> green conventional coolant is not interchangeable with DEX-COOL. Diesel trucks: the manual defers diesel cooling figures to the Duramax supplement — none is claimed here. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'GMC', model: 'Yukon XL', y0: 2025, y1: 2025,
title: 'Transmission Fluid (10-Speed Automatic) — 2025 GMC Yukon XL (DEXRON ULV)',
oemBrand: 'GM spec', oemPart: 'DEXRON ULV Automatic Transmission Fluid',
rows: [
{ brand: 'GM spec', part: 'DEXRON ULV ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON ULV ATF', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2025 Yukon/Yukon XL manual\'s Recommended Fluids table (p.407) names the automatic transmission fluid in full: <b>DEXRON ULV Automatic Transmission Fluid</b> — the ultra-low-viscosity fluid for this truck\'s 10-speed automatic, and the only ATF this book names for it. <b>Traps:</b> DEXRON ULV is NOT interchangeable with the older DEXRON-VI or DEXRON-HP fluids other GM transmissions take — the wrong fluid in a 10-speed is a shift-quality and durability problem; and the manual prints <b>no transmission capacity</b>, so none is claimed — fill is by the transmission\'s own level procedure, not a poured figure. The fluids table quoted here is the manual\'s gasoline-engine section; diesel trucks follow the Duramax supplement. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'GMC', model: 'Yukon XL', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 GMC Yukon XL (DOT 4 Hydraulic Brake Fluid)',
oemBrand: 'GM spec', oemPart: 'DOT 4 Hydraulic Brake Fluid (GM approved)',
rows: [
{ brand: 'GM spec', part: 'DOT 4 brake fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DOT 4 brake fluid', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2025 Yukon/Yukon XL manual\'s Recommended Fluids table (p.407) specifies <b>DOT 4 Hydraulic Brake Fluid</b> for the hydraulic brake system, and the Brake Fluid section (p.337) adds: the master-cylinder reservoir is filled with <b>GM approved DOT 4 brake fluid as indicated on the reservoir cap</b>, the level belongs between the minimum and maximum marks, and only DOT 4 from a <b>clean, sealed container</b> goes in — brake fluid absorbs moisture and degrades, which is why the manual calls for replacement at the scheduled intervals. <b>Trap:</b> DOT 3 is not a substitute spec for this truck, and a falling level with no leak check done first is a missed brake problem, not a top-up. No verified specific listing yet — grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'GMC', model: 'Yukon XL', y0: 2025, y1: 2025,
title: 'Transfer Case Fluid — 2025 GMC Yukon XL 4WD (1.6 US qt Capacity Verified — Fluid Spec HELD: Manual Says See Your Dealer)',
oemBrand: 'GM spec', oemPart: 'HELD — see companion (capacity 1.6 US qt / 1.5 L)',
rows: [
{ brand: 'GM spec', part: 'HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>4WD trucks only. Split verdict, stated plainly:</b> the 2025 Yukon/Yukon XL manual verifies the <b>capacity — transfer case fluid 1.6 US qt (1.5 L)</b> (capacities table, p.411) and the service — change it every <b>97,500 mi</b> in normal service and every <b>45,000 mi</b> in severe service (schedule pp.404–405), filling to the bottom of the fill-plug hole (p.339). But its Recommended Fluids table (p.407) lists the transfer case in full as <b>"Transfer Case (4WD Only) — See your dealer"</b>: GM names no fluid specification in this book, so <b>none is printed here</b> — do not pour a generic ATF or gear oil on a forum\'s say-so; confirm the fluid by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'lug-nuts', make: 'GMC', model: 'Yukon XL', y0: 2025, y1: 2025,
title: 'Wheel Nut Torque — 2025 GMC Yukon XL (140 lb-ft / 190 N·m)',
oemBrand: 'GM spec', oemPart: '140 lbf·ft (190 N·m)',
rows: [
{ brand: 'GM spec', part: '140 lbf·ft (190 N·m)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '140 lbf·ft (190 N·m)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2025 Yukon/Yukon XL manual\'s Capacities and Specifications table (p.411) prints <b>Wheel Nut Torque 190 N·m (140 lb-ft)</b> for this truck, read directly in the XL\'s own book — the long-wheelbase truck torques exactly like the short one, but that is verified here rather than assumed from the Yukon entry. Tighten firmly in a crisscross sequence when refitting a wheel. <b>Not claimed:</b> the manual does not print the nut thread size, and retail listings conflict on it — match the nuts on the truck before ordering replacements. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'GMC', model: 'Yukon XL', y0: 2025, y1: 2025,
title: 'Key Fob (Remote Key) Battery — 2025 GMC Yukon XL (CR2450)',
oemBrand: 'GM spec', oemPart: 'CR2450 Lithium',
rows: [
{ brand: 'GM spec', part: 'CR2450', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2450', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The 2025 Yukon/Yukon XL manual — one book for both trucks (GMNA 17942154) — covers the XL\'s remote in its Battery Replacement procedure (pp.12–14): <b>insert the new battery with the positive side toward the back cover; replace with a CR2450 Lithium or equivalent battery</b>, and refit the seal into its groove so the remote stays sealed. Replace it when the Driver Information Center displays REPLACE BATTERY IN REMOTE KEY. <b>Trap:</b> earlier T1XX fobs in this catalog took CR2032 in some years — the refreshed 2025 remote is a CR2450 unit and the thinner cell will not substitute. No verified specific listing yet — grey rows.'
},
// Batch 970: GMC Yukon XL 2026 first layer — built 2026-12-13.
{
partId: 'engine-specs', make: 'GMC', model: 'Yukon XL', engine: '5.3L V8', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 GMC Yukon XL (5.3L V8 L84 — 355 hp / 383 lb-ft, Verified for 2026 in GMC Pressroom Specifications)',
oemBrand: 'GMC spec', oemPart: '5.3L V8 (L84) — 355 hp / 383 lb-ft, bore x stroke 3.78 x 3.62 in (96 x 92 mm), cast aluminum block and head, DI with Dynamic Fuel Management',
rows: [
{ brand: 'GMC spec', part: '5.3L V8 (L84) — 355 hp / 383 lb-ft, bore x stroke 3.78 x 3.62 in (96 x 92 mm), cast aluminum block and head, DI with Dynamic Fuel Management', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '5.3L V8 (L84) — 355 hp / 383 lb-ft, bore x stroke 3.78 x 3.62 in (96 x 92 mm), cast aluminum block and head, DI with Dynamic Fuel Management', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: GMC Pressroom\'s 2026 Yukon/Yukon XL spec sheet (read first-hand this run) lists the <b>5.3L V8 standard on Elevation and AT4</b> at <b>355 hp / 383 lb-ft, bore x stroke 3.78 x 3.62 in (96 x 92 mm), cast aluminum block and head, direct injection with Dynamic Fuel Management</b> — the sheet covers the XL by name, so this is XL verification, not a short-Yukon figure borrowed across. The 2026 owner\'s manual (combined Yukon/Yukon XL book) names this engine <b>L84, VIN code D</b>. XL wheelbase is <b>134.1 in (3,407 mm)</b> against the short truck\'s 120.9 in — the engine is shared, the body is not. Grey rows are placeholders only.'
},
{
partId: 'engine-specs', make: 'GMC', model: 'Yukon XL', engine: '6.2L V8', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 GMC Yukon XL (6.2L V8 L87 — 420 hp / 460 lb-ft, Verified for 2026 in GMC Pressroom Specifications)',
oemBrand: 'GMC spec', oemPart: '6.2L V8 (L87) — 420 hp / 460 lb-ft, bore x stroke 4.06 x 3.62 in (103.25 x 92 mm), cast aluminum block and head, DI with Dynamic Fuel Management',
rows: [
{ brand: 'GMC spec', part: '6.2L V8 (L87) — 420 hp / 460 lb-ft, bore x stroke 4.06 x 3.62 in (103.25 x 92 mm), cast aluminum block and head, DI with Dynamic Fuel Management', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '6.2L V8 (L87) — 420 hp / 460 lb-ft, bore x stroke 4.06 x 3.62 in (103.25 x 92 mm), cast aluminum block and head, DI with Dynamic Fuel Management', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: GMC Pressroom\'s 2026 Yukon/Yukon XL spec sheet lists the <b>6.2L V8 standard on AT4 Ultimate, Denali and Denali Ultimate, optional on AT4</b> at <b>420 hp / 460 lb-ft, bore x stroke 4.06 x 3.62 in (103.25 x 92 mm), cast aluminum block and head, direct injection with Dynamic Fuel Management</b>. The 2026 owner\'s manual names this engine <b>L87, VIN code L</b>. Grey rows are placeholders only.'
},
{
partId: 'engine-specs', make: 'GMC', model: 'Yukon XL', engine: '3.0L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 GMC Yukon XL (3.0L Duramax Turbo-Diesel — 305 hp / 495 lb-ft, Verified for 2026 in GMC Pressroom Specifications; Late Availability)',
oemBrand: 'GMC spec', oemPart: '3.0L Duramax Turbo-Diesel I6 — 305 hp / 495 lb-ft, bore x stroke 3.30 x 3.54 in (84 x 90 mm), cast aluminum block and head, DOHC, common-rail DI — late availability, available on all trims',
rows: [
{ brand: 'GMC spec', part: '3.0L Duramax Turbo-Diesel I6 — 305 hp / 495 lb-ft, bore x stroke 3.30 x 3.54 in (84 x 90 mm), cast aluminum block and head, DOHC, common-rail DI — late availability, available on all trims', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '3.0L Duramax Turbo-Diesel I6 — 305 hp / 495 lb-ft, bore x stroke 3.30 x 3.54 in (84 x 90 mm), cast aluminum block and head, DOHC, common-rail DI — late availability, available on all trims', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: GMC Pressroom\'s 2026 Yukon/Yukon XL spec sheet lists the <b>3.0L Duramax Turbo-Diesel, late availability, available on all trims</b>, at <b>305 hp / 495 lb-ft, bore x stroke 3.30 x 3.54 in (84 x 90 mm), cast aluminum block and head, DOHC, common-rail direct injection</b>. <b>Diesel deferral, disclosed:</b> the base 2026 owner\'s manual defers all diesel capacities and fluids to the separate Duramax supplement, which was not read this run — no diesel fluid or capacity figure is claimed as 2026-manual-verified anywhere in this batch. Grey rows are placeholders only.'
},
{
partId: 'engine-oil', make: 'GMC', model: 'Yukon XL', engine: '5.3L V8', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 GMC Yukon XL (5.3L V8 L84 — SAE 0W-20 dexos1 Full Synthetic, 8.0 qt With Filter, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'ACDelco spec', oemPart: 'SAE 0W-20 dexos1 full synthetic — 8.0 qt (7.6 L) with filter',
rows: [
{ brand: 'ACDelco spec', part: 'SAE 0W-20 dexos1 full synthetic — 8.0 qt (7.6 L) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco spec', part: 'SAE 0W-20 dexos1 full synthetic — 8.0 qt (7.6 L) with filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: the 2026 Yukon/Yukon XL owner\'s manual (GMNA 19431985, the combined book for both wheelbases, read for the Yukon 2026 layer in this catalog) specifies <b>full-synthetic SAE 0W-20 meeting dexos1, capacity 8.0 US qt (7.6 L) with filter</b> for the gasoline V8s, and its capacities are printed <b>by engine, not by wheelbase</b> — so the XL figure is read in the XL\'s own book, not assumed from the short truck. Follow the Oil Life System and change at least once a year. Grey rows are placeholders only.'
},
{
partId: 'engine-oil', make: 'GMC', model: 'Yukon XL', engine: '6.2L V8', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 GMC Yukon XL (6.2L V8 L87 — SAE 0W-20 dexos1 Full Synthetic, 8.0 qt With Filter, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'ACDelco spec', oemPart: 'SAE 0W-20 dexos1 full synthetic — 8.0 qt (7.6 L) with filter',
rows: [
{ brand: 'ACDelco spec', part: 'SAE 0W-20 dexos1 full synthetic — 8.0 qt (7.6 L) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco spec', part: 'SAE 0W-20 dexos1 full synthetic — 8.0 qt (7.6 L) with filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: the 2026 combined Yukon/Yukon XL owner\'s manual specifies the same gasoline-V8 fill for the 6.2L as for the 5.3L — <b>full-synthetic SAE 0W-20 meeting dexos1, 8.0 US qt (7.6 L) with filter</b>, printed by engine, not by wheelbase. Never substitute a heavier grade on a forum\'s say-so. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'GMC', model: 'Yukon XL', engine: '5.3L V8', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 GMC Yukon XL (5.3L V8 L84 — DEX-COOL 50/50, 15.6 qt, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'ACDelco spec', oemPart: 'DEX-COOL 50/50 — cooling system 15.6 qt (14.8 L)',
rows: [
{ brand: 'ACDelco spec', part: 'DEX-COOL 50/50 — cooling system 15.6 qt (14.8 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco spec', part: 'DEX-COOL 50/50 — cooling system 15.6 qt (14.8 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: the 2026 combined Yukon/Yukon XL manual\'s Recommended Fluids table specifies a <b>50/50 mixture of clean, drinkable water and only DEX-COOL coolant</b>, and its capacities table prints <b>5.3L V8 cooling system 15.6 US qt (14.8 L)</b> — by engine, not by wheelbase, so the XL takes the same fill as the short truck with the same engine, verified here rather than assumed. Drain and fill on the manual\'s schedule (six years). <b>Trap:</b> green conventional coolant is not interchangeable with DEX-COOL. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'GMC', model: 'Yukon XL', engine: '6.2L V8', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 GMC Yukon XL (6.2L V8 L87 — DEX-COOL 50/50, 15.1 qt, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'ACDelco spec', oemPart: 'DEX-COOL 50/50 — cooling system 15.1 qt (14.3 L)',
rows: [
{ brand: 'ACDelco spec', part: 'DEX-COOL 50/50 — cooling system 15.1 qt (14.3 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco spec', part: 'DEX-COOL 50/50 — cooling system 15.1 qt (14.3 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: the 2026 combined Yukon/Yukon XL manual prints <b>6.2L V8 cooling system 15.1 US qt (14.3 L)</b> of <b>DEX-COOL 50/50</b> — the 6.2L holds about half a quart LESS than the 5.3L, a split that is easy to get backwards, so check which engine your XL carries before filling. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'GMC', model: 'Yukon XL', engine: '5.3L V8', y0: 2026, y1: 2026,
title: 'Fuel — 2026 GMC Yukon XL (5.3L V8 L84 — Regular Unleaded 87 AKI or Greater, TOP TIER Recommended, Tank 28.0 gal Long Wheelbase, Verified for 2026)',
oemBrand: 'GMC spec', oemPart: 'Regular unleaded gasoline meeting ASTM D4814, posted octane (R+M)/2 of 87 or greater — tank 28.0 US gal (106.0 L), long wheelbase',
rows: [
{ brand: 'GMC spec', part: 'Regular unleaded gasoline meeting ASTM D4814, posted octane (R+M)/2 of 87 or greater — tank 28.0 US gal (106.0 L), long wheelbase', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Regular unleaded gasoline meeting ASTM D4814, posted octane (R+M)/2 of 87 or greater — tank 28.0 US gal (106.0 L), long wheelbase', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: the 2026 combined Yukon/Yukon XL manual\'s Recommended Fuel section specifies <b>regular unleaded, ASTM D4814, posted octane (R+M)/2 of 87 or greater, TOP TIER detergent gasoline recommended</b> for the 5.3L, and its capacities table splits the tank <b>by wheelbase: 24.0 US gal short / 28.0 US gal (106.0 L) long wheelbase</b>. <b>XL difference, stated plainly:</b> the XL\'s tank is the 28.0 gal tank — never fill-plan or order tank parts off the short truck\'s 24.0 gal figure. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'GMC', model: 'Yukon XL', engine: '6.2L V8', y0: 2026, y1: 2026,
title: 'Fuel — 2026 GMC Yukon XL (6.2L V8 L87 — Premium Unleaded 91 AKI Recommended, Tank 28.0 gal Long Wheelbase, Verified for 2026)',
oemBrand: 'GMC spec', oemPart: 'Premium unleaded gasoline meeting ASTM D4814, posted octane (R+M)/2 of 91 or greater recommended (87 may be used with reduced performance) — tank 28.0 US gal (106.0 L), long wheelbase',
rows: [
{ brand: 'GMC spec', part: 'Premium unleaded gasoline meeting ASTM D4814, posted octane (R+M)/2 of 91 or greater recommended (87 may be used with reduced performance) — tank 28.0 US gal (106.0 L), long wheelbase', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Premium unleaded gasoline meeting ASTM D4814, posted octane (R+M)/2 of 91 or greater recommended (87 may be used with reduced performance) — tank 28.0 US gal (106.0 L), long wheelbase', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: the 2026 combined Yukon/Yukon XL manual recommends <b>premium unleaded, ASTM D4814, posted octane (R+M)/2 of 91 or greater</b> for the 6.2L (87 may be used with reduced performance), with the same wheelbase-split tank — <b>28.0 US gal (106.0 L) on this long-wheelbase XL</b>, not the short truck\'s 24.0 gal. Grey rows are placeholders only.'
},
{
partId: 'fuel-tank', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Fuel Tank — 2026 GMC Yukon XL (28.0 US gal / 106.0 L Long Wheelbase, Verified for 2026 in the 2026 Owner\'s Manual — Tank Number HELD)',
oemBrand: 'GMC spec', oemPart: '28.0 US gal (106.0 L) — long wheelbase (Yukon XL) — tank/pump numbers HELD',
rows: [
{ brand: 'GMC spec', part: '28.0 US gal (106.0 L) — long wheelbase (Yukon XL) — tank/pump numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '28.0 US gal (106.0 L) — long wheelbase (Yukon XL) — tank/pump numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b> on capacity: the 2026 manual\'s capacities table prints the fuel tank <b>by wheelbase — 24.0 US gal short wheelbase, 28.0 US gal (106.0 L) long wheelbase</b> — this XL is the long-wheelbase truck. No GM tank or pump-module number was verified for 2026, so none is printed — confirm by VIN, and never order a short-wheelbase tank for an XL: the tanks differ with the wheelbase. Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 GMC Yukon XL (10-Speed Automatic — DEXRON ULV, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'ACDelco spec', oemPart: 'DEXRON ULV Automatic Transmission Fluid (10-speed automatic)',
rows: [
{ brand: 'ACDelco spec', part: 'DEXRON ULV Automatic Transmission Fluid (10-speed automatic)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco spec', part: 'DEXRON ULV Automatic Transmission Fluid (10-speed automatic)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: the 2026 combined Yukon/Yukon XL manual\'s Recommended Fluids table names <b>DEXRON ULV Automatic Transmission Fluid</b> for this truck\'s 10-speed automatic — the only ATF the book names for it. <b>Traps:</b> DEXRON ULV is NOT interchangeable with DEXRON-VI or DEXRON-HP, and the manual prints <b>no transmission capacity</b>, so none is claimed — fill is by the transmission\'s own level procedure. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 GMC Yukon XL (DOT 4, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'ACDelco spec', oemPart: 'DOT 4 Hydraulic Brake Fluid — replace every five years',
rows: [
{ brand: 'ACDelco spec', part: 'DOT 4 Hydraulic Brake Fluid — replace every five years', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco spec', part: 'DOT 4 Hydraulic Brake Fluid — replace every five years', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: the 2026 combined Yukon/Yukon XL manual specifies <b>GM approved DOT 4 Hydraulic Brake Fluid</b>, replacement <b>every five years</b> on its schedule, from a clean sealed container only. <b>Trap:</b> DOT 3 is not a substitute spec for this truck, and a falling level is a leak check first, not a top-up. Grey rows are placeholders only.'
},
{
partId: 'transfer-case-fluid', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Transfer Case Fluid — 2026 GMC Yukon XL 4WD (Capacity 1.6 qt / 1.5 L Verified for 2026 — Fluid Spec HELD, Manual Defers to Dealer)',
oemBrand: 'GMC spec', oemPart: 'Capacity 1.6 qt (1.5 L), verified for 2026 — fluid spec HELD, see companion',
rows: [
{ brand: 'GMC spec', part: 'Capacity 1.6 qt (1.5 L), verified for 2026 — fluid spec HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Capacity 1.6 qt (1.5 L), verified for 2026 — fluid spec HELD, see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>4WD trucks only. Split verdict, stated plainly:</b> the 2026 combined Yukon/Yukon XL manual verifies the <b>capacity — 1.6 US qt (1.5 L)</b> — but its Recommended Fluids table lists the transfer case as <b>see your dealer</b>: GM names no fluid specification in this book, so <b>none is printed here</b>. Do not pour a generic ATF or gear oil on a forum\'s say-so; confirm the fluid by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'lug-nuts', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Lug Nuts / Wheel Nut Torque — 2026 GMC Yukon XL (140 lb-ft / 190 Nm, Verified for 2026 in the 2026 Owner\'s Manual — Nut Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Wheel nut torque 140 lb-ft (190 Nm) — nut number HELD',
rows: [
{ brand: 'GMC spec', part: 'Wheel nut torque 140 lb-ft (190 Nm) — nut number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Wheel nut torque 140 lb-ft (190 Nm) — nut number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: the 2026 combined Yukon/Yukon XL manual\'s capacities table prints <b>wheel nut torque 190 Nm (140 lb-ft)</b> — read in the XL\'s own combined book, not assumed from the short truck. Tighten firmly in a crisscross sequence. The manual does not print the nut thread size and no nut number was verified, so none is printed — match the nuts on the truck. Grey rows are placeholders only.'
},
{
partId: 'key-fob-battery', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Key Fob (Remote Key) Battery — 2026 GMC Yukon XL (CR2450, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GMC spec', oemPart: 'CR2450 lithium or equivalent',
rows: [
{ brand: 'GMC spec', part: 'CR2450 lithium or equivalent', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'CR2450 lithium or equivalent', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cell <b>verified for 2026</b>: the 2026 combined Yukon/Yukon XL manual\'s remote-key battery procedure directs replacement with a <b>CR2450 lithium or equivalent</b> battery. <b>Trap:</b> earlier T1XX fobs in this catalog took CR2032 in some years — the current remote is a CR2450 unit and the thinner cell will not substitute. Replace when the Driver Information Center displays REPLACE BATTERY IN REMOTE KEY. Grey rows are placeholders only.'
},
{
partId: 'washer-fluid', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Windshield Washer Fluid — 2026 GMC Yukon XL (Automotive Washer Fluid Meeting Regional Freeze Protection, Verified for 2026 — Reservoir Capacity HELD)',
oemBrand: 'GMC spec', oemPart: 'Automotive windshield washer fluid that meets regional freeze protection requirements — capacity HELD',
rows: [
{ brand: 'GMC spec', part: 'Automotive windshield washer fluid that meets regional freeze protection requirements — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Automotive windshield washer fluid that meets regional freeze protection requirements — capacity HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b> on the fluid wording: the 2026 combined Yukon/Yukon XL manual specifies <b>automotive windshield washer fluid that meets regional freeze protection requirements</b>. No reservoir capacity was read in a 2026 GM source, so none is printed. Grey rows are placeholders only.'
},
{
partId: 'power-steering-fluid', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Power Steering Fluid — 2026 GMC Yukon XL (NONE — Electric Power-Assisted Rack-and-Pinion Steering, Verified for 2026 in GMC Pressroom Specifications)',
oemBrand: 'GMC spec', oemPart: 'NONE — electric power-assisted rack-and-pinion steering; no power steering fluid, reservoir or pump',
rows: [
{ brand: 'GMC spec', part: 'NONE — electric power-assisted rack-and-pinion steering; no power steering fluid, reservoir or pump', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'NONE — electric power-assisted rack-and-pinion steering; no power steering fluid, reservoir or pump', price: '—', where: 'eBay', nolisting: true }
],
companion: 'There is <b>no power steering fluid to buy or top up</b> on this truck, <b>verified for 2026</b>: GMC Pressroom\'s 2026 Yukon/Yukon XL spec sheet lists the steering type as <b>electric power-assisted rack-and-pinion</b>. There is no steering reservoir under the hood; heavy steering or a steering warning is an electrical/EPS diagnosis, never a fluid top-up. Grey rows are placeholders only — there is nothing to buy here.'
},
{
partId: 'tire', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Tires by Size — 2026 GMC Yukon XL (275/60R20, 275/50R22, 285/40R24 — Verified for 2026 in GMC Pressroom Specifications)',
oemBrand: 'GMC spec', oemPart: '275/60R20 / 275/50R22 / 285/40R24 — cold pressure on the door-jamb label',
rows: [
{ brand: 'GMC spec', part: '275/60R20 / 275/50R22 / 285/40R24 — cold pressure on the door-jamb label', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '275/60R20 / 275/50R22 / 285/40R24 — cold pressure on the door-jamb label', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b>: GMC Pressroom\'s 2026 Yukon/Yukon XL spec sheet lists <b>275/60R20, 275/50R22 and 285/40R24</b> for the combined Yukon/Yukon XL line. <b>XL note:</b> the sheet does not split tire sizes by wheelbase, but the XL\'s longer wheelbase DOES change the turning circle (13.2 m on 20/22-in, 13.6 m on 24-in, against 12.0/12.4 m short) — a wheelbase effect, disclosed rather than hidden. The Tire and Loading Information placard on YOUR driver\'s door jamb governs size and cold pressure. Grey rows are placeholders only.'
},
{
partId: 'wheel-rim', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Wheels — 2026 GMC Yukon XL (20-in Standard, 22-in Available, 24-in Denali Ultimate — Verified for 2026 in GMC Pressroom Specifications)',
oemBrand: 'GMC spec', oemPart: '20-in aluminum standard (Elevation, AT4, Denali, AT4 Ultimate) / 22-in aluminum available / 24-in standard on Denali Ultimate — offsets and numbers HELD',
rows: [
{ brand: 'GMC spec', part: '20-in aluminum standard (Elevation, AT4, Denali, AT4 Ultimate) / 22-in aluminum available / 24-in standard on Denali Ultimate — offsets and numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '20-in aluminum standard (Elevation, AT4, Denali, AT4 Ultimate) / 22-in aluminum available / 24-in standard on Denali Ultimate — offsets and numbers HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Fitment entry, <b>verified for 2026</b>: GMC Pressroom\'s 2026 Yukon/Yukon XL spec sheet lists <b>20-in aluminum standard, 22-in aluminum available, 24-in standard on Denali Ultimate</b>. No GM wheel part number or offset was verified for 2026, so none is printed — confirm by VIN and match the size stamped on the wheel coming off. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Front Brake Rotors — 2026 GMC Yukon XL (13.5 x 1.2 in / 343 x 30.4 mm, Verified for 2026 in GMC Pressroom — Rotor Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Front disc 13.5 x 1.2 in (343 x 30.4 mm), vented Duralife — rotor number HELD',
rows: [
{ brand: 'GMC spec', part: 'Front disc 13.5 x 1.2 in (343 x 30.4 mm), vented Duralife — rotor number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Front disc 13.5 x 1.2 in (343 x 30.4 mm), vented Duralife — rotor number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Fitment entry, <b>verified for 2026</b> on size: GMC Pressroom\'s 2026 Yukon/Yukon XL spec sheet lists <b>four-wheel disc with vented Duralife rotors, front 13.5 x 1.2 in (343 x 30.4 mm)</b> for the combined line — the sheet does not split rotor size by wheelbase. No GM rotor number was verified for 2026, so none is printed — confirm by VIN and measure the old disc. Sold each; replace in axle pairs. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-rotors', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Rear Brake Rotors — 2026 GMC Yukon XL (13.6 x 1.0 in / 345 x 20.0 mm, Verified for 2026 in GMC Pressroom — Rotor Number HELD)',
oemBrand: 'GMC spec', oemPart: 'Rear disc 13.6 x 1.0 in (345 x 20.0 mm), vented Duralife — rotor number HELD',
rows: [
{ brand: 'GMC spec', part: 'Rear disc 13.6 x 1.0 in (345 x 20.0 mm), vented Duralife — rotor number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Rear disc 13.6 x 1.0 in (345 x 20.0 mm), vented Duralife — rotor number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Fitment entry, <b>verified for 2026</b> on size: GMC Pressroom\'s 2026 Yukon/Yukon XL spec sheet lists the <b>rear disc at 13.6 x 1.0 in (345 x 20.0 mm), vented Duralife</b>. No GM rotor number was verified for 2026, so none is printed. The rear calipers carry the electric parking brake — put them in service mode before piston work. Grey rows are placeholders only.'
},
{
partId: 'complete-transmission', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Transmission (10-Speed Automatic) — 2026 GMC Yukon XL (Type and Axle Ratio Verified for 2026 in GMC Pressroom — Assembly Number HELD)',
oemBrand: 'GMC spec', oemPart: '10-speed automatic, axle ratio 3.23 — assembly number HELD',
rows: [
{ brand: 'GMC spec', part: '10-speed automatic, axle ratio 3.23 — assembly number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: '10-speed automatic, axle ratio 3.23 — assembly number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>verified for 2026</b> on type: GMC Pressroom\'s 2026 Yukon/Yukon XL spec sheet lists a <b>10-speed automatic, axle ratio 3.23</b> behind every engine in the line. No GM transmission assembly number was verified for 2026, so none is printed — a transmission is ordered by VIN and RPO, never by this page. Grey rows are placeholders only.'
},
{
partId: 'fuel-filler-cap', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Fuel Filler Cap — 2026 GMC Yukon XL (NONE — Capless Refueling System, Verified for 2026 in the 2026 Owner\'s Manual)',
oemBrand: 'GMC spec', oemPart: 'NONE — capless refueling system (no fuel cap); funnel adapter for portable containers',
rows: [
{ brand: 'GMC spec', part: 'NONE — capless refueling system (no fuel cap); funnel adapter for portable containers', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'NONE — capless refueling system (no fuel cap); funnel adapter for portable containers', price: '—', where: 'eBay', nolisting: true }
],
companion: 'There is <b>no fuel cap to buy</b> on this truck, <b>verified for 2026</b>: the 2026 combined Yukon/Yukon XL manual describes a <b>capless refueling system</b> with a funnel adapter for portable containers. A loose-cap warning or a missing cap is not a diagnosis this truck can have — an evaporative fault here is a filler-neck/valve diagnosis. Grey rows are placeholders only — there is nothing to buy here.'
},
{
partId: 'transmission-filter', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Transmission Filter — 2026 GMC Yukon XL (Severe-Service Fluid and Filter Change at 45,000 mi Verified for 2026 — Number HELD)',
oemBrand: 'GM spec', oemPart: 'Transmission filter (each, by VIN) — number HELD; severe-service fluid and filter change verified',
rows: [
{ brand: 'GM spec', part: 'Transmission filter (each, by VIN) — number HELD; severe-service fluid and filter change verified', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Transmission filter (each, by VIN) — number HELD; severe-service fluid and filter change verified', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Service entry, <b>verified for 2026</b> on the service: the 2026 combined Yukon/Yukon XL manual\'s severe-service schedule calls for an <b>automatic transmission fluid AND filter change at 45,000 mi</b>. No GM filter number was verified for 2026, so none is printed — confirm by VIN. The fluid is DEXRON ULV (see the transmission-fluid entry). Grey rows are placeholders only.'
},
{
partId: 'engine-oil', make: 'GMC', model: 'Yukon XL', engine: '3.0L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 GMC Yukon XL (3.0L Duramax Diesel — dexosD SAE 0W-20, 7.0 qt With Filter, CARRIED From the XL\'s Verified 2025 Record)',
oemBrand: 'ACDelco spec', oemPart: 'dexosD SAE 0W-20 diesel engine oil — 7.0 qt (6.6 L) with filter — CARRIED, see companion',
rows: [
{ brand: 'ACDelco spec', part: 'dexosD SAE 0W-20 diesel engine oil — 7.0 qt (6.6 L) with filter — CARRIED, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco spec', part: 'dexosD SAE 0W-20 diesel engine oil — 7.0 qt (6.6 L) with filter — CARRIED, see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, <b>carried</b> and labelled carried: <b>SAE 0W-20 meeting dexosD, 7.0 US qt (6.6 L) with filter</b> — verified for the Yukon XL itself at 2025 in this catalog from GM\'s Duramax supplement record. It is NOT dressed as 2026-verified: the base 2026 owner\'s manual defers every diesel figure to the Duramax supplement, which was not read this run. <b>Never</b> use gasoline dexos1 oil in this engine — dexosD is a different, low-ash specification made for the DPF. Carried from the verified 2025 Yukon XL layer of this same vehicle. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'GMC', model: 'Yukon XL', engine: '5.3L V8', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 GMC Yukon XL (5.3L V8 L84 — ACDelco PF63 Carried)',
oemBrand: 'ACDelco', oemPart: 'PF63',
rows: [
{ brand: 'ACDelco', part: 'PF63', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'PF63', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on filter — ACDelco <b>PF63</b>, <b>carried</b> from this catalog\'s verified Yukon/Yukon XL record (the XL\'s own manuals list the PF63 family through 2024 — PF63E/GM 12690385 for 2021, PF63/GM 12707246 for 2022-2024 — and the Yukon 2026 layer carries PF63 on the same basis). No 2026-specific catalog line was read this run, so the number is labelled carried, never 2026-verified. <b>Trap:</b> PF48/PF48E does NOT fit — lower bypass pressure (GM bulletin 17-NA-157). Carried from the verified earlier-year layer of this same vehicle. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'GMC', model: 'Yukon XL', engine: '6.2L V8', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 GMC Yukon XL (6.2L V8 L87 — ACDelco PF63 Carried)',
oemBrand: 'ACDelco', oemPart: 'PF63',
rows: [
{ brand: 'ACDelco', part: 'PF63', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00TL5Y8YE?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'PF63', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on filter — ACDelco <b>PF63</b>, <b>carried</b>: GM lists the same PF63-family filter for the 6.2L V8 as for the 5.3L in the verified Yukon/Yukon XL record in this catalog, and the Yukon 2026 layer carries PF63 for the L87 on the same basis. No 2026-specific catalog line was read this run, so the number is labelled carried, never 2026-verified. <b>Trap:</b> PF48/PF48E does NOT fit — lower bypass pressure (GM bulletin 17-NA-157). Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'GMC', model: 'Yukon XL', engine: '3.0L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 GMC Yukon XL (3.0L Duramax Diesel — ACDelco PF66 / GM 55495105 Carried)',
oemBrand: 'ACDelco', oemPart: 'PF66 (GM 55495105)',
rows: [
{ brand: 'ACDelco', part: 'PF66 (GM 55495105)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'PF66 (GM 55495105)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on filter — ACDelco <b>PF66 (GM 55495105)</b>, <b>carried</b> from the verified 2021-2025 Duramax record in this catalog (the XL\'s diesel takes the same PF66 application). No 2026-specific catalog line was read this run, so the number is labelled carried, never 2026-verified. This is the DIESEL filter — it does not interchange with the gasoline PF63. Grey rows are placeholders only.'
},
{
partId: 'fuel-filter', make: 'GMC', model: 'Yukon XL', engine: '3.0L Duramax Diesel', y0: 2026, y1: 2026,
title: 'Fuel Filter — 2026 GMC Yukon XL (3.0L Duramax Diesel — ACDelco TP1015 / GM 23304096 Carried, LZ0 Application Flagged Open in This Catalog)',
oemBrand: 'ACDelco', oemPart: 'TP1015 (GM 23304096)',
rows: [
{ brand: 'ACDelco', part: 'TP1015 (GM 23304096)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'TP1015 (GM 23304096)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Fuel filter — ACDelco <b>TP1015 (GM 23304096)</b>, <b>carried</b> from the verified 2021-2025 Duramax record in this catalog. <b>Flagged open, as in the Yukon entries:</b> this catalog notes the TP1015 application against the updated LZ0 diesel as an open flag — the number is carried, not settled for the LZ0, so confirm by VIN before ordering. Diesel trucks only; the gasoline V8s have no service fuel filter entry here. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 GMC Yukon XL (5.3L / 6.2L V8 — ACDelco A3244C / GM 84121219 Carried)',
oemBrand: 'ACDelco', oemPart: 'A3244C (GM 84121219)',
rows: [
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07J5LR4XV?tag=redemptionm06-20' },
{ brand: 'ACDelco', part: 'A3244C (GM 84121219)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter — ACDelco <b>A3244C (GM 84121219)</b>, <b>carried</b> from the verified Yukon/Yukon XL record: the XL\'s own 2021-2024 manuals list TWO filters by air-cleaner option — <b>A3244C (high-capacity)</b> and A3246C (standard) — so confirm which air cleaner YOUR truck carries before ordering; the number headlined here is the high-capacity element, carried, with that split disclosed rather than hidden. No 2026-specific catalog line was read this run. <b>Trap:</b> A3181C from the 2015-2020 truck does NOT fit this housing. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Cabin Air Filter (Passenger Compartment) — 2026 GMC Yukon XL — HELD (Number Held; 22,500 mi / 24 Months Verified for 2026)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no cabin element number is printed for 2026 — the XL\'s verified record in this catalog splits by year (CF185/GM 13508023 for 2021, CF206C/GM 13540923 for 2022-2024) and no 2026 GM line pinning one number was read this run, so no number is carried onto 2026 by assumption. What IS <b>verified for 2026</b>: the 2026 manual\'s schedule interval for the passenger compartment filter — <b>22,500 mi / 24 months</b>. Pull YOUR old element and match it, and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 GMC Yukon XL (5.3L L84 / 6.2L L87 — Plug Number HELD; Gap 0.037-0.043 in and 97,500 mi Interval Verified for 2026)',
oemBrand: 'ACDelco', oemPart: 'HELD — see companion',
rows: [
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 8. <b>Held on the number, stated plainly:</b> the verified Yukon/Yukon XL record lists GM 12622441 / ACDelco 41-114 through 2024, but — exactly as in this catalog\'s Yukon 2026 layer — no 2026 GM line pinning the plug number was read, so the number is NOT carried onto 2026 as verified. What IS <b>verified for 2026</b> in the 2026 manual: <b>gap 0.037-0.043 in, preset, do not re-gap, and a 97,500-mile replacement interval</b>. Buy genuine ACDelco/GM-boxed plugs only — counterfeit iridium plugs are common — and confirm the number by VIN. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 GMC Yukon XL — HELD (Type and Charge Held — the 2026 Manual Defers to the Underhood Refrigerant Label)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no refrigerant type or charge quantity is printed for 2026 — the 2026 combined Yukon/Yukon XL manual defers to the <b>underhood refrigerant label</b>, and no 2026 GM source read this run pins the type or charge, so none is claimed. The label on YOUR truck is the authority; A/C service is trained, certified-technician work. Grey rows are placeholders only.'
},
{
partId: 'rear-axle-fluid', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Rear Axle Fluid — 2026 GMC Yukon XL — HELD (Spec Held — the 2026 Manual Defers Front and Rear Axle Fluid to the Dealer)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no rear axle fluid specification or capacity is printed for 2026 — the 2026 combined Yukon/Yukon XL manual defers front and rear axle fluid to the dealer, and no other 2026 GM source read this run names one. Do not pour a generic gear oil on a forum\'s say-so; confirm by VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: '12V Battery — 2026 GMC Yukon XL — HELD (Group and CCA Held — No 2026 GM Rating Read This Run)',
oemBrand: 'GM Genuine Parts', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM Genuine Parts', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no battery group size, CCA or part number is printed for 2026 — no 2026 GM rating was read this run, and this catalog holds the Yukon battery group on the same basis, so nothing is borrowed from the short truck or from a retailer application chart. The label on the battery in YOUR truck is the final check; match group, terminals and rating before ordering. Grey rows are placeholders only.'
},
{
partId: 'front-brake-pads', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Front Brake Pads — 2026 GMC Yukon XL — HELD (No Kit Number Verified in a 2026 GM Source)',
oemBrand: 'GM Genuine Parts', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM Genuine Parts', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no front pad kit number is printed for 2026 — no kit number was verified in a 2026 GM source read this run. The rotor size IS verified for 2026 (343 x 30.4 mm Duralife — see the front-rotors entry); match the pad shape to the caliper on YOUR truck and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'rear-brake-pads', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Rear Brake Pads — 2026 GMC Yukon XL — HELD (No Kit Number Verified in a 2026 GM Source; Electric Parking Brake Service)',
oemBrand: 'GM Genuine Parts', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM Genuine Parts', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no rear pad kit number is printed for 2026 — no kit number was verified in a 2026 GM source read this run. <b>EPB warning:</b> the rear calipers carry the electric parking brake — put them in service mode before retracting the pistons; forcing them damages the EPB motors. Confirm the kit by VIN. Grey rows are placeholders only.'
},
{
partId: 'exterior-light-bulbs', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Exterior Light Bulbs — 2026 GMC Yukon XL — HELD (Bulb Chart Held — LED Lamp Assemblies, No Chart Read in a 2026 GM Source)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no bulb trade size is printed for 2026 — no bulb chart was read in a 2026 GM source this run. GMC Pressroom notes <b>animated headlamps and taillamps</b> for 2026, i.e. LED lamp assemblies, so a failed lamp is a lamp-assembly diagnosis, not a bulb swap, until YOUR lamp proves otherwise. Grey rows are placeholders only.'
},
{
partId: 'tpms-sensor', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'TPMS Sensor — 2026 GMC Yukon XL — HELD (Sensor Number Held)',
oemBrand: 'GMC spec', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> no TPMS sensor number or frequency is printed for 2026 — none was verified in a 2026 GM source read this run. Read the number on the sensor coming out of YOUR wheel, have a new sensor learned to the truck, and confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'ac-desiccant', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'A/C Desiccant — 2026 GMC Yukon XL (Seven-Year Replacement Verified for 2026 — Desiccant Number HELD)',
oemBrand: 'GM Genuine Parts', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM Genuine Parts', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held on the number:</b> no desiccant part number was verified in a 2026 GM source, so none is printed. What IS <b>verified for 2026</b>: the 2026 manual\'s schedule calls for A/C desiccant replacement <b>every seven years</b>. Confirm the part by VIN when the system is opened. Grey rows are placeholders only.'
},
{
partId: 'drive-belt', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Drive Belt (Serpentine) — 2026 GMC Yukon XL (5.3L / 6.2L V8 — Routing Verified for 2026 in the 2026 Owner\'s Manual, Belt Number HELD)',
oemBrand: 'GM Genuine Parts', oemPart: 'HELD — see companion',
rows: [
{ brand: 'GM Genuine Parts', part: 'HELD — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM Genuine Parts', part: 'HELD — see companion', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held on the number:</b> no drive belt number was verified in a 2026 GM source, so none is printed. What IS <b>verified for 2026</b>: the 2026 manual prints <b>one belt routing covering both the 5.3L and the 6.2L</b> — follow that routing diagram, and inspect the tensioner and idlers with the belt. Confirm the belt by VIN and match the belt coming off. Grey rows are placeholders only.'
},
{
partId: 'spare-tire', make: 'GMC', model: 'Yukon XL', engine: '5.3L + 6.2L V8', y0: 2026, y1: 2026,
title: 'Spare Tire — 2026 GMC Yukon XL (Full-Size Spare Provision Verified for 2026 in the 2026 Owner\'s Manual — Spare Size HELD)',
oemBrand: 'GMC spec', oemPart: 'Full-size spare provision (under-frame carrier) — spare size HELD, match your truck',
rows: [
{ brand: 'GMC spec', part: 'Full-size spare provision (under-frame carrier) — spare size HELD, match your truck', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GMC spec', part: 'Full-size spare provision (under-frame carrier) — spare size HELD, match your truck', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held on the size, stated plainly:</b> no spare size is printed for the 2026 XL — the short Yukon\'s 2025-layer spare figure (P265/70R17) is a SHORT-wheelbase figure and is <b>never used as XL verification</b> in this batch; no 2026 GM source read this run pins the XL\'s spare size. What IS <b>verified for 2026</b>: the 2026 manual\'s full-size spare provision on the under-frame carrier. Read the size on YOUR spare before ordering anything. Grey rows are placeholders only.'
},
// Batch 2785: GMC Yukon XL 2026 engine/transmission assemblies (340-tree reopen, single-year pick) - 2026-12-30
{
partId: 'engine-assembly', make: 'GMC', model: 'Yukon XL', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026\u20132026 GMC Yukon XL',
oemBrand: 'GMC (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2782-2786). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This extended-wheelbase SUV takes THREE engines for 2026 that do NOT interchange, per GMC\'s own 2026 Yukon/Yukon XL specifications - fuelling is part of the split, so the lanes are labelled: GAS - the 5.3L V8 (355 hp, 383 lb-ft, standard on Elevation and AT4) and the 6.2L V8 (420 hp, 460 lb-ft, standard on Denali/Ultimate trims, optional on AT4); DIESEL - the 3.0L Duramax turbo-diesel I-6 (305 hp, 495 lb-ft, late availability, available on all trims). A GAS assembly never substitutes for the DIESEL or the other way round. This entry is the long-wheelbase XL - the standard-wheelbase Yukon is a separate model pick. Order by the VIN engine code and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'GMC', model: 'Yukon XL', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026\u20132026 GMC Yukon XL',
oemBrand: 'GMC (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GMC (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GMC source read in this build (2026-12-30 engine/transmission assembly stocking, batches 2782-2786). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this SUV actually takes: a 10-speed automatic behind ALL three engines, per GMC\'s own specifications - no manual version. Two-wheel-drive and four-wheel-drive units do NOT interchange, and transfer-case configuration must match. Order by the unit actually fitted, engine and drivetrain; TCM programming and shift adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [982,983,984,985,986,987,997,998,999,1000,1001,6438,6439,6440,6441,6442,6443,6444,6445,21244,21245,21246,21247,21248,21249,21250,21251,21252,21253,21254,21255,21256,21257,21258,21259,21260,21261,21262,21263,21264,21265,21266,21267,21268,21269,21270,21271,21272,21273,21274,21275,21276,21277,21278,21279,21280,21281,21282,21283,21284,21285,54447,54448]);
