RPF_REGISTER("genesis|g70", [
// Batch 213 — built 2026-12-07 (see batch213-entries.txt).
// Batch 213 (Genesis G70 2019-2024 — FIRST Genesis coverage in the catalog; research batch213-research-g70.md — US engine timeline: 2.0L T-GDI 2019-2023, 3.3L T-GDI V6 2019-2024, 2.5L T-GDI 2024 (2.5T parts mostly HELD, see research). Sources: Genesis owner's manuals 2023 + 2024 (lubricants tables read via manual mirrors), WIX application data (G70 2.0 named on the 26300-355xx/51334 list), Purflux/Sogefi catalog (G70 3.3 named, OE 263203LTA0), K&N catalog (33-5073 fits G70 2019-2021, cross 28113J5100), WIX WP10367 cross chain (cabin 97133-J5000, G70 2019-2022 fitment table), NGK fitment data (G70 IK 2.0 2021+ = SILZKR8H9G / 18857-09085), genuine-OEM listing + NGK dealer note (3.3T = 18852-09070 / NGK 97976, G70 19-22), Brembo catalog (front standard P 30 108 = OE 58101J5A00, D2117; front Brembo P 30 113 = Genesis OE 58101J5A51, D2145), NiBK application table + cross (rear 58302-J5A00 family), Varta OE battery catalog + US battery records (H7/94R AGM 80 Ah), Bosch catalog data (wipers 26/18). HELD: 2.5T oil/air/plugs, 3.3T air elements (twin airboxes, numbers unverified), 2.0T plugs 2019-2020 (SILZKR8H9G vs SILZKR8E8G conflict), 3.3T plugs 2023-2024, cabin 2023-2024, all rotors, coolant bottle as headline. ALL ROWS GREY) built 2026-12-07.
{
partId: 'oil-filter', make: 'Genesis', model: 'G70', motor: 'Gas', engine: '2.0L T-GDI', y0: 2019, y1: 2023,
title: 'Oil Filter — 2019–2023 Genesis G70 (2.0L T-GDI)',
oemBrand: 'Hyundai (OEM)', oemPart: '26300-35505',
rows: [
{ brand: 'Hyundai (OEM)', part: '26300-35505', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B077W4K176?tag=redemptionm06-20' },
{ brand: 'Hyundai (OEM)', part: '26300-35505', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spin-on can — WIX\'s application list for this filter family (its 51334, the cross for the whole Hyundai 26300-355xx chain) names the <b>Genesis G70 2.0 from 2019 to 2023</b> by name, and Hyundai\'s current number for the can is <b>26300-35505</b> (superseding -35503/-35504). Engine oil per the Genesis manual: full-synthetic <b>SAE 0W-30, API SN PLUS/SP or ILSAC GF-6</b>, 6.02 US qt drain-and-refill. <b>Trap:</b> the 3.3L V6 car does NOT take this can — it uses a cartridge element (separate entry), and the 2024 2.5T filter is not verified yet. No verified specific listing yet — grey rows.'
},
{
partId: 'oil-filter', make: 'Genesis', model: 'G70', motor: 'Gas', engine: '3.3L T-GDI V6', y0: 2019, y1: 2024,
title: 'Oil Filter (Cartridge) — 2019–2024 Genesis G70 (3.3L T-GDI V6)',
oemBrand: 'Hyundai (OEM)', oemPart: '26320-3LTA0',
rows: [
{ brand: 'Hyundai (OEM)', part: '26320-3LTA0', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '26320-3LTA0', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Cartridge element (no can) in a reusable housing — Purflux/Sogefi\'s manufacturer catalog names the <b>Genesis G70 3.3 T-Gdi</b> by name for this element and crosses it to Hyundai/Kia <b>26320-3LTA0</b> (the catalog prints it 263203LTA0; maker crosses FRAM CH12240ECO, MAHLE OX1048D). Engine oil per the Genesis manual: <b>SAE 5W-30, ACEA A5/B5</b>, 7.29 US qt (2024 book) drain-and-refill. <b>Trap:</b> do not order the 2.0T\'s spin-on can for this engine — the V6 has no spin-on filter at all. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-air-filter', make: 'Genesis', model: 'G70', motor: 'Gas', engine: '2.0L T-GDI', y0: 2019, y1: 2021,
title: 'Engine Air Filter — 2019–2021 Genesis G70 (2.0L T-GDI)',
oemBrand: 'Hyundai/Kia (OEM)', oemPart: '28113-J5100',
rows: [
{ brand: 'Hyundai/Kia (OEM)', part: '28113-J5100', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai/Kia (OEM)', part: '28113-J5100', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Single panel element in the passenger-side airbox — K&N\'s own catalog (its 33-5073) fits this element to the <b>Genesis G70 2019–2021</b> by name and cross-references <b>28113-J5100</b>, the element the G70 shares with its Kia Stinger platform-mate. <b>Traps:</b> the 3.3L V6 uses TWO separate airboxes with different elements (not verified yet — do not order this panel for a V6 car), and 2022–2023 2.0T coverage is held until the facelift airbox is confirmed unchanged. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Genesis', model: 'G70', y0: 2019, y1: 2022,
title: 'Cabin Air Filter — 2019–2022 Genesis G70 (all engines)',
oemBrand: 'Hyundai/Kia (OEM)', oemPart: '97133-J5000',
rows: [
{ brand: 'Hyundai/Kia (OEM)', part: '97133-J5000', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai/Kia (OEM)', part: '97133-J5000', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Behind the glove box (the manual\'s climate-control air filter). The WIX <b>WP10367</b> cross chain ties this element to Hyundai/Kia <b>97133-J5000</b>, and the fitment table for that chain names the <b>2019–2022 Genesis G70</b> directly — the same OE number as the 2019–2020 Santa Fe / Stinger / Telluride cabin element. <b>Conflict disclosed:</b> a second aftermarket family (FRAM CF10735 / WIX 24300) is also marketed for this car; the J5000/WP10367 chain is the one with a named G70 fitment table, so it headlines — compare the old element\'s size before ordering, and 2023–2024 cars are held pending a Genesis catalog check. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Genesis', model: 'G70', motor: 'Gas', engine: '2.0L T-GDI', y0: 2021, y1: 2023,
title: 'Spark Plugs — 2021–2023 Genesis G70 (2.0L T-GDI)',
oemBrand: 'Hyundai (OEM)', oemPart: '18857-09085',
rows: [
{ brand: 'Hyundai (OEM)', part: '18857-09085', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '18857-09085', price: '—', where: 'eBay', nolisting: true }
],
companion: 'NGK\'s fitment data names the <b>Genesis G70 (IK) 2.0 T-GDi, 2021 on</b> for its <b>SILZKR8H9G</b> Laser Iridium (stock 95448) and gives the Hyundai OE reference as <b>18857-09085</b> — 4 plugs, iridium, replace at <b>42,000 miles</b> per the Genesis maintenance schedule (turbo engines get the short interval). <b>Held years:</b> the 2019–2020 2.0T plug is NOT published — sources conflict (a supplier cross points to SILZKR8E8G / 18849-08080 for those years), so confirm the number on the plug that comes out of a 2019–2020 car before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'spark-plugs', make: 'Genesis', model: 'G70', motor: 'Gas', engine: '3.3L T-GDI V6', y0: 2019, y1: 2022,
title: 'Spark Plugs — 2019–2022 Genesis G70 (3.3L T-GDI V6)',
oemBrand: 'Hyundai (OEM)', oemPart: '18852-09070',
rows: [
{ brand: 'Hyundai (OEM)', part: '18852-09070', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '18852-09070', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The genuine Hyundai plug for the 3.3 twin-turbo is <b>18852-09070</b> — the plug inside is NGK stock <b>97976</b>, which NGK makes for Hyundai/Kia/Genesis dealers only (that is why the NGK-box version is so hard to find); the genuine listing names the <b>G70 2019–2022</b> (plus Stinger/G80/G90 3.3T) by name. 6 plugs, iridium, replace at <b>42,000 miles</b> per the Genesis schedule. <b>Traps:</b> do not substitute the 2.0T plugs, and the 2023–2024 V6 plug is held — the verified listing caps at 2022, so a 2023–2024 car confirms by VIN before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Genesis', model: 'G70', y0: 2019, y1: 2024,
title: 'Coolant / Antifreeze — 2019–2024 Genesis G70 (all engines)',
oemBrand: 'Genesis/Hyundai (OEM spec)', oemPart: 'Phosphate-Based Ethylene Glycol (P-HOAT)',
rows: [
{ brand: 'Genesis/Hyundai (OEM)', part: 'Phosphate-Based Ethylene Glycol Coolant', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis/Hyundai (OEM)', part: 'Phosphate-Based Ethylene Glycol Coolant', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Genesis owner\'s manual\'s lubricants table (2023 and 2024 books) calls for a <b>mixture of antifreeze and water — phosphate-based ethylene glycol coolant for an aluminum radiator</b> (the pink P-HOAT family). Capacities: 2.0T <b>7.68 US qt</b>, 3.3T <b>9.84 US qt</b> (2023 book); the 2024 book prints 2.5T 8.9 L / 3.3T 10.5 L plus a separate liquid-cooled-intercooler circuit on the 2.5T. First change at <b>120,000 miles or 120 months</b>, then every 30,000 miles / 24 months. Hyundai\'s genuine bottle for this chemistry is Long Life Coolant <b>00232-19010</b> (concentrate — mix 50/50 with distilled water); it is named here as the genuine bottle, not headlined, because no source ties that bottle number to the G70 by name. <b>Traps:</b> never green/universal or orange OAT coolant, never mix chemistries. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Genesis', model: 'G70', y0: 2019, y1: 2024,
title: 'Brake Fluid (DOT 4) — 2019–2024 Genesis G70 (all engines)',
oemBrand: 'Genesis (OEM spec)', oemPart: 'DOT 4 (FMVSS116 DOT-4)',
rows: [
{ brand: 'Genesis (OEM)', part: 'DOT 4', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis (OEM)', part: 'DOT 4', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the G70 owner\'s manual\'s lubricants table calls for brake fluid <b>\"As required — FMVSS116 DOT-4\"</b> (2024 book, read directly; the spec carries across the IK run). Check the reservoir cap — it is the final word. <b>Traps:</b> never DOT 5 silicone, and do not downgrade to DOT 3 on a car whose cap/table says DOT 4. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Genesis', model: 'G70', y0: 2019, y1: 2024,
title: 'Transmission Fluid (ATF SP-IV-RR) — 2019–2024 Genesis G70 (8-speed automatic)',
oemBrand: 'Genesis/Hyundai (OEM spec)', oemPart: 'GS ATF SP-IV-RR',
rows: [
{ brand: 'Genesis/Hyundai (OEM)', part: 'GS ATF SP-IV-RR', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis/Hyundai (OEM)', part: 'GS ATF SP-IV-RR', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — both the 2023 and 2024 G70 manuals\' lubricants tables say the same thing: <b>GS ATF SP-IV-RR — Genesis/Hyundai genuine ATF SP-IV-RR, or another brand meeting that specification approved by Genesis</b>; total capacity <b>9.72 US qt (9.2 L)</b> (a service fill takes less). <b>Traps:</b> SP-IV-RR is the rear-drive 8-speed fluid — it is NOT interchangeable with the front-drive SP-IV/SP4M-1 bottles, and generic \"multi-vehicle ATF\" is not the spec. No verified specific listing yet — grey rows.'
},
{
partId: 'differential-fluid', make: 'Genesis', model: 'G70', y0: 2024, y1: 2024,
title: 'Rear Differential Fluid (GL-5 75W-85) — 2024 Genesis G70',
oemBrand: 'Genesis (OEM spec)', oemPart: 'Hypoid Gear Oil API GL-5 SAE 75W-85',
rows: [
{ brand: 'Genesis (OEM)', part: 'Hypoid Gear Oil API GL-5 SAE 75W-85', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis (OEM)', part: 'Hypoid Gear Oil API GL-5 SAE 75W-85', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2024 G70 manual\'s lubricants table, read directly: rear differential <b>without LSD — 1.2 L (2.5T) / 1.3 L (3.3T)</b> of HYPOID GEAR OIL <b>API GL-5 SAE 75W/85</b> (SK HK SYN GEAR OIL 75W85 or equivalent); <b>with LSD — 1.3 / 1.4 L</b> of the LSD-spec 75W85 (SK HK JL SYN LSD GEAR OIL 75W85 PLUS or SYN GEAR OIL 75W85 FM PLUS) — the LSD car needs the friction-modified oil, the open-diff oil is not a substitute. Front differential (AWD) takes 0.7 L of the same GL-5 75W-85. Scoped to 2024 — the only G70 manual whose differential table was read this pass; earlier years are held, not assumed. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Genesis', model: 'G70', y0: 2019, y1: 2024,
title: '12V Battery — 2019–2024 Genesis G70 (all engines)',
oemBrand: 'BCI Group Size', oemPart: 'H7 (94R) AGM, 80 Ah',
rows: [
{ brand: 'Genesis spec', part: 'H7 (94R) AGM', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'H7 (94R) AGM', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The battery lives in the <b>trunk</b>, not under the hood. Varta\'s OE application catalog gives the G70 an <b>AGM battery, 80 Ah / 800 A, 315 × 175 × 190 mm, positive on the right</b> — the H7 case (BCI <b>94R</b>) — and states the same battery fits the 2.0T and 3.3T cars; US battery records agree (Group 94R, AGM, every year 2019 on) and the factory spec sheet lists an 80 Ah battery. <b>Match the size and rating printed on your current battery\'s label</b> and replace AGM with AGM. <b>Trap:</b> smaller H5 claims circulate online for other markets — they conflict with the OE catalog data for this car. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Genesis', model: 'G70', y0: 2019, y1: 2024,
title: 'Front Brake Pads (Standard Brakes) — 2019–2024 Genesis G70',
oemBrand: 'Hyundai/Kia (OEM)', oemPart: '58101-J5A00',
rows: [
{ brand: 'Hyundai/Kia (OEM)', part: '58101-J5A00', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai/Kia (OEM)', part: '58101-J5A00', price: '—', where: 'eBay', nolisting: true }
],
companion: 'For cars WITHOUT the Brembo brake package: FMSI <b>D2117</b> shape, Akebono calipers, 320 mm front discs — Brembo\'s catalog (its P 30 108, WVA 22841–22843) cross-lists Kia/Hyundai <b>58101-J5A00</b> (family suffix -J5A05) for this shape, and the G70 fitment data scopes it to the non-Brembo cars. <b>BOTH-DESIGNS RULE:</b> G70s with the Brembo package (red branded calipers, 350 mm front discs — standard on most 3.3T Sport cars, optional on 2.0T) take a completely different pad — see the Brembo entry and check your calipers before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Genesis', model: 'G70', y0: 2019, y1: 2024,
title: 'Front Brake Pads (Brembo Brakes) — 2019–2024 Genesis G70',
oemBrand: 'Genesis (OEM)', oemPart: '58101-J5A51',
rows: [
{ brand: 'Genesis (OEM)', part: '58101-J5A51', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis (OEM)', part: '58101-J5A51', price: '—', where: 'eBay', nolisting: true }
],
companion: 'For cars WITH the Brembo brake package only: FMSI <b>D2145</b> shape, Brembo 4-piston calipers, 350 mm front discs — Brembo\'s own catalog (its P 30 113, WVA 22858–22860) lists the OE number as <b>Genesis 58101-J5A51</b> (Kia family 58101-J5A50/-J5A55; maker crosses Wagner ZD2145, EBC DP42356R). <b>How to tell:</b> Brembo cars have branded red calipers and visibly larger front discs; standard cars take the D2117 pad in the other entry — the two pads do NOT interchange. No verified specific listing yet — grey rows.'
},
{
partId: 'rear-brake-pads', make: 'Genesis', model: 'G70', y0: 2019, y1: 2024,
title: 'Rear Brake Pads — 2019–2024 Genesis G70 (all engines)',
oemBrand: 'Hyundai/Kia (OEM)', oemPart: '58302-J5A00',
rows: [
{ brand: 'Hyundai/Kia (OEM)', part: '58302-J5A00', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai/Kia (OEM)', part: '58302-J5A00', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Mando rear calipers, FMSI D1816-group shape — NiBK\'s manufacturer application table assigns this rear pad to the <b>G70 for every engine</b> (2.0 and 3.3), and its cross lists <b>58302-J5A00</b> and <b>58302-J5A25</b> in the same pad family (supersession pair — either number on the box is this shape; confirm by VIN). Brembo\'s rear P30104N is likewise named for the G70/Stinger rear. <b>Trap:</b> the G70 has an electric parking brake — put the EPB in service mode before pushing the rear pistons back, or the caliper motors get damaged. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'Genesis', model: 'G70', y0: 2019, y1: 2024,
title: 'Wiper Blades — 2019–2024 Genesis G70',
oemBrand: 'Genesis (OEM sizes)', oemPart: '26 in (driver) / 18 in (passenger)',
rows: [
{ brand: 'Genesis (OEM sizes)', part: '26 in driver blade', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis (OEM sizes)', part: '18 in passenger blade', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Driver side takes a <b>26-inch</b> blade, passenger side an <b>18-inch</b> blade, standard hook arms, no rear blade (sedan) — Bosch\'s catalog data fits the G70 by name with exactly those Bosch blade lengths (26 in front-left, 18 in front-right), and the size guides for the whole IK run agree. Any quality 26 in + 18 in hook-fit pair matches the factory sizes. No Genesis OE blade part number was verified this pass, so the entry headlines the verified sizes rather than a guessed number. No verified specific listing yet — grey rows.'
},
// Batch 1170: Genesis G70 2026 layer — built 2026-12-15.
{
partId: 'engine-specs', make: 'Genesis', model: 'G70', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Genesis G70 (Two Engines Only — 2.5L Turbo Four, 300 hp Standard / 3.3L Twin-Turbo V6 — Genesis Verified For 2026)',
oemBrand: 'Genesis spec', oemPart: 'Standard: 2.5L turbocharged 4-cylinder, 300 hp (Genesis USA Newsroom, May 6, 2026). Available: 3.3L twin-turbocharged V6 gasoline engine, RWD or AWD (Genesis USA Newsroom, March 27 + May 6, 2026). No 2.0L engine is offered on the 2026 US car',
rows: [
{ brand: 'Genesis spec', part: 'Standard: 2.5L turbocharged 4-cylinder, 300 hp (Genesis USA Newsroom, May 6, 2026). Available: 3.3L twin-turbocharged V6 gasoline engine, RWD or AWD (Genesis USA Newsroom, March 27 + May 6, 2026). No 2.0L engine is offered on the 2026 US car', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Standard: 2.5L turbocharged 4-cylinder, 300 hp (Genesis USA Newsroom, May 6, 2026). Available: 3.3L twin-turbocharged V6 gasoline engine, RWD or AWD (Genesis USA Newsroom, March 27 + May 6, 2026). No 2.0L engine is offered on the 2026 US car', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 from primary sources read first-hand this run. Genesis USA Newsroom (Fountain Valley, Calif., May 6, 2026): <b>the G70 comes standard with a 2.5-liter turbocharged engine producing 300 horsepower, and also comes in a 3.3-liter twin turbocharged V6 gasoline engine</b> — the same release names the new Prestige Graphite grade as a 3.3T car, and the March 27, 2026 Genesis release confirms that V6 is <b>available in RWD or AWD</b>. The EPA certifies the 2026 car in exactly these two engine sizes (2.5L 4-cyl and 3.3L 6-cyl, each RWD and AWD, all Auto (S8)) — see the fuel entry. <b>Not headlined, because no 2026 primary source opened first-hand this run prints them:</b> torque for either engine and the V6 horsepower figure — secondary coverage of the Genesis 2026 specification sheet reports 311 lb-ft for the 2.5T and 365 hp / 376 lb-ft for the 3.3T, recorded here as unopened context only, never as 2026 verification. <b>Engine-split warning:</b> the two engines share almost no service parts — filters, plugs, capacities and fluids split by engine throughout this layer; never order off the other engine\'s entry. <b>Fences:</b> the G80 and G90 are different picker models, and the discontinued 2.0L T-GDI (2019-2023 in the live layer) is not a 2026 engine. Grey rows.'
},
{
partId: 'oil-filter', make: 'Genesis', model: 'G70', motor: 'Gas', engine: '2.5L T-GDI', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Genesis G70 (2.5L T-GDI / 2.5T — Number HELD For 2026, Order By VIN)',
oemBrand: 'Genesis spec', oemPart: 'Engine oil filter (each) — number HELD for 2026, see companion',
rows: [
{ brand: 'Genesis spec', part: 'Engine oil filter (each) — number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Engine oil filter (each) — number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no Genesis/Hyundai primary source read this run prints a 2026 2.5T filter number, so none is headlined. This is not a new gap — the live layer\'s Batch 213 research already held the 2.5T filter for 2024, the only earlier 2.5T year, so there is no verified 2.5T number at ANY year in this catalog to carry. <b>Warnings:</b> do NOT order the 2.0T car\'s spin-on can (Hyundai 26300-35505, live 2019-2023) for this engine — the 2.0L is a different, discontinued engine — and do NOT order the 3.3T cartridge (own entry) either; the two 2026 engines do not share a filter. Match the filter removed or confirm by VIN at a Genesis parts counter. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Genesis', model: 'G70', motor: 'Gas', engine: '3.3L T-GDI V6', y0: 2026, y1: 2026,
title: 'Oil Filter (Cartridge) — 2026 Genesis G70 (3.3L T-GDI V6 / 3.3T — CARRIED From The Live 2019-2024 G70 Layer)',
oemBrand: 'Genesis spec', oemPart: 'Cartridge element (each) — number CARRIED from the live 2019-2024 G70 3.3T layer, see companion; number held in companion',
rows: [
{ brand: 'Genesis spec', part: 'Cartridge element (each) — number CARRIED from the live 2019-2024 G70 3.3T layer, see companion; number held in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Cartridge element (each) — number CARRIED from the live 2019-2024 G70 3.3T layer, see companion; number held in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Genesis primary source read this run prints a filter number. CARRIED CONTEXT (labelled): the live G70 oil-filter entry for this engine (2019-2024) records the cartridge element as Hyundai/Kia <b>26320-3LTA0</b>, named for the Genesis G70 3.3 T-Gdi by name in the Purflux/Sogefi manufacturer catalog (maker crosses FRAM CH12240ECO, MAHLE OX1048D), with engine oil per the Genesis manual of <b>SAE 5W-30, ACEA A5/B5, 7.29 US qt</b> drain-and-refill (2024 book). That number is named here only as carried context, never as a 2026 headline. <b>Trap:</b> this engine has NO spin-on filter — do not order the discontinued 2.0T\'s can, and do not assume the 2.5T car takes this cartridge. Confirm by VIN before buying. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Genesis', model: 'G70', motor: 'Gas', engine: '2.5L T-GDI', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Genesis G70 (2.5L T-GDI / 2.5T — Number HELD For 2026 — Set Of 4, Order By VIN)',
oemBrand: 'Genesis spec', oemPart: 'Spark plugs (set of 4) — number HELD for 2026, see companion',
rows: [
{ brand: 'Genesis spec', part: 'Spark plugs (set of 4) — number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Spark plugs (set of 4) — number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 2.5T plug number, so none is headlined — the job quantity is the only headline (<b>set of 4</b>; this is a four-cylinder engine, and a single plug is never the job). There is no earlier-year 2.5T plug in this catalog to carry — the live layer held the 2.5T plugs in its Batch 213 research as well. <b>Warnings:</b> the live 2.0T plug (Hyundai 18857-09085 / NGK SILZKR8H9G, 2021-2023) belongs to the discontinued 2.0L engine and is NOT asserted for this car, and the 3.3T plug (own entry) is a different plug in a different quantity. Order by VIN and match the number on a plug removed from the car. Buy the genuine plug when the number is confirmed — counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Genesis', model: 'G70', motor: 'Gas', engine: '3.3L T-GDI V6', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Genesis G70 (3.3L T-GDI V6 / 3.3T — Number HELD For 2026 — Set Of 6, Order By VIN)',
oemBrand: 'Genesis spec', oemPart: 'Spark plugs (set of 6) — number HELD for 2026, see companion',
rows: [
{ brand: 'Genesis spec', part: 'Spark plugs (set of 6) — number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Spark plugs (set of 6) — number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 plug number, so none is headlined — the job quantity is the only headline (<b>set of 6</b>; this is a V6, and a single plug is never the job). The earlier-year pairing is named here only as do-not-carry context: <b>18852-09070 (NGK stock 97976, dealer-only)</b> is verified in this catalog for the G70 3.3T at 2019-2022 ONLY — the live entry itself holds 2023-2024, so it is not asserted for 2026 either. The live entry also records the Genesis schedule interval of <b>42,000 miles</b> for the turbo cars, carried here as schedule context, not 2026 verification. <b>Warnings:</b> do not substitute the 2.0T or 2.5T plugs. Order by VIN and match the number on a plug removed from the car; buy genuine — counterfeit risk is judged on seller and listing evidence, never price alone. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Genesis', model: 'G70', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Genesis G70 (Phosphate-Based Ethylene Glycol P-HOAT — CARRIED From The Live 2019-2024 G70 Layer, Capacities Split By Engine)',
oemBrand: 'Genesis spec', oemPart: 'Phosphate-based ethylene glycol coolant (P-HOAT) for aluminum radiator — CARRIED from the live 2019-2024 G70 layer, see companion; bottle number held in companion',
rows: [
{ brand: 'Genesis spec', part: 'Phosphate-based ethylene glycol coolant (P-HOAT) for aluminum radiator — CARRIED from the live 2019-2024 G70 layer, see companion; bottle number held in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Phosphate-based ethylene glycol coolant (P-HOAT) for aluminum radiator — CARRIED from the live 2019-2024 G70 layer, see companion; bottle number held in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Genesis primary source read this run prints a coolant spec or capacity. CARRIED CONTEXT (labelled): the live G70 coolant entry (2019-2024, from the 2023 and 2024 Genesis manuals\' lubricants tables) specifies a <b>mixture of antifreeze and water — phosphate-based ethylene glycol coolant for an aluminum radiator</b> (the pink P-HOAT family), first change at 120,000 miles or 120 months, then every 30,000 miles / 24 months. <b>Capacities split by engine and never blend:</b> the 2024 book prints <b>2.5T 8.9 L</b> and <b>3.3T 10.5 L</b>, plus a separate liquid-cooled-intercooler circuit on the 2.5T; the 2023 book prints the 3.3T at 9.84 US qt — the two books\' 3.3T figures are both recorded in the live entry and are NOT reconciled here. Hyundai\'s genuine bottle for this chemistry (Long Life Coolant 00232-19010, concentrate) is named in the live entry as the genuine bottle only, never tied to the G70 by name, so it is not headlined here either. <b>Traps:</b> never green/universal or orange OAT coolant, never mix chemistries. Confirm in the 2026 book before buying. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Genesis', model: 'G70', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Genesis G70 (8-Speed Automatic Verified For 2026 — ATF SP-IV-RR, 9.72 US qt CARRIED From The Live 2019-2024 G70 Layer)',
oemBrand: 'Genesis spec', oemPart: 'GS ATF SP-IV-RR — 9.72 US qt (9.2 L) total capacity — CARRIED from the live 2019-2024 G70 layer; gearbox verified for 2026, see companion',
rows: [
{ brand: 'Genesis spec', part: 'GS ATF SP-IV-RR — 9.72 US qt (9.2 L) total capacity — CARRIED from the live 2019-2024 G70 layer; gearbox verified for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'GS ATF SP-IV-RR — 9.72 US qt (9.2 L) total capacity — CARRIED from the live 2019-2024 G70 layer; gearbox verified for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026: the gearbox itself — the EPA certifies every 2026 G70 configuration as <b>Auto (S8)</b>, the 8-speed automatic, for both engines and both drives. CARRIED CONTEXT (labelled, not 2026 verification): the live G70 transmission-fluid entry (2019-2024, from the 2023 and 2024 manuals\' lubricants tables, which agree) specifies <b>GS ATF SP-IV-RR — Genesis/Hyundai genuine ATF SP-IV-RR, or another brand meeting that specification approved by Genesis</b>, total capacity <b>9.72 US qt (9.2 L)</b> (a service fill takes less). <b>Traps:</b> SP-IV-RR is the rear-drive 8-speed fluid — it is NOT interchangeable with the front-drive SP-IV/SP4M-1 bottles, and generic multi-vehicle ATF is not the spec. Confirm by VIN before buying. Grey rows are placeholders only.'
},
{
partId: 'differential-fluid', make: 'Genesis', model: 'G70', y0: 2026, y1: 2026,
title: 'Differential Fluid — 2026 Genesis G70 (Hypoid Gear Oil API GL-5 SAE 75W-85 — CARRIED From The Live 2024 G70 Entry, Capacities Split By Engine And LSD)',
oemBrand: 'Genesis spec', oemPart: 'Hypoid Gear Oil API GL-5 SAE 75W-85 — CARRIED from the live 2024 G70 entry, see companion for the split capacities',
rows: [
{ brand: 'Genesis spec', part: 'Hypoid Gear Oil API GL-5 SAE 75W-85 — CARRIED from the live 2024 G70 entry, see companion for the split capacities', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Hypoid Gear Oil API GL-5 SAE 75W-85 — CARRIED from the live 2024 G70 entry, see companion for the split capacities', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Genesis primary source read this run prints a differential fluid or capacity. CARRIED CONTEXT (labelled): the live G70 differential entry is scoped to 2024 ONLY — the only G70 manual whose differential table was read for the live layer — and records rear differential <b>without LSD: 1.2 L (2.5T) / 1.3 L (3.3T)</b> and <b>with LSD: 1.3 L (2.5T) / 1.4 L (3.3T)</b> of <b>API GL-5 SAE 75W-85</b> hypoid gear oil, the LSD cars taking the friction-modified LSD-spec oil (the open-diff oil is not a substitute), and the front differential (AWD) at 0.7 L of the same GL-5 75W-85. <b>The split is the trap:</b> engine AND LSD status both change the fill — check which rear differential your car has before buying. A 2026 book read is still owed. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Genesis', model: 'G70', y0: 2026, y1: 2026,
title: '12V Battery — 2026 Genesis G70 (H7 / 94R AGM, 80 Ah — CARRIED From The Live 2019-2024 G70 Layer)',
oemBrand: 'Genesis spec', oemPart: 'H7 (94R) AGM, 80 Ah (each) — CARRIED from the live 2019-2024 G70 layer',
rows: [
{ brand: 'Genesis spec', part: 'H7 (94R) AGM, 80 Ah (each) — CARRIED from the live 2019-2024 G70 layer', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'H7 (94R) AGM, 80 Ah (each) — CARRIED from the live 2019-2024 G70 layer', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2026 verification. No 2026 Genesis primary source read this run prints a battery size. CARRIED CONTEXT (labelled): the live G70 battery entry (2019-2024) records, from Varta\'s OE application catalog and US battery records, an <b>AGM battery, 80 Ah / 800 A, 315 x 175 x 190 mm, positive on the right — the H7 case (BCI 94R)</b> — the same battery for the 2.0T and 3.3T cars of that layer, mounted in the <b>trunk</b>, not under the hood. <b>Match the size and rating printed on your current battery\'s label</b> and replace AGM with AGM. <b>Trap carried from the live layer:</b> smaller H5 claims circulate online for other markets and conflict with the OE catalog data for this car. Grey rows.'
},
{
partId: 'fuel', make: 'Genesis', model: 'G70', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Genesis G70 (Premium Gasoline, EPA — Combined 24 MPG (2.5T RWD) To 19 MPG (3.3T AWD), Tank 15.8 gal — Verified For 2026, Split By Engine And Drive)',
oemBrand: 'Genesis spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2026 listing) — 3.3L AWD: 19 MPG combined (17 city / 23 hwy), 300 miles range, tank 15.8 gal, $3,550 annual fuel cost (EPA page read first-hand); other configurations split in companion',
rows: [
{ brand: 'Genesis spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listing) — 3.3L AWD: 19 MPG combined (17 city / 23 hwy), 300 miles range, tank 15.8 gal, $3,550 annual fuel cost (EPA page read first-hand); other configurations split in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listing) — 3.3L AWD: 19 MPG combined (17 city / 23 hwy), 300 miles range, tank 15.8 gal, $3,550 annual fuel cost (EPA page read first-hand); other configurations split in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 from a primary source read first-hand this run. EPA FuelEconomy.gov certifies the <b>2026 Genesis G70 AWD, 3.3 L, 6 cyl, Auto (S8), Premium Gasoline</b> at <b>19 MPG combined (17 city / 23 hwy), 300 miles total range, tank 15.8 gallons, $3,550 annual fuel cost, $5.92 per 25 miles</b> (15.8 gal at the EPA rating is consistent with the 300-mile range). <b>The other three 2026 configurations, EPA-listed in search results this run (not opened first-hand — the EPA side-by-side open failed upstream and was not retried):</b> 2.5L RWD 24 MPG combined (21/29), 2.5L AWD 23 (20/28), 3.3L RWD 20 (17/25) — all Premium Gasoline, all Auto (S8), EPA ids 49252-49255 as a set. <b>Never blend them:</b> the 2.5T and 3.3T ratings differ by up to 5 MPG combined, and AWD costs 1 MPG on each engine. Annual-cost figures move with EPA fuel-price dates (other EPA mirrors print different costs for the same car), so the MPG / range / tank figures are the stable record. <b>Fence:</b> the G80 and G90 EPA lines are different cars. This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
},
// ('Batch 1191: Genesis G70 2025 gap layer', 2025) — built 2026-12-15.
{
partId: 'engine-specs', make: 'Genesis', model: 'G70', y0: 2025, y1: 2025,
title: 'Engine Specifications — 2025 Genesis G70 (Two Engines Only — 2.5L Turbo Four, 300 hp / 311 lb-ft Standard / 3.3L Twin-Turbo V6, 365 hp / 376 lb-ft — Genesis Verified For 2025)',
oemBrand: 'Genesis spec', oemPart: 'Standard: 2.5L turbocharged 4-cylinder, 300 hp / 311 lb-ft (Genesis USA window sticker, 2025 G70 2.5T AWD, read first-hand). Available: 3.3L twin-turbocharged V6, 365 hp / 376 lb-ft, RWD or AWD (Genesis USA window sticker, 2025 G70 3.3T Sport Advanced AWD, read first-hand). No 2.0L engine is offered on the 2025 US car',
rows: [
{ brand: 'Genesis spec', part: 'Standard: 2.5L turbocharged 4-cylinder, 300 hp / 311 lb-ft (Genesis USA window sticker, 2025 G70 2.5T AWD, read first-hand). Available: 3.3L twin-turbocharged V6, 365 hp / 376 lb-ft, RWD or AWD (Genesis USA window sticker, 2025 G70 3.3T Sport Advanced AWD, read first-hand). No 2.0L engine is offered on the 2025 US car', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Standard: 2.5L turbocharged 4-cylinder, 300 hp / 311 lb-ft (Genesis USA window sticker, 2025 G70 2.5T AWD, read first-hand). Available: 3.3L twin-turbocharged V6, 365 hp / 376 lb-ft, RWD or AWD (Genesis USA window sticker, 2025 G70 3.3T Sport Advanced AWD, read first-hand). No 2.0L engine is offered on the 2025 US car', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2025 from primary sources read first-hand this run. Genesis USA\'s own window stickers for 2025 US cars print the powertrains outright: the 2.5T car carries a <b>2.5T Inline 4 Turbo GDI (300 HP / 311 lb.-ft)</b> and the 3.3T Sport Advanced carries a <b>3.3L Twin Turbo V6 (365 HP / 376 lb.-ft)</b>, each with an <b>8-speed Automatic Transmission</b> and a Brembo Braking System. The EPA independently certifies the 2025 car in exactly these two engine sizes (2.5L 4-cyl and 3.3L 6-cyl, each RWD and AWD, all Auto (S8)) — see the fuel entry. <b>The 3.3T trap, stated carefully:</b> the V6 IS a 2025 car — EPA-certified and sticker-sold for 2025 — whatever later model years do with it; do not let later-year V6-drop coverage talk you out of 2025 3.3T parts, and do not use this entry to assert the V6 for any other year. <b>Engine-split warning:</b> the two engines share almost no service parts — filters, plugs, capacities and fluids split by engine throughout this layer; never order off the other engine\'s entry. <b>Fences:</b> the G80 and GV70 are different picker models, and the discontinued 2.0L T-GDI (2019-2023 in the live layer) is not a 2025 engine. Grey rows.'
},
{
partId: 'oil-filter', make: 'Genesis', model: 'G70', motor: 'Gas', engine: '2.5L T-GDI', y0: 2025, y1: 2025,
title: 'Oil Filter — 2025 Genesis G70 (2.5L T-GDI / 2.5T — Number HELD For 2025, Order By VIN)',
oemBrand: 'Genesis spec', oemPart: 'Engine oil filter (each) — number HELD for 2025, see companion',
rows: [
{ brand: 'Genesis spec', part: 'Engine oil filter (each) — number HELD for 2025, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Engine oil filter (each) — number HELD for 2025, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2025: no Genesis/Hyundai primary source read this run prints a 2025 2.5T filter number, so none is headlined. This is not a new gap — the live layers held the 2.5T filter on BOTH sides of 2025 (the live 2019-2024 layer\'s research held it for 2024, the only earlier 2.5T year, and Batch 1170 held it for 2026), so there is no verified 2.5T number at ANY year in this catalog to carry. <b>Warnings:</b> do NOT order the 2.0T car\'s spin-on can (Hyundai 26300-35505, live 2019-2023) for this engine — the 2.0L is a different, discontinued engine — and do NOT order the 3.3T cartridge (own entry) either; the two 2025 engines do not share a filter. Match the filter removed or confirm by VIN at a Genesis parts counter. Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Genesis', model: 'G70', motor: 'Gas', engine: '3.3L T-GDI V6', y0: 2025, y1: 2025,
title: 'Oil Filter (Cartridge) — 2025 Genesis G70 (3.3L T-GDI V6 / 3.3T — CARRIED From The Live 2019-2024 G70 Layer)',
oemBrand: 'Genesis spec', oemPart: 'Cartridge element (each) — number CARRIED from the live 2019-2024 G70 3.3T layer, see companion; number held in companion',
rows: [
{ brand: 'Genesis spec', part: 'Cartridge element (each) — number CARRIED from the live 2019-2024 G70 3.3T layer, see companion; number held in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Cartridge element (each) — number CARRIED from the live 2019-2024 G70 3.3T layer, see companion; number held in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2025 verification. SOURCE LAYER: carried from the live 2019-2024 G70 layer BELOW 2025 (the live 2026 layer above carries the same figure the same way). No 2025 Genesis primary source read this run prints a filter number. CARRIED CONTEXT (labelled): the live G70 oil-filter entry for this engine (2019-2024) records the cartridge element as Hyundai/Kia <b>26320-3LTA0</b>, named for the Genesis G70 3.3 T-Gdi by name in the Purflux/Sogefi manufacturer catalog (maker crosses FRAM CH12240ECO, MAHLE OX1048D), with engine oil per the Genesis manual of <b>SAE 5W-30, ACEA A5/B5, 7.29 US qt</b> drain-and-refill (2024 book). That number is named here only as carried context, never as a 2025 headline. <b>Trap:</b> this engine has NO spin-on filter — do not order the discontinued 2.0T\'s can, and do not assume the 2.5T car takes this cartridge. Confirm by VIN before buying. Grey rows.'
},
{
partId: 'spark-plugs', make: 'Genesis', model: 'G70', motor: 'Gas', engine: '2.5L T-GDI', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Genesis G70 (2.5L T-GDI / 2.5T — Number HELD For 2025 — Set Of 4, Order By VIN)',
oemBrand: 'Genesis spec', oemPart: 'Spark plugs (set of 4) — number HELD for 2025, see companion',
rows: [
{ brand: 'Genesis spec', part: 'Spark plugs (set of 4) — number HELD for 2025, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Spark plugs (set of 4) — number HELD for 2025, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2025: no primary source read this run prints a 2025 2.5T plug number, so none is headlined — the job quantity is the only headline (<b>set of 4</b>; this is a four-cylinder engine, and a single plug is never the job). There is no 2.5T plug at ANY year in this catalog to carry — both adjacent layers held it too (the live 2019-2024 layer\'s research and Batch 1170 for 2026). <b>Warnings:</b> the live 2.0T plug (Hyundai 18857-09085 / NGK SILZKR8H9G, 2021-2023) belongs to the discontinued 2.0L engine and is NOT asserted for this car, and the 3.3T plug (own entry) is a different plug in a different quantity. Order by VIN and match the number on a plug removed from the car. Buy the genuine plug when the number is confirmed — counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Genesis', model: 'G70', motor: 'Gas', engine: '3.3L T-GDI V6', y0: 2025, y1: 2025,
title: 'Spark Plugs — 2025 Genesis G70 (3.3L T-GDI V6 / 3.3T — Number HELD For 2025 — Set Of 6, Order By VIN)',
oemBrand: 'Genesis spec', oemPart: 'Spark plugs (set of 6) — number HELD for 2025, see companion',
rows: [
{ brand: 'Genesis spec', part: 'Spark plugs (set of 6) — number HELD for 2025, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Spark plugs (set of 6) — number HELD for 2025, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2025: no primary source read this run prints a 2025 plug number, so none is headlined — the job quantity is the only headline (<b>set of 6</b>; this is a V6, and a single plug is never the job). The earlier-year pairing is named here only as do-not-carry context: <b>18852-09070 (NGK stock 97976, dealer-only)</b> is verified in this catalog for the G70 3.3T at 2019-2022 ONLY — the live 2019-2024 layer itself holds 2023-2024 and Batch 1170 held 2026, so it is not asserted for 2025 either; 2025 sits inside that same held span on both sides. The live entry also records the Genesis schedule interval of <b>42,000 miles</b> for the turbo cars, carried here as schedule context, not 2025 verification. <b>Warnings:</b> do not substitute the 2.0T or 2.5T plugs. Order by VIN and match the number on a plug removed from the car; buy genuine — counterfeit risk is judged on seller and listing evidence, never price alone. Grey rows are placeholders only.'
},
{
partId: 'coolant-antifreeze', make: 'Genesis', model: 'G70', y0: 2025, y1: 2025,
title: 'Coolant / Antifreeze — 2025 Genesis G70 (Phosphate-Based Ethylene Glycol P-HOAT — CARRIED From The Live 2019-2024 G70 Layer, Capacities Split By Engine)',
oemBrand: 'Genesis spec', oemPart: 'Phosphate-based ethylene glycol coolant (P-HOAT) for aluminum radiator — CARRIED from the live 2019-2024 G70 layer, see companion; bottle number held in companion',
rows: [
{ brand: 'Genesis spec', part: 'Phosphate-based ethylene glycol coolant (P-HOAT) for aluminum radiator — CARRIED from the live 2019-2024 G70 layer, see companion; bottle number held in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Phosphate-based ethylene glycol coolant (P-HOAT) for aluminum radiator — CARRIED from the live 2019-2024 G70 layer, see companion; bottle number held in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2025 verification. SOURCE LAYER: carried from the live 2019-2024 G70 layer BELOW 2025 (the live 2026 layer above carries the same spec and capacities the same way). No 2025 Genesis primary source read this run prints a coolant spec or capacity. CARRIED CONTEXT (labelled): the live G70 coolant entry (2019-2024, from the 2023 and 2024 Genesis manuals\' lubricants tables) specifies a <b>mixture of antifreeze and water — phosphate-based ethylene glycol coolant for an aluminum radiator</b> (the pink P-HOAT family), first change at 120,000 miles or 120 months, then every 30,000 miles / 24 months. <b>Capacities split by engine and never blend:</b> the 2024 book prints <b>2.5T 8.9 L</b> and <b>3.3T 10.5 L</b>, plus a separate liquid-cooled-intercooler circuit on the 2.5T; the 2023 book prints the 3.3T at 9.84 US qt — the two books\' 3.3T figures are both recorded in the live entry and are NOT reconciled here. Hyundai\'s genuine bottle for this chemistry (Long Life Coolant 00232-19010, concentrate) is named in the live entry as the genuine bottle only, never tied to the G70 by name, so it is not headlined here either. <b>Traps:</b> never green/universal or orange OAT coolant, never mix chemistries. Confirm in the 2025 book before buying. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Genesis', model: 'G70', y0: 2025, y1: 2025,
title: 'Transmission Fluid — 2025 Genesis G70 (8-Speed Automatic Verified For 2025 — ATF SP-IV-RR, 9.72 US qt CARRIED From The Live 2019-2024 G70 Layer)',
oemBrand: 'Genesis spec', oemPart: 'GS ATF SP-IV-RR — 9.72 US qt (9.2 L) total capacity — CARRIED from the live 2019-2024 G70 layer; gearbox verified for 2025, see companion',
rows: [
{ brand: 'Genesis spec', part: 'GS ATF SP-IV-RR — 9.72 US qt (9.2 L) total capacity — CARRIED from the live 2019-2024 G70 layer; gearbox verified for 2025, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'GS ATF SP-IV-RR — 9.72 US qt (9.2 L) total capacity — CARRIED from the live 2019-2024 G70 layer; gearbox verified for 2025, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2025: the gearbox itself — the EPA certifies every 2025 G70 configuration as <b>Auto (S8)</b> and both Genesis window stickers read first-hand this run print an <b>8-speed Automatic Transmission</b> for the 2.5T and 3.3T cars alike. CARRIED CONTEXT (labelled, not 2025 verification; SOURCE LAYER: the live 2019-2024 G70 layer below 2025 — the live 2026 layer above carries the same spec the same way): the live G70 transmission-fluid entry (2019-2024, from the 2023 and 2024 manuals\' lubricants tables, which agree) specifies <b>GS ATF SP-IV-RR — Genesis/Hyundai genuine ATF SP-IV-RR, or another brand meeting that specification approved by Genesis</b>, total capacity <b>9.72 US qt (9.2 L)</b> (a service fill takes less). <b>Traps:</b> SP-IV-RR is the rear-drive 8-speed fluid — it is NOT interchangeable with the front-drive SP-IV/SP4M-1 bottles, and generic multi-vehicle ATF is not the spec. Confirm by VIN before buying. Grey rows are placeholders only.'
},
{
partId: 'differential-fluid', make: 'Genesis', model: 'G70', y0: 2025, y1: 2025,
title: 'Differential Fluid — 2025 Genesis G70 (Hypoid Gear Oil API GL-5 SAE 75W-85 — CARRIED From The Live 2024 G70 Entry, Capacities Split By Engine And LSD)',
oemBrand: 'Genesis spec', oemPart: 'Hypoid Gear Oil API GL-5 SAE 75W-85 — CARRIED from the live 2024 G70 entry, see companion for the split capacities',
rows: [
{ brand: 'Genesis spec', part: 'Hypoid Gear Oil API GL-5 SAE 75W-85 — CARRIED from the live 2024 G70 entry, see companion for the split capacities', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Hypoid Gear Oil API GL-5 SAE 75W-85 — CARRIED from the live 2024 G70 entry, see companion for the split capacities', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2025 verification. SOURCE LAYER: carried from the live 2024-only G70 differential entry BELOW 2025 (the only G70 manual whose differential table was read for the live layers; the live 2026 layer above carries the same figures the same way). No 2025 Genesis primary source read this run prints a differential fluid or capacity. CARRIED CONTEXT (labelled): the live 2024 entry records rear differential <b>without LSD: 1.2 L (2.5T) / 1.3 L (3.3T)</b> and <b>with LSD: 1.3 L (2.5T) / 1.4 L (3.3T)</b> of <b>API GL-5 SAE 75W-85</b> hypoid gear oil, the LSD cars taking the friction-modified LSD-spec oil (the open-diff oil is not a substitute), and the front differential (AWD) at 0.7 L of the same GL-5 75W-85. <b>The split is the trap:</b> engine AND LSD status both change the fill — check which rear differential your car has before buying. A 2025 book read is still owed. Grey rows.'
},
{
partId: 'car-battery-12v', make: 'Genesis', model: 'G70', y0: 2025, y1: 2025,
title: '12V Battery — 2025 Genesis G70 (H7 / 94R AGM, 80 Ah — CARRIED From The Live 2019-2024 G70 Layer)',
oemBrand: 'Genesis spec', oemPart: 'H7 (94R) AGM, 80 Ah (each) — CARRIED from the live 2019-2024 G70 layer',
rows: [
{ brand: 'Genesis spec', part: 'H7 (94R) AGM, 80 Ah (each) — CARRIED from the live 2019-2024 G70 layer', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'H7 (94R) AGM, 80 Ah (each) — CARRIED from the live 2019-2024 G70 layer', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED — labelled honestly, not 2025 verification. SOURCE LAYER: carried from the live 2019-2024 G70 layer BELOW 2025 (the live 2026 layer above carries the same size the same way). No 2025 Genesis primary source read this run prints a battery size. CARRIED CONTEXT (labelled): the live G70 battery entry (2019-2024) records, from Varta\'s OE application catalog and US battery records, an <b>AGM battery, 80 Ah / 800 A, 315 x 175 x 190 mm, positive on the right — the H7 case (BCI 94R)</b> — the same battery for the 2.0T and 3.3T cars of that layer, mounted in the <b>trunk</b>, not under the hood. <b>Match the size and rating printed on your current battery\'s label</b> and replace AGM with AGM. <b>Trap carried from the live layer:</b> smaller H5 claims circulate online for other markets and conflict with the OE catalog data for this car. Grey rows.'
},
{
partId: 'fuel', make: 'Genesis', model: 'G70', y0: 2025, y1: 2025,
title: 'Fuel — 2025 Genesis G70 (Premium Gasoline, EPA — Combined 24 MPG (2.5T RWD) To 19 MPG (3.3T AWD), Tank 15.8 gal — Verified For 2025, Split By Engine And Drive)',
oemBrand: 'Genesis spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2025 listing) — 3.3L AWD: 19 MPG combined (17 city / 23 hwy), 300 miles range, tank 15.8 gal, $3,550 annual fuel cost (EPA page read first-hand); other configurations split in companion',
rows: [
{ brand: 'Genesis spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2025 listing) — 3.3L AWD: 19 MPG combined (17 city / 23 hwy), 300 miles range, tank 15.8 gal, $3,550 annual fuel cost (EPA page read first-hand); other configurations split in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genesis spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2025 listing) — 3.3L AWD: 19 MPG combined (17 city / 23 hwy), 300 miles range, tank 15.8 gal, $3,550 annual fuel cost (EPA page read first-hand); other configurations split in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2025 from primary sources read first-hand this run — ALL FOUR configurations were opened first-hand on the EPA 2025 G70 page this run (unlike the 2026 layer, where three configurations rested on search listings). EPA FuelEconomy.gov certifies the <b>2025 Genesis G70 AWD, 3.3 L, 6 cyl, Auto (S8), Premium Gasoline</b> at <b>19 MPG combined (17 city / 23 hwy), 300 miles total range, tank 15.8 gallons, $3,550 annual fuel cost, $5.92 per 25 miles</b> (mobile vehicle page, read first-hand). <b>The other three 2025 configurations, read first-hand on the same EPA page:</b> 2.5L RWD <b>24 MPG combined (21/29), 379 miles range, $2,800/yr</b>; 2.5L AWD <b>23 (20/28), 363 miles, $2,950/yr</b>; 3.3L RWD <b>20 (17/25), 316 miles, $3,400/yr</b> — all Premium Gasoline, all Auto (S8). The Genesis window stickers read this run print the matching EPA figures on the cars themselves (23 combined on the 2.5T AWD sticker; 19 on the 3.3T AWD sticker). <b>Never blend them:</b> the 2.5T and 3.3T ratings differ by up to 5 MPG combined, and AWD costs 1 MPG on each engine. Annual-cost figures move with EPA fuel-price dates (the stickers print $2,750 and $3,350 for the two AWD cars at their print dates), so the MPG / range / tank figures are the stable record. <b>Fence:</b> the G80 and GV70 EPA lines are different cars. This entry exists so the spec is on the record — there is nothing to order. Grey rows by design.'
}
], [2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,24329,24330,24331,24332,24333,24334,24335,24336,24337,24338,24389,24390,24391,24392,24393,24394,24395,24396,24397,24398]);
