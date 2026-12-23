RPF_REGISTER("audi|s5", [
// Batch 154 (Audi S5 (B9) 2018-2024 x7 — NEW picker model 'S5' (Audi) + Mercedes-AMG GLC 43 (X253) 2017-2022 x4 — NEW picker model 'GLC 43 AMG' (Mercedes-Benz); research in batch154-research-s5.md / batch154-research-glc43.md: S5 numbers verified FOR THE S5 BY NAME (TecDoc compatibility naming all three S5 bodies for MANN HU 7049 z / MAHLE OX 1184D / NGK 93560; Pelican S5 B9 catalog for air 8W0133843 + cabin 4M0819439 family; Audi TSB 19-19-98 coolant split with the A5-manual conflict disclosed on the entry; combined A5/S5 manual for brake fluid VW 501 14). S5 cabin headlines 4M0819439 (F5 platform), NOT the S4's 8W0819439 — same OE family, stated on the entry. NEW live ASINs this batch, each brand+MPN verified: MANN HU 7049 z Amazon B09X37ZCDQ (Ubuy mirror + Jina-reader confirmation of Amazon's own page title at build), Hengst E129H D222 B075M6C94R, K&N 33-5032 B017J19PCQ, MANN CUK 26 023 B07VG3FDPH (all GLC 43 shopping-search spec-block verified); G12evo rows reuse the verified in-catalog listings. GLC 43 Mercedes-box plug A-number HELD (conflicting secondary crosses, no GLC 43-by-name primary source) and cabin prefilter OE number HELD, as on the GLC 300 entry. All other rows grey nolisting, ZERO new search links) built 2026-12-06.
{
partId: 'oil-filter', make: 'Audi', model: 'S5', y0: 2018, y1: 2024,
title: 'Oil Filter — 2018–2024 Audi S5 (B9, 3.0T Turbo V6)',
oemBrand: 'MANN-FILTER', oemPart: 'HU 7049 z',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 7049 z', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B09X37ZCDQ?tag=redemptionm06-20' },
{ brand: 'MANN-FILTER', part: 'HU 7049 z', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 1184D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '06M115561H', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '06M198405F (Filter Kit)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE element — the verified filter for the S5\'s EA839 turbo V6 is <b>MANN HU 7049 z</b>: TecDoc compatibility data for the HU 7049 z names the <b>A5 B9 S5 3.0 quattro in Coupe, Sportback and Convertible form</b> by name, and its Amazon listing above is the first pick. Maker cross: <b>MAHLE OX 1184D</b> (its maker data names all three S5 bodies and gives OE refs 06M115561E / 06M115561H / 06M198405F). The Audi element family is <b>06M115561H</b>, and the genuine service kit is <b>06M198405F</b> (element with gaskets, named for the B9 S4 / S5 / SQ5 3.0T). Yes — this is the same filter the S4 takes; it was re-verified for the S5 itself, not assumed. <b>Traps:</b> the supercharged B8 S5 element 06E115562C / MANN HU 7029 z does NOT fit this engine, and the A5 2.0T cartridge 06L115562B / HU 6013 z does NOT fit the V6.'
},
{
partId: 'engine-air-filter', make: 'Audi', model: 'S5', y0: 2018, y1: 2024,
title: 'Engine Air Filter — 2018–2024 Audi S5 (B9, 3.0T Turbo V6)',
oemBrand: 'Genuine VW/Audi', oemPart: '8W0133843',
rows: [
{ brand: 'Genuine VW/Audi', part: '8W0133843', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '8W0133843', price: '—', where: 'eBay', nolisting: true },
{ brand: 'K&N', part: 'E-0646', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cylindrical element in the enclosed airbox — Audi <b>8W0133843</b> (base number, no suffix), verified FOR THE S5 BY NAME: Pelican Parts\' S5 B9 catalog lists 8W0-133-843 in Genuine Audi / MANN / MAHLE / Hengst / BMC, the B9 S4/S5 intake guide names this as the factory S5 filter, and K&N\'s fitment data for its washable <b>E-0646</b> names the Audi S5 B9. <b>Traps:</b> the A5 2.0T\'s element 8W0133843C / MANN C 17 013 is a DIFFERENT element (different height) — some S5 listings lump the C-suffix number in; do not follow them, and match the number on the old element. The B8 S5 element 8K0133843M does NOT fit. (The MANN / MAHLE maker numbers for this element are held rather than guessed.)'
},
{
partId: 'cabin-air-filter', make: 'Audi', model: 'S5', y0: 2018, y1: 2024,
title: 'Cabin Air Filter — 2018–2024 Audi S5 (B9)',
oemBrand: 'Genuine VW/Audi', oemPart: '4M0819439',
rows: [
{ brand: 'Genuine VW/Audi', part: '4M0819439', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '4M0819439', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CU 31 003', price: '—', where: 'eBay', nolisting: true }
],
qualifier: {
question: 'Which cabin filter does your S5 take?',
helpText: 'Audi charts TWO cabin filters for this car from the same OE family (4M0819439, also charted as 8W0819439): the standard dust &amp; pollen filter and an activated-charcoal version that also traps odours. They are the same size and slot — the charcoal one is simply the better filter. If you don\'t know which your car came with, either fits; pick the charcoal one unless you specifically want the plain filter.',
options: [
{ label: 'Dust & pollen (Basic)', useEntry: true },
{ label: 'Charcoal (Comfort)', oemBrand: 'MANN-FILTER', oemPart: 'CUK 31 003',
rows: [
{ brand: 'MANN-FILTER', part: 'CUK 31 003', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'FP 31 003', price: '—', where: 'eBay', nolisting: true }
],
note: 'The charcoal version — maker-verified cross <b>MANN CUK 31 003</b> (MANN\'s FP 31 003 is the premium anti-allergen version of the same element): TecDoc data for the CUK 31 003 family names the S5 TFSI quattro in Coupe, Sportback and Convertible form, and MANN\'s own FreciousPlus overview assigns CUK / FP 31 003 to the A5 (F5) platform this car sits on.' }
]
},
companion: 'Below the glove compartment — Audi <b>4M0819439</b> for the B9 S5. Note this headline deliberately differs from the S4\'s 8W0819439: the two numbers are the same OE family, but the S5 sits on the A5 (F5) platform and its own catalog evidence (Pelican\'s S5 B9 catalog) charts the 4M0-819-439 family, exactly as the A5 entry headlines it. Verified for the S5 by name in TecDoc data naming the S5 TFSI quattro against this family. Maker-verified basic cross: <b>MANN CU 31 003</b>. <b>Trap:</b> the B8 S5 cabin family 8K0819439 (MANN CU/CUK 2450) is the old size and does NOT fit the B9.'
},
{
partId: 'spark-plugs', make: 'Audi', model: 'S5', y0: 2018, y1: 2024,
title: 'Spark Plugs — 2018–2024 Audi S5 (B9, 3.0T Turbo V6)',
oemBrand: 'Genuine VW/Audi', oemPart: '06M905606F',
rows: [
{ brand: 'NGK', part: 'SILKGR9A7ES (93560)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILKGR9A7ES (93560)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: '06M905606F', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine Volkswagen Audi', part: '06M905606F (priced each — 6 required)', price: 'See today\'s price', where: 'ECS Tuning',
url: 'https://enthusiastautoholdingseah.onepath.io/xJ1R05' }
],
companion: 'Set of 6 — Audi <b>06M905606F</b> = NGK <b>SILKGR9A7ES</b> (stock <b>93560</b>) for the CWGD turbo V6, verified FOR THE S5 BY NAME: TecDoc / NGK-stockist compatibility for the 93560 names the A5 B9 <b>S5 3.0 quattro / S5 TFSI quattro</b> in Coupe, Sportback and Cabriolet form, and the plug\'s OE cross data pairs it with 06M905606F. Gap is preset (0.7 mm preset spec) — do not re-gap; this plug uses a smaller M12 thread. Yes — this is the same plug the S4 takes; it was re-verified for the S5 itself, not assumed. <b>Traps:</b> the supercharged B8 S5 plug PFR8S8EG (94460) does NOT fit this engine, the B8 S5 V8 plug family does NOT fit, and none of the A5 2.0T plugs (94833 / 94712) fit the V6.'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'S5', y0: 2018, y1: 2018,
title: 'Coolant / Antifreeze — G13 Concentrate — 2018 Audi S5 (B9)',
oemBrand: 'Genuine VW/Audi', oemPart: 'G013A81G',
rows: [
{ brand: 'Genuine VW/Audi', part: 'G013A81G (G13 Concentrate, 1 gal)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'G013A81G (G13 Concentrate, 1 gal)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Per Audi\'s own coolant bulletin (TSB 19-19-98, all models), <b>model year 2018 and older cars use G13 — specification TL 774 J</b> — and the genuine G13 service jug is this <b>1-gallon concentrate, G013A81G</b>: mix it with distilled water (40–45% additive in warm regions, 50–55% in cold regions). Honest note: the S5 shares the combined A5/S5 manual series, whose later table lists G12evo, G12++ and G13 as mixable with each other — so a 2018 car topped up with G13 per this entry is correct under either reading; the split here follows the TSB\'s explicit model-year rule, the same pattern as the S4. ⚠️ NEVER orange Dex-Cool and never green universal coolant — the wrong chemistry gels when mixed and attacks this engine\'s seals. (2019–2024 S5s take G12evo instead — see that entry.)'
},
{
partId: 'coolant-antifreeze', make: 'Audi', model: 'S5', y0: 2019, y1: 2024,
title: 'Coolant / Antifreeze — G12evo Premix — 2019–2024 Audi S5 (B9)',
oemBrand: 'Genuine VW/Audi', oemPart: 'G12E0501GRTU',
rows: [
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU (50/50 Premixed, 1 gal)', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0GZ4XNX32?tag=redemptionm06-20' },
{ brand: 'Genuine VW/Audi', part: 'G12E0501GRTU', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/406192844454?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Audi changed this car\'s coolant mid-run: <b>G12evo — specification TL 774 L</b> became the factory fill from <b>model year 2019</b> across the Audi range (Audi TSB 19-19-98: "G12evo was introduced in MY19 as initial fill and service coolant"), and the combined A5/S5 manual series\' coolant table lists G12evo first among the approved additives for this platform. This jug is the genuine G12evo coolant, <b>50/50 premixed</b>: pour it in straight, no water to add. ⚠️ NEVER orange Dex-Cool and never green universal coolant — the wrong chemistry gels when mixed and attacks this engine\'s seals. (The 2018 S5 was factory-filled with G13 — see that entry.)'
},
{
partId: 'brake-fluid', make: 'Audi', model: 'S5', y0: 2018, y1: 2024,
title: 'Brake Fluid (DOT 4 LV) — 2018–2024 Audi S5 (B9)',
oemBrand: 'Genuine VW/Audi', oemPart: 'B 000750M3',
rows: [
{ brand: 'Pentosin', part: 'DOT 4 LV', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Pentosin', part: 'DOT 4 LV', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'B 000750M3', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec from the S5\'s own manual series (the combined A5/S5 owner\'s manual, 2020 and 2021 books read directly): the brake fluid <b>must meet VW 501 14</b> — DOT 4 Low-Viscosity (ISO 4925 Class 6); if that fluid is not available the manual allows an equivalent meeting FMVSS 116 DOT 4, Class 6. Plain non-LV DOT 4 does NOT meet it; the LV fluid matters for the ABS/ESP pump, especially in the cold. Genuine 1-litre bottle: <b>B 000750M3</b>; Pentosin\'s DOT 4 LV is published against the same OE number. Audi\'s schedule: replace every <b>2 years</b> regardless of mileage.'
}
], [1467,1468,1469,1470,1471,1472,1473]);
