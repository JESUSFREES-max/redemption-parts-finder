RPF_REGISTER("audi|a3", [
// Batch 136 (Audi A3 8V fluids 2026-12-05 — SCOPED build, NOT a copy of Q5/A5: the A3's coolant spec changed mid-run. Primary evidence read directly: 2015 A3 owner's manual (factory fill G13; only G12++ or G13), 2017 A3 Sedan owner's manual coolant table (G13 TL 774 J + G12++ TL 774 G ONLY — no G12evo), Audi TSB 19-19-98 / 2025303/10 dated 2019-03-13 (G12evo introduced MY19 as initial fill + service coolant; MY2019+ use G12evo concentrate G12E100M2; MY2018 and older use G13 1-gal concentrate G013A81G), 2020 A3 owner's manual 8V2012721BK pp. 311-316 (coolant table lists G12evo TL 774 L first, then G12++ TL 774 G + G13 TL 774 J, all mixable; brake fluid must meet VW 501 14, fallback FMVSS 116 DOT 4 Class 6). So the split is MODEL YEAR 2019: two coolant entries, and the verified G12evo premix listings ride ONLY on the 2019-2020 entry. G13 rows honestly grey — no verified listing hunted this pass, logged in demand-gaps.md. Research: batch136-research-a3-fluids.md.)
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'A3', y0: 2015, y1: 2018,
title: 'Coolant / Antifreeze — G13 Concentrate — 2015–2018 Audi A3 (8V)',
oemBrand: 'Genuine VW/Audi', oemPart: 'G013A81G',
rows: [
{ brand: 'Genuine VW/Audi', part: 'G013A81G (G13 Concentrate, 1 gal)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'G013A81G (G13 Concentrate, 1 gal)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'These early 8V cars left the factory on <b>G13 — specification TL 774 J</b>: the 2015 A3 owner\'s manual says the system was factory-filled with G13 and to use only G12++ or G13, and the 2017 A3 Sedan manual\'s coolant table lists only <b>G13 TL 774 J</b> and <b>G12++ TL 774 G</b> — G12evo is NOT in the early manuals. Audi\'s own coolant bulletin (TSB 19-19-98) confirms it: model year 2018 and older use G13, and the genuine G13 service jug is this <b>1-gallon concentrate, G013A81G</b> — mix it with distilled water (the manuals\' ratio table: 40–45% additive in warm regions, 50–55% in cold regions). The two approved additives may be mixed with each other. ⚠️ NEVER orange Dex-Cool and never green universal coolant — the wrong chemistry gels when mixed and attacks this engine\'s seals. (2019–2020 A3s take G12evo instead — see that entry.)'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'A3', y0: 2019, y1: 2020,
title: 'Coolant / Antifreeze — G12evo Premix — 2019–2020 Audi A3 (8V)',
oemBrand: 'Genuine VW/Audi', oemPart: 'G12E0501GRTU',
rows: [
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU (50/50 Premixed, 1 gal)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0GZ4XNX32?tag=redemptionm06-20' },
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/406192844454?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Audi changed this car\'s coolant mid-run: <b>G12evo — specification TL 774 L</b> became the factory fill from <b>model year 2019</b> (Audi TSB 19-19-98: "G12evo was introduced in MY19 as initial fill and service coolant"), and the 2020 A3 owner\'s manual\'s coolant table lists <b>G12evo TL 774 L first</b>, ahead of G12++ TL 774 G and G13 TL 774 J, noting the approved additives may be mixed with each other. This jug is the genuine G12evo coolant, <b>50/50 premixed</b>: pour it in straight, no water to add. Mix ratio from the manual for concentrate: 40–45% additive in warm regions, 50–55% in cold regions. ⚠️ NEVER orange Dex-Cool and never green universal coolant — the wrong chemistry gels when mixed and attacks this engine\'s seals. (2015–2018 A3s were factory-filled with G13 — see that entry.)'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'A3', y0: 2015, y1: 2020,
title: 'Brake Fluid (DOT 4 LV) — 2015–2020 Audi A3 (8V)',
oemBrand: 'Genuine VW/Audi', oemPart: 'B 000750M3',
rows: [
{ brand: 'Pentosin', part: 'DOT 4 LV', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Pentosin', part: 'DOT 4 LV', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'B 000750M3', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec from the A3\'s own owner\'s manual (2020 manual read directly): the brake fluid <b>must meet VW 501 14</b> — DOT 4 Low-Viscosity (ISO 4925 Class 6); if that fluid is not available the manual allows another high-grade fluid meeting FMVSS 116 DOT 4, Class 6. Plain non-LV DOT 4 does NOT meet it; the LV fluid matters for the ABS/ESP pump, especially in the cold. Genuine 1-litre bottle: <b>B 000750M3</b>; Pentosin\'s DOT 4 LV is published against the same OE number. Audi\'s schedule: replace every <b>2 years</b> regardless of mileage.'
},
{
partId: 'oil-filter', make: 'Audi', model: 'A3', y0: 2015, y1: 2020,
title: 'Oil Filter — 2015–2020 Audi A3 (1.8T + 2.0T)',
oemBrand: 'Genuine VW/Audi', oemPart: '06L115562B',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 6013 z', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07P9DZS9K?tag=redemptionm06-20' },
{ brand: 'MANN-FILTER', part: 'HU 6013 z', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '06L115562B', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07Q635G7Q?tag=redemptionm06-20' },
{ brand: 'Genuine VW/Audi', part: '06L115562B', price: '—', where: 'eBay', nolisting: true },
{ brand: 'WIX', part: 'WL10024', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 835D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine Volkswagen Audi', part: '06L115562B', price: 'See today\'s price', where: 'ECS Tuning',
url: 'https://enthusiastautoholdingseah.onepath.io/4a4q6Z' }
],
companion: 'CARTRIDGE element (not a spin-on) — Audi of America\'s own 2015 A3/S3 service chart names <b>06L115562</b> for BOTH the 1.8T (CNSB) and the 2.0T (CNTC) A3 — the current suffix is <b>06L115562B</b> — so the 1.8T and 2.0T take the SAME filter; there is no engine split on this part. Maker-verified crosses: <b>MANN HU 6013 z</b> (MANN\'s own A3 lines name the 1.8 CJSA/CJSB cars and the 2.0 family), <b>WIX WL10024</b>, <b>MAHLE OX 835D</b>. Oil: the 2015 chart spec is VW 502 00 synthetic (5W-40 / 5W-30 / 0W-40), 5.2 qt (1.8T) / 5.8 qt (2.0T); later cars chart VW 508 00 0W-20 at 6.0 qt — match the spec on your underhood label. <b>Traps:</b> the spin-on MANN W 712/95 / VW 04E115561H is the 1.4T filter and does NOT fit, and the B8 A4 spin-on 06J115403Q does NOT fit the 8V A3.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'A3', y0: 2015, y1: 2020,
title: 'Engine Air Filter — 2015–2020 Audi A3 (1.8T + 2.0T)',
oemBrand: 'Genuine VW/Audi', oemPart: '5Q0129620B',
rows: [
{ brand: 'K&N', part: '33-3005', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'K&N', part: '33-3005', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 30 005', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '5Q0129620B', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '5Q0129620B', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LX 3502', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CA11499', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Mahle', part: '5Q0129620B', price: 'See today\'s price', where: 'ECS Tuning',
url: 'https://enthusiastautoholdingseah.onepath.io/KBQWox' }
],
companion: 'Panel element — Audi of America\'s 2015 A3/S3 service chart names <b>5Q0129620B</b> for both the 1.8T and the 2.0T A3 (the same element family also runs as 5Q0129620D). Maker-verified crosses: <b>MANN C 30 005</b> (MANN\'s own A3 1.8 line), <b>MAHLE LX 3502</b> (MAHLE compatibility names the A3 8V 1.8 quattro and the 2.0 190 cars), <b>FRAM CA11499</b>. <b>Better-material first:</b> the washable, reusable <b>K&N 33-3005</b> panel (listed for the A3 in Pelican\'s A3 catalog) leads for owners who would rather clean than replace. <b>Traps:</b> 5Q0129620C with MANN C 30 004 is the TDI DIESEL variant — same airbox family, wrong element for the US gasoline car; the WIX number for this element is HELD (WA9759 vs WA10268 conflict in maker/kit data — neither is published until WIX settles it).'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'A3', y0: 2015, y1: 2020,
title: 'Cabin Air Filter — 2015–2020 Audi A3 (1.8T + 2.0T)',
oemBrand: 'Genuine VW/Audi', oemPart: '5Q0819644A',
rows: [
{ brand: 'Genuine VW/Audi', part: '5Q0819644A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '5Q0819644A', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CU 26 009', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LA 888', price: '—', where: 'eBay', nolisting: true },
{ brand: 'WIX', part: 'WP10159', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CF11643', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which cabin filter does your A3 take?',
helpText: 'Audi of America\'s own A3 service chart lists TWO pollen-filter numbers for this car by equipment (PR) code — the standard dust &amp; pollen element 5Q0819644A and the upgraded 5Q0819653 element. They are the same size and slot — the upgraded one is simply the better filter. If you don\'t know which your car came with, either fits; pick the upgraded one unless you specifically want the plain filter.',
options: [
{ label: 'Dust & pollen (Basic)', useEntry: true },
{ label: 'Upgraded element (Comfort)', oemBrand: 'Genuine VW/Audi', oemPart: '5Q0819653',
rows: [
{ brand: 'Genuine VW/Audi', part: '5Q0819653', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 26 009', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'FP 26 009', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'LAK 888', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CFA11643', price: '—', where: 'eBay', nolisting: true }
],
note: 'The upgraded version — maker-verified crosses <b>MANN CUK 26 009</b> (charcoal; FP 26 009 is MANN\'s premium anti-allergen version of the same element), <b>MAHLE LAK 888</b> and <b>FRAM CFA11643</b>, all verified for the A3 8V in MANN/maker data (MANN\'s FreciousPlus overview names the A3 (8VA/8VS/8V7) for CUK 26 009 / FP 26 009).' }
]
},
companion: 'Behind/below the glove compartment. Audi\'s A3 chart splits this filter by equipment code — answer the question above, or take the standard element. Maker-verified basic crosses: <b>MANN CU 26 009</b> (MANN\'s own A3 lines, including the 2.0 TFSI CNTC cars), <b>MAHLE LA 888</b>, <b>WIX WP10159</b>, <b>FRAM CF11643</b>. <b>Trap:</b> the previous-generation A3 (8P) cabin family (MANN CU 2939) does NOT fit the 8V.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'A3', y0: 2015, y1: 2018,
title: 'Spark Plugs — 2015–2018 Audi A3 (1.8T + 2.0T)',
oemBrand: 'NGK', oemPart: 'PLFER7A8EG (94833)',
rows: [
{ brand: 'NGK', part: 'PLFER7A8EG (94833)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'PLFER7A8EG (94833)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '06K905601D', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of 4 — the verified plug for the 2015–2018 A3 is the NGK <b>PLFER7A8EG</b> (stock <b>94833</b>): NGK fitment data names the A3 1.8L (2015–2016), the A3 Quattro 2.0L (2015–2018) and the A3 2.0L (2017–2018) for this plug, and maker compatibility data names the A3 8V 1.8 TFSI and the 2.0 TFSI 190 cars. The Audi box number is <b>06K905601B</b>, superseded by <b>06K905601D</b> (confirm by VIN). Factory gap 0.032 in (0.8 mm), preset — do not re-gap; Audi\'s schedule replaces A3 plugs at 40,000 miles / 6 years. <b>Scope note:</b> 2019–2020 A3 plugs are NOT published yet — no primary A3-by-name source pinned the late cars\' plug this pass, so they are held rather than guessed. <b>Traps:</b> the Gen-2 B8 plug PFR7S8EG / 06H905601A does NOT fit, and the 1.4T\'s smaller M12-thread plugs do NOT fit these engines.'
},
// Batch 657 entries — Audi A3 US depth: 23 entries, all NEW (existing 7 untouched: coolant 2015-18 + 2019-20, brake fluid 2015-20, oil/air/cabin filters 2015-20, plugs 2015-18; no engine field existed). LABELS INTRODUCED: '1.8L TFSI', '2.0L TFSI', '2.0L TFSI B-cycle (40 TFSI)' — merger consider ENGINE_LINEUPS A3; 2022 40 TFSI entries deliberately unscoped (schedule does not call it B-cycle). S3/RS3/TDI/e-tron out of scope.
// VERIFIED PRIMARY: Audi of America 2015 A3/S3 Executive Service + fluid capacity charts (6-15-2015, via NHTSA 10120921); AoA MY2019 schedule+oil chart (rev 4/23/2019, NHTSA MC-10159382-0001), MY2020 (9/20/2019, MC-10165521-0001), MY2022 (4-21-2021, MC-10190993-0001, NO oil chart in copy); 2020 owner manual 8V2012721BK and 2022 manual 8Y0012721BA sections cited. Scopes = years read only. TRAPS: 2019 45 TFSI VW 504 vs 2020 508 (S3 stays 504); 1.8L 4.9L=5.2qt summary-site swap; S tronic 80k A3 vs 40k RS3/longitudinal; AWD clutch 3yr time-based; bevel box G052145S2 separate chamber; TPMS indirect+direct in one manual; 120 Nm not Q3 140; 92H vs 92Y pressures; fuel sticker governs (93 is example); R134a 2015 only.
// HELD: DSG/Haldex fluid numbers+late capacities, 2022 oil/coolant/AC capacities and all 8Y part numbers (filters/plugs/wipers/belt), 2016-18 + 2021/2023+ extensions, battery specs/groups, fob cell type, TPMS sensor, bulbs/assemblies, spare size, tank capacities, brakes/coils/thermostat, cabriolet tire table. No verified metal-over-plastic option this pass. Grey nolisting Amazon+eBay, price —, no urls.

{
partId: 'engine-oil', make: 'Audi', model: 'A3', engine: '1.8L TFSI', y0: 2015, y1: 2015,
title: 'Engine Oil — 2015 Audi A3 1.8L TFSI CNSB (VW 502 00, 4.9 L / 5.2 qt)',
oemBrand: 'Audi spec', oemPart: 'VW 502 00 synthetic, SAE 5W-40, 5W-30 or 0W-40 — 4.9 L (5.2 qt) with filter',
rows: [
{ brand: 'Audi spec', part: 'VW 502 00 synthetic', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'VW 502 00 synthetic', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Audi of America 2015 A3/S3 Executive Service chart (6-15-2015) and its fluid capacity chart agree: 1.8L 170 hp CNSB, <b>VW 502 00 synthetic (5W-40, 5W-30 or 0W-40), 4.9 L (5.2 qt)</b>. <b>Conflict disclosed:</b> manual-summary sites print 5.2 L for this engine — litres and quarts appear swapped there; Audi of America prints 4.9 L = 5.2 qt, and the dipstick governs the final level. Not the later VW 508 00 0W-20 cars. Grey rows.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'A3', engine: '2.0L TFSI', y0: 2015, y1: 2015,
title: 'Engine Oil — 2015 Audi A3 quattro 2.0L TFSI CNTC (VW 502 00, 5.5 L / 5.8 qt)',
oemBrand: 'Audi spec', oemPart: 'VW 502 00 synthetic, SAE 5W-40, 5W-30 or 0W-40 — 5.5 L (5.8 qt) with filter',
rows: [
{ brand: 'Audi spec', part: 'VW 502 00 synthetic', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'VW 502 00 synthetic', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Audi of America 2015 Executive Service + fluid capacity charts: 2.0 TFSI 220 hp CNTC quattro, <b>VW 502 00, 5.5 L (5.8 qt)</b> — more than the 1.8L 4.9 L in the same chart, so engine matters. <b>Traps:</b> the 2.0 TDI CRUA row beside it is VW 507 00 diesel oil, and 2019-2020 2.0L cars moved to 504/508 at 5.7 L; never carry those specs backward. Quantities approximate, dipstick governs. Grey rows.'
},
{
partId: 'oil-drain-plug', make: 'Audi', model: 'A3', y0: 2015, y1: 2015,
title: 'Oil Drain Plug + Gasket — 2015 Audi A3 Gasoline (06L103801)',
oemBrand: 'Genuine VW/Audi', oemPart: '06L103801 drain plug + gasket',
rows: [
{ brand: 'Genuine VW/Audi', part: '06L103801', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '06L103801', price: '—', where: 'eBay', nolisting: true },
],
companion: '2015 Executive Service chart lists <b>06L103801</b> for the 1.8L CNSB and 2.0L CNTC (and S3 CYFB), quantity one, alongside cartridge filter 06L115562. <b>Trap:</b> the TDI row uses N 90813202 — a diesel drain plug is not the gasoline part. This EA888 plug is a service item in Audi of America chart, not an optional reuse. No verified metal-over-plastic upgrade pinned primary this pass. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Audi', model: 'A3', y0: 2015, y1: 2015,
title: 'S tronic Fluid — 2015 Audi A3 6-Speed 0D9 (New Fill 6.9 L; Fluid No. Held)',
oemBrand: 'Audi spec', oemPart: '6-speed S tronic (0D9) — new fill 6.9 L (7.3 qt); fluid part number HELD',
rows: [
{ brand: 'Audi spec', part: 'S tronic fluid (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'S tronic fluid (number held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Audi of America 2015 A3 fluid capacity chart (updated Jul 31, 2014): <b>6-speed S tronic 0D9, new fill 6.9 L (7.3 qt)</b>, with a smaller change quantity printed in the chart. <b>Honest limit:</b> the fluid part number was not legible/verifiable in the primary copy read, so no G 052 number is guessed here. New fill is a dry/overhaul figure, not what drains out at service — level is temperature-set per repair manual. Never conventional ATF. Grey rows.'
},
{
partId: 'front-differential-fluid', make: 'Audi', model: 'A3', y0: 2015, y1: 2015,
title: 'Bevel Box Oil — 2015 Audi A3 quattro (G 052 145 S2, 0.9 L)',
oemBrand: 'Genuine VW/Audi', oemPart: 'G 052 145 S2 — bevel box new fill 0.9 L (1.0 qt)',
rows: [
{ brand: 'Genuine VW/Audi', part: 'G 052 145 S2', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'G 052 145 S2', price: '—', where: 'eBay', nolisting: true },
],
companion: '2015 fluid capacity chart, final-drive column: <b>bevel box new fill 0.9 L (1.0 qt), oil PN G 052 145 S2</b>. <b>Critical trap:</b> this hypoid bevel-box oil is a separate chamber from the S tronic clutch/gearbox fluid beside it in the chart, and from the rear AWD clutch — three fluids, three fills on a quattro car. Rear final drive and Haldex numbers HELD. Grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Audi', model: 'A3', y0: 2015, y1: 2015,
title: 'A/C Refrigerant — 2015 Audi A3 (R134a Only, 500 +/- 15 g)',
oemBrand: 'Audi spec', oemPart: 'R134a — 500 +/- 15 g (17.5 +/- 0.5 oz)',
rows: [
{ brand: 'Audi spec', part: 'R134a (500 g charge)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'R134a (500 g charge)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Audi of America 2015 fluid capacity chart: <b>use only R134a, refrigerant capacity 500 +/- 15 g (17.5 +/- 0.5 oz)</b>; brake system approx 1.0 L and washer 3.1 L are printed in the same chart. <b>Trap:</b> do not carry R134a into later A3s unread — refrigerant type changed across the industry in this era, and 2019-2022 type/charge are HELD here until a primary chart is read; the underhood label governs. Compressor oil HELD. Grey rows.'
},
{
partId: 'wiper-blades-front', make: 'Audi', model: 'A3', y0: 2015, y1: 2015,
title: 'Front Wiper Blade Set — 2015 Audi A3 (8V1998002A, Left + Right)',
oemBrand: 'Genuine VW/Audi', oemPart: '8V1998002A wiper blade set (left + right)',
rows: [
{ brand: 'Genuine VW/Audi', part: '8V1998002A', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '8V1998002A', price: '—', where: 'eBay', nolisting: true },
],
companion: '2015 Executive Service chart, miscellaneous: <b>wiper blade set (left+right) 8V1998002A, quantity one set</b>. Sold as a matched pair in Audi of America service data — lengths were not printed in the chart and are HELD rather than copied from retailers. Scoped 2015, the year read; confirm supersession by VIN for later 8V cars. No rear wiper on the US sedan. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Audi', model: 'A3', y0: 2015, y1: 2015,
title: '12V Battery — 2015 Audi A3 (Three Audi Numbers by Equipment; Specs Held)',
oemBrand: 'Genuine VW/Audi', oemPart: '000915105CCDSP / 000915105DEDSP / 000915105DGDSP — by equipment, confirm by VIN',
rows: [
{ brand: 'Genuine VW/Audi', part: '12V battery (by VIN)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '12V battery (by VIN)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2015 Executive Service chart lists <b>three batteries — 000915105CCDSP, 000915105DEDSP, 000915105DGDSP</b> — without printing which equipment each serves in the copy read. That is the trap: there is no single 2015 A3 battery, and group size, Ah, CCA and AGM/EFB chemistry are HELD rather than taken from retailer fitment. Match the label in the car and confirm by VIN; battery adaptation may be required per repair information. Grey rows.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'A3', engine: '2.0L TFSI', y0: 2019, y1: 2019,
title: 'Engine Oil — 2019 Audi A3 45 TFSI 2.0L (VW 504 00, 5.7 L / 6.0 qt)',
oemBrand: 'Audi spec', oemPart: 'VW 504 00 — 5.7 L (6.0 qt) with filter',
rows: [
{ brand: 'Audi spec', part: 'VW 504 00', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'VW 504 00', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Audi of America MY2019 maintenance schedule (revised 4/23/2019), oil capacity chart: <b>A3 2.0L TFSI 5.7 L (6.0 qt), spec 504</b>; its oil-type page names Castrol EDGE Professional 5W30 LL03 for 504 00/507 00. <b>Year trap:</b> the 2019 B-cycle car beside it is already 508, and for 2020 Audi lists this 45 TFSI as 508 too — 2019 45 TFSI is the 504 outlier, so buy to your year and underhood sticker. Grey rows.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'A3', engine: '2.0L TFSI B-cycle (40 TFSI)', y0: 2019, y1: 2020,
title: 'Engine Oil — 2019–2020 Audi A3 40 TFSI B-Cycle (VW 508 00 0W-20, 5.7 L)',
oemBrand: 'Audi spec', oemPart: 'VW 508 00 0W-20 — 5.7 L (6.0 qt) with filter',
rows: [
{ brand: 'Audi spec', part: 'VW 508 00 0W-20', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'VW 508 00 0W-20', price: '—', where: 'eBay', nolisting: true },
],
companion: 'MY2019 and MY2020 Audi of America oil capacity charts agree: <b>A3 B-cycle / A3 40 TFSI B-cycle 2.0L, 5.7 L (6.0 qt), spec 508</b>; oil-type pages name 508 00/509 00 as Castrol EDGE Professional 0W20 Long Life IV. <b>Trap:</b> 508 00 is not a generic 0W-20 and not interchangeable with the 2019 45 TFSI 504 fill. All quantities approximate per Audi; dipstick and underhood sticker govern. Grey rows.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'A3', engine: '2.0L TFSI', y0: 2020, y1: 2020,
title: 'Engine Oil — 2020 Audi A3 45 TFSI 2.0L (VW 508 00, 5.7 L — Changed From 2019)',
oemBrand: 'Audi spec', oemPart: 'VW 508 00 0W-20 — 5.7 L (6.0 qt) with filter',
rows: [
{ brand: 'Audi spec', part: 'VW 508 00 0W-20', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'VW 508 00 0W-20', price: '—', where: 'eBay', nolisting: true },
],
companion: 'MY2020 Audi of America schedule (9/20/2019), oil chart: <b>A3 45 TFSI 2.0L 5.7 L (6.0 qt), 508</b>, same as the 40 B-cycle. <b>Conflict/change disclosed:</b> MY2019 chart printed 504 for the non-B-cycle A3 — Audi changed the published spec by model year, and the S3 stays 504 in both charts. 2020 owner manual 8V2012721BK p.307 points to the engine-compartment oil sticker; emergency top-up max 0.5 qt ACEA C3/API SN once. Grey rows.'
},
{
partId: 'fuel', make: 'Audi', model: 'A3', y0: 2020, y1: 2020,
title: 'Fuel — 2020 Audi A3 (Filler-Door Sticker Governs; E15 Max)',
oemBrand: 'Audi spec', oemPart: 'Unleaded per filler-door sticker — 87 AKI minimum heading and 91 AKI premium heading both printed; max 15% ethanol',
rows: [
{ brand: 'Audi spec', part: 'Unleaded (by sticker)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Unleaded (by sticker)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2020 manual 8V2012721BK, Fuel p.298: correct grade is <b>on the inside of the fuel filler door</b>. Audi prints both example headings — 87 AKI regular (91 AKI premium recommended for rated power) and 91 AKI premium (87 usable with slight power loss) — so this catalog does NOT assign one octane to every 2020 A3 unread. Limits are firm: <b>no more than 15% ethanol, 3% methanol or 15% MTBE</b>, unleaded only, TOP TIER recommended. Tank capacity HELD (technical-data page not directly read). Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Audi', model: 'A3', y0: 2019, y1: 2020,
title: 'S tronic Fluid — 2019–2020 Audi A3 40/45 TFSI (Every 80,000 mi; No. Held)',
oemBrand: 'Audi spec', oemPart: 'S tronic fluid change every 80,000 miles — fluid number and capacity HELD',
rows: [
{ brand: 'Audi spec', part: 'S tronic fluid (number held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'S tronic fluid (number held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'MY2019 and MY2020 Audi of America additional-maintenance tables: <b>S tronic transmission — change fluid, every 80,000 miles, A3 40 TFSI and A3 45 TFSI</b> (with S3/TT). <b>Traps:</b> RS 3 and longitudinal A4/A5/Q5 S tronic cars in the same table are 40,000-mile cars — do not borrow their interval or fluid; and Audi wording here is fluid, with no filter item printed for the A3, so no filter number is invented. Spark plugs on these A3s are 80,000 mi/6 years in the same tables. Grey rows.'
},
{
partId: 'differential-fluid', make: 'Audi', model: 'A3', y0: 2019, y1: 2020,
title: 'AWD Clutch Fluid — 2019–2020 Audi A3 45 TFSI quattro (Every 3 Years)',
oemBrand: 'Audi spec', oemPart: 'AWD clutch fluid — every 3 years regardless of mileage; part number/capacity HELD',
rows: [
{ brand: 'Audi spec', part: 'AWD clutch fluid (held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'AWD clutch fluid (held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'MY2019/MY2020 Audi of America schedules: <b>AWD clutch — change fluid (if equipped), every 3 years regardless of mileage, A3 45 TFSI</b> (with S3, RS 3, Q3, TT). Time-based, not mileage-based — a low-mile quattro still comes due. <b>Trap:</b> AWD clutch (Haldex-type) fluid is not S tronic fluid and not bevel-box hypoid oil; Audi schedule prints no part number or quantity, so both are HELD. Front-drive 40 TFSI has no AWD clutch. Grey rows.'
},
{
partId: 'tpms-sensor', make: 'Audi', model: 'A3', y0: 2020, y1: 2020,
title: 'TPMS — 2020 Audi A3 (Two Systems in One Manual: ABS Indicator vs Wheel Sensors)',
oemBrand: 'Audi spec', oemPart: 'Equipment-dependent — indirect ABS indicator OR direct wheel sensors; sensor number HELD',
rows: [
{ brand: 'Audi spec', part: 'TPMS (identify system)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'TPMS (identify system)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2020 manual 8V2012721BK contains BOTH: pp.337-338 <b>Tire Pressure Monitoring System indicator</b> using ABS sensors comparing tread circumference/vibration (no wheel sensors to buy), and pp.339-341 a <b>direct system</b> with radio-frequency wheel sensors showing pressures and temperatures. Identify by the display: live psi/temperature readout means direct. Either way pressures must be re-stored after every pressure change or tire replacement, and the system only monitors what you stored. Sensor/valve numbers HELD. Grey rows.'
},
{
partId: 'lug-nuts', make: 'Audi', model: 'A3', y0: 2020, y1: 2020,
title: 'Wheel Bolts — 2020 Audi A3 (120 Nm / 90 ft-lb, Steel and Alloy)',
oemBrand: 'Audi spec', oemPart: 'Wheel bolt tightening torque 120 Nm (90 ft lbs) — bolt part number HELD',
rows: [
{ brand: 'Audi spec', part: 'Wheel bolts (120 Nm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Wheel bolts (120 Nm)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2020 manual, Replacing wheels p.356: <b>with steel and alloy wheel rims, wheel bolts are correctly tightened at 90 ft lbs (120 Nm)</b>, tightened crosswise, torque checked with a torque wrench as soon as possible after a wheel change. Corroded or hard-turning bolts are replaced before torque is checked. <b>Trap:</b> the Q3 manual of the same era specifies 140 Nm — SUV torque does not transfer to the A3. Bolt size/seat/number HELD. Grey rows.'
},
{
partId: 'tire', make: 'Audi', model: 'A3', y0: 2020, y1: 2020,
title: 'Tires and Pressures — 2020 Audi A3 Sedan 2.0L (17/18/19-in Table)',
oemBrand: 'Audi spec', oemPart: '225/45 R17 91H, 225/40 R18 92H or 92Y, 235/35 R19 91Y — pressures by exact designation',
rows: [
{ brand: 'Audi spec', part: 'Tires (by designation)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Tires (by designation)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2020 manual p.331 cold-pressure table, A3 sedan 2.0L: <b>225/45 R17 91H 33/30 psi normal, 41/41 max; 225/40 R18 92H 36/33, 41/41; 225/40 R18 92Y 35/32, 36/36; 235/35 R19 91Y 33/30, 38/41</b> (front/rear). <b>Trap:</b> same 18-inch size in 92H vs 92Y takes different pressures — match the full designation and the B-pillar label (p.330), not just size. S3/RS 3 rows differ again; Cabriolet table not read, HELD. Grey rows.'
},
{
partId: 'spare-tire', make: 'Audi', model: 'A3', y0: 2020, y1: 2020,
title: 'Compact Spare Tire — 2020 Audi A3 (50 mph Max, No Snow Chains)',
oemBrand: 'Audi spec', oemPart: 'Space-saving compact spare, if equipped — size and pressure on B-pillar label',
rows: [
{ brand: 'Audi spec', part: 'Compact spare (by label)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Compact spare (by label)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2020 manual pp.357-358: compact spare is <b>short-term only, designed specifically for this vehicle type — do not substitute another vehicle spare; never more than one compact spare; snow chains not permitted; do not drive faster than 50 mph (80 km/h)</b>. Pressure is on the p.330 label, checked immediately after installation. Equipment trap: some cars carry a tire mobility kit instead (pp.349-351, sealant only for punctures up to 4 mm, 50 mph max) — look under the cargo floor before ordering. Size HELD. Grey rows.'
},
{
partId: 'fuses-relays', make: 'Audi', model: 'A3', y0: 2020, y1: 2020,
title: 'Fuses — 2020 Audi A3 (Steering-Column + Engine-Compartment Panels)',
oemBrand: 'Audi spec', oemPart: 'Blade fuses by assignment table — same amp rating only',
rows: [
{ brand: 'Audi spec', part: 'Blade fuses (by table)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Blade fuses (by table)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2020 manual Fuses and bulbs pp.360-364: fuses sit <b>behind a cover in the steering column area and under a cover on the left side of the engine compartment</b>, removed with the plastic clamp; color code includes purple 3, light brown 5, red 10, blue 15, yellow 20, white/transparent 25, green 30, orange 40 amps. Interior assignments read include F17 instrument cluster, F30 diagnostic connector, F36/F37 LED headlights, F40 sockets. <b>Warning:</b> never repair a fuse or fit a higher rating. Full assignment by equipment — use your manual table. Grey rows.'
},
{
partId: 'headlight-bulb', make: 'Audi', model: 'A3', y0: 2020, y1: 2020,
title: 'Headlight Bulbs — 2020 Audi A3 (Xenon vs LED: No Generic Bulb)',
oemBrand: 'Audi spec', oemPart: 'Equipment-dependent — Xenon gas discharge or LED assembly; bulb numbers HELD',
rows: [
{ brand: 'Audi spec', part: 'Headlamp (by equipment)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Headlamp (by equipment)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2020 manual p.363-365, Fuses and bulbs: <b>Xenon headlights are identified by the high-voltage sticker and bulbs are a qualified-technician job; LED headlights require no maintenance</b> — contact an authorized dealer if replacement is needed. Interior fuses F36/F37 are LED/Matrix LED headlights where equipped. <b>Trap:</b> a halogen bulb number matched by year alone is a catalog error for these cars; identify the lamp first. All bulb/assembly numbers HELD. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Audi', model: 'A3', y0: 2020, y1: 2020,
title: 'Key Fob Battery — 2020 Audi A3 (Type Held: Manual Prints No Cell Number)',
oemBrand: 'Audi spec', oemPart: 'Remote control key battery — same specifications as original; cell type HELD',
rows: [
{ brand: 'Audi spec', part: 'Fob battery (read old cell)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Fob battery (read old cell)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2020 manual, LED and batteries in the remote control key: pry the cover off with a coin, <b>insert the new battery with + facing up</b>, press cover until it clicks; a drained battery brings a Please change key battery message. <b>Honest limit:</b> Audi prints only that replacements must meet the original specifications — no CR number — so no cell type is copied from secondary guides here. Read the number on the old cell. Grey rows.'
},
{
partId: 'drive-belt', make: 'Audi', model: 'A3', y0: 2022, y1: 2022,
title: 'Starter/Generator Ribbed V-Belt + Tensioner — 2022 Audi A3 40 TFSI (60,000 mi)',
oemBrand: 'Audi spec', oemPart: 'Ribbed V-belt starter/generator drive including tensioner — replace every 60,000 miles; numbers HELD',
rows: [
{ brand: 'Audi spec', part: 'V-belt + tensioner (held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'V-belt + tensioner (held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Audi of America MY2022 schedule (4-21-2021): <b>ribbed V-belt starter/generator drive (including tensioner) — replace every 60,000 miles, A3 40 TFSI</b> listed by name. This is the mild-hybrid belt starter-generator drive, a scheduled belt AND tensioner together — not a lifetime accessory belt and not the timing drive (chain, no belt interval in the schedule). Same schedule: S tronic fluid 80,000 mi, AWD clutch 3 years, plugs 80,000 mi/6 years, air filter 60,000 mi. Part numbers HELD. Grey rows.'
},
// Batch 1019: Audi A3 2026 first layer — built 2026-12-14.
{
partId: 'engine-oil', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Audi A3 40 TFSI quattro (2026 Grade and Capacity HELD — Sticker Governs)',
oemBrand: 'Audi spec', oemPart: 'Engine oil — 2026 VW standard and capacity HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Engine oil — 2026 VW standard and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine oil — 2026 VW standard and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly for 2026:</b> no Audi primary source read this run prints the 2026 oil standard, viscosity or capacity for this car, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live earlier A3 layer charts the 2019-2020 A3 40/45 TFSI at <b>VW 508 00, 5.7 L (6.0 qt)</b> from Audi of America\'s MY2020 schedule — confirm the standard on the engine-compartment sticker of the actual 2026 car before buying. <b>Traps:</b> the S3 is a separate model and its VW 504 figure never transfers; A4/A5 oil figures are a different car. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Audi A3 (2026 Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Oil filter (each, by VIN) — 2026 number HELD',
rows: [
{ brand: 'Audi spec', part: 'Oil filter (each, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Oil filter (each, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints a 2026 oil filter number, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2015-2020 A3 layer verifies cartridge <b>06L115562B</b> for the 8V car — the 2026 car is the later 8Y generation, so confirm by VIN and match the element removed before ordering. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Audi A3 (2026 Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Engine air filter (each, by VIN) — 2026 number HELD',
rows: [
{ brand: 'Audi spec', part: 'Engine air filter (each, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine air filter (each, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 element number, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2015-2020 A3 layer verifies panel element <b>5Q0129620B</b> for the 8V car — do not assume it fits the 8Y car; confirm by VIN or match the element removed. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Audi A3 (2026 Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Cabin air filter (each, by VIN) — 2026 number HELD',
rows: [
{ brand: 'Audi spec', part: 'Cabin air filter (each, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Cabin air filter (each, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 cabin element number, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2015-2020 A3 layer verifies <b>5Q0819644A</b> (upgraded 5Q0819653) for the 8V car — confirm by VIN or match the filter removed, including plain vs activated-carbon type. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Audi A3 (Set of 4; 2026 Number and Gap HELD)',
oemBrand: 'Audi spec', oemPart: 'Spark plugs, set of 4 — 2026 number and gap HELD',
rows: [
{ brand: 'Audi spec', part: 'Spark plugs, set of 4 — 2026 number and gap HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Spark plugs, set of 4 — 2026 number and gap HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run names a plug, gap or interval for the 2026 car, so none is headlined. This catalog held even the 2019-2020 A3 plugs for lack of an A3-by-name primary source — that hold continues. CARRIED CONTEXT (labelled, not 2026 verification): the live 2015-2018 A3 layer verifies NGK PLFER7A8EG for the 8V cars only. Job quantity <b>set of 4</b>, never a single headline. Order by VIN and match a plug removed. Counterfeit iridium plugs are judged on seller and listing evidence, never price alone. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Coolant — 2026 Audi A3 (2026 Additive and Capacity HELD)',
oemBrand: 'Audi spec', oemPart: 'Coolant — 2026 additive standard and capacity HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Coolant — 2026 additive standard and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Coolant — 2026 additive standard and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 coolant additive standard or system capacity, so neither is headlined. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2019-2020 A3 layer verifies <b>G12evo (TL 774 L)</b>, genuine premix G12E0501GRTU, for the 8V car from Audi TSB 19-19-98 and the 2020 manual — do not stretch that verification to 2026; top up only with the additive named for the actual car. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Audi A3 (2026 Standard and Bottle Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Brake fluid — 2026 standard and number HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Brake fluid — 2026 standard and number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Brake fluid — 2026 standard and number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 brake fluid standard or a bottle number, so neither is headlined. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2015-2020 A3 layer verifies <b>VW 501 14 (DOT 4 LV), genuine bottle B 000750M3, replaced every 2 years</b> for the 8V car — confirm the standard for the actual 2026 car by VIN and use only sealed fluid. Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Audi A3 (7-Speed S tronic Dual-Clutch Verified For 2026; Fluid Number HELD)',
oemBrand: 'Audi spec', oemPart: '7-speed S tronic dual-clutch — fluid number and capacity HELD, confirm by VIN',
rows: [
{ brand: 'Audi spec', part: '7-speed S tronic dual-clutch — fluid number and capacity HELD, confirm by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '7-speed S tronic dual-clutch — fluid number and capacity HELD, confirm by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi A3 inventory vehicle page (Audi USA, read first-hand this run): the 2026 car is <b>Premium 40 TFSI quattro S tronic</b> with a <b>Seven-speed S tronic dual-clutch automatic</b> — that gearbox type is verified for 2026. <b>HELD on the fluid:</b> no Audi primary source read this run pins the S tronic fluid number or capacity for 2026, so neither is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live 2019-2020 A3 layer charts an 80,000-mile S tronic fluid change for the 8V cars. No A4/A5 longitudinal S tronic interval or fluid applies to this transverse car. Grey rows.'
},
{
partId: 'differential-fluid', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'AWD Clutch Fluid — 2026 Audi A3 quattro (Quattro Standard Verified For 2026; Fluid Number and Interval HELD)',
oemBrand: 'Audi spec', oemPart: 'AWD clutch fluid — 2026 number, capacity and interval HELD',
rows: [
{ brand: 'Audi spec', part: 'AWD clutch fluid — 2026 number, capacity and interval HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'AWD clutch fluid — 2026 number, capacity and interval HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi A3 inventory vehicle page (Audi USA, read first-hand this run): every 2026 US A3 read this run is a <b>quattro</b> car — drivetrain quattro, model name 40 TFSI quattro S tronic — so the AWD clutch exists on every 2026 US A3; there is no front-drive 2026 US A3 in the pages read. <b>HELD honestly:</b> no Audi primary source read this run pins the 2026 AWD clutch fluid number, capacity or interval, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live 2019-2020 layer charts AWD clutch fluid every 3 years for the 8V quattro. AWD clutch fluid is not S tronic fluid and not gear oil. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Audi A3 quattro (Premium Verified For 2026; EPA 24 City / 34 Highway / 28 Combined; Tank 14.5 gal)',
oemBrand: 'Audi spec', oemPart: 'Premium gasoline — EPA 24 city / 34 highway / 28 combined mpg; tank approx. 14.5 gal',
rows: [
{ brand: 'Audi spec', part: 'Premium gasoline — EPA 24 city / 34 highway / 28 combined mpg; tank approx. 14.5 gal', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Premium gasoline — EPA 24 city / 34 highway / 28 combined mpg; tank approx. 14.5 gal', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi A3 inventory vehicle page (Audi USA, read first-hand this run): <b>Fuel, Premium</b>, EPA-estimated <b>24 city / 34 highway / 28 combined mpg</b>, and <b>fuel tank (approx.) 14.5 gal</b>. EPA FuelEconomy.gov 2026 Audi A3 quattro listing (read first-hand this run): <b>2026 Audi A3 quattro, Premium Gasoline, 28 combined (24 city / 34 highway), total range 406 miles, tank size 14.5 gallons, All-Wheel Drive, Turbocharger Yes, Stop-Start Yes</b>. CARRIED CONTEXT (labelled, not 2026 verification): the live 2022 A3 layer records the filler-door sticker governing grade and a 15% ethanol maximum for the 8Y car — the sticker on the actual car is still the final word. <b>Trap:</b> the 2026 Q3\'s Regular/Unleaded rating is a different car and never transfers to this Premium-fuel A3. Grey rows.'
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
},
{
partId: 'wiper-blades-front', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Front Wiper Blades — 2026 Audi A3 (2026 Sizes and Numbers HELD)',
oemBrand: 'Audi spec', oemPart: 'Front wiper blades (pair, by VIN) — 2026 sizes and numbers HELD',
rows: [
{ brand: 'Audi spec', part: 'Front wiper blades (pair, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Front wiper blades (pair, by VIN) — 2026 sizes and numbers HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints 2026 front blade sizes or numbers, so neither is headlined rather than copied from a retailer fitment chart. Blades are a <b>pair</b> — the two sides are not assumed the same length. Match the blades coming off the car or confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: '12V Battery — 2026 Audi A3 (2026 Group, Standard and Number HELD)',
oemBrand: 'Audi spec', oemPart: '12V battery (each, by label) — 2026 group, standard and number HELD',
rows: [
{ brand: 'Audi spec', part: '12V battery (each, by label) — 2026 group, standard and number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '12V battery (each, by label) — 2026 group, standard and number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 battery group, capacity or OE number, so none is headlined. Match the fitted battery label, tray size and terminal layout, confirm by VIN, and expect an adaptation/registration procedure on this class of car until the 2026 procedure is verified. <b>Note:</b> secondary sources describe a 48V mild-hybrid system on this generation — no Audi primary source read this run states it, so no mild-hybrid battery claim is headlined here. Grey rows are placeholders only.'
},
{
partId: 'tpms-sensor', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Tire Pressure Monitoring — 2026 Audi A3 (System Listed For 2026 on Audi USA; Sensor Type HELD)',
oemBrand: 'Audi spec', oemPart: 'TPMS — system listed for 2026; sensor/type HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'TPMS — system listed for 2026; sensor/type HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'TPMS — system listed for 2026; sensor/type HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi A3 inventory vehicle page (Audi USA, read first-hand this run): the standard equipment list includes a <b>Tire-pressure monitoring system</b>. <b>HELD on the type:</b> no Audi primary source read this run states whether the 2026 system is direct (in-wheel sensors) or indirect (ABS-based), so neither is asserted and no sensor number is headlined. CARRIED CONTEXT (labelled, not 2026 verification): the live 2020 A3 manual contained BOTH systems by equipment — identify the system on the actual car before selling a sensor. Grey rows are placeholders only.'
},
{
partId: 'lug-nuts', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Wheel Bolts — 2026 Audi A3 (2026 Torque HELD)',
oemBrand: 'Audi spec', oemPart: 'Wheel bolts (set, by VIN) — 2026 torque HELD',
rows: [
{ brand: 'Audi spec', part: 'Wheel bolts (set, by VIN) — 2026 torque HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Wheel bolts (set, by VIN) — 2026 torque HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 wheel bolt torque, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2020 A3 layer verifies <b>120 Nm (90 ft lbs)</b> for the 8V car — do not assume it carries to 2026; confirm the torque for the actual car. These are bolts, not lug nuts, despite the partId name. Tighten crosswise and re-check with a torque wrench. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Tires — 2026 Audi A3 (225/40 R18 All-Season Verified For 2026 on Audi USA; Pressures HELD)',
oemBrand: 'Audi spec', oemPart: '225/40 R18 all-season tires — pressures HELD, placard governs',
rows: [
{ brand: 'Audi spec', part: '225/40 R18 all-season tires — pressures HELD, placard governs', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '225/40 R18 all-season tires — pressures HELD, placard governs', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi A3 inventory vehicle page (Audi USA, read first-hand this run): the car read is listed with <b>225/40 R18 all-season tires</b>, and its Black optic package lists <b>225/40 R18 92H XL all-season tires</b> on 18-inch wheels. <b>HELD on pressures and other sizes:</b> no Audi primary source read this run prints a 2026 pressure table or a second factory size, so neither is headlined — buy the size on the door-jamb placard of the car in hand and set pressures from that placard, checked cold. CARRIED CONTEXT (labelled, not 2026 verification): the live 2020 A3 layer\'s 17/18/19-inch table belongs to the 8V car. On a quattro car all four tires must match. Grey rows.'
},
{
partId: 'spare-tire', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Spare Tire — 2026 Audi A3 (2026 Fitment and Size HELD)',
oemBrand: 'Audi spec', oemPart: 'Spare tire — 2026 fitment and size HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Spare tire — 2026 fitment and size HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Spare tire — 2026 fitment and size HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run states whether the 2026 US car carries a spare, a mobility kit, or neither, and no size is printed, so none is asserted. CARRIED CONTEXT (labelled, not 2026 verification): the live 2020 A3 layer records a compact spare on some 8V cars and a mobility kit on others — check what the actual 2026 car carries under the floor before ordering anything. Grey rows are placeholders only.'
},
{
partId: 'fuses-relays', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Fuses and Relays — 2026 Audi A3 (Ratings by Fuse-Box Diagram — No Universal Rating Published)',
oemBrand: 'Audi spec', oemPart: 'Fuses — rating per the fuse-box diagram for the car',
rows: [
{ brand: 'Audi spec', part: 'Fuses — rating per the fuse-box diagram for the car', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Fuses — rating per the fuse-box diagram for the car', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — no Audi primary source read this run verifies the 2026 fuse assignments or ratings as a publishable universal table, so <b>no fuse rating or location is published here</b>. Replace a fuse only with the rating printed on the fuse-box diagram for the actual car, and treat a repeatedly blowing fuse as a fault to diagnose, not a rating to increase. Grey rows are placeholders only.'
},
{
partId: 'headlight-bulb', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Headlights — 2026 Audi A3 (Full LED Headlights Verified For 2026 on Audi USA — No Replaceable Bulb)',
oemBrand: 'Audi spec', oemPart: 'Full LED headlights — no bulb number, assembly by VIN (HELD)',
rows: [
{ brand: 'Audi spec', part: 'Full LED headlights — no bulb number, assembly by VIN (HELD)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Full LED headlights — no bulb number, assembly by VIN (HELD)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi A3 inventory vehicle page (Audi USA, read first-hand this run): the standard equipment list includes <b>Full LED headlights</b> and <b>LED taillights with dynamic turn signals and animation</b> — there is no halogen, xenon or HID capsule bulb to order for this car. A failed headlight is an assembly, ordered by VIN (assembly number HELD — no Audi primary source read this run pins it). Do not let a bulb finder sell you a capsule bulb for this car. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 Audi A3 (2026 Cell Type HELD)',
oemBrand: 'Audi spec', oemPart: 'Key battery (each) — 2026 cell type HELD',
rows: [
{ brand: 'Audi spec', part: 'Key battery (each) — 2026 cell type HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Key battery (each) — 2026 cell type HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no Audi primary source read this run prints the 2026 key battery type, so none is headlined. CARRIED CONTEXT (labelled, not 2026 verification): this catalog\'s live 2020 A3 layer records that Audi printed no CR number for the 8V key either — read the cell fitted in the actual key before buying a replacement. Grey rows are placeholders only.'
},
// Batch 1229: Audi A3 2022 GAP layer — built 2026-12-16.
{
partId: 'engine-specs', make: 'Audi', model: 'A3', y0: 2022, y1: 2022,
title: 'Engine Specifications — 2022 Audi A3 (40 TFSI 2.0L Turbo Four, 201 hp, 48V Mild-Hybrid Standard, 7-Speed S Tronic, FWD / quattro — Verified For 2022; Fourth-Generation (8Y) Launch Year, Torque Disagreement Disclosed In Companion)',
oemBrand: 'Audi spec', oemPart: 'A3 40 TFSI: 2.0L turbocharged 4-cylinder TFSI, 201 hp, 48-volt mild-hybrid (MHEV) system standard, 7-speed S tronic dual-clutch (EPA: Automatic (AM-S7), Turbo, SIDI; Mild Hybrid), front-wheel drive or quattro — $33,900 FWD / $35,900 quattro (Premium; Audi of America release, June 10, 2021, excl. $1,045 destination; EPA MSRP ranges $34,800-$42,100 FWD / $36,800-$44,100 quattro); torque HELD as a settled headline — see companion',
rows: [
{ brand: 'Audi spec', part: 'A3 40 TFSI: 2.0L turbocharged 4-cylinder TFSI, 201 hp, 48-volt mild-hybrid (MHEV) system standard, 7-speed S tronic dual-clutch (EPA: Automatic (AM-S7), Turbo, SIDI; Mild Hybrid), front-wheel drive or quattro — $33,900 FWD / $35,900 quattro (Premium; Audi of America release, June 10, 2021, excl. $1,045 destination; EPA MSRP ranges $34,800-$42,100 FWD / $36,800-$44,100 quattro); torque HELD as a settled headline — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'A3 40 TFSI: 2.0L turbocharged 4-cylinder TFSI, 201 hp, 48-volt mild-hybrid (MHEV) system standard, 7-speed S tronic dual-clutch (EPA: Automatic (AM-S7), Turbo, SIDI; Mild Hybrid), front-wheel drive or quattro — $33,900 FWD / $35,900 quattro (Premium; Audi of America release, June 10, 2021, excl. $1,045 destination; EPA MSRP ranges $34,800-$42,100 FWD / $36,800-$44,100 quattro); torque HELD as a settled headline — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2022 from primary sources read first-hand this run. The EPA certifies exactly two 2022 A3 cars, both <b>2.0 L, 4 cyl, Automatic (AM-S7), Turbo, Regular Gasoline</b> with engine descriptor <b>SIDI; Mild Hybrid</b> — the <b>A3 (front-wheel drive)</b> and the <b>A3 quattro (all-wheel drive)</b> — see the fuel entry. Audi of America\'s own launch release (Herndon, Va., <b>June 10, 2021</b>, media.audiusa.com), read first-hand in full, gives the production-intent figures headlined here: the A3 <b>comes standard with a 2.0-liter turbocharged four-cylinder TFSI engine producing 201 horsepower</b>, the <b>seven-speed dual-clutch S tronic</b> transmission, and <b>for the first time on the A3 models, a standard 48-volt mild-hybrid (MHEV) system</b> providing boost during drive-off and torque-fill at low engine speeds; its price table prints <b>A3 Sedan 40 TFSI $33,900 / $37,200 / $41,200 and 40 TFSI quattro $35,900 / $39,200 / $43,200 (Premium / Premium Plus / Prestige)</b>, excluding the $1,045 destination charge. <b>Disclosed disagreement, shown not blended:</b> that same Audi release prints <b>236 lb-ft of torque</b> — and closes by marking its own specifications <b>preliminary and subject to change</b> — while production-spec listings for the finished car print <b>221 lb-ft</b>; those listings are secondary sources and are NOT used as verification here, so no torque figure is headlined as settled and the split is recorded for a later primary-source pass. <b>MSRP note:</b> the EPA table\'s ranges sit $900 above the Audi trim table at both ends (see the header) — both records are printed where they belong. <b>Fences:</b> 2022 is the fourth-generation (8Y) US launch year after the skipped 2021 model year — the outgoing 8V cars in this catalog\'s 2015-2020 layers (1.8T, and 2.0T cars at several tunes) are different cars and none of their figures scopes here; the S3 (306 hp) and RS 3 in the same Audi release are separate picker models in this catalog, not A3 trims. Grey rows.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'A3', y0: 2022, y1: 2022,
title: 'Engine Oil — 2022 Audi A3 (2022 VW Standard And Capacity HELD — The Manual Sends You To The Engine-Compartment Sticker; Emergency Top-Up Verified For 2022 — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Engine oil — 2022 VW standard, viscosity and capacity HELD, see companion (use the oil listed on the sticker at the front of the engine compartment)',
rows: [
{ brand: 'Audi spec', part: 'Engine oil — 2022 VW standard, viscosity and capacity HELD, see companion (use the oil listed on the sticker at the front of the engine compartment)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine oil — 2022 VW standard, viscosity and capacity HELD, see companion (use the oil listed on the sticker at the front of the engine compartment)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2022 on the standard and the capacity: the 2022 owner\'s manual text read first-hand this run (8Y0012721BA, Checking and Filling) prints <b>no VW oil standard, no viscosity and no fill quantity</b> — it directs the owner to the car itself: <b>if you need to add engine oil, use an oil that is listed on the sticker; the sticker is located at the front of the engine compartment</b>, and Audi recommends approved oil meeting the respective VW standard and oil from Audi Genuine Parts. What the same manual text DOES verify for 2022, and what is headlined in the companion only: in an emergency, when oil meeting the recommended specification is not available, <b>a maximum of 0.5 quart (0.5 liter) of ACEA C3 or API SN oil may be added one time until the next oil change</b>, and oil consumption may be up to <b>0.5 quart/600 miles (0.5 liter/1,000 km)</b>, higher during the first 3,000 miles. This catalog\'s live 2022 fuel entry records the same position from the other side — the MY2022 schedule read for that entry carried no oil chart, so the 2022 capacity stayed HELD there too. <b>CARRIED CONTEXT (labelled, not 2022 verification):</b> this catalog\'s 8V layers chart the older cars at VW 502 00 (2015), VW 504 00 (2019 45 TFSI) and VW 508 00 0W-20 at 5.7 L (2019-2020 40 TFSI B-cycle and 2020 45 TFSI) — the spec changed by year and tune on the OLD car, which is exactly why none of those figures is carried onto the new 8Y car as a headline. Read the sticker on the actual car before buying. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Audi', model: 'A3', y0: 2022, y1: 2022,
title: 'Oil Filter — 2022 Audi A3 (Number HELD For 2022, Order By VIN — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Oil filter (each, by VIN) — number HELD for 2022, see companion',
rows: [
{ brand: 'Audi spec', part: 'Oil filter (each, by VIN) — number HELD for 2022, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Oil filter (each, by VIN) — number HELD for 2022, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2022: no Audi primary source read first-hand this run prints an oil filter part number for the 8Y car, so none is headlined — the same hold the live 2026 A3 layer carries for this partId. <b>CARRIED CONTEXT (labelled, not 2022 verification):</b> this catalog\'s live 2015-2020 A3 layer verifies the cartridge element <b>06L115562B</b> for the 8V 1.8T and 2.0T cars from Audi of America\'s 2015 service chart (the chart\'s unsuffixed 06L115562, current suffix B) — the 2022 car is the later 8Y generation with a revised engine, so that number is named here only as context and is NOT carried across the generation change as a fitment. Order by VIN and match the element removed. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'A3', y0: 2022, y1: 2022,
title: 'Engine Air Filter — 2022 Audi A3 (Number HELD For 2022 — MY2022 Schedule Interval 60,000 Miles Verified For 2022 In Companion — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Engine air filter (each, by VIN) — number HELD for 2022, see companion',
rows: [
{ brand: 'Audi spec', part: 'Engine air filter (each, by VIN) — number HELD for 2022, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine air filter (each, by VIN) — number HELD for 2022, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2022 on the number: no Audi primary source read first-hand this run prints an air element number for the 8Y car, so none is headlined — the same hold the live 2026 A3 layer carries for this partId. What IS verified for 2022, from this catalog\'s live 2022 A3 record of Audi of America\'s MY2022 maintenance schedule (4-21-2021): the <b>air filter is a 60,000-mile item on the A3 40 TFSI</b> — the interval is a same-year fact; the element number is not in that record and stays held. <b>CARRIED CONTEXT (labelled, not 2022 verification):</b> this catalog\'s live 2015-2020 A3 layer verifies panel element <b>5Q0129620B</b> for the 8V cars — a different airbox generation; do not assume it fits the 8Y car. Order by VIN and match the element removed. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'A3', y0: 2022, y1: 2022,
title: 'Cabin Air Filter — 2022 Audi A3 (Number HELD For 2022, By VIN — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Cabin air filter (by VIN) — number HELD for 2022, see companion',
rows: [
{ brand: 'Audi spec', part: 'Cabin air filter (by VIN) — number HELD for 2022, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Cabin air filter (by VIN) — number HELD for 2022, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2022: no Audi primary source read first-hand this run prints a cabin (dust and pollen) filter number or interval for the 8Y car, so neither is headlined — the same hold the live 2026 A3 layer carries for this partId. <b>CARRIED CONTEXT (labelled, not 2022 verification):</b> this catalog\'s live 2015-2020 A3 layer verifies <b>5Q0819644A</b> for the 8V car, an element Audi\'s own chart split by equipment code on that car — confirm by VIN or match the filter removed on the 2022 car, including plain versus activated-carbon type, before ordering. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'A3', y0: 2022, y1: 2022,
title: 'Spark Plugs — 2022 Audi A3 (Set Of 4; Number And Gap HELD For 2022 — MY2022 Schedule Interval 80,000 Miles / 6 Years Verified For 2022 In Companion)',
oemBrand: 'Audi spec', oemPart: 'Spark plugs (set of 4) — number and gap HELD for 2022, see companion',
rows: [
{ brand: 'Audi spec', part: 'Spark plugs (set of 4) — number and gap HELD for 2022, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Spark plugs (set of 4) — number and gap HELD for 2022, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2022 on the number and the gap: no Audi primary source read first-hand this run names a plug or a gap for the 8Y car, so neither is headlined — the same hold the live 2026 A3 layer carries, and the same hold this catalog already kept for the 2019-2020 A3 plugs for lack of an A3-by-name primary source. What IS verified for 2022, from this catalog\'s live 2022 A3 record of Audi of America\'s MY2022 maintenance schedule (4-21-2021): <b>spark plugs are an 80,000-mile / 6-year item on the A3 40 TFSI</b> — a same-year interval, recorded here so the service fact is on the record while the number stays held. The job quantity on any hunt is a <b>set of 4</b> — a single plug is never the job. <b>CARRIED CONTEXT (labelled, not 2022 verification):</b> the live 2015-2018 A3 layer verifies NGK PLFER7A8EG (Audi 06K905601B, superseded by 06K905601D) for the 8V cars only — a different engine generation; do not order it for the 2022 car on that record. Order by VIN and match a plug removed. Buy genuine — counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'A3', y0: 2022, y1: 2022,
title: 'Coolant / Antifreeze — 2022 Audi A3 (2022 Additive And Capacity HELD — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Coolant — 2022 additive standard and capacity HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Coolant — 2022 additive standard and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Coolant — 2022 additive standard and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2022: no Audi primary source read first-hand this run prints the 8Y car\'s coolant additive standard or system capacity, so neither is headlined — the same hold the live 2026 A3 layer carries for this partId. <b>CARRIED CONTEXT (labelled, not 2022 verification):</b> this catalog\'s live 2019-2020 A3 layer verifies <b>G12evo (TL 774 L)</b>, genuine premix G12E0501GRTU, for the late 8V car from Audi TSB 19-19-98 and the 2020 manual, and its 2015-2018 layer verifies G13 (TL 774 J) before it — the additive changed mid-run on the OLD car, which is exactly why no additive is asserted for the new car until a 2022 primary source pins it. Top up only with the additive named for the actual car (the expansion-tank marking and the manual for the car in hand), and never add orange Dex-Cool or green universal coolant to a VW/Audi system. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'A3', y0: 2022, y1: 2022,
title: 'Brake Fluid — 2022 Audi A3 (2022 Standard And Bottle Number HELD — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Brake fluid — 2022 standard and number HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Brake fluid — 2022 standard and number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Brake fluid — 2022 standard and number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2022: no Audi primary source read first-hand this run prints the 8Y car\'s brake fluid standard or a bottle number, so neither is headlined — the same hold the live 2026 A3 layer carries for this partId. <b>CARRIED CONTEXT (labelled, not 2022 verification):</b> this catalog\'s live 2015-2020 A3 layer verifies, from the 2020 A3 owner\'s manual read directly for that layer, that the brake fluid <b>must meet VW 501 14 — DOT 4 Low-Viscosity (ISO 4925 Class 6)</b>, with FMVSS 116 DOT 4 Class 6 as the manual\'s fallback, genuine 1-litre bottle <b>B 000750M3</b>, replaced every 2 years — that record belongs to the 8V car and is not stretched onto 2022 here; confirm the standard for the actual 2022 car by VIN and use only new fluid from a sealed container (brake fluid absorbs moisture and its boiling point falls). Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid', make: 'Audi', model: 'A3', y0: 2022, y1: 2022,
title: 'Transmission Fluid — 2022 Audi A3 (7-Speed S tronic Dual-Clutch Verified For 2022; MY2022 Schedule Fluid Change Every 80,000 Miles; Fluid Number HELD)',
oemBrand: 'Audi spec', oemPart: '7-speed S tronic dual-clutch (EPA: Automatic (AM-S7)) — S tronic fluid change every 80,000 miles (Audi of America MY2022 schedule); fluid number and capacity HELD, confirm by VIN',
rows: [
{ brand: 'Audi spec', part: '7-speed S tronic dual-clutch (EPA: Automatic (AM-S7)) — S tronic fluid change every 80,000 miles (Audi of America MY2022 schedule); fluid number and capacity HELD, confirm by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '7-speed S tronic dual-clutch (EPA: Automatic (AM-S7)) — S tronic fluid change every 80,000 miles (Audi of America MY2022 schedule); fluid number and capacity HELD, confirm by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2022 from primary sources read first-hand this run, plus this catalog\'s live same-year schedule record. The EPA certifies both 2022 A3 cars with the <b>Automatic (AM-S7)</b> box, and Audi of America\'s June 2021 release names it: the <b>seven-speed dual-clutch S tronic</b> — that gearbox type is verified for 2022 on both the front-drive and quattro cars. The interval is verified for 2022 from this catalog\'s live 2022 A3 record of Audi of America\'s MY2022 maintenance schedule (4-21-2021), which lists the <b>S tronic fluid change at 80,000 miles for the A3 40 TFSI</b> (the same schedule fact the live 2022 drive-belt entry records). <b>HELD on the fluid:</b> no Audi primary source read this run pins the S tronic fluid number or capacity for the 2022 car, so neither is headlined. <b>Traps:</b> the longitudinal A4/A5/Q5 S tronic cars are 40,000-mile cars in the same schedule family — their interval and fluid never transfer to this transverse car; and S tronic fluid is not AWD clutch fluid and not bevel-box oil on a quattro car — separate chambers, separate fluids. Never substitute a generic ATF. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Audi', model: 'A3', y0: 2022, y1: 2022,
title: 'Fuel — 2022 Audi A3 (Regular Gasoline — EPA: A3 FWD 32 Combined / 422 Miles, Tank 13.2 gal; A3 quattro 31 Combined / 450 Miles, Tank 14.5 gal — Verified For 2022)',
oemBrand: 'Audi spec', oemPart: 'Regular gasoline (EPA FuelEconomy.gov 2022, both cars) — A3 FWD: 32 MPG combined (29 city / 38 hwy), 422 miles total range, tank 13.2 gal; A3 quattro: 31 MPG combined (28 city / 36 hwy), 450 miles total range, tank 14.5 gal — verified for 2022; grade on the actual car is stated inside its fuel filler door (live 2022 A3 record), ethanol up to 15%',
rows: [
{ brand: 'Audi spec', part: 'Regular gasoline (EPA FuelEconomy.gov 2022, both cars) — A3 FWD: 32 MPG combined (29 city / 38 hwy), 422 miles total range, tank 13.2 gal; A3 quattro: 31 MPG combined (28 city / 36 hwy), 450 miles total range, tank 14.5 gal — verified for 2022; grade on the actual car is stated inside its fuel filler door (live 2022 A3 record), ethanol up to 15%', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Regular gasoline (EPA FuelEconomy.gov 2022, both cars) — A3 FWD: 32 MPG combined (29 city / 38 hwy), 422 miles total range, tank 13.2 gal; A3 quattro: 31 MPG combined (28 city / 36 hwy), 450 miles total range, tank 14.5 gal — verified for 2022; grade on the actual car is stated inside its fuel filler door (live 2022 A3 record), ethanol up to 15%', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2022 from primary sources read first-hand this run. EPA FuelEconomy.gov\'s 2022 A3 listing governs the economy headline — both cars run <b>Regular Gasoline</b>: <b>A3 FWD 32 MPG combined (29 city / 38 hwy), 422 miles total range, $2,000 annual fuel cost on this crawl, 273 grams/mile, 9.3 barrels/yr, MSRP $34,800-$42,100; A3 quattro 31 MPG (28 / 36), 450 miles, $2,050/yr, 286 g/mi, 9.6 barrels/yr, MSRP $36,800-$44,100</b>. The EPA vehicle pages for the two cars, read first-hand, split the tanks by drive: <b>13.2 gal (FWD) and 14.5 gal (quattro)</b>, both Subcompact Cars, stop-start Yes, turbocharger Yes, engine descriptor SIDI; Mild Hybrid — and the ranges are consistent with those split tanks (422 mi at 32 MPG on the 13.2 gal tank; 450 mi at 31 MPG on the 14.5 gal tank), so do not print one tank figure for both cars. <b>Merge note, disclosed:</b> this catalog already holds a live 2022 fuel entry built from the 2022 manual (8Y0012721BA) — it records that the grade for the actual car is <b>stated inside the fuel filler door</b>, that the manual\'s printed example headings (87 AKI regular with 91 recommended for rated power, 91 AKI premium, 93 AKI premium plus) are examples across the manual family and not a claim every US A3 needs 93, that <b>ethanol up to 15% (E15)</b> is permitted with unleaded only and TOP TIER recommended, and it HELD the tank — this entry keeps those same-year manual facts, adds the EPA figures and tanks the EPA pages verify, and at merge must REPLACE / reconcile with that live entry rather than duplicate the partId and scope. <b>Fences:</b> Regular, not Premium — the S3 / RS 3 premium-fuel cars are separate picker models, the 2026 A3 layer\'s Premium headline belongs to a later car, and the old A3 e-tron plug-in figures belong to the 8V generation; annual-cost figures move with EPA fuel-price dates, so the MPG / range figures are the stable record. This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
},
// Batch 1233: Audi A3 2023 GAP layer — built 2026-12-16.
{
partId: 'engine-specs', make: 'Audi', model: 'A3', y0: 2023, y1: 2023,
title: 'Engine Specifications — 2023 Audi A3 (40 TFSI 2.0L Turbo Four, 201 hp, Mild-Hybrid (EPA: SIDI; Mild Hybrid), 7-Speed Automatic (EPA: AM-S7), FWD / quattro — Verified For 2023 From The EPA Record; Torque Disagreement Disclosed In Companion)',
oemBrand: 'Audi spec', oemPart: 'A3 40 TFSI: 2.0L turbocharged 4-cylinder TFSI, 201 hp, mild-hybrid system (EPA engine descriptor: SIDI; Mild Hybrid), 7-speed S tronic dual-clutch (EPA: Automatic (AM-S7), Turbo), front-wheel drive or quattro — EPA MSRP ranges $35,400-$38,800 FWD / $37,400-$40,800 quattro; torque HELD as a settled headline — see companion',
rows: [
{ brand: 'Audi spec', part: 'A3 40 TFSI: 2.0L turbocharged 4-cylinder TFSI, 201 hp, mild-hybrid system (EPA engine descriptor: SIDI; Mild Hybrid), 7-speed S tronic dual-clutch (EPA: Automatic (AM-S7), Turbo), front-wheel drive or quattro — EPA MSRP ranges $35,400-$38,800 FWD / $37,400-$40,800 quattro; torque HELD as a settled headline — see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'A3 40 TFSI: 2.0L turbocharged 4-cylinder TFSI, 201 hp, mild-hybrid system (EPA engine descriptor: SIDI; Mild Hybrid), 7-speed S tronic dual-clutch (EPA: Automatic (AM-S7), Turbo), front-wheel drive or quattro — EPA MSRP ranges $35,400-$38,800 FWD / $37,400-$40,800 quattro; torque HELD as a settled headline — see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2023 from the primary source read first-hand this run. The EPA certifies exactly two 2023 A3 cars, both <b>2.0 L, 4 cyl, Automatic (AM-S7), Turbo, Regular Gasoline</b> with engine descriptor <b>SIDI; Mild Hybrid</b> — the <b>A3 (front-wheel drive)</b> and the <b>A3 quattro (all-wheel drive)</b> — see the fuel entry. The <b>201 hp</b> output is the figure printed for the finished 2023 car on Audi dealer spec pages reproducing Audi\'s own vehicle data (displacement 1,984 cc, max. output 201 HP, seven-speed S tronic dual-clutch automatic) and is unanimous across every 2023 source seen; the EPA itself prints no horsepower figure, and no Audi of America 2023 release was reachable first-hand this run, so the hp figure is recorded with that provenance stated rather than dressed as an EPA or release figure. <b>Disclosed disagreement, shown not blended:</b> production-spec tables for the 2023 car print <b>221 lb-ft of torque</b>, while a major spec overview prints <b>236 lb-ft</b> on its 2023 overview page and 221 lb-ft on its own 2023 specs table — the 236 figure is Audi\'s preliminary June 2021 launch-release figure for the 2022 car (that release marked its specifications preliminary and subject to change, see Batch 1229) carried forward by secondary pages; it is NOT a 2023 primary figure, so no torque figure is headlined as settled and the split is recorded for a later primary-source pass. <b>Packaging note (secondary, labelled):</b> reporting of Audi\'s 2023 model-year announcement, seen in secondary sources only, drops the Prestige trim for 2023 (Premium and Premium Plus only) and makes full LED headlights standard — neither point is headlined as verified here. <b>Fences:</b> 2023 is the second US year of the fourth-generation (8Y) car — the outgoing 8V cars in this catalog\'s 2015-2020 layers are different cars and none of their figures scopes here; the S3 (306 hp) and RS 3 (401 hp) are separate picker models in this catalog, not A3 trims. Grey rows.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'A3', y0: 2023, y1: 2023,
title: 'Engine Oil — 2023 Audi A3 (2023 VW Standard, Viscosity And Capacity HELD — No Audi Primary Source For 2023 Read This Run Pinned Them; See Companion)',
oemBrand: 'Audi spec', oemPart: 'Engine oil — 2023 VW standard, viscosity and capacity HELD, see companion (use the oil listed on the sticker at the front of the engine compartment of the actual car)',
rows: [
{ brand: 'Audi spec', part: 'Engine oil — 2023 VW standard, viscosity and capacity HELD, see companion (use the oil listed on the sticker at the front of the engine compartment of the actual car)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine oil — 2023 VW standard, viscosity and capacity HELD, see companion (use the oil listed on the sticker at the front of the engine compartment of the actual car)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2023 on the standard, the viscosity and the capacity: no Audi primary source read first-hand this run prints a 2023 oil standard or fill quantity, and the 2023 owner\'s manual\'s specification text was not reachable in extractable form this run, so none is headlined — the same hold shape the live 2026 A3 layer carries. <b>SECONDARY (labelled, not 2023 verification):</b> a dealer-compiled reproduction of the MY2023 Audi service schedule prints VW 508 00 at 5.7 L (with filter) for the 8Y A3/S3 — a reproduction on a dealer page is not an Audi primary source, so that figure is recorded here as a lead for a later primary pass and is NOT headlined. <b>CARRIED CONTEXT (labelled, not 2023 verification):</b> this catalog\'s live 2022 A3 layer records that the 2022 manual (8Y0012721BA) prints no VW standard either and sends the owner to the sticker at the front of the engine compartment, with an emergency top-up of a maximum of 0.5 quart (0.5 liter) of ACEA C3 or API SN oil one time until the next oil change — that is a 2022 manual record for the same-generation car, named here as context only; it is not asserted as the 2023 manual\'s text. The 8V layers chart the older cars at VW 502 00 (2015), VW 504 00 (2019 45 TFSI) and VW 508 00 0W-20 at 5.7 L (2019-2020 cars) — the spec changed by year and tune on the OLD car, which is exactly why none of those figures is carried onto the 8Y car as a headline. Read the sticker on the actual car before buying. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Audi', model: 'A3', y0: 2023, y1: 2023,
title: 'Oil Filter — 2023 Audi A3 (Number HELD For 2023, Order By VIN — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Oil filter (each, by VIN) — number HELD for 2023, see companion',
rows: [
{ brand: 'Audi spec', part: 'Oil filter (each, by VIN) — number HELD for 2023, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Oil filter (each, by VIN) — number HELD for 2023, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2023: no Audi primary source read first-hand this run prints an oil filter part number for the 8Y car, so none is headlined — the same hold the live 2022 and 2026 A3 layers carry for this partId. <b>CARRIED CONTEXT (labelled, not 2023 verification):</b> this catalog\'s live 2015-2020 A3 layer verifies the cartridge element <b>06L115562B</b> for the 8V 1.8T and 2.0T cars from Audi of America\'s 2015 service chart — the 2023 car is the later 8Y generation with a revised engine, so that number is named here only as context and is NOT carried across the generation change as a fitment. Order by VIN and match the element removed. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'A3', y0: 2023, y1: 2023,
title: 'Engine Air Filter — 2023 Audi A3 (Number HELD For 2023; No 2023 Primary Interval Pinned This Run — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Engine air filter (each, by VIN) — number HELD for 2023, see companion',
rows: [
{ brand: 'Audi spec', part: 'Engine air filter (each, by VIN) — number HELD for 2023, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine air filter (each, by VIN) — number HELD for 2023, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2023 on the number and on the interval: no Audi primary source read first-hand this run prints an air element number or a 2023 interval for the 8Y car, so neither is headlined — the same hold the live 2026 A3 layer carries for this partId. <b>SECONDARY (labelled, not 2023 verification):</b> a dealer-compiled reproduction of the MY2023 Audi schedule prints the air filter at 60,000 miles for nearly all models — the same interval the live 2022 layer verified from the MY2022 schedule — recorded here as a lead only, not as a verified 2023 fact. <b>CARRIED CONTEXT (labelled, not 2023 verification):</b> this catalog\'s live 2015-2020 A3 layer verifies panel element <b>5Q0129620B</b> for the 8V cars — a different airbox generation; do not assume it fits the 8Y car. Order by VIN and match the element removed. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'A3', y0: 2023, y1: 2023,
title: 'Cabin Air Filter — 2023 Audi A3 (Number HELD For 2023, By VIN — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Cabin air filter (by VIN) — number HELD for 2023, see companion',
rows: [
{ brand: 'Audi spec', part: 'Cabin air filter (by VIN) — number HELD for 2023, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Cabin air filter (by VIN) — number HELD for 2023, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2023: no Audi primary source read first-hand this run prints a cabin (dust and pollen) filter number or a 2023 interval for the 8Y car, so neither is headlined — the same hold the live 2026 A3 layer carries for this partId. <b>SECONDARY (labelled, not 2023 verification):</b> a dealer-compiled reproduction of the MY2023 Audi schedule prints the dust and pollen filter at 20,000 miles / 2 years for all models — recorded as a lead only. <b>CARRIED CONTEXT (labelled, not 2023 verification):</b> this catalog\'s live 2015-2020 A3 layer verifies <b>5Q0819644A</b> for the 8V car, an element Audi\'s own chart split by equipment code on that car — confirm by VIN or match the filter removed on the 2023 car, including plain versus activated-carbon type, before ordering. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'A3', y0: 2023, y1: 2023,
title: 'Spark Plugs — 2023 Audi A3 (Set Of 4; Number, Gap And Interval HELD For 2023 — No Audi Primary Source For 2023 Read This Run Pinned Them)',
oemBrand: 'Audi spec', oemPart: 'Spark plugs (set of 4) — number, gap and interval HELD for 2023, see companion',
rows: [
{ brand: 'Audi spec', part: 'Spark plugs (set of 4) — number, gap and interval HELD for 2023, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Spark plugs (set of 4) — number, gap and interval HELD for 2023, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2023 on the number, the gap and the interval: no Audi primary source read first-hand this run names a plug, a gap or a 2023 interval for the 8Y car, so none is headlined — the same hold the live 2026 A3 layer carries, and the same hold this catalog already kept for the 2019-2020 A3 plugs for lack of an A3-by-name primary source. <b>SECONDARY (labelled, not 2023 verification):</b> a dealer-compiled reproduction of the MY2023 Audi schedule prints spark plugs at 80,000 miles / 6 years for the A3 40 — the same interval the live 2022 layer verified from the MY2022 schedule — recorded here as a lead for a later primary pass only. The job quantity on any hunt is a <b>set of 4</b> — a single plug is never the job. <b>CARRIED CONTEXT (labelled, not 2023 verification):</b> the live 2015-2018 A3 layer verifies NGK PLFER7A8EG (Audi 06K905601B, superseded by 06K905601D) for the 8V cars only — a different engine generation; do not order it for the 2023 car on that record. Order by VIN and match a plug removed. Buy genuine — counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'A3', y0: 2023, y1: 2023,
title: 'Coolant / Antifreeze — 2023 Audi A3 (2023 Additive And Capacity HELD — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Coolant — 2023 additive standard and capacity HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Coolant — 2023 additive standard and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Coolant — 2023 additive standard and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2023: no Audi primary source read first-hand this run prints the 8Y car\'s coolant additive standard or system capacity, so neither is headlined — the same hold the live 2022 and 2026 A3 layers carry for this partId. <b>SECONDARY (labelled, not 2023 verification):</b> a dealer-compiled reproduction of the MY2023 Audi schedule prints a 10.0 L initial-fill coolant figure for the 8Y A3 family without naming the additive in the text read — recorded as a lead only; no capacity is headlined on a reproduction. <b>CARRIED CONTEXT (labelled, not 2023 verification):</b> this catalog\'s live 2019-2020 A3 layer verifies <b>G12evo (TL 774 L)</b>, genuine premix G12E0501GRTU, for the late 8V car from Audi TSB 19-19-98 and the 2020 manual, and its 2015-2018 layer verifies G13 (TL 774 J) before it — the additive changed mid-run on the OLD car, which is exactly why no additive is asserted for the new car until a 2023 primary source pins it. Top up only with the additive named for the actual car (the expansion-tank marking and the manual for the car in hand), and never add orange Dex-Cool or green universal coolant to a VW/Audi system. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'A3', y0: 2023, y1: 2023,
title: 'Brake Fluid — 2023 Audi A3 (2023 Standard And Bottle Number HELD — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Brake fluid — 2023 standard and number HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Brake fluid — 2023 standard and number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Brake fluid — 2023 standard and number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2023: no Audi primary source read first-hand this run prints the 8Y car\'s brake fluid standard or a bottle number, so neither is headlined — the same hold the live 2022 and 2026 A3 layers carry for this partId. <b>SECONDARY (labelled, not 2023 verification):</b> a dealer-compiled reproduction of the MY2023 Audi schedule prints brake fluid replacement every 2 years for all models and DOT 4 LV at 1.0 L for the 8Y A3 family — recorded as leads only. <b>CARRIED CONTEXT (labelled, not 2023 verification):</b> this catalog\'s live 2015-2020 A3 layer verifies, from the 2020 A3 owner\'s manual read directly for that layer, that the brake fluid <b>must meet VW 501 14 — DOT 4 Low-Viscosity (ISO 4925 Class 6)</b>, with FMVSS 116 DOT 4 Class 6 as the manual\'s fallback, genuine 1-litre bottle <b>B 000750M3</b>, replaced every 2 years — that record belongs to the 8V car and is not stretched onto 2023 here; confirm the standard for the actual 2023 car by VIN and use only new fluid from a sealed container (brake fluid absorbs moisture and its boiling point falls). Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid', make: 'Audi', model: 'A3', y0: 2023, y1: 2023,
title: 'Transmission Fluid — 2023 Audi A3 (7-Speed Automatic (EPA: AM-S7) Verified For 2023; Fluid Number, Capacity And Interval HELD For 2023 — See Companion)',
oemBrand: 'Audi spec', oemPart: '7-speed S tronic dual-clutch (EPA: Automatic (AM-S7)) — fluid number, capacity and change interval HELD for 2023, confirm by VIN',
rows: [
{ brand: 'Audi spec', part: '7-speed S tronic dual-clutch (EPA: Automatic (AM-S7)) — fluid number, capacity and change interval HELD for 2023, confirm by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '7-speed S tronic dual-clutch (EPA: Automatic (AM-S7)) — fluid number, capacity and change interval HELD for 2023, confirm by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2023 in part, held in part — the split is the honest state of the record. The EPA certifies both 2023 A3 cars with the <b>Automatic (AM-S7)</b> box, and Audi dealer spec pages for the finished 2023 car name that box the <b>seven-speed S tronic dual-clutch automatic</b> — the gearbox configuration is verified for 2023 on both the front-drive and quattro cars on that combined record. <b>HELD for 2023:</b> no Audi primary source read this run pins the S tronic fluid number, capacity or change interval for the 2023 car, so none is headlined. <b>SECONDARY (labelled, not 2023 verification):</b> a dealer-compiled reproduction of the MY2023 Audi schedule prints the S tronic fluid change at 80,000 miles for the A3 40 (with the S3 and TT) — the same interval the live 2022 layer verified from Audi\'s MY2022 schedule — recorded here as a lead for a later primary pass, not as a verified 2023 interval; do not quote it to a customer as the 2023 schedule until an Audi primary source pins it. <b>Traps:</b> the longitudinal A4/A5/Q5 S tronic cars are 40,000-mile cars in the same schedule family — their interval and fluid never transfer to this transverse car; and S tronic fluid is not AWD clutch fluid and not bevel-box oil on a quattro car — separate chambers, separate fluids. Never substitute a generic ATF. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Audi', model: 'A3', y0: 2023, y1: 2023,
title: 'Fuel — 2023 Audi A3 (Regular Gasoline — EPA: A3 FWD 32 Combined (28/38) / 422 Miles, Tank 13.2 gal; A3 quattro 30 Combined (27/35) / 435 Miles, Tank 14.5 gal — Verified For 2023)',
oemBrand: 'Audi spec', oemPart: 'Regular gasoline (EPA FuelEconomy.gov 2023, both cars) — A3 FWD: 32 MPG combined (28 city / 38 hwy), 422 miles total range, tank 13.2 gal; A3 quattro: 30 MPG combined (27 city / 35 hwy), 435 miles total range, tank 14.5 gal — verified for 2023',
rows: [
{ brand: 'Audi spec', part: 'Regular gasoline (EPA FuelEconomy.gov 2023, both cars) — A3 FWD: 32 MPG combined (28 city / 38 hwy), 422 miles total range, tank 13.2 gal; A3 quattro: 30 MPG combined (27 city / 35 hwy), 435 miles total range, tank 14.5 gal — verified for 2023', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Regular gasoline (EPA FuelEconomy.gov 2023, both cars) — A3 FWD: 32 MPG combined (28 city / 38 hwy), 422 miles total range, tank 13.2 gal; A3 quattro: 30 MPG combined (27 city / 35 hwy), 435 miles total range, tank 14.5 gal — verified for 2023', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2023 from primary sources read first-hand this run. EPA FuelEconomy.gov\'s 2023 A3 listing governs the economy headline — both cars run <b>Regular Gasoline</b>: <b>A3 FWD 32 MPG combined (28 city / 38 hwy), 422 miles total range, $1,600 annual fuel cost on this crawl, 276 grams/mile, 9.3 barrels/yr, MSRP $35,400-$38,800; A3 quattro 30 MPG (27 / 35), 435 miles, $1,750/yr, 294 g/mi, 9.9 barrels/yr, MSRP $37,400-$40,800</b>. The EPA vehicle pages for the two cars (ids 45401 / 45402), read first-hand, split the tanks by drive: <b>13.2 gal (FWD) and 14.5 gal (quattro)</b>, both Subcompact Cars, stop-start Yes, turbocharger Yes, engine descriptor SIDI; Mild Hybrid — and the ranges are consistent with those split tanks (422 mi at 32 MPG on the 13.2 gal tank; 435 mi at 30 MPG on the 14.5 gal tank), so do not print one tank figure for both cars. <b>Year trap, disclosed:</b> these are NOT the 2022 figures — the 2022 quattro car was 31 (28/36) / 450 miles and the 2022 FWD city figure was 29; anyone extending the live 2022 fuel entry to 2023 would misstate the quattro car on every line. <b>Manual facts NOT asserted for 2023:</b> the live 2022 fuel entry\'s filler-door / ethanol-up-to-15% facts come from the 2022 manual (8Y0012721BA); the 2023 manual\'s fuel text was not reachable first-hand this run, so no filler-door or ethanol figure is claimed for 2023 here — the EPA\'s Regular Gasoline rating is the verified 2023 grade record. <b>Fences:</b> Regular, not Premium — the S3 / RS 3 premium-fuel cars are separate picker models, the 2026 A3 layer\'s Premium headline belongs to a later car, and the old A3 e-tron plug-in figures belong to the 8V generation; annual-cost figures move with EPA fuel-price dates, so the MPG / range figures are the stable record. This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
},
// Batch 1240: Audi A3 2024 GAP layer — built 2026-12-16.
{
partId: 'engine-specs', make: 'Audi', model: 'A3', y0: 2024, y1: 2024,
title: 'Engine Specifications — 2024 Audi A3 (40 TFSI 2.0L Turbo Four, 201 hp / 221 lb-ft, Mild-Hybrid (EPA: SIDI; Mild Hybrid), 7-Speed S tronic (EPA: AM-S7), FWD / quattro — Verified For 2024; MSRP Disagreement Disclosed In Companion)',
oemBrand: 'Audi spec', oemPart: 'A3 40 TFSI: 2.0L turbocharged 4-cylinder TFSI, 201 hp / 221 lb-ft, mild-hybrid system (EPA engine descriptor: SIDI; Mild Hybrid), 7-speed S tronic dual-clutch (EPA: Automatic (AM-S7), Turbo), front-wheel drive or quattro — Audi of America 2024 announcement prices $35,400 Premium / $39,000 Premium Plus FWD and $37,400 / $41,000 quattro (excl. $1,095 destination); EPA MSRP ranges $35,800-$39,400 FWD / $37,800-$41,400 quattro — see companion for the disclosed $400 disagreement',
rows: [
{ brand: 'Audi spec', part: 'A3 40 TFSI: 2.0L turbocharged 4-cylinder TFSI, 201 hp / 221 lb-ft, mild-hybrid system (EPA engine descriptor: SIDI; Mild Hybrid), 7-speed S tronic dual-clutch (EPA: Automatic (AM-S7), Turbo), front-wheel drive or quattro — Audi of America 2024 announcement prices $35,400 Premium / $39,000 Premium Plus FWD and $37,400 / $41,000 quattro (excl. $1,095 destination); EPA MSRP ranges $35,800-$39,400 FWD / $37,800-$41,400 quattro — see companion for the disclosed $400 disagreement', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'A3 40 TFSI: 2.0L turbocharged 4-cylinder TFSI, 201 hp / 221 lb-ft, mild-hybrid system (EPA engine descriptor: SIDI; Mild Hybrid), 7-speed S tronic dual-clutch (EPA: Automatic (AM-S7), Turbo), front-wheel drive or quattro — Audi of America 2024 announcement prices $35,400 Premium / $39,000 Premium Plus FWD and $37,400 / $41,000 quattro (excl. $1,095 destination); EPA MSRP ranges $35,800-$39,400 FWD / $37,800-$41,400 quattro — see companion for the disclosed $400 disagreement', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from the primary sources and primary-source reproductions read first-hand this run. The EPA certifies exactly two 2024 A3 cars, both <b>2.0 L, 4 cyl, Automatic (AM-S7), Turbo, Regular Gasoline</b> with engine descriptor <b>SIDI; Mild Hybrid</b> — the <b>A3 (front-wheel drive)</b> and the <b>A3 quattro (all-wheel drive)</b> — see the fuel entry. Audi of America\'s 2024 model-year pricing and content announcement, read first-hand in its verbatim reproduction labelled as sourced from Audi of America, prints the car as <b>A3 40 TFSI: 2.0L TFSI, 4 CYL., 201 hp / 221 lb-ft, FWD S tronic at $35,400 Premium / $39,000 Premium Plus and quattro S tronic at $37,400 / $41,000</b>, destination and delivery $1,095, with no Prestige trim offered on the A3 — the <b>201 hp and 221 lb-ft</b> figures and the <b>seven-speed S tronic</b> name rest on that announcement record, stated with its provenance; the EPA itself prints no horsepower or torque figure. <b>Torque, settled differently from 2022-2023 and disclosed:</b> every 2024 record seen this run agrees on 221 lb-ft for this car, and no 2024 source prints 236 for the A3 — in the same Audi announcement the <b>236 lb-ft figure belongs to the A4 / A5 40 TFSI cars</b>, and 236 was separately the preliminary 2022 A3 launch figure (see Batches 1229 and 1233); neither belongs to the finished 2024 A3. <b>Disclosed MSRP disagreement, shown not blended:</b> the Audi announcement\'s trim prices sit exactly <b>$400 below the EPA table\'s MSRP ranges at both ends</b> ($35,800-$39,400 FWD / $37,800-$41,400 quattro), and later pricing guides agree with the EPA endpoints — both records are printed where they belong and neither is corrected into the other. <b>Packaging note (from the same announcement):</b> Premium and Premium Plus only for the A3; the Black optic sport package gains a new 18-inch wheel and the Convenience package integrates HomeLink into the rearview mirror for 2024. <b>Fences:</b> 2024 is the third US year of the fourth-generation (8Y) car — the outgoing 8V cars in this catalog\'s 2015-2020 layers are different cars and none of their figures scopes here; the S3 (306 hp) and RS 3 (401 hp) in the same announcement are separate picker models in this catalog, not A3 trims. Grey rows.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'A3', y0: 2024, y1: 2024,
title: 'Engine Oil — 2024 Audi A3 (2024 VW Standard, Viscosity And Capacity HELD — The Manual Sends You To The Engine-Compartment Sticker; Emergency Top-Up Verified For 2024 In Companion — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Engine oil — 2024 VW standard, viscosity and capacity HELD, see companion (use the oil listed on the sticker at the front of the engine compartment of the actual car)',
rows: [
{ brand: 'Audi spec', part: 'Engine oil — 2024 VW standard, viscosity and capacity HELD, see companion (use the oil listed on the sticker at the front of the engine compartment of the actual car)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine oil — 2024 VW standard, viscosity and capacity HELD, see companion (use the oil listed on the sticker at the front of the engine compartment of the actual car)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2024 on the standard, the viscosity and the capacity: the 2024 owner\'s manual text read first-hand this run through its mirror reproduction prints <b>no VW oil standard, no viscosity and no fill quantity</b> — it directs the owner to the car itself: <b>if you need to add engine oil, use an oil that meets the engine oil standard listed on the sticker; the sticker is located at the front of the engine compartment</b>, it recommends approved oil meeting the respective VW standard and oil from Audi Genuine Parts, and it points engine-oil capacity information for the USA to Audi\'s maintenance pages rather than printing a litre figure. What the same 2024 manual text DOES verify for 2024, and what is recorded in this companion only: in an emergency, when oil meeting the recommended specification is not available, <b>a maximum of 0.5 quart (0.5 liter) of VW 504 00, ACEA C3, ACEA C4, API SP or ILSAC GF-6A oil may be added one time until the next oil change</b> (all viscosity classes within those standards permitted; the mirror\'s OCR renders the first standard as \'VW S04 00\' — read as VW 504 00, the reading the cleanly reproduced 2026 mirror of the same list confirms, used only to resolve that character), and oil consumption may be up to <b>0.5 quart/600 miles (0.5 liter/1,000 km)</b>, higher during the first 3,000 miles. <b>Year trap, disclosed:</b> that emergency list is WIDER than the 2022 manual\'s ACEA C3 / API SN line recorded in the live 2022 layer — manual text moves year to year, so the 2022 list is not asserted for 2024 and this 2024 list is not asserted backwards onto 2022 or 2023. <b>SECONDARY (labelled, not 2024 verification):</b> a dealer-compiled reproduction of the MY2024 Audi service schedule prints VW 508 00 at 5.7 L (with filter) for the 8Y A3/S3 — a reproduction on a dealer page is not an Audi primary source, so that figure is recorded here as a lead for a later primary pass and is NOT headlined. The 8V layers chart the older cars at VW 502 00 (2015), VW 504 00 (2019 45 TFSI) and VW 508 00 0W-20 at 5.7 L (2019-2020 cars) — the spec changed by year and tune on the OLD car, which is exactly why none of those figures is carried onto the 8Y car as a headline. Read the sticker on the actual car before buying. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Audi', model: 'A3', y0: 2024, y1: 2024,
title: 'Oil Filter — 2024 Audi A3 (Number HELD For 2024, Order By VIN — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Oil filter (each, by VIN) — number HELD for 2024, see companion',
rows: [
{ brand: 'Audi spec', part: 'Oil filter (each, by VIN) — number HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Oil filter (each, by VIN) — number HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2024: no Audi primary source read first-hand this run prints an oil filter part number for the 8Y car, so none is headlined — the same hold the live 2022, 2023 and 2026 A3 layers carry for this partId. <b>CARRIED CONTEXT (labelled, not 2024 verification):</b> this catalog\'s live 2015-2020 A3 layer verifies the cartridge element <b>06L115562B</b> for the 8V 1.8T and 2.0T cars from Audi of America\'s 2015 service chart — the 2024 car is the later 8Y generation with a revised engine, so that number is named here only as context and is NOT carried across the generation change as a fitment. Order by VIN and match the element removed. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'A3', y0: 2024, y1: 2024,
title: 'Engine Air Filter — 2024 Audi A3 (Number HELD For 2024; No 2024 Primary Interval Pinned This Run — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Engine air filter (each, by VIN) — number HELD for 2024, see companion',
rows: [
{ brand: 'Audi spec', part: 'Engine air filter (each, by VIN) — number HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine air filter (each, by VIN) — number HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2024 on the number and on the interval: no Audi primary source read first-hand this run prints an air element number or a 2024 interval for the 8Y car, so neither is headlined — the same hold the live 2026 A3 layer carries for this partId. <b>SECONDARY (labelled, not 2024 verification):</b> a dealer-compiled reproduction of the MY2024 Audi schedule prints the air filter at 60,000 miles for all models except the RS 6 / RS 7 — the same interval the live 2022 layer verified from the MY2022 schedule — recorded here as a lead only, not as a verified 2024 fact. <b>CARRIED CONTEXT (labelled, not 2024 verification):</b> this catalog\'s live 2015-2020 A3 layer verifies panel element <b>5Q0129620B</b> for the 8V cars — a different airbox generation; do not assume it fits the 8Y car. Order by VIN and match the element removed. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'A3', y0: 2024, y1: 2024,
title: 'Cabin Air Filter — 2024 Audi A3 (Number HELD For 2024, By VIN — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Cabin air filter (by VIN) — number HELD for 2024, see companion',
rows: [
{ brand: 'Audi spec', part: 'Cabin air filter (by VIN) — number HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Cabin air filter (by VIN) — number HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2024: no Audi primary source read first-hand this run prints a cabin (dust and pollen) filter number or a 2024 interval for the 8Y car, so neither is headlined — the same hold the live 2026 A3 layer carries for this partId. <b>SECONDARY (labelled, not 2024 verification):</b> a dealer-compiled reproduction of the MY2024 Audi schedule prints the dust and pollen filter at 20,000 miles / 2 years for all models — recorded as a lead only. <b>CARRIED CONTEXT (labelled, not 2024 verification):</b> this catalog\'s live 2015-2020 A3 layer verifies <b>5Q0819644A</b> for the 8V car, an element Audi\'s own chart split by equipment code on that car — confirm by VIN or match the filter removed on the 2024 car, including plain versus activated-carbon type, before ordering. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'A3', y0: 2024, y1: 2024,
title: 'Spark Plugs — 2024 Audi A3 (Set Of 4; Number, Gap And Interval HELD For 2024 — No Audi Primary Source For 2024 Read This Run Pinned Them)',
oemBrand: 'Audi spec', oemPart: 'Spark plugs (set of 4) — number, gap and interval HELD for 2024, see companion',
rows: [
{ brand: 'Audi spec', part: 'Spark plugs (set of 4) — number, gap and interval HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Spark plugs (set of 4) — number, gap and interval HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2024 on the number, the gap and the interval: no Audi primary source read first-hand this run names a plug, a gap or a 2024 interval for the 8Y car, so none is headlined — the same hold the live 2026 A3 layer carries, and the same hold this catalog already kept for the 2019-2020 A3 plugs for lack of an A3-by-name primary source. <b>SECONDARY (labelled, not 2024 verification):</b> a dealer-compiled reproduction of the MY2024 Audi schedule prints spark plugs at 80,000 miles / 6 years for the A3 40 — the same interval the live 2022 layer verified from the MY2022 schedule — recorded here as a lead for a later primary pass only. The job quantity on any hunt is a <b>set of 4</b> — a single plug is never the job. <b>CARRIED CONTEXT (labelled, not 2024 verification):</b> the live 2015-2018 A3 layer verifies NGK PLFER7A8EG (Audi 06K905601B, superseded by 06K905601D) for the 8V cars only — a different engine generation; do not order it for the 2024 car on that record. Order by VIN and match a plug removed. Buy genuine — counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'A3', y0: 2024, y1: 2024,
title: 'Coolant / Antifreeze — 2024 Audi A3 (G12evo Additive Verified For 2024 From The 2024 Manual; Capacity And Jug Number HELD — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Coolant — G12evo additive (2024 manual); capacity and genuine jug number HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Coolant — G12evo additive (2024 manual); capacity and genuine jug number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Coolant — G12evo additive (2024 manual); capacity and genuine jug number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 in part, held in part — the split is the honest state of the record. The 2024 owner\'s manual text read first-hand this run through its mirror reproduction names the specified coolant additive for this car: <b>G12evo</b> — \'if the G12evo coolant additive is not available in an emergency, do not add any other additive; only use distilled water and restore the correct mixture ratio with the specified coolant additive as soon as possible\' — and it states the system is factory-filled with a mixture of purified water and coolant additive that must not be changed, with the level checked at the expansion tank. The G12evo additive is therefore headlined for 2024 on that manual record, with its mirror provenance stated. <b>HELD for 2024:</b> no Audi primary source read this run prints the 8Y car\'s system capacity or a genuine G12evo jug number for this car, so neither is headlined. <b>SECONDARY (labelled, not 2024 verification):</b> a dealer-compiled reproduction of the MY2024 Audi schedule prints a 10.0 L initial-fill coolant figure for the 8Y A3 family — recorded as a lead only; no capacity is headlined on a reproduction. <b>CARRIED CONTEXT (labelled, not 2024 verification):</b> this catalog\'s live 2019-2020 A3 layer verifies <b>G12evo (TL 774 L)</b>, genuine premix G12E0501GRTU, for the late 8V car from Audi TSB 19-19-98 and the 2020 manual, and its 2015-2018 layer verifies G13 (TL 774 J) before it — the additive changed mid-run on the OLD car; the 2024 headline here rests on the 2024 manual text itself, not on that carried record, and the TL 774 L designation and the jug number are NOT asserted for 2024 until a 2024 primary source prints them. Top up only with the additive named for the actual car (the expansion-tank marking and the manual for the car in hand), and never add orange Dex-Cool or green universal coolant to a VW/Audi system. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'A3', y0: 2024, y1: 2024,
title: 'Brake Fluid — 2024 Audi A3 (VW 501 14 Verified For 2024 From The 2024 Manual; Bottle Number And Interval HELD — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Brake fluid — VW 501 14 (2024 manual; FMVSS 116 DOT 4, Class 6 fallback); bottle number and change interval HELD for 2024, see companion',
rows: [
{ brand: 'Audi spec', part: 'Brake fluid — VW 501 14 (2024 manual; FMVSS 116 DOT 4, Class 6 fallback); bottle number and change interval HELD for 2024, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Brake fluid — VW 501 14 (2024 manual; FMVSS 116 DOT 4, Class 6 fallback); bottle number and change interval HELD for 2024, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 in part, held in part — the split is the honest state of the record. The 2024 owner\'s manual text read first-hand this run through its mirror reproduction prints the standard for this car: <b>the brake fluid in your vehicle must meet the standard VW 501 14</b>, available at an authorized Audi dealer or service facility, and <b>if that fluid is not available, another high-grade brake fluid of equivalent quality may be used if it meets FMVSS 116 DOT 4, Class 6</b> — the VW 501 14 standard and that fallback are therefore headlined for 2024 on that manual record, with its mirror provenance stated. The same manual text says brake fluid should be changed at regular intervals and that the dealer or service facility will inform the owner of the replacement intervals — it prints no interval itself in the text read. <b>HELD for 2024:</b> no Audi primary source read this run prints a genuine bottle number for the 2024 car, so none is headlined. <b>SECONDARY (labelled, not 2024 verification):</b> a dealer-compiled reproduction of the MY2024 Audi schedule prints brake fluid replacement every 2 years for all models and DOT 4 LV at 1.0 L for the 8Y A3 family — recorded as leads only. <b>CARRIED CONTEXT (labelled, not 2024 verification):</b> this catalog\'s live 2015-2020 A3 layer verifies, from the 2020 A3 owner\'s manual read directly for that layer, the same VW 501 14 standard with genuine 1-litre bottle <b>B 000750M3</b> for the 8V car — that bottle number belongs to the 8V record and is not stretched onto 2024 here, even though the standard itself is now verified for 2024 from the 2024 manual; confirm by VIN and use only new fluid from a sealed container (brake fluid absorbs moisture and its boiling point falls). Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid', make: 'Audi', model: 'A3', y0: 2024, y1: 2024,
title: 'Transmission Fluid — 2024 Audi A3 (7-Speed S tronic (EPA: AM-S7) Verified For 2024; Fluid Number, Capacity And Interval HELD For 2024 — See Companion)',
oemBrand: 'Audi spec', oemPart: '7-speed S tronic dual-clutch (EPA: Automatic (AM-S7)) — fluid number, capacity and change interval HELD for 2024, confirm by VIN',
rows: [
{ brand: 'Audi spec', part: '7-speed S tronic dual-clutch (EPA: Automatic (AM-S7)) — fluid number, capacity and change interval HELD for 2024, confirm by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '7-speed S tronic dual-clutch (EPA: Automatic (AM-S7)) — fluid number, capacity and change interval HELD for 2024, confirm by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 in part, held in part — the split is the honest state of the record. The EPA certifies both 2024 A3 cars with the <b>Automatic (AM-S7)</b> box, and Audi of America\'s 2024 announcement (read in its labelled reproduction) names that box the <b>S tronic</b> on both the front-drive and quattro cars — the gearbox configuration is verified for 2024 on that combined record. <b>HELD for 2024:</b> no Audi primary source read this run pins the S tronic fluid number, capacity or change interval for the 2024 car, so none is headlined. <b>SECONDARY (labelled, not 2024 verification):</b> a dealer-compiled reproduction of the MY2024 Audi schedule prints the S tronic fluid change at 80,000 miles for the A3 40 (with the S3) and 7-speed S tronic (0GC) fills of 6.9 L initial / 6.0-6.4 L refill for the 8Y family — the interval is the same one the live 2022 layer verified from Audi\'s MY2022 schedule — recorded here as leads for a later primary pass, not as verified 2024 facts; do not quote them to a customer as the 2024 schedule until an Audi primary source pins them. <b>Traps:</b> the longitudinal A4/A5/Q5 S tronic cars are 40,000-mile cars in the same schedule family — their interval and fluid never transfer to this transverse car; and S tronic fluid is not AWD clutch fluid and not bevel-box oil on a quattro car — separate chambers, separate fluids. Never substitute a generic ATF. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Audi', model: 'A3', y0: 2024, y1: 2024,
title: 'Fuel — 2024 Audi A3 (Regular Gasoline — EPA: A3 FWD 32 Combined (29/37) / 422 Miles, Tank 13.2 gal; A3 quattro 30 Combined (27/34) / 435 Miles, Tank 14.5 gal — Verified For 2024)',
oemBrand: 'Audi spec', oemPart: 'Regular gasoline (EPA FuelEconomy.gov 2024, both cars) — A3 FWD: 32 MPG combined (29 city / 37 hwy), 422 miles total range, tank 13.2 gal; A3 quattro: 30 MPG combined (27 city / 34 hwy), 435 miles total range, tank 14.5 gal — verified for 2024',
rows: [
{ brand: 'Audi spec', part: 'Regular gasoline (EPA FuelEconomy.gov 2024, both cars) — A3 FWD: 32 MPG combined (29 city / 37 hwy), 422 miles total range, tank 13.2 gal; A3 quattro: 30 MPG combined (27 city / 34 hwy), 435 miles total range, tank 14.5 gal — verified for 2024', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Regular gasoline (EPA FuelEconomy.gov 2024, both cars) — A3 FWD: 32 MPG combined (29 city / 37 hwy), 422 miles total range, tank 13.2 gal; A3 quattro: 30 MPG combined (27 city / 34 hwy), 435 miles total range, tank 14.5 gal — verified for 2024', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2024 from primary sources read first-hand this run. EPA FuelEconomy.gov\'s 2024 A3 listing governs the economy headline — both cars run <b>Regular Gasoline</b>: <b>A3 FWD 32 MPG combined (29 city / 37 hwy), 422 miles total range, $1,600 annual fuel cost on the PowerSearch crawl, 279 grams/mile, 9.3 barrels/yr, MSRP $35,800-$39,400; A3 quattro 30 MPG (27 / 34), 435 miles, $1,750/yr, 299 g/mi, 9.9 barrels/yr, MSRP $37,800-$41,400</b>. The EPA vehicle pages for the two cars (ids 47038 / 47039), read first-hand, split the tanks by drive: <b>13.2 gal (FWD) and 14.5 gal (quattro)</b>, both Subcompact Cars, stop-start Yes, turbocharger Yes, engine descriptor SIDI; Mild Hybrid — and the ranges are consistent with those split tanks (422 mi at 32 MPG on the 13.2 gal tank; 435 mi at 30 MPG on the 14.5 gal tank), so do not print one tank figure for both cars. <b>Year trap, disclosed:</b> these are NOT the 2023 figures — the 2023 FWD car was 32 (28/38) and the 2023 quattro car was 30 (27/35); anyone extending the live 2023 fuel entry to 2024 would misstate the FWD car on both split figures and the quattro car on its highway figure, and would also carry stale MSRP and grams-per-mile figures. <b>Manual facts NOT asserted for 2024:</b> the 2024 manual mirror text read this run covers oil, coolant and brake fluid (see those entries); no 2024 fuel-grade, filler-door or ethanol text was read first-hand this run, so no filler-door or ethanol figure is claimed for 2024 here — the EPA\'s Regular Gasoline rating is the verified 2024 grade record. <b>Fences:</b> Regular, not Premium — the S3 / RS 3 premium-fuel cars are separate picker models, the 2026 A3 layer\'s Premium headline belongs to a later car, and the old A3 e-tron plug-in figures belong to the 8V generation; annual-cost figures move with EPA fuel-price dates (the FWD vehicle page prints $1,700 on its own crawl against the PowerSearch listing\'s $1,600), so the MPG / range figures are the stable record. This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
},
// Batch 1241: Audi A3 2025 GAP layer — built 2026-12-16.
{
partId: 'engine-specs', make: 'Audi', model: 'A3', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Audi A3 quattro (40 TFSI 2.0L Turbo Four, 201 hp / 236 lb-ft, quattro Standard — FWD Dropped For 2025, 7-Speed S tronic (EPA: AM-S7) — Verified For 2025 From The EPA Record And The Audi Of America MY2025 Release; Facelift Year)',
oemBrand: 'Audi spec', oemPart: 'A3 quattro 40 TFSI: 2.0L turbocharged 4-cylinder TFSI, 201 hp / 236 lb-ft, 7-speed S tronic dual-clutch (EPA: Automatic (AM-S7), Turbo), quattro all-wheel drive standard — front-wheel drive dropped for 2025 — Audi of America MY2025 release prices $38,200 Premium / $40,800 Premium Plus (excl. $1,295 destination); EPA MSRP range $38,200-$40,800; 0-60 mph 6.0 seconds (Audi release)',
rows: [
{ brand: 'Audi spec', part: 'A3 quattro 40 TFSI: 2.0L turbocharged 4-cylinder TFSI, 201 hp / 236 lb-ft, 7-speed S tronic dual-clutch (EPA: Automatic (AM-S7), Turbo), quattro all-wheel drive standard — front-wheel drive dropped for 2025 — Audi of America MY2025 release prices $38,200 Premium / $40,800 Premium Plus (excl. $1,295 destination); EPA MSRP range $38,200-$40,800; 0-60 mph 6.0 seconds (Audi release)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'A3 quattro 40 TFSI: 2.0L turbocharged 4-cylinder TFSI, 201 hp / 236 lb-ft, 7-speed S tronic dual-clutch (EPA: Automatic (AM-S7), Turbo), quattro all-wheel drive standard — front-wheel drive dropped for 2025 — Audi of America MY2025 release prices $38,200 Premium / $40,800 Premium Plus (excl. $1,295 destination); EPA MSRP range $38,200-$40,800; 0-60 mph 6.0 seconds (Audi release)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2025 from primary sources read first-hand this run. The EPA certifies exactly one 2025 A3 car — the <b>A3 quattro (2.0 L, 4 cyl, Automatic (AM-S7), Turbo, Premium Gasoline)</b> — see the fuel entry; there is no front-drive 2025 A3 in the EPA run. Audi of America\'s MY2025 release, read first-hand in full, announces an <b>extensive freshening</b> for 2025 with <b>quattro all-wheel drive standard on all models</b>, the <b>turbocharged 2.0L TFSI 4-cylinder</b> paired to the <b>7-speed S tronic</b>, and states that with quattro now standard the A3 <b>receives a 15 lb-ft increase in engine torque to 236 lb-ft</b>, reducing the 0-60 mph time by 0.3 seconds <b>to 6.0 seconds</b>; its price table prints <b>A3 quattro 201 hp / 236 lb-ft, Premium $38,200 / Premium Plus $40,800</b>, destination and delivery $1,295, available Q4 2024. <b>Caveat disclosed:</b> that release closes by marking its information and specifications <b>preliminary and subject to change</b> — the same caveat the 2021 launch release carried — and it is the only Audi primary text read for 2025 this run, so its figures are headlined with that provenance stated. <b>Torque, resolved for 2025 only:</b> 236 lb-ft is Audi\'s stated 2025 figure with a stated increase over the prior car; Batches 1229 and 1233 held 236 as a stale preliminary carry for 2022-2023, where the production record printed 221 — neither year\'s treatment transfers to the other. <b>HELD for 2025 — mild-hybrid wording:</b> the EPA engine-descriptor wording for the 2025 car was not read first-hand this run (the EPA detail-page fetch failed) and the Audi release does not call the 2025 car a mild hybrid, so no hybrid descriptor is headlined here; secondary spec pages describing a 48V mild-hybrid system are recorded as secondary only. <b>Fences:</b> 2025 is the facelift year of the fourth-generation (8Y) car — the outgoing 8V cars in this catalog\'s 2015-2020 layers are different cars; the S3 (328 hp for 2025) and RS 3 are separate picker models in this catalog, not A3 trims. Grey rows.'
},
{
partId: 'engine-oil', make: 'Audi', model: 'A3', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Audi A3 quattro (2025 VW Standard, Viscosity And Capacity HELD — No Audi Primary Source For 2025 Read This Run Pinned Them; See Companion)',
oemBrand: 'Audi spec', oemPart: 'Engine oil — 2025 VW standard, viscosity and capacity HELD, see companion (use the oil listed on the sticker at the front of the engine compartment of the actual car)',
rows: [
{ brand: 'Audi spec', part: 'Engine oil — 2025 VW standard, viscosity and capacity HELD, see companion (use the oil listed on the sticker at the front of the engine compartment of the actual car)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine oil — 2025 VW standard, viscosity and capacity HELD, see companion (use the oil listed on the sticker at the front of the engine compartment of the actual car)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2025 on the standard, the viscosity and the capacity: no Audi primary source read first-hand this run prints a 2025 oil standard or fill quantity, and the 2025 owner\'s manual\'s specification text was not reachable in extractable form this run, so none is headlined — the same hold shape the live 2026 A3 layer carries. <b>CARRIED CONTEXT (labelled, not 2025 verification):</b> this catalog\'s live 2022 A3 layer records that the 2022 manual (8Y0012721BA) prints no VW standard either and sends the owner to the sticker at the front of the engine compartment, with an emergency top-up of a maximum of 0.5 quart (0.5 liter) of ACEA C3 or API SN oil one time until the next oil change — that is a 2022 manual record for the same-generation car, named here as context only; it is not asserted as the 2025 manual\'s text, and the facelift car\'s manual may differ. The 8V layers chart the older cars at VW 502 00 (2015), VW 504 00 (2019 45 TFSI) and VW 508 00 0W-20 at 5.7 L (2019-2020 cars) — the spec changed by year and tune on the OLD car, which is exactly why none of those figures is carried onto the 8Y car as a headline. Read the sticker on the actual car before buying. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Audi', model: 'A3', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Audi A3 quattro (Number HELD For 2025, Order By VIN — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Oil filter (each, by VIN) — number HELD for 2025, see companion',
rows: [
{ brand: 'Audi spec', part: 'Oil filter (each, by VIN) — number HELD for 2025, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Oil filter (each, by VIN) — number HELD for 2025, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2025: no Audi primary source read first-hand this run prints an oil filter part number for the 8Y car, so none is headlined — the same hold the live 2022, 2023 and 2026 A3 layers carry for this partId. <b>CARRIED CONTEXT (labelled, not 2025 verification):</b> this catalog\'s live 2015-2020 A3 layer verifies the cartridge element <b>06L115562B</b> for the 8V 1.8T and 2.0T cars from Audi of America\'s 2015 service chart — the 2025 car is the later 8Y generation with a revised engine, so that number is named here only as context and is NOT carried across the generation change as a fitment. Order by VIN and match the element removed. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'A3', y0: 2025, y1: 2025,
title: 'Engine Air Filter — 2025 Audi A3 quattro (Number HELD For 2025; No 2025 Primary Interval Pinned This Run — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Engine air filter (each, by VIN) — number HELD for 2025, see companion',
rows: [
{ brand: 'Audi spec', part: 'Engine air filter (each, by VIN) — number HELD for 2025, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Engine air filter (each, by VIN) — number HELD for 2025, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2025 on the number and on the interval: no Audi primary source read first-hand this run prints an air element number or a 2025 interval for the 8Y car, so neither is headlined — the same hold the live 2026 A3 layer carries for this partId. <b>CARRIED CONTEXT (labelled, not 2025 verification):</b> this catalog\'s live 2022 A3 layer verified a 60,000-mile air filter interval for the A3 40 TFSI from Audi\'s MY2022 schedule — a pre-facelift same-generation record, named as context only and not asserted as the 2025 schedule. This catalog\'s live 2015-2020 A3 layer verifies panel element <b>5Q0129620B</b> for the 8V cars — a different airbox generation; do not assume it fits the 8Y car. Order by VIN and match the element removed. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'A3', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 Audi A3 quattro (Number HELD For 2025, By VIN — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Cabin air filter (by VIN) — number HELD for 2025, see companion',
rows: [
{ brand: 'Audi spec', part: 'Cabin air filter (by VIN) — number HELD for 2025, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Cabin air filter (by VIN) — number HELD for 2025, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2025: no Audi primary source read first-hand this run prints a cabin (dust and pollen) filter number or a 2025 interval for the 8Y car, so neither is headlined — the same hold the live 2026 A3 layer carries for this partId. <b>CARRIED CONTEXT (labelled, not 2025 verification):</b> this catalog\'s live 2015-2020 A3 layer verifies <b>5Q0819644A</b> for the 8V car, an element Audi\'s own chart split by equipment code on that car — confirm by VIN or match the filter removed on the 2025 car, including plain versus activated-carbon type, before ordering. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'A3', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Audi A3 quattro (Set Of 4; Number, Gap And Interval HELD For 2025 — No Audi Primary Source For 2025 Read This Run Pinned Them)',
oemBrand: 'Audi spec', oemPart: 'Spark plugs (set of 4) — number, gap and interval HELD for 2025, see companion',
rows: [
{ brand: 'Audi spec', part: 'Spark plugs (set of 4) — number, gap and interval HELD for 2025, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Spark plugs (set of 4) — number, gap and interval HELD for 2025, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2025 on the number, the gap and the interval: no Audi primary source read first-hand this run names a plug, a gap or a 2025 interval for the 8Y car, so none is headlined — the same hold the live 2026 A3 layer carries, and the same hold this catalog already kept for the 2019-2020 A3 plugs for lack of an A3-by-name primary source. The job quantity on any hunt is a <b>set of 4</b> — a single plug is never the job. <b>CARRIED CONTEXT (labelled, not 2025 verification):</b> this catalog\'s live 2022 A3 layer verified an 80,000-mile / 6-year plug interval for the A3 40 TFSI from Audi\'s MY2022 schedule — a pre-facelift record, named as a lead for a later primary pass only, not as the 2025 schedule. The live 2015-2018 A3 layer verifies NGK PLFER7A8EG (Audi 06K905601B, superseded by 06K905601D) for the 8V cars only — a different engine generation; do not order it for the 2025 car on that record. Order by VIN and match a plug removed. Buy genuine — counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'A3', y0: 2025, y1: 2025,
title: 'Coolant / Antifreeze — 2025 Audi A3 quattro (2025 Additive And Capacity HELD — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Coolant — 2025 additive standard and capacity HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Coolant — 2025 additive standard and capacity HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Coolant — 2025 additive standard and capacity HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2025: no Audi primary source read first-hand this run prints the 8Y car\'s coolant additive standard or system capacity, so neither is headlined — the same hold the live 2022, 2023 and 2026 A3 layers carry for this partId. <b>CARRIED CONTEXT (labelled, not 2025 verification):</b> this catalog\'s live 2019-2020 A3 layer verifies <b>G12evo (TL 774 L)</b>, genuine premix G12E0501GRTU, for the late 8V car from Audi TSB 19-19-98 and the 2020 manual, and its 2015-2018 layer verifies G13 (TL 774 J) before it — the additive changed mid-run on the OLD car, which is exactly why no additive is asserted for the new car until a 2025 primary source pins it. Top up only with the additive named for the actual car (the expansion-tank marking and the manual for the car in hand), and never add orange Dex-Cool or green universal coolant to a VW/Audi system. Grey rows are placeholders only.'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'A3', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 Audi A3 quattro (2025 Standard And Bottle Number HELD — See Companion)',
oemBrand: 'Audi spec', oemPart: 'Brake fluid — 2025 standard and number HELD, see companion',
rows: [
{ brand: 'Audi spec', part: 'Brake fluid — 2025 standard and number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Brake fluid — 2025 standard and number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2025: no Audi primary source read first-hand this run prints the 8Y car\'s brake fluid standard or a bottle number, so neither is headlined — the same hold the live 2022, 2023 and 2026 A3 layers carry for this partId. <b>CARRIED CONTEXT (labelled, not 2025 verification):</b> this catalog\'s live 2015-2020 A3 layer verifies, from the 2020 A3 owner\'s manual read directly for that layer, that the brake fluid <b>must meet VW 501 14 — DOT 4 Low-Viscosity (ISO 4925 Class 6)</b>, with FMVSS 116 DOT 4 Class 6 as the manual\'s fallback, genuine 1-litre bottle <b>B 000750M3</b>, replaced every 2 years — that record belongs to the 8V car and is not stretched onto 2025 here; confirm the standard for the actual 2025 car by VIN and use only new fluid from a sealed container (brake fluid absorbs moisture and its boiling point falls). Grey rows are placeholders only.'
},
{
partId: 'transmission-fluid', make: 'Audi', model: 'A3', y0: 2025, y1: 2025,
title: 'Transmission Fluid — 2025 Audi A3 quattro (7-Speed S tronic (EPA: AM-S7) Verified For 2025; Fluid Number, Capacity And Interval HELD For 2025 — See Companion)',
oemBrand: 'Audi spec', oemPart: '7-speed S tronic dual-clutch (EPA: Automatic (AM-S7)) — fluid number, capacity and change interval HELD for 2025, confirm by VIN',
rows: [
{ brand: 'Audi spec', part: '7-speed S tronic dual-clutch (EPA: Automatic (AM-S7)) — fluid number, capacity and change interval HELD for 2025, confirm by VIN', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: '7-speed S tronic dual-clutch (EPA: Automatic (AM-S7)) — fluid number, capacity and change interval HELD for 2025, confirm by VIN', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2025 in part, held in part — the split is the honest state of the record. The EPA certifies the sole 2025 A3 car with the <b>Automatic (AM-S7)</b> box, and Audi of America\'s MY2025 release names that box the <b>7-speed S tronic</b> paired to standard quattro — the gearbox configuration is verified for 2025 on that combined primary record. <b>HELD for 2025:</b> no Audi primary source read this run pins the S tronic fluid number, capacity or change interval for the 2025 car, so none is headlined. <b>CARRIED CONTEXT (labelled, not 2025 verification):</b> this catalog\'s live 2022 A3 layer verified an 80,000-mile S tronic fluid change for the A3 40 TFSI from Audi\'s MY2022 schedule — a pre-facelift record, named as a lead for a later primary pass only; do not quote it to a customer as the 2025 schedule until an Audi primary source pins it. <b>Traps:</b> the longitudinal A4/A5/Q5 S tronic cars are 40,000-mile cars in the same schedule family — their interval and fluid never transfer to this transverse car; and S tronic fluid is not AWD clutch fluid and not bevel-box oil on a quattro car — separate chambers, separate fluids. Never substitute a generic ATF. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Audi', model: 'A3', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Audi A3 quattro (Premium Gasoline — EPA: 28 Combined (24/34) / 406 Miles, Tank 14.5 gal, quattro Only — Verified For 2025)',
oemBrand: 'Audi spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2025, the sole 2025 A3 car) — A3 quattro: 28 MPG combined (24 city / 34 hwy), 406 miles total range, tank 14.5 gal — verified for 2025',
rows: [
{ brand: 'Audi spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2025, the sole 2025 A3 car) — A3 quattro: 28 MPG combined (24 city / 34 hwy), 406 miles total range, tank 14.5 gal — verified for 2025', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2025, the sole 2025 A3 car) — A3 quattro: 28 MPG combined (24 city / 34 hwy), 406 miles total range, tank 14.5 gal — verified for 2025', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2025 from primary sources read first-hand this run. EPA FuelEconomy.gov\'s 2025 A3 record governs the economy headline — the sole 2025 car runs <b>Premium Gasoline</b>: <b>A3 quattro 28 MPG combined (24 city / 34 hwy), 406 miles total range, tank 14.5 gal, MSRP $38,200-$40,800</b>; the EPA 2025 Fuel Economy Guide prints the same car (AM-S7, 2.0L, 4 cyl) with codes P T SS — Premium, Turbo, Stop-Start. The range is consistent with the tank (406 mi at 28 MPG on the 14.5 gal tank). <b>Grade trap, disclosed:</b> Premium is a CHANGE for 2025 — the EPA certified the 2022, 2023 and 2024 A3 cars on Regular Gasoline, so anyone extending an earlier fuel entry to 2025 misstates the grade as well as every economy figure; equally, 2025\'s Premium rating must not be scoped back onto those Regular years. (The live 2026 layer also headlines Premium for its later quattro-only car — a separate year\'s record, not this one\'s source.) <b>Lineup trap:</b> there is no 2025 front-drive car and no 13.2 gal tank — the FWD figures in the 2022-2024 entries (32 MPG / 422 miles) have no 2025 counterpart. <b>Manual facts NOT asserted for 2025:</b> the 2022 manual\'s filler-door / ethanol-up-to-15% facts come from that year\'s book (8Y0012721BA); the 2025 manual\'s fuel text was not reachable first-hand this run, so no filler-door or ethanol figure is claimed for 2025 here — the EPA\'s Premium Gasoline rating is the verified 2025 grade record. <b>Fences:</b> the S3 / RS 3 premium-fuel cars are separate picker models and the old A3 e-tron plug-in figures belong to the 8V generation; EPA annual-cost figures move with fuel-price dates (crawls of this car print $2,600-$2,850 and the 2025 Guide prints $2,400), so the MPG / range figures are the stable record. This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
},
// Batch 3004: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'engine-assembly', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Engine Assembly (Complete / Long Block) \u2014 2026 Audi A3',
oemBrand: 'Audi (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Audi (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Audi source read in this build (2027-01-01 engine/transmission assembly stocking, batches 3002-3006). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This pick is the 2026 A3 40 TFSI quattro per this catalog\'s verified entries (Audi USA 2026 inventory page read first-hand in the catalog build): premium fuel, EPA 24 city / 34 highway / 28 combined, tank 14.5 gal. Held context carried from the catalog, labelled not 2026 verification: the 2026 oil grade/capacity and coolant additive/capacity are HELD in this catalog - the earlier 8V A3 layer\'s VW 508 00 / G12evo figures are NOT re-dressed as 2026 verification for this assembly. Order by the VIN; a core charge applies on reman assemblies. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
// Batch 3004: engine/transmission assemblies (340-tree reopen) - 2027-01-01
{
partId: 'transmission-assembly', make: 'Audi', model: 'A3', y0: 2026, y1: 2026,
title: 'Transmission Assembly (Complete) \u2014 2026 Audi A3',
oemBrand: 'Audi (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Audi (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Audi (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Audi source read in this build (2027-01-01 engine/transmission assembly stocking, batches 3002-3006). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Transmission type this car actually takes, verified for 2026 per this catalog\'s verified entries: a 7-speed S tronic dual-clutch automatic (Premium 40 TFSI quattro S tronic). The S tronic fluid number is HELD in this catalog - no Audi primary source read for this pick pins it, so none is printed here. Order by VIN; TCU programming / adaptation relearn with a capable scan tool after install, per the factory procedure for dual-clutch units. Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [1265,1266,1267,1311,1312,1313,1314,10574,10575,10576,10577,10578,10579,10580,10581,10582,10583,10584,10585,10586,10587,10588,10589,10590,10591,10592,10593,10594,10595,23186,23187,23188,23189,23190,23191,23192,23193,23194,23195,23196,23197,23198,23199,23200,23201,23202,23203,23204,23205,24742,24743,24744,24745,24746,24747,24748,24749,24750,24751,24782,24783,24784,24785,24786,24787,24788,24789,24790,24791,24832,24833,24834,24835,24836,24837,24838,24839,24840,24841,24842,24843,24844,24845,24846,24847,24848,24849,24850,24851,54885,54886]);
