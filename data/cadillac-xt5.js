RPF_REGISTER("cadillac|xt5", [
// Batch 178 (Cadillac XT5 x10 — NEW picker model 'XT5' + Lincoln Corsair 2.0L x10 — NEW picker model 'Corsair'; research batch178-research-xt5.md / batch178-research-corsair.md, every number verified BY NAME in the vehicles' own GM/Lincoln owner's-manual tables: XT5 oil 3-way split PF66 2.0L / PF63E 3.6L 2017-19 / UPF63R 3.6L 2020-24, air A3212C with the manual's A3178C printing rejected as a GM error, cabin CF185, plugs 41-130 vs 41-103-IP, brake fluid split DOT 3 2017-21 / DOT 4 2022-24; Corsair splits at the 2023 facelift — oil FL-910S -> FL-2127 (thread trap, FL-2107 first-printing held), air FA-1939 -> FA-2064, cabin FP-89 -> FP-103, plugs SP-578 -> SP-597-X. Corsair 2.3L plugs + 2.5L PHEV set HELD in demand-gaps.md. Live rows reuse only verified listings already in the catalog; all other rows grey nolisting, ZERO new search links) built 2026-12-07.
{
partId: 'oil-filter', make: 'Cadillac', model: 'XT5', engine: '2.0L Turbo', y0: 2020, y1: 2024,
title: 'Oil Filter — 2020–2024 Cadillac XT5 (2.0L Turbo)',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF66 (GM 55495105)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'PF66', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0F4WSV2J1?tag=redemptionm06-20' },
{ brand: 'ACDelco (OEM)', part: 'PF66', price: '—', where: 'eBay', nolisting: true },
{ brand: 'WIX', part: 'WL10351', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'PH12447', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on — the XT5 own GM manual tables name <b>ACDelco PF66 / GM 55495105</b> for the 2.0L LSY. Maker crosses verified for this GM number: <b>WIX WL10351</b>, <b>FRAM PH12447</b>. Oil: <b>dexos1 0W-20, 5.3 qt with filter</b>. <b>Trap:</b> PF64 does NOT fit — PF66 is a 1-16 thread, PF64 is M22; they look alike and never interchange.'
},
{
partId: 'oil-filter', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2017, y1: 2019,
title: 'Oil Filter — 2017–2019 Cadillac XT5 (3.6L V6)',
oemBrand: 'ACDelco (OEM)', oemPart: 'PF63E (GM 19330000)',
rows: [
{ brand: 'ACDelco', part: 'PF63E (GM 19330000)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: 'PF63E', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/157874307270?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: 'WL10255', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'PH10575', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on — XT5 manuals for 2017–2019 name <b>ACDelco PF63E / GM 19330000</b> for the 3.6L LGX. Crosses: <b>WIX WL10255</b>, <b>FRAM PH10575</b>. Oil: <b>dexos1 5W-30, 6.0 qt with filter</b>. For 2020–2024 the manual changes to UPF63R — see the other XT5 oil entry; do not stretch this one past 2019.'
},
{
partId: 'oil-filter', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2020, y1: 2024,
title: 'Oil Filter — 2020–2024 Cadillac XT5 (3.6L V6)',
oemBrand: 'ACDelco (OEM)', oemPart: 'UPF63R (GM 12693541)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'UPF63R', price: '—', where: 'eBay', nolisting: true },
{ brand: 'ACDelco (OEM)', part: 'UPF63R', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'WIX', part: 'WL10255', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'PH10575', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on, the heavy-duty UPF version — XT5 manuals for 2020–2024 name <b>ACDelco UPF63R / GM 12693541</b> for the 3.6L LGX (a genuine manual change from PF63E, not a typo). Oil: <b>dexos1 5W-30, 6.0 qt with filter</b>.'
},
{
partId: 'engine-air-filter', make: 'Cadillac', model: 'XT5', y0: 2017, y1: 2024,
title: 'Engine Air Filter — 2017–2024 Cadillac XT5',
oemBrand: 'ACDelco (OEM)', oemPart: 'A3212C (GM 23321606)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'A3212C', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B01G5VF9J4?tag=redemptionm06-20' },
{ brand: 'FRAM', part: 'CA12166', price: '—', where: 'eBay', nolisting: true },
{ brand: 'ACDelco (OEM)', part: 'A3212C', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>ACDelco A3212C / GM 23321606</b>, all years and both engines — ACDelco fitment names the XT5. Cross: <b>FRAM CA12166</b>. <b>Manual-error trap:</b> the 2017 XT5 manual prints A3178C / 20857930, but every maker application list puts that filter on the ATS/CTS/Camaro sedans, not the XT5 — A3178C is rejected here, not listed as a design. WIX/MANN air crosses held (unverified by name).'
},
{
partId: 'cabin-air-filter', make: 'Cadillac', model: 'XT5', y0: 2017, y1: 2024,
title: 'Cabin Air Filter — 2017–2024 Cadillac XT5',
oemBrand: 'ACDelco (OEM)', oemPart: 'CF185 (GM 13508023)',
rows: [
{ brand: 'ACDelco (OEM)', part: 'CF185', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00KUL71CE?tag=redemptionm06-20' },
{ brand: 'ACDelco (OEM)', part: 'CF185', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/157929799649?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'CF11966', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/188004754789?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '24211', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 24 003', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>ACDelco CF185 / GM 13508023</b> — the one XT5 part with no split: every year, both engines. Crosses verified by XT5 name: <b>FRAM CF11966</b>, <b>WIX 24211 / WP10192</b>, <b>MANN CU/CUK 24 003</b> (CUK is the charcoal version).'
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
partId: 'spark-plugs', make: 'Cadillac', model: 'XT5', engine: '2.0L Turbo', y0: 2020, y1: 2024,
title: 'Spark Plugs — 2020–2024 Cadillac XT5 (2.0L Turbo)',
oemBrand: 'ACDelco (OEM)', oemPart: '41-103-IP (GM 55504354)',
rows: [
{ brand: 'ACDelco (OEM)', part: '41-103-IP', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: '41-103-IP', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 4 — <b>ACDelco 41-103-IP / GM 55504354</b>; gap <b>0.026–0.030 in</b>, preset; 60,000-mile interval. <b>Trap:</b> plain 41-103 (no -IP) is the old LNF plug — a different part. NGK cross held.'
},
{
partId: 'coolant-antifreeze', make: 'Cadillac', model: 'XT5', y0: 2017, y1: 2024,
title: 'Coolant / Antifreeze — 2017–2024 Cadillac XT5',
oemBrand: 'GM (OEM spec)', oemPart: 'DEX-COOL 50/50 Premix',
rows: [
{ brand: 'ACDelco (OEM)', part: 'DEX-COOL 50/50', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'ACDelco (OEM)', part: 'DEX-COOL 50/50', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the XT5 manuals call for <b>DEX-COOL 50/50 premix only</b> (orange OAT); never green universal coolant. Capacity note, disclosed honestly: GM prints the 3.6L system as 12.0 qt in the 2017/18 and 2023 manuals but 11.2 qt in 2020–22; the 2.0L is 9.5 qt early / 9.0 qt later — fill to the mark and check, do not pour a printed figure blind. No jug SKU is printed in the manuals, so no bottle number is published.'
},
{
partId: 'brake-fluid', make: 'Cadillac', model: 'XT5', y0: 2017, y1: 2021,
title: 'Brake Fluid — 2017–2021 Cadillac XT5',
oemBrand: 'GM (OEM)', oemPart: 'DOT 3 (GM 19353126)',
rows: [
{ brand: 'GM (OEM)', part: '19353126 (DOT 3)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: '19353126 (DOT 3)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — XT5 manuals 2017–2021 call for <b>DOT 3</b>, GM bottle <b>19353126</b>. This is a real year split: 2022–2024 XT5s take DOT 4 (separate entry). Check the reservoir cap — it is the final word.'
},
{
partId: 'brake-fluid', make: 'Cadillac', model: 'XT5', y0: 2022, y1: 2024,
title: 'Brake Fluid — 2022–2024 Cadillac XT5',
oemBrand: 'GM (OEM spec)', oemPart: 'DOT 4',
rows: [
{ brand: 'GM (OEM)', part: 'DOT 4', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'DOT 4', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — XT5 manuals 2022–2024 call for <b>DOT 4</b> (the spec changed mid-run; 2017–2021 cars take DOT 3 — separate entry). No GM DOT 4 bottle number is printed in the XT5 manuals, so none is published. Replace every 5 years.'
},
// Batch 611: Cadillac XT5 2017-2024 depth — built 2026-12-10.
{
partId: 'engine-oil', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2017, y1: 2019,
title: 'Engine Oil — 2017–2019 Cadillac XT5 3.6L V6 (dexos1 5W-30, 6.0 qt)',
oemBrand: 'GM spec', oemPart: 'dexos1 SAE 5W-30 — 5.7 L (6.0 qt) with filter',
rows: [
{ brand: 'GM spec', part: 'dexos1 5W-30', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'dexos1 5W-30', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Genuine manuals by GMNA (2017 9659146, 2018 11349110, 2019 12146119): <b>SAE 5W-30 dexos1, 5.7 L/6.0 qt with filter</b>; 0W-30 may be used below -29C/-20F. <b>Disclosed:</b> 2017 recommended ACDelco dexos1 Synthetic Blend, 2019 says full synthetic — dexos1 spec governs. 3.6L was the only U.S. engine these years; no 2.0L Turbo before 2020. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Cadillac', model: 'XT5', engine: '2.0L Turbo', y0: 2021, y1: 2022,
title: 'Engine Oil — 2021–2022 Cadillac XT5 2.0L Turbo (Full-Synthetic dexos1 0W-20, 5.3 qt)',
oemBrand: 'GM spec', oemPart: 'Full-synthetic dexos1 SAE 0W-20 — 5.0 L (5.3 qt) with filter',
rows: [
{ brand: 'GM spec', part: 'dexos1 0W-20 full synthetic', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'dexos1 0W-20 full synthetic', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021 (GMNA 14590481) and 2022 (15227431) manuals: <b>2.0L L4 (LSY) SAE 0W-20 full-synthetic dexos1, 5.0 L/5.3 qt</b>. Not the 3.6L 5W-30/6.0 qt spec. 2020 and 2023 capacities tables were not read in this batch, so scope is not broadened. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2021, y1: 2022,
title: 'Engine Oil — 2021–2022 Cadillac XT5 3.6L V6 (Full-Synthetic dexos1 5W-30, 6.0 qt)',
oemBrand: 'GM spec', oemPart: 'Full-synthetic dexos1 SAE 5W-30 — 5.7 L (6.0 qt) with filter',
rows: [
{ brand: 'GM spec', part: 'dexos1 5W-30 full synthetic', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'dexos1 5W-30 full synthetic', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021-2022 genuine manuals: <b>3.6L V6 (LGX) SAE 5W-30, 5.7 L/6.0 qt</b>, full-synthetic dexos1. Cooling capacity these years 10.6 L/11.2 qt (10.5/11.1 heavy-duty) — different from 2017-19 and 2024 books, see research notes. Not 2.0L 0W-20. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Cadillac', model: 'XT5', engine: '2.0L Turbo', y0: 2024, y1: 2024,
title: 'Engine Oil — 2024 Cadillac XT5 2.0L Turbo (Full-Synthetic dexos1 0W-20, 5.3 qt)',
oemBrand: 'GM spec', oemPart: 'Full-synthetic dexos1 SAE 0W-20 — 5.0 L (5.3 qt) with filter',
rows: [
{ brand: 'GM spec', part: 'dexos1 0W-20 full synthetic', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'dexos1 0W-20 full synthetic', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 manual GMNA 17375406 p.264/p.335: <b>2.0L SAE 0W-20, 5.0 L/5.3 qt</b>. <b>Change flagged:</b> 2024 cooling capacity drops to 8.5 L/9.0 qt (2021-22: 9.0/9.5) and oil-filter GM number becomes 12727115 PF66 — do not carry older tables forward unchecked. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2024, y1: 2024,
title: 'Engine Oil — 2024 Cadillac XT5 3.6L V6 (Full-Synthetic dexos1 5W-30, 6.0 qt)',
oemBrand: 'GM spec', oemPart: 'Full-synthetic dexos1 SAE 5W-30 — 5.7 L (6.0 qt) with filter',
rows: [
{ brand: 'GM spec', part: 'dexos1 5W-30 full synthetic', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'dexos1 5W-30 full synthetic', price: '—', where: 'eBay', nolisting: true },
],
companion: '2024 manual GMNA 17375406: <b>3.6L SAE 5W-30, 5.7 L/6.0 qt</b>; 0W-30 below -29C/-20F. <b>Change flagged:</b> 2024 cooling capacity 11.4 L/12.0 qt with no heavy-duty split (2021-22: 10.6/11.2, HD 10.5/11.1). Existing catalog coolant entry should be checked against this. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'Cadillac', model: 'XT5', engine: '2.0L Turbo', y0: 2020, y1: 2021,
title: 'Fuel — 2020–2021 Cadillac XT5 2.0L Turbo (93 Octane Highly Recommended)',
oemBrand: 'GM spec', oemPart: 'Premium unleaded 93 (R+M)/2 highly recommended; as low as 87 usable with reduced performance',
rows: [
{ brand: 'GM spec', part: 'Fuel (93 premium highly recommended)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel (93 premium highly recommended)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2020 manual (GMNA 13527534) fuel page and 2021 manual (14590481): <b>93 octane highly recommended</b> for 2.0L; below 93 reduces acceleration/economy. Wording changed for 2022-on (91 or greater) — separate entry, do not merge. No E85, no over 15% ethanol. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'Cadillac', model: 'XT5', engine: '2.0L Turbo', y0: 2022, y1: 2024,
title: 'Fuel — 2022–2024 Cadillac XT5 2.0L Turbo (Premium 91 Octane or Greater)',
oemBrand: 'GM spec', oemPart: 'Premium unleaded 91 (R+M)/2 or greater recommended; 87 may be used with reduced performance',
rows: [
{ brand: 'GM spec', part: 'Fuel (91+ premium)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel (91+ premium)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2022 (15227431), 2023 (16406251) and 2024 (17375406) manuals: <b>91 or greater recommended</b>, 87 only if unavailable with reduced performance/driveability; heavy knocking on 91+ means service. Not the 2020-21 93-highly-recommended wording. No E85 / over 15% ethanol. No verified specific listing yet — grey rows.'
},
{
partId: 'fuel', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2020, y1: 2023,
title: 'Fuel — 2020–2023 Cadillac XT5 3.6L V6 (Regular 87 Octane or Higher)',
oemBrand: 'GM spec', oemPart: 'Regular unleaded 87 (R+M)/2 or higher — tank (2021-22 books) FWD 73.4 L (19.4 gal) / AWD 82.1 L (21.7 gal)',
rows: [
{ brand: 'GM spec', part: 'Fuel (87 regular)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel (87 regular)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2020, 2021, 2022 and 2023 genuine manuals: <b>3.6L regular 87 or higher</b>, never below 87. Premium is the 2.0L Turbo requirement, not this engine — retailer pages that say all XT5s need premium are wrong. Capless filler; no E85. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2017, y1: 2017,
title: 'Transmission Fluid — 2017 Cadillac XT5 3.6L V6 (ATF-WS, GM 88863400)',
oemBrand: 'GM (OEM)', oemPart: 'ATF-WS Automatic Transmission Fluid — GM 88863400 (Canada 88863401)',
rows: [
{ brand: 'GM', part: '88863400 ATF-WS', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM', part: '88863400 ATF-WS', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 manual GMNA 9659146 p.342 fluids table: <b>ATF-WS GM 88863400</b>. <b>One-year spec in the books read:</b> 2018-19 switch to AW-1 and 2021-on to DEXRON-VI — verify by VIN/service info before servicing, never substitute DEXRON-VI on this entry alone. No dipstick capacity printed; capacity held. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2018, y1: 2019,
title: 'Transmission Fluid — 2018–2019 Cadillac XT5 3.6L V6 (AW-1, GM 19256039)',
oemBrand: 'GM (OEM)', oemPart: 'AW-1 Automatic Transmission Fluid — GM 19256039 (Canada 19256040)',
rows: [
{ brand: 'GM', part: '19256039 AW-1', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM', part: '19256039 AW-1', price: '—', where: 'eBay', nolisting: true },
],
companion: '2018 (11349110 p.337) and 2019 (12146119 p.343): <b>AW-1 GM 19256039</b>, not 2017 ATF-WS and not DEXRON-VI. Transfer-case/rear fluids dropped from these books — held for 2018-19 rather than carried over. Capacity not printed in owner manual; held. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Cadillac', model: 'XT5', y0: 2021, y1: 2024,
title: 'Transmission Fluid — 2021–2024 Cadillac XT5 (DEXRON-VI, Both Engines)',
oemBrand: 'GM spec', oemPart: 'DEXRON-VI Automatic Transmission Fluid',
rows: [
{ brand: 'GM spec', part: 'DEXRON-VI ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON-VI ATF', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021, 2022, 2023 and 2024 genuine manuals all list <b>DEXRON-VI</b> with no engine split (2024 p.330; severe service: change every 45,000 mi). Do NOT apply to 2017 ATF-WS or 2018-19 AW-1 cars. 2020 fluids table not read, so 2020 is excluded. Capacity/filter held — not in owner books. No verified specific listing yet — grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2017, y1: 2017,
title: 'Transfer Case Fluid, AWD — 2017 Cadillac XT5 (GM 88863089)',
oemBrand: 'GM (OEM)', oemPart: 'Transfer Case Fluid — GM 88863089 (Canada 88863090)',
rows: [
{ brand: 'GM', part: '88863089', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM', part: '88863089', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 manual p.342: <b>transfer case (AWD) GM 88863089</b>. Later books read (2018-19, 2021-22, 2024) do not print this line, so later years are HELD, not assumed same. AWD only. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-axle-fluid', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2017, y1: 2017,
title: 'Rear Axle Gear Fluid — 2017 Cadillac XT5 (Dexron LS, GM 88862624)',
oemBrand: 'GM (OEM)', oemPart: 'Dexron LS Axle Lubricant — GM 88862624 (Canada 88862625)',
rows: [
{ brand: 'GM', part: '88862624 Dexron LS', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM', part: '88862624 Dexron LS', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 manual p.342: <b>rear axle gear fluid Dexron LS GM 88862624</b> — separate from the rear differential clutch hydraulic fluid (88901975); the AWD rear unit uses both, do not mix them up. Later years held (line not printed). No verified specific listing yet — grey rows.'
},
{
partId: 'rear-differential-fluid', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2017, y1: 2017,
title: 'Rear Differential Clutch Fluid — 2017 Cadillac XT5 (GM 88901975, If Equipped)',
oemBrand: 'GM (OEM)', oemPart: 'Rear Axle Hydraulic Fluid — GM 88901975 (Canada 88901976)',
rows: [
{ brand: 'GM', part: '88901975', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM', part: '88901975', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 manual p.342: <b>rear differential clutch fluid (if equipped) GM 88901975</b>. This is the clutch/hydraulic side, NOT Dexron LS gear lubricant 88862624. Confirm dual-clutch AWD equipment by VIN/RPO. Later years held. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades-front', make: 'Cadillac', model: 'XT5', y0: 2017, y1: 2019,
title: 'Front Wiper Blades — 2017–2019 Cadillac XT5 (GM 23372088 / 23360287)',
oemBrand: 'GM (OEM)', oemPart: 'Driver 60 cm (23.6 in) 23372088 / Passenger 50 cm (19.7 in) 23360287',
rows: [
{ brand: 'GM', part: '23372088 / 23360287', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM', part: '23372088 / 23360287', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Maintenance Replacement Parts tables 2017 p.344, 2018 p.338, 2019 p.344: <b>driver 23372088, passenger 23360287</b>, no ACDelco number printed. Same numbers read again 2021, 2022 and 2024, but 2020/2023 tables not read so this entry stays 2017-19. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades-rear', make: 'Cadillac', model: 'XT5', y0: 2017, y1: 2017,
title: 'Rear Wiper Blade — 2017 Cadillac XT5 (GM 23308226)',
oemBrand: 'GM (OEM)', oemPart: 'Rear 30 cm (11.8 in) — 23308226',
rows: [
{ brand: 'GM', part: '23308226', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM', part: '23308226', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 manual p.344: <b>rear 23308226</b>. <b>Supersession flagged:</b> 2018-on books read list 84215609 instead — check current GM supersession before ordering the old number. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades-rear', make: 'Cadillac', model: 'XT5', y0: 2018, y1: 2019,
title: 'Rear Wiper Blade — 2018–2019 Cadillac XT5 (GM 84215609)',
oemBrand: 'GM (OEM)', oemPart: 'Rear 30 cm (11.8 in) — 84215609',
rows: [
{ brand: 'GM', part: '84215609', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM', part: '84215609', price: '—', where: 'eBay', nolisting: true },
],
companion: '2018 p.338 and 2019 p.344: <b>rear 84215609</b> (2017 book: 23308226). Same 84215609 read 2021, 2022 and 2024; 2020/2023 tables not read, so scope not broadened. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Cadillac', model: 'XT5', y0: 2017, y1: 2019,
title: 'Lug Nuts / Wheel-Nut Torque — 2017–2019 Cadillac XT5 (140 lb-ft)',
oemBrand: 'GM spec', oemPart: '190 N·m (140 lb-ft)',
rows: [
{ brand: 'GM spec', part: 'Wheel-nut torque 140 lb-ft', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Wheel-nut torque 140 lb-ft', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Capacities tables 2017 p.347, 2018 p.341, 2019 p.347: <b>190 N·m/140 lb-ft</b> all three years — no early 100 lb-ft split like some GM cousins. Nut thread/size not printed in owner books; held, do not guess M14 from retailer pages. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Cadillac', model: 'XT5', y0: 2021, y1: 2022,
title: 'Lug Nuts / Wheel-Nut Torque — 2021–2022 Cadillac XT5 (140 lb-ft)',
oemBrand: 'GM spec', oemPart: '190 N·m (140 lb-ft)',
rows: [
{ brand: 'GM spec', part: 'Wheel-nut torque 140 lb-ft', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Wheel-nut torque 140 lb-ft', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021 p.389 and 2022 p.395: <b>190 N·m/140 lb-ft</b>, both engines/drivetrains (2024 book reads the same; 2020/2023 tables not read). Compact spare pressure is on the placard/manual tire section — check before a trip. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Cadillac', model: 'XT5', y0: 2017, y1: 2017,
title: 'Key Fob Battery — 2017 Cadillac XT5 (CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 manual GMNA 9659146 RKE battery replacement: <b>CR2032 or equivalent</b>. Scoped to the year directly read; later fobs were not verified in this batch (rate-limited checks held) rather than assumed identical. No verified specific listing yet — grey rows.'
},
// Batch 741: Cadillac XT5 2025 — built 2026-12-11.
{
partId: 'engine-specs', make: 'Cadillac', model: 'XT5', engine: '2.0L Turbo', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Cadillac XT5 2.0L Turbo (LSY, VIN 4, Automatic)',
oemBrand: 'GM spec', oemPart: '2.0L L4 (LSY), VIN code 4 — output HELD',
rows: [
{ brand: 'GM spec', part: '2.0L L4 (LSY), VIN code 4 — output HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '2.0L L4 (LSY), VIN code 4 — output HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 GM Cadillac XT5 Owner Manual 87847579 C (GMNA-Localizing-U.S./Canada/Mexico-18231976, 2024 GM LLC, GM contentdelivery) p.340: two engines, this the <b>2.0L L4 (LSY), VIN code 4, automatic</b>, plug gap 0.65-0.75 mm. P.338: eighth VIN character is the engine code; service-parts barcode on the center-pillar certification label or under the load floor. <b>The 2025 XT5 book exists</b> — not a discontinued-model guess, and not XT6/LYRIQ data. Output, gearbox speed count and trim availability HELD; interchange with 2020-2024 or other LSY cars <b>NEEDS CONFIRMATION</b> by VIN. Grey rows.'
},
{
partId: 'engine-specs', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Cadillac XT5 3.6L V6 (LGX, VIN S, Automatic)',
oemBrand: 'GM spec', oemPart: '3.6L V6 (LGX), VIN code S — output HELD',
rows: [
{ brand: 'GM spec', part: '3.6L V6 (LGX), VIN code S — output HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '3.6L V6 (LGX), VIN code S — output HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.340: <b>3.6L V6 (LGX), VIN code S, automatic</b>, gap 0.80-0.90 mm — different oil grade, coolant capacity and fill procedure, fuel octane and plug interval from the 2.0L, so never copy across engines. Output/speed count/trim HELD; cross-year and cross-model LGX interchange <b>NEEDS CONFIRMATION</b> by VIN. Grey rows.'
},
{
partId: 'engine-oil', make: 'Cadillac', model: 'XT5', engine: '2.0L Turbo', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Cadillac XT5 2.0L Turbo (Full-Synthetic dexos1 0W-20, 5.3 qt)',
oemBrand: 'GM spec', oemPart: 'Full synthetic dexos1 SAE 0W-20 — 5.3 qt (5.0 L) with filter',
rows: [
{ brand: 'GM spec', part: 'Full synthetic dexos1 SAE 0W-20 — 5.3 qt (5.0 L) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Full synthetic dexos1 SAE 0W-20 — 5.3 qt (5.0 L) with filter', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.266: full synthetic meeting dexos1, <b>SAE 0W-20 for the 2.0L</b> (V6 takes 5W-30); p.336 ACDelco dexos1 full synthetic recommended; p.339 <b>5.3 qt (5.0 L) with filter</b>. Pp.265-267: accurate reading after two hours off (15 min warm / 30 min not-warm minimums), check every 400 mi, oil-life system within 600 mi of CHANGE ENGINE OIL SOON and at least yearly, accidental reset 3,000 mi, no additives/flushes. Grey rows.'
},
{
partId: 'engine-oil', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Cadillac XT5 3.6L V6 (Full-Synthetic dexos1 5W-30, 6.0 qt)',
oemBrand: 'GM spec', oemPart: 'Full synthetic dexos1 SAE 5W-30 — 6.0 qt (5.7 L) with filter',
rows: [
{ brand: 'GM spec', part: 'Full synthetic dexos1 SAE 5W-30 — 6.0 qt (5.7 L) with filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Full synthetic dexos1 SAE 5W-30 — 6.0 qt (5.7 L) with filter', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.266: <b>SAE 5W-30 for the 3.6L V6</b>, full synthetic dexos1; below -20 F an SAE 0W-30 may be used. P.339: <b>6.0 qt (5.7 L) with filter</b>. Oil-life rules pp.267/332: within 600 mi, at least yearly, accidental reset means service within 3,000 mi, no additives or flushes. Grey rows.'
},
{
partId: 'oil-filter', make: 'Cadillac', model: 'XT5', engine: '2.0L Turbo', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Cadillac XT5 2.0L Turbo (Number HELD — Not Printed)',
oemBrand: 'GM spec', oemPart: 'Engine oil filter (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Engine oil filter (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine oil filter (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'This book prints <b>no replacement-parts table and no filter number</b> (fluids p.336, capacities p.339 only), so the 2020-2024 catalog PF66 is <b>not carried into 2025 on assumption</b> — <b>NEEDS CONFIRMATION</b> in GM catalog by VIN (LSY, VIN 4), thread included. Changed with the oil per oil-life system, pp.267/332. Grey rows.'
},
{
partId: 'oil-filter', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Cadillac XT5 3.6L V6 (Number HELD — Not Printed)',
oemBrand: 'GM spec', oemPart: 'Engine oil filter (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Engine oil filter (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine oil filter (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'No filter number printed in this book; the 2020-2024 UPF63R (and earlier PF63E split) is not assumed for 2025 — <b>NEEDS CONFIRMATION</b> by VIN before any number publishes, heavy-duty requirement included. 6.0 qt with filter, p.339. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'XT5', engine: '2.0L Turbo', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Cadillac XT5 2.0L Turbo (Set of 4, 60,000 mi)',
oemBrand: 'GM spec', oemPart: 'Spark plugs, set of 4 — number HELD',
rows: [
{ brand: 'GM spec', part: 'Spark plugs, set of 4 — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Spark plugs, set of 4 — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.340: gap <b>0.65-0.75 mm (0.026-0.030 in)</b>, preset, re-gapping not recommended. P.332: <b>replace every 60,000 mi, 2.0L only</b>, inspect wires and/or boots. Job quantity <b>set of 4</b>. Number not printed, HELD rather than carried from 2020-2024; <b>NEEDS CONFIRMATION</b>. Counterfeit floor on seller evidence at hunt time. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Cadillac XT5 3.6L V6 (Set of 6, 97,500 mi)',
oemBrand: 'GM spec', oemPart: 'Spark plugs, set of 6 — number HELD',
rows: [
{ brand: 'GM spec', part: 'Spark plugs, set of 6 — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Spark plugs, set of 6 — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.340: gap <b>0.80-0.90 mm (0.031-0.035 in)</b>, preset. P.332: <b>every 97,500 mi, 3.6L only</b>, inspect wires and/or boots; extreme conditions pp.332-333 may shorten it. <b>Set of 6</b>. Number HELD, not carried from earlier LGX entries — <b>NEEDS CONFIRMATION</b> by VIN. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Cadillac', model: 'XT5', engine: '2.0L Turbo', y0: 2025, y1: 2025,
title: 'Coolant — 2025 Cadillac XT5 2.0L Turbo (DEX-COOL GMW3420, 9.0 qt, Automatic Fill)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL 50/50, GMW3420 — system 9.0 qt (8.5 L)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL 50/50, GMW3420 — system 9.0 qt (8.5 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL 50/50, GMW3420 — system 9.0 qt (8.5 L)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.271: only <b>50/50 DEX-COOL meeting GMW3420</b> and clean drinkable water (-34 F / 265 F); p.339, 2.0L system <b>9.0 qt (8.5 L)</b> — notably less than the same-engine Blazer figure, use this car book. Pp.273-274: <b>2.0L-only automatic service fill/air removal</b> if equipped (vent line, charger, Service Mode, accelerator plus brake two seconds, about 10 minutes, ECM sleep about two minutes and repeat); wrong procedure can overheat the engine, p.272. Drain and fill every 150,000 mi or six years, p.332. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2025, y1: 2025,
title: 'Coolant — 2025 Cadillac XT5 3.6L V6 (DEX-COOL GMW3420, 12.0 qt, Conventional Fill)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL 50/50, GMW3420 — system 12.0 qt (11.4 L)',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL 50/50, GMW3420 — system 12.0 qt (11.4 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL 50/50, GMW3420 — system 12.0 qt (11.4 L)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.271 <b>50/50 DEX-COOL GMW3420 only</b>; p.339 V6 <b>12.0 qt (11.4 L)</b> — resolves the earlier-years 11.2 vs 12.0 printing question for 2025 only, do not rewrite older years from it. Pp.272-273: <b>3.6L-only conventional fill</b> (surge tank, run cap-off until upper hose hot, top to mark, cap tightly, verify cold) — never the 2.0L automatic process. Every 150,000 mi or six years. Grey rows.'
},
{
partId: 'fuel', make: 'Cadillac', model: 'XT5', engine: '2.0L Turbo', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Cadillac XT5 2.0L Turbo (Premium 91+ Recommended, 87 Minimum Fallback)',
oemBrand: 'GM spec', oemPart: 'Premium unleaded 91+ (ASTM D4814)',
rows: [
{ brand: 'GM spec', part: 'Premium unleaded 91+ (ASTM D4814)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Premium unleaded 91+ (ASTM D4814)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.245, an engine split: 2.0L <b>premium 91 or greater recommended</b>; if unavailable 87 may be used with reduced performance and driveability, heavy knocking on 91+ means service. <b>Unlike the gas Blazer 87-both-engines book.</b> No E85/FlexFuel, nothing over 15% ethanol; methanol, methylal, ferrocene, aniline and MMT prohibited. TOP TIER, otherwise ACDelco Fuel System Treatment Plus every oil change or 9,000 mi, p.246. Grey rows.'
},
{
partId: 'fuel', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Cadillac XT5 3.6L V6 (Regular 87+, No E85)',
oemBrand: 'GM spec', oemPart: 'Regular unleaded 87+ (ASTM D4814)',
rows: [
{ brand: 'GM spec', part: 'Regular unleaded 87+ (ASTM D4814)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Regular unleaded 87+ (ASTM D4814)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.245: V6 <b>regular 87 or greater</b>, never below 87 — premium is the 2.0L recommendation, not this engine, so all-XT5-premium retailer copy is wrong. No E85/FlexFuel, 15% ethanol maximum, prohibited-fuel list p.245. TOP TIER / treatment rule p.246. Grey rows.'
},
{
partId: 'fuel-filler-cap', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Fuel Filler — 2025 Cadillac XT5 (Capless — There Is No Fuel Cap)',
oemBrand: 'GM spec', oemPart: 'Capless refueling system / funnel adapter — number HELD',
rows: [
{ brand: 'GM spec', part: 'Capless refueling system / funnel adapter — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Capless refueling system / funnel adapter — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.247: <b>the capless refueling system does not have a fuel cap — no cap to sell</b>. Funnel adapter in the rear cargo area under the load floor tray for portable containers; overfilling past three clicks can cause stalling and fuel-system damage. Numbers HELD. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 Cadillac XT5 (FWD 19.4 gal vs AWD 21.7 gal)',
oemBrand: 'GM spec', oemPart: 'Fuel tank (each, by drivetrain/VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.339: <b>FWD 19.4 gal (73.4 L), AWD 21.7 gal (82.1 L)</b>. Different capacities do not prove every pump/sender part differs, nor does similar hardware prove interchange: <b>NEEDS CONFIRMATION</b> by VIN. Tank, pump, sender and seals HELD; seal audit owed. Grey rows.'
},
{
partId: 'engine-air-filter', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 Cadillac XT5 (Filter-Life System, Five Screws, Both Engines Shown)',
oemBrand: 'GM spec', oemPart: 'Engine air filter (each, by engine/VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Engine air filter (each, by engine/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine air filter (each, by engine/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.268-269: filter-life system if equipped (next oil change / earliest convenience per DIC, then reset); passenger-side housing, <b>five screws</b> in both 2.0L and 3.6L procedures. Same screw count does <b>not</b> prove elements interchange — <b>NEEDS CONFIRMATION</b> by engine/VIN, and the 2017-2024 A3212C entry (with its A3178C manual-error history) is not carried forward. Never clean with water/compressed air. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 Cadillac XT5 (22,500 mi / 24 Months)',
oemBrand: 'GM spec', oemPart: 'Passenger compartment air filter (each) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Passenger compartment air filter (each) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Passenger compartment air filter (each) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.332: <b>every 22,500 mi or 24 months</b>, sooner with heavy traffic, poor air, dust, allergens, reduced airflow, fogging or odors. Number not printed; 2017-2024 CF185 not assumed — <b>NEEDS CONFIRMATION</b> by VIN. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Transmission Fluid — 2025 Cadillac XT5 (DEXRON-VI, Severe 45,000 mi)',
oemBrand: 'GM spec', oemPart: 'DEXRON-VI ATF — capacity HELD',
rows: [
{ brand: 'GM spec', part: 'DEXRON-VI ATF — capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON-VI ATF — capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.336: automatic <b>DEXRON-VI</b> — not the 2017 ATF-WS or 2018-2019 AW-1 XT5 fluids, not HP/ULV. P.268: a leak is the only reason for loss, wrong fluid may damage it, and that page says have <b>fluid and filter changed at the schedule intervals</b>, while the p.333 severe line itself reads <b>change automatic transmission fluid every 45,000 mi</b> — both wordings disclosed, filter serviceability/procedure <b>NEEDS CONFIRMATION</b> in GM service data. No normal-service interval read. Speed count/capacity HELD. Grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Transfer Case Fluid — 2025 Cadillac XT5 AWD (No Grade Printed — Dealer Service)',
oemBrand: 'GM spec', oemPart: 'AWD transfer case fluid — grade and capacity HELD',
rows: [
{ brand: 'GM spec', part: 'AWD transfer case fluid — grade and capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'AWD transfer case fluid — grade and capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.278: under normal driving transfer case fluid <b>does not require maintenance unless a leak or unusual noise</b>; if required, dealer service. The p.336 fluids table lists <b>no transfer-case (or axle) line at all</b>, so the 2017 GM 88863089 is not carried forward. Do not power wash output seals, pp.332-333. FWD has none; type by VIN <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'rear-axle-fluid', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Rear Axle Fluid — 2025 Cadillac XT5 AWD (Grade HELD; 150,000 Normal / 75,000 Severe)',
oemBrand: 'GM spec', oemPart: 'Rear axle fluid (AWD) — grade and capacity HELD',
rows: [
{ brand: 'GM spec', part: 'Rear axle fluid (AWD) — grade and capacity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear axle fluid (AWD) — grade and capacity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Intervals are real, grade is absent: <b>rear axle every 150,000 mi normal (p.332), 75,000 mi severe (p.333)</b>, but p.336 prints no axle fluid and p.339 no capacity — so no Dexron LS / clutch fluid from the 2017 entries is claimed for 2025. Clutch/module equipment, separate clutch fluid and any additive <b>NEEDS CONFIRMATION</b> by VIN before draining. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 Cadillac XT5 (DOT 4, Every Five Years, Do Not Top Off)',
oemBrand: 'GM spec', oemPart: 'GM approved DOT 4 (each bottle)',
rows: [
{ brand: 'GM spec', part: 'GM approved DOT 4 (each bottle)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'GM approved DOT 4 (each bottle)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.276-277 and 336: <b>GM approved DOT 4</b> as indicated on the cap, clean sealed container — the 2017-2021 XT5 DOT 3 years do not apply here. <b>Do not top off</b>; add/remove only when hydraulic work is done. P.333: <b>replace every five years</b>. Quantity HELD. Grey rows.'
},
{
partId: 'front-brake-pads', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Front Brake Pads — 2025 Cadillac XT5 (Axle Set, Built-In Wear Indicators)',
oemBrand: 'GM spec', oemPart: 'Front pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Front pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Front pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.275-276: <b>built-in audible wear indicators</b>, pads as <b>complete axle sets</b>, new approved parts only, properly torqued wheel nuts help prevent pulsation (140 lb ft, p.340). No electronic pad-life claim read, none made. Brake option (any performance/Brembo-type package), rotor size and number by VIN HELD; engine/drivetrain/trim interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Rear Brake Pads — 2025 Cadillac XT5 (Axle Set, Electric Parking Brake)',
oemBrand: 'GM spec', oemPart: 'Rear pads (axle set, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Rear pads (axle set, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear pads (axle set, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.275-276 axle-set rules; <b>electric parking brake</b> section p.207, holding checks p.278. Rear caliper/EPB service procedure is not in the owner book — GM service information before calipers are touched, never forced. Numbers/options HELD; interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: '12V Battery — 2025 Cadillac XT5 (AGM, Stop/Start, 14.8 V Charge Limit)',
oemBrand: 'GM spec', oemPart: 'AGM 12-volt battery (each, by label) — group HELD',
rows: [
{ brand: 'GM spec', part: 'AGM 12-volt battery (each, by label) — group HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'AGM 12-volt battery (each, by label) — group HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.277: Stop/Start, <b>AGM 12-volt</b>; a standard battery means reduced life, use the charger AGM setting limiting voltage to <b>14.8 volts</b>. Maintenance-free; <b>refer to the replacement number on the original label</b>. Group/CCA and any engine split HELD — <b>NEEDS CONFIRMATION</b> from label/VIN. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Wheel Nuts — 2025 Cadillac XT5 (140 lb ft)',
oemBrand: 'GM spec', oemPart: 'Wheel nuts (set, by VIN) — thread/number HELD',
rows: [
{ brand: 'GM spec', part: 'Wheel nuts (set, by VIN) — thread/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Wheel nuts (set, by VIN) — thread/number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.340: <b>140 lb ft (190 N m)</b>. P.276 even tightening in proper sequence at rotation (every 7,500 mi, p.331); compact spare never in the rotation. Thread, seat and number HELD. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 Cadillac XT5 (Label Under Hood; Desiccant Every Seven Years)',
oemBrand: 'GM spec', oemPart: 'Refrigerant type/charge HELD — read underhood label',
rows: [
{ brand: 'GM spec', part: 'Refrigerant type/charge HELD — read underhood label', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Refrigerant type/charge HELD — read underhood label', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.339: type and charge <b>on the underhood label</b> — no refrigerant name or weight claimed from other GM models, engine differences unproven. P.333: <b>replace A/C desiccant every seven years</b>, complex service; separate vs condenser-integral <b>NEEDS CONFIRMATION</b>. Oil, seals, numbers HELD. Grey rows.'
},
{
partId: 'serpentine-belt', make: 'Cadillac', model: 'XT5', engine: '2.0L Turbo', y0: 2025, y1: 2025,
title: 'Drive Belt — 2025 Cadillac XT5 2.0L Turbo (LSY Routing Printed)',
oemBrand: 'GM spec', oemPart: 'Drive belt (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Drive belt (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Drive belt (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.341 prints separate routings; this is the <b>2.0L L4</b> one. A diagram does not prove length or tensioner/idler interchange with other LSY applications: <b>NEEDS CONFIRMATION</b>. Numbers/interval HELD. Grey rows.'
},
{
partId: 'serpentine-belt', make: 'Cadillac', model: 'XT5', engine: '3.6L V6', y0: 2025, y1: 2025,
title: 'Drive Belt — 2025 Cadillac XT5 3.6L V6 (LGX Routing Printed)',
oemBrand: 'GM spec', oemPart: 'Drive belt (each, by VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Drive belt (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Drive belt (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.341: separate <b>3.6L V6</b> routing — never the 2.0L belt on habit. Length, tensioner, pulleys, interval HELD; cross-model LGX interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'wiper-blades-front', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Front Wiper Blades — 2025 Cadillac XT5 (Pair, J-Hook Latch; Lengths HELD)',
oemBrand: 'GM spec', oemPart: 'Front wiper blades (pair) — lengths/numbers HELD',
rows: [
{ brand: 'GM spec', part: 'Front wiper blades (pair) — lengths/numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Front wiper blades (pair) — lengths/numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.278-279: <b>for proper length and type, see your dealer</b> — 2017-2019 GM numbers not carried forward. Center latch, pull down to release the <b>J-hooked arm</b>; never let a bare arm touch the glass. Front <b>pair</b>. Grey rows.'
},
{
partId: 'wiper-blades-rear', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Rear Wiper Blade — 2025 Cadillac XT5 (Each, Accessory-Mode Park-Down Procedure)',
oemBrand: 'GM spec', oemPart: 'Rear wiper blade (each) — length/number HELD',
rows: [
{ brand: 'GM spec', part: 'Rear wiper blade (each) — length/number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Rear wiper blade (each) — length/number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.279: accessory mode, turn rear wiper on so it <b>stops pointing down</b>, switch vehicle off, release lever disengages the hook, new blade clicks in, start engine to return it — different from front J-hooks. Length/number HELD. Grey rows.'
},
{
partId: 'headlight-assembly', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Headlamp / LED Lighting — 2025 Cadillac XT5 (All Exterior LED, No Serviceable Bulbs)',
oemBrand: 'GM spec', oemPart: 'LED lamp assembly (each, by side/VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'LED lamp assembly (each, by side/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'LED lamp assembly (each, by side/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.280-281, unambiguous unlike the Blazer several-LED wording: <b>LED light sources for all exterior lamps; the assemblies do not contain any serviceable light sources</b> — no bulb to sell, dealer for any LED assembly. Aim preset, adjustment only after crash damage. Trim/side numbers HELD; adaptive-equipment split <b>NEEDS CONFIRMATION</b> by VIN. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Key Fob Battery — 2025 Cadillac XT5 (CR2032, Positive Down)',
oemBrand: 'GM spec', oemPart: 'CR2032 (each)',
rows: [
{ brand: 'GM spec', part: 'CR2032 (each)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2032 (each)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.13-14: replace on REPLACE BATTERY IN REMOTE KEY; <b>CR2032 lithium or equivalent, positive side facing down</b> on the back housing, no metal object, silicone mat with no gaps or wrinkles, reseal exactly. Grey rows.'
},
// Batch 1047: Cadillac XT5 2026 first layer — built 2026-12-14.
{
partId: 'engine-specs', make: 'Cadillac', model: 'XT5', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Cadillac XT5 (Two Engines: 2.0L Turbo 235 hp / 258 lb-ft And 3.6L V6 310 hp / 271 lb-ft, Both With Premium Gasoline — Cadillac USA + EPA Verified For 2026)',
oemBrand: 'GM spec', oemPart: '2.0L Turbo four-cylinder, 235 hp / 258 lb-ft with premium gasoline (standard, Luxury) AND 3.6L V6, 310 hp / 271 lb-ft with premium gasoline (available Premium Luxury, standard Sport) — both Automatic (S9), FWD or AWD (Cadillac USA 2026 XT5 page + EPA 2026 listings)',
rows: [
{ brand: 'GM spec', part: '2.0L Turbo four-cylinder, 235 hp / 258 lb-ft with premium gasoline (standard, Luxury) AND 3.6L V6, 310 hp / 271 lb-ft with premium gasoline (available Premium Luxury, standard Sport) — both Automatic (S9), FWD or AWD (Cadillac USA 2026 XT5 page + EPA 2026 listings)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '2.0L Turbo four-cylinder, 235 hp / 258 lb-ft with premium gasoline (standard, Luxury) AND 3.6L V6, 310 hp / 271 lb-ft with premium gasoline (available Premium Luxury, standard Sport) — both Automatic (S9), FWD or AWD (Cadillac USA 2026 XT5 page + EPA 2026 listings)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 from primary sources read first-hand this run. Cadillac USA 2026 XT5 page: <b>Luxury (From $44,800) — 2.0L Turbo 4-cylinder engine, 235 hp and 258 lb.-ft. of torque with premium gasoline, Front-Wheel Drive standard, All-Wheel Drive available</b>; <b>Premium Luxury (From $53,500) — 3.6L V6 engine available, 310 hp and 271 lb.-ft. of torque with premium gasoline</b>; <b>Sport (From $62,800) — the 3.6L V6 standard</b> with Twin Clutch Sport Control All-Wheel Drive. EPA FuelEconomy.gov 2026 listings confirm the configurations: <b>2.0 L, 4 cyl, Automatic (S9), Turbo, and 3.6 L, 6 cyl, Automatic (S9)</b>, each in FWD and AWD — exactly four certified configurations, and the 2.0L detail page adds <b>Engine Descriptor SIDI, Turbocharger Yes, Supercharger No, Stop-Start Yes, Cylinder Deactivation Yes</b>. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2025 layer records the engine codes from the 2025 XT5 Owner\'s Manual — <b>2.0L L4 (LSY), VIN code 4, and 3.6L V6 (LGX), VIN code S</b> — no 2026 primary source read this run prints those codes, so they are not headlined as 2026-verified. <b>Fence:</b> the all-new second-generation XT5 and the XT5 PHEV sold in China are different vehicles — no China-car powertrain or figure applies to this US car. Grey rows.'
},
{
partId: 'engine-oil', make: 'Cadillac', model: 'XT5', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Cadillac XT5 (Engine Split: 2.0L Turbo Full-Synthetic dexos1 0W-20, 5.3 qt — 3.6L V6 Full-Synthetic dexos1 5W-30, 6.0 qt — CARRIED From The Live 2025 Layer)',
oemBrand: 'GM spec', oemPart: '2.0L Turbo: full synthetic dexos1 SAE 0W-20 — 5.3 qt (5.0 L) with filter; 3.6L V6: full synthetic dexos1 SAE 5W-30 — 6.0 qt (5.7 L) with filter — CARRIED from the live 2025 layer, see companion',
rows: [
{ brand: 'GM spec', part: '2.0L Turbo: full synthetic dexos1 SAE 0W-20 — 5.3 qt (5.0 L) with filter; 3.6L V6: full synthetic dexos1 SAE 5W-30 — 6.0 qt (5.7 L) with filter — CARRIED from the live 2025 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '2.0L Turbo: full synthetic dexos1 SAE 0W-20 — 5.3 qt (5.0 L) with filter; 3.6L V6: full synthetic dexos1 SAE 5W-30 — 6.0 qt (5.7 L) with filter — CARRIED from the live 2025 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 Cadillac or GM primary source read this run prints an oil grade or capacity, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled): this catalog\'s live 2025 XT5 layer records from the 2025 Owner\'s Manual — <b>2.0L: full synthetic meeting dexos1, SAE 0W-20, capacity 5.3 qt (5.0 L) with filter</b> (manual pp.266, 336, 339); <b>3.6L V6: full synthetic dexos1, SAE 5W-30, capacity 6.0 qt (5.7 L) with filter</b>, with an SAE 0W-30 permitted below -20 F on the V6. The grades never cross engines — 0W-20 in the V6 or 5W-30 in the 2.0L is the wrong oil for that engine on the carried book spec. Oil-life rules carried with them: change within 600 miles of CHANGE ENGINE OIL SOON and at least once a year; an accidental oil-life reset means service within 3,000 miles; no additives or flushes. Confirm in the 2026 book for your VIN before buying. Grey rows.'
},
{
partId: 'oil-filter', make: 'Cadillac', model: 'XT5', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Cadillac XT5 (Number HELD For 2026 — Both Engines, Order By VIN)',
oemBrand: 'GM spec', oemPart: 'Engine oil filter (each, by engine/VIN) — number HELD for 2026, see companion',
rows: [
{ brand: 'GM spec', part: 'Engine oil filter (each, by engine/VIN) — number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine oil filter (each, by engine/VIN) — number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 filter number, so none is headlined. This catalog\'s live 2025 XT5 layer HELD this same scope on the same basis — the 2025 book prints no replacement-parts table and no filter number (fluids and capacities only), for either engine. <b>Do-not-carry warning:</b> the numbers verified in this catalog for earlier XT5 years — <b>ACDelco PF66 (GM 55495105) for the 2020-2024 2.0L and UPF63R (GM 12693541) for the 2020-2024 3.6L, with PF63E on the 2017-2019 V6</b> — are NOT carried into 2026 on assumption; thread and any heavy-duty requirement are part of what must be confirmed. The filter changes with the oil, on the oil-life system. Match the number on the filter removed or confirm by VIN in the GM catalog before buying. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Cadillac', model: 'XT5', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Cadillac XT5 (DEX-COOL 50/50 GMW3420 — 2.0L System 9.0 qt With Automatic Fill, 3.6L System 12.0 qt With Conventional Fill — CARRIED From The Live 2025 Layer)',
oemBrand: 'GM spec', oemPart: 'DEX-COOL 50/50, GMW3420 — 2.0L system 9.0 qt (8.5 L); 3.6L V6 system 12.0 qt (11.4 L) — CARRIED from the live 2025 layer, see companion',
rows: [
{ brand: 'GM spec', part: 'DEX-COOL 50/50, GMW3420 — 2.0L system 9.0 qt (8.5 L); 3.6L V6 system 12.0 qt (11.4 L) — CARRIED from the live 2025 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEX-COOL 50/50, GMW3420 — 2.0L system 9.0 qt (8.5 L); 3.6L V6 system 12.0 qt (11.4 L) — CARRIED from the live 2025 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 primary source read this run prints a coolant spec or capacity. CARRIED CONTEXT (labelled): this catalog\'s live 2025 XT5 layer records from the 2025 Owner\'s Manual — <b>only 50/50 DEX-COOL meeting GMW3420 with clean drinkable water</b>; <b>2.0L system capacity 9.0 qt (8.5 L)</b> and <b>3.6L V6 system capacity 12.0 qt (11.4 L)</b>; <b>drain and fill every 150,000 miles or six years</b>. <b>Fill-procedure split (carried, and it matters):</b> the 2.0L uses its own automatic service fill / air-removal procedure if equipped, and the wrong procedure can overheat the engine; the 3.6L uses the conventional surge-tank fill — never run one engine\'s procedure on the other car. Never mix coolant types. Confirm in the 2026 book before buying. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Cadillac', model: 'XT5', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Cadillac XT5 (GM Approved DOT 4, Replace Every Five Years, Do Not Top Off — CARRIED From The Live 2025 Layer; DOT 3 Was The 2017-2021 Spec Only)',
oemBrand: 'GM spec', oemPart: 'GM approved DOT 4 (each bottle) — CARRIED from the live 2025 layer, see companion; quantity HELD',
rows: [
{ brand: 'GM spec', part: 'GM approved DOT 4 (each bottle) — CARRIED from the live 2025 layer, see companion; quantity HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'GM approved DOT 4 (each bottle) — CARRIED from the live 2025 layer, see companion; quantity HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 primary source read this run prints a brake-fluid grade. CARRIED CONTEXT (labelled): this catalog\'s live 2025 XT5 layer records from the 2025 Owner\'s Manual — <b>GM approved DOT 4, as indicated on the reservoir cap, from a clean sealed container; replace every five years; do not top off</b> — fluid is added or removed only when hydraulic work is done, because a falling level is a wear/leak signal, not a fill item. <b>Fence:</b> the DOT 3 specification in this catalog belongs to the 2017-2021 XT5 years only and does not apply here; the live layer already moved this car to DOT 4 for 2022-2024 and held DOT 4 for 2025. No quantity was printed in the live layer and none is headlined. Confirm in the 2026 book before buying. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Cadillac', model: 'XT5', y0: 2026, y1: 2026,
title: 'Automatic Transmission Fluid — 2026 Cadillac XT5 (9-Speed Automatic Verified For 2026 In Every EPA Configuration — DEXRON-VI CARRIED, Capacity HELD)',
oemBrand: 'GM spec', oemPart: 'DEXRON-VI ATF — fluid CARRIED from the live 2025 layer, see companion; capacity HELD; 9-speed automatic verified for 2026',
rows: [
{ brand: 'GM spec', part: 'DEXRON-VI ATF — fluid CARRIED from the live 2025 layer, see companion; capacity HELD; 9-speed automatic verified for 2026', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'DEXRON-VI ATF — fluid CARRIED from the live 2025 layer, see companion; capacity HELD; 9-speed automatic verified for 2026', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026: every one of the four EPA FuelEconomy.gov 2026 XT5 configurations is listed as <b>Automatic (S9)</b> — the 9-speed automatic is the gearbox on both engines, FWD and AWD, for 2026. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2025 XT5 layer records from the 2025 Owner\'s Manual — <b>automatic transmission fluid: DEXRON-VI</b>, with the severe-service line reading <b>change automatic transmission fluid every 45,000 miles</b> (the same layer discloses the book\'s second wording, fluid and filter changed at the schedule intervals, and holds filter serviceability as needing confirmation in GM service data); no capacity was printed there and none is headlined here. <b>Fence:</b> DEXRON-VI is not the 2017 XT5 ATF-WS fluid, not the 2018-2019 AW-1 fluid, and not a DEXRON HP or ULV fluid — the early-year XT5 fluids never cross into this car. Confirm by VIN before buying. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Cadillac', model: 'XT5', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Cadillac XT5 (Engine Split: 2.0L On Premium Gasoline, 3.6L On Regular Gasoline — EPA Verified For 2026, All Four Configurations)',
oemBrand: 'GM spec', oemPart: '2.0L: Premium Gasoline (EPA 2026 listings) — FWD 24 MPG combined (22 city / 29 hwy), 456 miles; AWD 23 (21 / 27), 506 miles. 3.6L: Regular Gasoline — FWD 21 (19 / 26), 399 miles; AWD 21 (18 / 26), 462 miles. EPA-listed tank 19.0 gal FWD / 22.0 gal AWD; octane rules carried in companion',
rows: [
{ brand: 'GM spec', part: '2.0L: Premium Gasoline (EPA 2026 listings) — FWD 24 MPG combined (22 city / 29 hwy), 456 miles; AWD 23 (21 / 27), 506 miles. 3.6L: Regular Gasoline — FWD 21 (19 / 26), 399 miles; AWD 21 (18 / 26), 462 miles. EPA-listed tank 19.0 gal FWD / 22.0 gal AWD; octane rules carried in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: '2.0L: Premium Gasoline (EPA 2026 listings) — FWD 24 MPG combined (22 city / 29 hwy), 456 miles; AWD 23 (21 / 27), 506 miles. 3.6L: Regular Gasoline — FWD 21 (19 / 26), 399 miles; AWD 21 (18 / 26), 462 miles. EPA-listed tank 19.0 gal FWD / 22.0 gal AWD; octane rules carried in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov 2026 Cadillac XT5 listings (read first-hand this run) govern this headline: <b>2.0L Turbo — Premium Gasoline: FWD 24 MPG combined (22 city / 29 hwy), 456 miles total range; AWD 23 (21 / 27), 506 miles. 3.6L V6 — Regular Gasoline: FWD 21 (19 / 26), 399 miles; AWD 21 (18 / 26), 462 miles.</b> Tank as EPA-listed: <b>19.0 gallons FWD</b> (2.0L detail page, vehicle id 50001) and <b>22.0 gallons AWD</b> (EPA side-by-side of the same four vehicles) — with the EPA\'s own footnote disclosed: <b>MSRP and tank size data on EPA pages are provided by Edmunds.com, Inc.</b>, so the tank figures are EPA-listed, not a GM book figure. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live layer records the GM book tanks as <b>FWD 73.4 L (19.4 gal) / AWD 82.1 L (21.7 gal)</b> — shown alongside, never blended with the EPA-listed figures. <b>Octane conflict disclosed:</b> the EPA 2.0L detail page prints Fuel Type <b>\'Premium Gasoline Required\'</b>, while the carried 2025 book rule for the 2.0L is <b>premium 91 or greater recommended, with 87 usable at reduced performance if premium is unavailable</b> — the EPA label and the book rule are both shown; neither is silently rewritten. For the V6 the carried book rule is <b>regular 87 or greater, never below 87</b> — Cadillac.com quoting the V6 output \'with premium gasoline\' is an output basis, not a V6 fuel requirement. Carried for both engines: <b>no E85 / FlexFuel, nothing over 15% ethanol</b>, TOP TIER detergent gasoline preferred. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Cadillac', model: 'XT5', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Cadillac XT5 (Replace Every 22,500 Miles / 24 Months CARRIED — Filter Number HELD For 2026)',
oemBrand: 'GM spec', oemPart: 'Passenger compartment air filter (each) — number HELD for 2026; interval CARRIED from the live 2025 layer, see companion',
rows: [
{ brand: 'GM spec', part: 'Passenger compartment air filter (each) — number HELD for 2026; interval CARRIED from the live 2025 layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Passenger compartment air filter (each) — number HELD for 2026; interval CARRIED from the live 2025 layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026, with the number HELD: no 2026 primary source read this run addresses a cabin filter. CARRIED CONTEXT (labelled): this catalog\'s live 2025 XT5 layer records from the 2025 Owner\'s Manual schedule — <b>replace the passenger compartment air filter every 22,500 miles or 24 months</b>, sooner with heavy traffic, poor air quality, dust, allergens, reduced airflow, fogging or odours. The 2025 book printed no filter number, and the live layer held it there too. <b>Do-not-carry warning:</b> the <b>ACDelco CF185 (GM 13508023)</b> verified in this catalog for the 2017-2024 XT5 is NOT assumed for 2026 — confirm by VIN in the GM catalog before buying. Match the element removed. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Cadillac', model: 'XT5', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Cadillac XT5 (Number HELD For 2026 — Filter-Life System And Housing Detail CARRIED, Both Engines)',
oemBrand: 'GM spec', oemPart: 'Engine air filter element (each, by engine/VIN) — number HELD for 2026, see companion',
rows: [
{ brand: 'GM spec', part: 'Engine air filter element (each, by engine/VIN) — number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Engine air filter element (each, by engine/VIN) — number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 element number, so none is headlined. This catalog\'s live 2025 XT5 layer HELD this same scope — the 2025 book prints no element number. CARRIED CONTEXT (labelled, not a 2026 headline): the live layer records from the 2025 book — a <b>filter-life system if equipped</b> (service at the next oil change or at earliest convenience per the driver information center, then reset), a passenger-side housing closed by <b>five screws in both the 2.0L and the 3.6L procedures</b>, and never clean the element with water or compressed air. <b>Do-not-carry warning:</b> the same screw count does not prove the elements interchange, and the <b>ACDelco A3212C (GM 23321606)</b> verified in this catalog for the 2017-2024 XT5 is NOT carried into 2026. Match the element removed or confirm by engine/VIN at a GM parts counter. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Cadillac', model: 'XT5', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Cadillac XT5 (Number HELD For 2026 — 2.0L Set Of 4, 3.6L Set Of 6, Order By VIN)',
oemBrand: 'GM spec', oemPart: 'Spark plugs — 2.0L set of 4 / 3.6L V6 set of 6 — number HELD for 2026, see companion',
rows: [
{ brand: 'GM spec', part: 'Spark plugs — 2.0L set of 4 / 3.6L V6 set of 6 — number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Spark plugs — 2.0L set of 4 / 3.6L V6 set of 6 — number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 plug number, so none is headlined — the job quantities are the headline, because a single plug is never the job: <b>set of 4 for the 2.0L, set of 6 for the 3.6L V6</b>. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2025 XT5 layer records from the 2025 book — <b>2.0L: replace every 60,000 miles, gap 0.65-0.75 mm (0.026-0.030 in), preset, re-gapping not recommended; 3.6L: replace every 97,500 miles, gap 0.80-0.90 mm (0.031-0.035 in), preset</b>; inspect wires and/or boots at the change on both engines. The earlier-year numbers are named here only as a do-not-carry warning: <b>ACDelco 41-103-IP (GM 55504354) for the 2020-2024 2.0L and 41-130 (GM 12646780) for the 2017-2024 3.6L</b> are verified in this catalog for those years ONLY and are not asserted for 2026 until a 2026 GM source is read. Buy the genuine plug when the number is confirmed — counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. Order by VIN and match the number on a plug removed from the car. Grey rows are placeholders only.'
},
// Batch 2938: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'engine-assembly', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Engine Assembly (Complete / Long Block) \u2014 2025 Cadillac XT5',
oemBrand: 'GM (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GM source read in this build (2027-01-01 engine/transmission assembly stocking, batches 2937-2941). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This pick takes TWO engines, per this catalog\'s verified 2025 entries: the 2.0L turbo (full-synthetic dexos1 0W-20, 5.3 qt with filter) and the 3.6L V6 (full-synthetic dexos1 5W-30, 6.0 qt with filter) - two different assemblies with different oil specs, capacities and plug gaps/intervals; neither substitutes for the other. Order by the VIN and the engine actually fitted; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 2938: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'transmission-assembly', make: 'Cadillac', model: 'XT5', y0: 2025, y1: 2025,
title: 'Transmission Assembly (Complete) \u2014 2025 Cadillac XT5',
oemBrand: 'GM (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'GM (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary GM source read in this build (2027-01-01 engine/transmission assembly stocking, batches 2937-2941). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this car actually takes, per this catalog\'s verified 2025 entries: an automatic on DEXRON-VI only - NOT the 2017 ATF-WS or 2018-2019 AW-1 XT5 fluids, and not DEXRON-HP or ULV. Severe-service fluid change every 45,000 miles; the speed count and capacity are HELD in this catalog and are not borrowed from other GM models, so the unit is identified by VIN before ordering. FWD and AWD units differ; order by the VIN and drivetrain actually fitted, and TCM programming / adaptation relearn with a capable scan tool after install. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,9569,9570,9571,9572,9573,9574,9575,9576,9577,9578,9579,9580,9581,9582,9583,9584,9585,9586,9587,9588,12648,12649,12650,12651,12652,12653,12654,12655,12656,12657,12658,12659,12660,12661,12662,12663,12664,12665,12666,12667,12668,12669,12670,12671,12672,12673,12674,12675,12676,12677,12678,23475,23476,23477,23478,23479,23480,23481,23482,23483,23484,54753,54754]);
