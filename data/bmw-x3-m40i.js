RPF_REGISTER("bmw|x3 m40i", [
// Batch 162 (BMW X3 M40i (G01) 2020-2024 x6 — NEW picker model 'X3 M40i' (BMW) at merge: the research scoped these under the existing 'X3' model, but the live X3 entries carry no engine scope, so M40i entries under plain 'X3' would collide in the matcher with the xDrive30i entries (which share the cabin and plug numbers); a separate picker model follows the catalog's RX 500h / IS 500 / AMG-model precedent and keeps every lookup clean. Research in batch162-research-x3m40i.md: every number verified FOR THE X3 M40i / G01 / B58TU BY NAME — oil 11428583898 / MANN HU 6022 z (the M340i's 11425B4C845 headline NOT reused); air 13718581691 / MANN C 27 331 (DIFFERS from both the 30i's 13718577171 and the M340i's 13718635102 — the by-name rule caught both); cabin 64119382886 / MANN CUK 30 007 (G01-verified, shared with the 30i); plugs 12122455258 / NGK 96206 with the Gen-1 94201 trap for the out-of-scope 2018-19 cars; coolant BMW LC-18 Frostox HT-12 green / genuine 83192468442 from BMW's own SI 17 01 96 enclosure headed by a G01 VIN (a secondary guide's 'blue G48' claim conflicts with that primary document and was rejected, disclosed in research); brake fluid DOT 4 LV / genuine 83132405977. LCI finding: 2020-2024 are all B58TU and the 2022 LCI/48V change splits NONE of the six parts. Live row: ONLY the reused verified HU 6022 z Amazon B07FBVHG3Z; all other rows grey nolisting, ZERO new search links) built 2026-12-06.
{
partId: 'oil-filter', make: 'BMW', model: 'X3 M40i', y0: 2020, y1: 2024,
title: 'Oil Filter — 2020–2024 BMW X3 M40i (G01, 3.0L Turbo, B58TU)',
oemBrand: 'BMW (OEM)', oemPart: '11428583898',
rows: [
{ brand: 'MANN-FILTER', part: 'HU 6022 z', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07FBVHG3Z?tag=redemptionm06-20' },
{ brand: 'MANN-FILTER', part: 'HU 6022 z', price: '—', where: 'eBay', nolisting: true },
{ brand: 'BMW (OEM)', part: '11428583898', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MAHLE', part: 'OX 1146 D', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Hengst', part: 'E859H D352', price: '—', where: 'eBay', nolisting: true }
],
companion: 'CARTRIDGE kit — BMW <b>11428583898</b> for the G01 X3 M40i\'s B58TU (the same element is also carried as 11427826799; the G20 M340i\'s current kit number 11425B4C845 is NOT headlined here). Verified FOR THE X3 M40i BY NAME: G01 catalog data assigns this cartridge to the M40i, and maker cross data names the G01 among this number\'s chassis. Maker crosses: <b>MANN HU 6022 z</b> (its Amazon row above reuses the verified listing already carried in this catalog for this exact filter — first pick), <b>MAHLE OX 1146 D</b>, <b>WIX WL7575</b>, <b>Hengst E859H D352</b>. The 2022 LCI / 48V cars take the same filter — no split. <b>Trap:</b> the 30i\'s B48 cartridge 11428575211 / HU 6014/1 z does NOT fit the B58, same G01 body or not.'
},
{
partId: 'engine-air-filter', make: 'BMW', model: 'X3 M40i', y0: 2020, y1: 2024,
title: 'Engine Air Filter — 2020–2024 BMW X3 M40i (G01, 3.0L Turbo, B58TU)',
oemBrand: 'BMW (OEM)', oemPart: '13718581691',
rows: [
{ brand: 'BMW (OEM)', part: '13718581691', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '13718581691', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'C 27 331', price: '—', where: 'eBay', nolisting: true },
{ brand: 'FRAM', part: 'CA12848', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Dinan', part: 'D401-0049', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Panel filter (269 × 213 × 41 mm) — BMW <b>13718581691</b>, verified FOR THE X3 M40i BY NAME: Dinan\'s maker fitment for its cross <b>D401-0049</b> names the <b>2020–2025 BMW X3/X4 M40i</b> year by year and prints this OEM number as its cross reference. Maker crosses: <b>MANN C 27 331</b>, Bosch F 026 400 748, Hengst E2130L, <b>FRAM CA12848</b>. <b>Traps — this entry is why numbers are never copied between B58 cars:</b> 13718577171 / C 28 038 is the xDrive30i (B48) element, and the M340i\'s 13718635102 sedan element does NOT fit the G01 airbox either.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: 'X3 M40i', y0: 2020, y1: 2024,
title: 'Cabin Air Filter — 2020–2024 BMW X3 M40i (G01)',
oemBrand: 'BMW (OEM)', oemPart: '64119382886',
rows: [
{ brand: 'BMW (OEM)', part: '64119382886', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '64119382886', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CUK 30 007', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MANN-FILTER', part: 'CU 30 007', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cabin microfilter — the headline service part is the <b>activated-charcoal</b> BMW <b>64119382886</b>, verified for the G01 X3 by name (the cabin filter is a body part, not an engine part — the G01 housing is identical on the 30i and M40i, and the G01-by-name evidence covers the car); <b>64119382885</b> is the plain particle version of the same filter. Maker-verified crosses: <b>MANN CUK 30 007</b> (charcoal) and <b>CU 30 007</b> (particle). No source separates an LCI (2022+) cabin number — the whole 2020–2024 scope takes this filter.'
},
{
partId: 'spark-plugs', make: 'BMW', model: 'X3 M40i', y0: 2020, y1: 2024,
title: 'Spark Plugs — 2020–2024 BMW X3 M40i (G01, 3.0L Turbo, B58TU)',
oemBrand: 'BMW (OEM)', oemPart: '12122455258',
rows: [
{ brand: 'NGK', part: 'SILZKGR8E8S (96206)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: 'SILZKGR8E8S (96206)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'BMW (OEM)', part: '12122455258', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Iridium plugs, set of 6 — BMW <b>12122455258</b> (also carried as 12125A4EF60) = NGK <b>SILZKGR8E8S</b> (stock <b>96206</b>), verified FOR THE X3 M40i BY NAME: B58 generation data compiled from NGK + BMW listing sources names the <b>G01/G02 X3 and X4 M40i</b> among the B58TU cars taking this plug, and DENSO\'s OE cross list pairs the BMW number with the NGK type. The whole 2020–2024 scope — LCI / 48V cars included — is the one B58TU generation this plug belongs to. <b>Trap:</b> NGK 94201 / BMW 12120040551 is the Gen-1 B58 plug — correct for the 2018–2019 X3 M40i, WRONG for every 2020–2024 car; those earlier cars are deliberately out of this entry\'s scope.'
},
{
partId: 'coolant-antifreeze', make: 'BMW', model: 'X3 M40i', y0: 2020, y1: 2024,
title: 'Coolant / Antifreeze — 2020–2024 BMW X3 M40i (G01, B58TU)',
oemBrand: 'BMW (OEM)', oemPart: '83192468442',
rows: [
{ brand: 'BMW (OEM)', part: '83192468442 (HT-12 Green, 1 gal)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83192468442 (HT-12 Green, 1 gal)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Zerex (Valvoline)', part: 'HT-12 Green', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec: <b>BMW LC-18 — Frostox HT-12, GREEN</b> (Si-OAT), mixed <b>1:1</b> with water (freeze protection to −40 °C) — verified in BMW\'s own service literature: Enclosure 5 to SI 17 01 96, a document headed by a <b>G01 X3 VIN</b>, lists the US 1-gallon HT-12 canister <b>83192468442</b> and names <b>Valvoline HT-12 Coolant Green</b> (the Zerex HT-12) among the antifreezes released by name by BMW. <b>Conflict disclosed:</b> a secondary G01 guide still calls this car\'s coolant \'BMW blue (G48-type)\' — that claim conflicts with BMW\'s own G01 service document and is NOT followed. The rule from BMW dealer data: HT-12 may be used in a car filled with blue G48, but <b>G48 blue (82141467704) must NOT be added to an HT-12-filled car</b>. (The companion canister 83192468443\'s exact role is held — BMW\'s table lists 442/443 side by side without separating them; only 442 is independently identified as the US HT-12 green gallon.)'
},
{
partId: 'brake-fluid', make: 'BMW', model: 'X3 M40i', y0: 2020, y1: 2024,
title: 'Brake Fluid (DOT 4 LV) — 2020–2024 BMW X3 M40i (G01)',
oemBrand: 'BMW (OEM)', oemPart: '83132405977',
rows: [
{ brand: 'BMW (OEM)', part: '83132405977', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83132405977', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Pentosin', part: 'DOT 4 LV', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec: <b>DOT 4 LV</b> (low-viscosity DOT 4, ISO 4925 Class 6) — BMW\'s own product documentation for the genuine 1-litre bottle <b>83132405977</b> states it meets ISO 4925 Class 6 / SAE J1704 / FMVSS 116 DOT 3 &amp; DOT 4, and BMW dealer-catalog service data pairs this DOT 4 LV with the G01-era service program. Maker cross: <b>Pentosin DOT 4 LV</b> (its published BMW reference list includes the earlier BMW LV bottle number 83132184843 this bottle supersedes in the 1 L size). <b>Traps:</b> ordinary non-LV DOT 4 is not the specified fluid for the G01\'s DSC/ABS hydraulics, and silicone DOT 5 is never approved by BMW.'
},
{
partId: 'fuel', make: 'BMW', model: 'X3 M40i', y0: 2021, y1: 2023,
title: 'Fuel — 2021–2023 BMW X3 M40i (AKI 93 Recommended by Name; Minimum 89 then 87)',
oemBrand: 'BMW spec', oemPart: 'M Performance: AKI 93 recommended; shared minimum 89 (2021-2022) / 87 (2023), max 25% ethanol',
rows: [
{ brand: 'BMW spec', part: 'Fuel (AKI 93 recommended)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Fuel (AKI 93 recommended)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manuals 2021 p.285, 2022 p.363, 2023 pp.363-364 by name: <b>M Performance model, BMW recommends AKI 93</b> for rated performance. No separate M40i minimum — shared <b>89 through 2022, 87 in 2023</b>. <b>Trap:</b> 93-rec/91-min is the X3 M S58, not this car. Tank 17.2 gal (2023). 2020/2024 pages HELD. Grey rows only.'
},
{
partId: 'engine-oil', make: 'BMW', model: 'X3 M40i', y0: 2023, y1: 2023,
title: 'Engine Oil — 2023 BMW X3 M40i (Longlife-17 FE+ 0W-20; Capacity Held)',
oemBrand: 'BMW spec', oemPart: 'BMW Longlife-17 FE+ SAE 0W-20 — capacity HELD',
rows: [
{ brand: 'BMW spec', part: 'LL-17 FE+ 0W-20', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'LL-17 FE+ 0W-20', price: '—', where: 'eBay', nolisting: true },
],
companion: '2023 manual 01405A602E0 p.367: gasoline <b>Longlife-17 FE+, SAE 0W-20</b>; up to 1 quart API SL/SM/SN only if continuous-use oil unavailable. <b>Capacity HELD</b> — BMW manuals do not print it and secondary B58 figures were not primary-verified; fill to electronic readout. 48V mild hybrid does not change the retrieved spec; LL-22/0W-12 claims are not in this book. Grey rows only.'
},
{
partId: 'transfer-case-fluid', make: 'BMW', model: 'X3 M40i', y0: 2020, y1: 2024,
title: 'Transfer Case Fluid — 2020–2024 BMW X3 M40i G01 (DTF-1 83222409710, about 0.7 L)',
oemBrand: 'BMW (OEM)', oemPart: 'DTF-1 83222409710 1 L, about 0.7 L; new plug 33117525064',
rows: [
{ brand: 'BMW (OEM)', part: '83222409710', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW (OEM)', part: '83222409710', price: '—', where: 'eBay', nolisting: true },
],
companion: 'BMW NA SIB 27 02 20 (2024-06-28, NHTSA) lists G01 X3 ATX13-X: <b>DTF-1 83 22 2 409 710, about 0.7 L</b>, fill to filler edge, replace plug <b>33 11 7 525 064</b> M22x1.5 at 60 Nm, recalibrate VTG in ISTA. <b>Caveat:</b> bulletin says confirm specific vehicle by chassis in ETK and does not enumerate M40i years. Never ATF or hypoid here. Grey rows only.'
},
{
partId: 'differential-fluid', make: 'BMW', model: 'X3 M40i', y0: 2020, y1: 2024,
title: 'Differential Fluid — 2020–2024 BMW X3 M40i (Standard vs 2T4 M Sport; Grades Held)',
oemBrand: 'BMW spec', oemPart: 'Front / standard rear / 2T4 M Sport rear grades HELD — VIN table required',
rows: [
{ brand: 'BMW spec', part: 'Differential fluid (held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Differential fluid (held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Held-spec entry: 2020 BMW NA pricing guide proves <b>2T4 M Sport Differential was optional</b>, so standard and 2T4 rears must not share an assumed fluid; ISTA table retrieved was garbled with production splits. G4 retailer leads and G05 X5 G5/G4 assignments are <b>not X3 proof</b>. Confirm front and rear grade by VIN in ETK/ISTA. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'BMW', model: 'X3 M40i', y0: 2020, y1: 2024,
title: '12V Battery — 2020–2024 BMW X3 M40i (105 Ah vs 80 Ah Conflict; Group Held)',
oemBrand: 'BMW spec', oemPart: 'AGM 12V — Ah/group/CCA HELD, match fitted label; 48V battery separate 2022+',
rows: [
{ brand: 'BMW spec', part: 'AGM battery (label governs)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'AGM battery (label governs)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Conflict disclosed: US spec feeds show <b>105 Ah sampled 2020, 80 Ah sampled 2022 and 2024</b>, 2021 unresolved, non-US retailer 95 Ah H8 conflicts. No dealer-verified group/CCA/OEM, so <b>match old label/VIN, register and code if capacity changes</b>. 2022+ 48V mild-hybrid battery is separate (2023 manual p.375, purple cable, do not work on it); its number/capacity HELD. Grey rows only.'
},
{
partId: 'key-fob-battery', make: 'BMW', model: 'X3 M40i', y0: 2022, y1: 2022,
title: 'Key Fob Battery — 2022 BMW X3 M40i (CR2032 3V, Standard Key)',
oemBrand: 'BMW spec', oemPart: 'CR2032 3V, positive side up',
rows: [
{ brand: 'BMW spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: '2022 manual 01405A38514 p.86: standard vehicle key <b>type CR 2032 3V</b>, positive side up. Excludes rechargeable BMW Display Key. Other years not separately inspected this pass, hence 2022 scope — not extended from G45 evidence. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-rotors', make: 'BMW', model: 'X3 M40i', y0: 2020, y1: 2024,
title: 'Front Brake Rotors — 2020–2024 BMW X3 M40i (348x36 M Sport; Number Held)',
oemBrand: 'BMW spec', oemPart: '348x36 mm vented directional L/R — current OEM numbers HELD',
rows: [
{ brand: 'BMW spec', part: '348x36 front rotors (held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '348x36 front rotors (held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Dimensions supported by maker application data: <b>348x36 vented, directional left/right</b>, 2NH standard on 2020 US M40i. <b>Exact current BMW number HELD:</b> credible L/R leads conflict with a catalog summary calling them Euro M Sport not M40i, and minimum thickness varied 34.0 vs 34.4 — read rotor stamp, confirm supersession by VIN. Grey rows only.'
},
{
partId: 'rear-brake-rotors', make: 'BMW', model: 'X3 M40i', y0: 2020, y1: 2024,
title: 'Rear Brake Rotors — 2020–2024 BMW X3 M40i (345x24 M Sport; Number Held)',
oemBrand: 'BMW spec', oemPart: '345x24 mm vented — current OEM number HELD',
rows: [
{ brand: 'BMW spec', part: '345x24 rear rotors (held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: '345x24 rear rotors (held)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'TAROX/GiroDisc maker data support <b>345x24 vented</b> for G01 M40i M Sport; a 22 mm secondary claim likely confuses new thickness with 22.4 minimum. Zimmermann fit summary did not name US M40i and supersessions are many, so <b>BMW number HELD</b> — confirm by VIN. Pad compounds likewise held, see research. Grey rows are placeholders only.'
}
], [1543,1544,1545,1546,1547,1548,10326,10327,10328,10329,10330,10331,10332,10333]);
