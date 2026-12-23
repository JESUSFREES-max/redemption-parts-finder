RPF_REGISTER("g|188", [
{
partId: 'oil-filter', make: 'Ram', model: '2500', y0: 2019, y1: 2024,
title: 'Oil Filter — 2019–2024 Ram 2500 (6.4L Hemi V8)',
oemBrand: 'Mopar (OEM)', oemPart: 'MO-339 (04892339AA)',
rows: [
{ brand: 'Mopar (OEM)', part: 'MO-339 (04892339AA)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=Mopar+MO-339+Oil+Filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '57060', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/145873070806?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'PH10060', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/920196973245?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter — Mopar <b>MO-339</b> (04892339AA, current suffix 4892339BE), verified for the 2500 6.4L by name in maker lookup data (WIX 57060 is its cross; the FRAM row is interchange-grade). Oil: 0W-40 full synthetic MS-A0921, 7.0 qt. <b>Traps:</b> MO-899 is the SRT car 6.4L filter, the Pentastar cartridge does not fit this truck, and 5083285AA is the Cummins diesel filter.'
},
{
partId: 'oil-filter', make: 'Ram', model: '3500', motor: 'Gas', engine: '6.4L', y0: 2019, y1: 2024,
title: 'Oil Filter — 2019–2024 Ram 3500 (6.4L Hemi V8)',
oemBrand: 'Mopar (OEM)', oemPart: 'MO-339 (04892339AA)',
rows: [
{ brand: 'Mopar (OEM)', part: 'MO-339 (04892339AA)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=Mopar+MO-339+Oil+Filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: '57060', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/145873070806?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'PH10060', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/920196973245?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter — Mopar <b>MO-339</b> (04892339AA), verified for the 3500 6.4L by name in WIX application data (WIX 57060 is its cross). Ram publishes one HD program for the 2500/3500, and every source names both trucks with this number. Oil: 0W-40 full synthetic, 7.0 qt. <b>Traps:</b> MO-899 is the SRT-car / older-truck 6.4 filter with the wrong thread, the Pentastar cartridge does not fit, and 5083285AA is the Cummins diesel filter (see that entry).'
}
], [741,957]);
RPF_REGISTER("g|334", [
// Batch 205 (Mazda CX-90 2024-25 + CX-70 2025 DEPTH x9 — coolant x2, brake fluid x2, 12V battery x4, CX-90 engine air filter x1; research batch205-research-cx90-cx70.md — CX-90/CX-70 owner's manuals read directly (Lubricant Quality + Electrical System tables), Mazda FL-22 bulletin 01-002/16 for bottle 0000-77-508E-20, Mazda Service Alert SA-029-25a for the PHEV Q-85 battery, WIX application data pairing WA12004 with OE PXFV133A0 for the CX-90 in both engines. Brake-fluid entries publish NO DOT grade — neither manual prints one, and secondary sources conflict (disclosed on the entries). HELD: oil filters all (Batch 93 conflict unresolved — PY8W/1WPY vs MAHLE OC338 vs 51348-family, no primary by-name line), CX-70 engine air filter (only a non-primary guide names it), wiper blades both cars (Bosch maker fitment 26/17/12 vs a Mazda dealer's Bosch guide at 26/20/14). ALL ROWS GREY) built 2026-12-07.
{
partId: 'coolant-antifreeze', make: 'Mazda', model: 'CX-90', y0: 2024, y1: 2025,
title: 'Coolant / Antifreeze — 2024–2025 Mazda CX-90 (all engines)',
oemBrand: 'Mazda (OEM spec)', oemPart: 'FL-22 (Mazda 0000-77-508E-20)',
rows: [
{ brand: 'Mazda (OEM)', part: '0000-77-508E-20 (FL-22 Premix)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mazda (OEM)', part: '0000-77-508E-20 (FL-22 Premix)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the CX-90 owner\'s manual\'s Lubricant Quality table (both the 3.3L book and the PHEV book, read directly) says <b>FL-22 type</b> coolant, and Mazda\'s FL-22 bulletin names the pre-mixed gallon bottle <b>0000-77-508E-20</b> — it goes in as-is, <b>do NOT add water</b>. Capacities differ by powertrain: <b>3.3L engine 10.0 L</b> (11.1 L on the large-towing-capacity spec) plus a separate <b>5.4 L charge-air-cooler circuit</b>; <b>PHEV engine 9.2 L plus a 6.5 L EV-system circuit</b>. First replacement at 120,000 miles / 10 years, then every 60,000 miles / 5 years. <b>Traps:</b> the cap carries an FL22 mark for a reason — Mazda warns coolant other than FL-22 can seriously damage the engine and cooling system; never mix in universal or green IAT coolant. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Mazda', model: 'CX-70', y0: 2025, y1: 2025,
title: 'Coolant / Antifreeze — 2025 Mazda CX-70 (all engines)',
oemBrand: 'Mazda (OEM spec)', oemPart: 'FL-22 (Mazda 0000-77-508E-20)',
rows: [
{ brand: 'Mazda (OEM)', part: '0000-77-508E-20 (FL-22 Premix)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mazda (OEM)', part: '0000-77-508E-20 (FL-22 Premix)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — verified in the CX-70\'s OWN manual, not copied from the CX-90: its Lubricant Quality table says <b>FL-22 type</b>, and Mazda\'s FL-22 bulletin names the pre-mixed gallon bottle <b>0000-77-508E-20</b> — it goes in as-is, <b>do NOT add water</b>. Capacities from the CX-70 book: <b>3.3L engine 10.0 L</b> (11.1 L large-towing spec) plus <b>5.4 L for the charge-air-cooler circuit</b>; <b>PHEV engine 9.2 L</b> (its EV-system circuit is separate). First replacement at 120,000 miles / 120 months, then every 60,000 miles / 60 months. <b>Traps:</b> Mazda warns coolant other than FL-22 can seriously damage the engine and cooling system; never mix chemistries. No verified specific listing yet — grey rows.'
},
{
partId: 'ev-system-coolant', make: 'Mazda', model: 'CX-70', motor: 'Plug-In Hybrid', engine: '2.5L PHEV', y0: 2025, y1: 2025,
title: 'EV System Coolant — 2025 Mazda CX-70 PHEV (FL-22, 6.5 L Separate Circuit)',
oemBrand: 'Mazda', oemPart: 'FL-22 (Mazda 0000-77-508E-20)',
rows: [
{ brand: 'Mazda', part: '0000-77-508E-20 (FL-22 Premix)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mazda', part: '0000-77-508E-20 (FL-22 Premix)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'PHEV only — this is the SEPARATE EV-system cooling circuit, not the engine circuit in the existing coolant entry. The PHEV book gives its capacity as <b>≈6.5 L (6.9 US qt)</b> of <b>FL-22 type</b> coolant (pre-mixed bottle 0000-77-508E-20, do NOT add water), first replacement at <b>120,000 miles / 180 months</b>, then every 60,000 miles / 60 months — note the EV circuit\'s first-change clock (180 months) is LONGER than the engine coolant\'s (120 months). High-voltage system: leave service to a qualified shop. No verified specific listing yet — grey rows.'
}
], [1987,1988,6078]);
RPF_REGISTER("g|375", [
{
partId: 'brake-fluid', make: 'Acura', model: 'MDX', y0: 2022, y1: 2025,
title: 'Brake Fluid — 2022–2025 Acura MDX',
oemBrand: 'Acura (OEM)', oemPart: '08798-9008 (Heavy Duty Brake Fluid DOT 3)',
rows: [
{ brand: 'Acura (OEM)', part: '08798-9008', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Acura (OEM)', part: '08798-9008', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The manual specifies <b>Acura Heavy Duty Brake Fluid DOT 3</b> — Honda service information names the DOT 3 bottle as <b>08798-9008</b>. DOT 4 from a sealed container is a temporary top-up only per Honda practice; never DOT 5 silicone. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Acura', model: 'RDX', y0: 2019, y1: 2025,
title: 'Brake Fluid — 2019–2025 Acura RDX',
oemBrand: 'Acura (OEM)', oemPart: '08798-9008 (Heavy Duty Brake Fluid DOT 3)',
rows: [
{ brand: 'Acura (OEM)', part: '08798-9008', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Acura (OEM)', part: '08798-9008', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The RDX owner\'s manual specifies <b>Acura Heavy Duty Brake Fluid DOT 3</b> — Honda service information names the DOT 3 bottle as <b>08798-9008</b>. DOT 4 from a sealed container is a temporary top-up only; never DOT 5 silicone. No verified specific listing yet — grey rows.'
}
], [2196,2204]);
RPF_REGISTER("g|427", [
{
partId: 'transfer-case-fluid', make: 'Toyota', model: 'Land Cruiser', y0: 2024, y1: 2025,
title: 'Transfer Case Fluid — 2024–2025 Toyota Land Cruiser (Transfer Gear Oil LF)',
oemBrand: 'Toyota spec', oemPart: 'Toyota Genuine Transfer Gear Oil LF (bottle number held)',
rows: [
{ brand: 'Toyota spec', part: 'Transfer Gear Oil LF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota spec', part: 'Transfer Gear Oil LF', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the owner\'s manual specifies <b>Toyota Genuine Transfer Gear Oil LF</b> for the transfer case, capacity about <b>1.48 qt</b>. This is a dedicated transfer-case oil — do NOT substitute differential gear oil or ATF. <b>Held:</b> the bottle part number was not verified, so none is published. No verified specific listing yet — grey rows.'
},
{
partId: 'transfer-case-fluid', make: 'Lexus', model: 'GX 550', y0: 2024, y1: 2025,
title: 'Transfer Case Fluid — 2024–2025 Lexus GX 550 (Transfer Gear Oil LF 75W)',
oemBrand: 'Toyota spec', oemPart: 'Toyota Genuine Transfer Gear Oil LF (bottle number held)',
rows: [
{ brand: 'Toyota spec', part: 'Transfer Gear Oil LF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota spec', part: 'Transfer Gear Oil LF', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the owner\'s manual specifies <b>Toyota Genuine Transfer Gear Oil LF, SAE 75W</b> for the full-time 4WD transfer case, capacity <b>1.88 qt</b>. This is a dedicated transfer-case oil — do NOT substitute differential gear oil or ATF. <b>Held:</b> the bottle part number was not verified, so none is published. No verified specific listing yet — grey rows.'
}
], [2498,2508]);
RPF_REGISTER("g|468", [
{
partId: 'engine-oil', make: 'Land Rover', model: 'Range Rover', engine: '4.4L V8', y0: 2022, y1: 2025,
title: 'Engine Oil — 2022–2025 Land Rover Range Rover (P530 4.4L V8, 0W-30)',
oemBrand: 'Land Rover spec', oemPart: 'SAE 0W-30 — STJLR.03.5007',
rows: [
{ brand: 'Land Rover spec', part: '0W-30 STJLR.03.5007', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: '0W-30 STJLR.03.5007', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 4.4L gasoline V8 (P530, BMW-derived) takes <b>SAE 0W-30 meeting STJLR.03.5007</b>, from the L460 Owner\'s Handbook lubricants table — a DIFFERENT oil from the P400 six. <b>Trap:</b> do not fill this engine on BMW LL-01/L405 5.0 V8 habits — the handbook\'s JLR approval is the spec. No capacity printed (unverified). No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Land Rover', model: 'Discovery', engine: '2.0L Ingenium Diesel', y0: 2017, y1: 2021,
title: 'Engine Oil — 2017–2021 Land Rover Discovery (2.0L Ingenium Diesel, 0W-30)',
oemBrand: 'Land Rover spec', oemPart: 'SAE 0W-30 — STJLR.03.5007',
rows: [
{ brand: 'Land Rover spec', part: '0W-30 STJLR.03.5007', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Land Rover spec', part: '0W-30 STJLR.03.5007', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2.0L Ingenium DIESEL (Td4/Sd4) takes <b>SAE 0W-30 meeting STJLR.03.5007</b>, a low-ash oil the DPF requires — Discovery 5 lubricant tables name this exact spec for this engine. Where .03.5007 is genuinely unavailable, JLR\'s approved fallback is a 5W-30 meeting STJLR.03.5005 — not a generic diesel oil. This engine is known for oil dilution on short-trip DPF cycles: shorter change intervals than the book maximum are cheap insurance (mechanic\'s note, not a spec). <b>Capacity:</b> not printed (conflicting figures) — fill to the level check. No verified specific listing yet — grey rows.'
}
], [2728,2750]);
RPF_REGISTER("g|521", [
// Batch 287 — built 2026-12-08.
{
partId: 'key-fob-battery', make: 'Chevrolet', model: 'Bolt EV', motor: 'Electric', y0: 2017, y1: 2023,
title: 'Key Fob Battery — 2017–2023 Chevrolet Bolt EV (CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2032 (or equivalent)',
rows: [
{ brand: 'GM spec', part: 'CR2032 coin cell', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2032 coin cell', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Bolt EV remote key takes a <b>CR2032 or equivalent</b> — the Owner\'s Manual\'s Battery Replacement procedure: \'Insert the new battery, positive side facing the back cover... Replace with a CR2032 or equivalent battery.\' Replace it when the DIC displays <b>REPLACE BATTERY IN REMOTE KEY</b>. The battery is not rechargeable, and the manual warns to always replace it with the correct type (an incorrect type can create a risk of battery explosion). A dead fob is not a dead car: put the transmitter in the center-console backup location, buttons facing down, and the car will start. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Chevrolet', model: 'Bolt EUV', motor: 'Electric', y0: 2022, y1: 2023,
title: 'Key Fob Battery — 2022–2023 Chevrolet Bolt EUV (CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2032 (or equivalent)',
rows: [
{ brand: 'GM spec', part: 'CR2032 coin cell', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2032 coin cell', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Bolt EUV remote key takes a <b>CR2032 or equivalent</b> — from the EUV\'s own Owner\'s Manual\'s Battery Replacement procedure: \'Insert the new battery, positive side facing the back cover... Replace with a CR2032 or equivalent battery.\' Replace it when the DIC displays <b>REPLACE BATTERY IN REMOTE KEY</b>. The battery is not rechargeable, and the manual warns to always replace it with the correct type (an incorrect type can create a risk of battery explosion). A dead fob is not a dead car: put the transmitter in the center-console backup location, buttons facing down, and the car will start. (Same cell as the Bolt EV — but that is confirmed here from the EUV\'s own manual, not assumed from the sister car.) No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Nissan', model: 'Sentra', engine: '2.0L', y0: 2020, y1: 2025,
title: 'Key Fob Battery — 2020–2025 Nissan Sentra (CR2032 Intelligent Key)',
oemBrand: 'Nissan spec', oemPart: 'CR2032 (or equivalent)',
rows: [
{ brand: 'Nissan spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The Sentra manual\'s Intelligent Key battery section (verified in the 2024 manual, p.8-23) states: "Recommended battery: <b>CR2032 or equivalent</b>." Remove the mechanical key, split the case at the corner slit with a cloth-wrapped flathead, and fit the new cell with the <b>+ side facing the bottom of the lower half</b>. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Mazda', model: 'CX-50', engine: '2.5L', y0: 2023, y1: 2024,
title: 'Key Fob (Transmitter) Battery — 2023–2024 Mazda CX-50 (2.5L, CR2032)',
oemBrand: 'Mazda spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'Mazda spec', part: 'Key fob battery (CR2032)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mazda spec', part: 'Key fob battery (CR2032)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the CX-50 manual’s Key Battery Replacement section verifies: <b>replace only with the same type battery (CR2032 or equivalent)</b>, positive pole facing up. <b>Trap:</b> the previous-generation Mazda transmitter took a CR2025 — Mazda warns the wrong cell can make the transmitter malfunction, so do not carry the old car’s cell forward. A cell swap does not unpair the transmitter. Always read the old cell before buying. No verified specific listing — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Nissan', model: 'Rogue', engine: '2.5L', y0: 2021, y1: 2023,
title: 'Key Fob (Intelligent Key) Battery — 2021–2023 Nissan Rogue (2.5L: CR2032)',
oemBrand: 'Nissan spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'Nissan spec', part: 'Key fob battery (CR2032)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Key fob battery (CR2032)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the manuals\' Intelligent Key battery replacement procedure states it directly: <b>\'Recommended battery: CR2032 or equivalent\'</b> — one cell, installed with the <b>+ side facing the bottom of the case</b>, holding the cell by its edges (holding it across both faces seriously depletes it). Remove the mechanical key, split the case at the side slits, swap, snap shut, and test the buttons — a battery swap does not unpair the key. <b>Trap:</b> some older Nissan fobs take the thinner CR2025; this generation\'s key takes the CR2032. Always read the old cell before buying. No verified specific listing — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Chevrolet', model: 'Equinox', engine: '1.5L Turbo', y0: 2018, y1: 2022,
title: 'Key Fob (RKE Transmitter) Battery — 2018–2022 Chevrolet Equinox (1.5L Turbo, CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'GM spec', part: 'Key fob battery (CR2032)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Key fob battery (CR2032)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the transmitter Battery Replacement section verifies the cell directly: <b>replace with a CR2032 or equivalent battery</b> (read in the 2020 manual and confirmed in the 2022 manual). The battery is not rechargeable; do not touch the transmitter circuitry when changing it (manual caution), and a cell swap does not unpair the transmitter. <b>Always read the old cell before buying.</b> No verified specific listing — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Nissan', model: 'Altima', engine: '2.5L', y0: 2019, y1: 2024,
title: 'Key Fob (Intelligent Key) Battery — 2019–2024 Nissan Altima (2.5L: CR2032)',
oemBrand: 'Nissan spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'Nissan spec', part: 'Key fob battery (CR2032)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Key fob battery (CR2032)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the 2019 manual\'s Intelligent Key battery-replacement procedure names the cell outright: <b>recommended battery CR2032 or equivalent</b>, and the same fob carries through this scope. <b>Honest sourcing:</b> the CR2032 is manual-verified for this generation\'s fob; if a later-year fob in your hand opens to a different cell, the cell printed inside YOUR fob settles it — pop the fob and read the old cell before buying. The manual\'s procedure: remove the mechanical key, separate the case halves with a small screwdriver in the corner slit (cloth to protect the casing), swap the cell without touching the circuit or terminals. A battery swap does not unpair the key, and a dead fob still starts the car: hold the fob against the push-button ignition switch and press, per the manual. No verified specific listing — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Nissan', model: 'Altima', engine: '2.0L VC-Turbo', y0: 2019, y1: 2024,
title: 'Key Fob (Intelligent Key) Battery — 2019–2024 Nissan Altima (2.0L VC-Turbo: CR2032)',
oemBrand: 'Nissan spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'Nissan spec', part: 'Key fob battery (CR2032)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Key fob battery (CR2032)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Spec entry — the fob is a car-level part, so the L34 manual\'s Intelligent Key battery figure applies to the VC-Turbo car unchanged: <b>CR2032</b> (manual, Intelligent Key battery replacement; verified for this car family in the Batch 362/517 passes). Pry the fob halves apart at the slot, swap the cell with polarity matched to the old one, and snap the case fully closed — a half-seated case is the usual cause of a \'new battery, still dead\' complaint. A battery swap does not unpair the key; if the car still will not start afterward, hold the fob against the push-button ignition switch and press, per the manual, and suspect the 12V battery next. No verified specific listing — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Nissan', model: 'Kicks', y0: 2021, y1: 2024,
title: 'Key Fob Battery — 2021–2024 Nissan Kicks 1.6L (Intelligent Key CR2032)',
oemBrand: 'Nissan spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'Nissan spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: 'The manual\'s Intelligent Key section: <b>Recommended battery: CR2032 or equivalent</b>, + side facing the bottom of the lower part; remove the mechanical key first and pry the slit with a cloth-protected small flathead. Hold the cell by its edges. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Chevrolet', model: 'Blazer', y0: 2021, y1: 2024,
title: 'Key Fob Battery — 2021–2024 Chevrolet Blazer (CR2032 — Gas Car, Not EV CR2450)',
oemBrand: 'Chevrolet/GM spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'Chevrolet/GM spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet/GM spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: '2021/2024 remote-key sections: <b>CR2032 or equivalent</b>. <b>Trap:</b> Blazer EV takes CR2450 in live catalog — cells do not interchange; read old cell. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Buick', model: 'Envision', y0: 2019, y1: 2020,
title: 'Key Fob Battery — 2019–2020 Buick Envision (CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Genuine manuals directly prove <b>CR2032</b> 2019 and 2020 (2020 p.14; also 2017), positive side toward back cover. Scoped to consecutively proven years. No verified specific listing yet — grey rows.'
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
{
partId: 'key-fob-battery', make: 'Cadillac', model: 'Escalade', y0: 2019, y1: 2019,
title: 'Remote Key Battery — 2019 Cadillac Escalade (CR2032)',
oemBrand: 'GM spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 manual battery replacement section. <b>2023 ICE Escalade changed to CR2450</b> (verified in its own book) — year matters, check the old cell. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Cadillac', model: 'XT4', y0: 2019, y1: 2024,
title: 'Key Fob Battery — 2019–2024 Cadillac XT4 (CR2032, Positive Down)',
oemBrand: 'GM spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: '2019 GMNA 12017481 pp.35-36: separate transmitter halves with flat tool (not key slot), remove old battery without metal object, <b>new CR2032 positive side facing down</b> on back housing. 2023 manual pp.18-19 same CR2032/positive-down plus silicone mat positioning. Bracketed; 2024 fob page not independently extracted. Weak fob: car can start with key in transmitter pocket per DIC. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Infiniti', model: 'QX50', y0: 2019, y1: 2025,
title: 'Intelligent Key Battery — 2019–2025 Infiniti QX50 (CR2032, Plus Down)',
oemBrand: 'Infiniti spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'Infiniti spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manuals 2019 p.8-22, 2021, 2023 p.8-23 and 2024: recommended battery <b>CR2032 or equivalent</b>, remove mechanical key, cloth-wrapped small flathead in corner slit, hold battery by edges, <b>plus side faces the bottom of the lower part</b> — opposite of many fobs and of secondary guides saying plus up. Do not touch internal circuit/terminals. 2025 bracketed. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Cadillac', model: 'XT6', y0: 2020, y1: 2024,
title: 'Key Fob Battery — 2020–2024 Cadillac XT6 (CR2032, Positive Down)',
oemBrand: 'GM spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: '2020 manual transmitter battery CR2032 and 2024 GMNA 17373255 pp.13-14: flat tool in bottom center, not key slot, remove old battery without metal object, <b>new CR2032 positive side facing down</b>, silicone mat with no gaps. Dead fob: transmitter pocket start procedure in manuals. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Infiniti', model: 'QX55', y0: 2025, y1: 2025,
title: 'Intelligent Key Battery — 2025 Infiniti QX55 (CR2032, Plus Side Down)',
oemBrand: 'Infiniti spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'Infiniti spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.432-434: <b>CR2032 or equivalent</b>, mechanical key out, cloth-protected screwdriver in corner slit, hold by edges, <b>plus side faces bottom of lower part</b>. Coin-battery ingestion warnings apply. Fob numbers HELD. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'Cadillac', model: 'XT4', y0: 2025, y1: 2025,
title: 'Key Fob Battery — 2025 Cadillac XT4 (CR2032 — Carried From Live XT4 Verification)',
oemBrand: 'GM spec', oemPart: 'CR2032 or equivalent',
rows: [
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Disclosure: <b>CR2032</b> is carried from this catalog live 2019-2024 XT4 key-fob entry (XT4 manuals there: separate the transmitter halves with a flat tool, remove the old battery without a metal object, new CR2032 positive side facing down on the back housing). The 2025 fob page was not independently extracted this run, so the carry is stated plainly — the 2025 car uses the same rounded smart key family, and key references for that family agree on CR2032. <b>Trap:</b> a CR2025 found inside is the wrong, thinner cell fitted by a previous owner. No reprogramming is needed after a battery change. Grey rows.'
}
], [3146,3155,3830,7519,7581,7597,7701,8379,8866,8995,9549,9579,9702,9986,10034,10118,11827,16200]);
RPF_REGISTER("g|531", [
{
partId: 'cabin-air-filter', make: 'Volkswagen', model: 'ID. Buzz', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Cabin Air Filter (Interior Filter) — 2025 Volkswagen ID. Buzz (part number held)',
oemBrand: 'Volkswagen spec', oemPart: 'Interior filter (part number held)',
rows: [
{ brand: 'Volkswagen spec', part: 'Cabin / interior filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Volkswagen spec', part: 'Cabin / interior filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no cabin filter part number is printed for this van yet.</b> The ID. Buzz Owner\'s Manual\'s service scope lists the <b>interior filter</b> among the components changed as servicing work on this van, and VW\'s US maintenance schedule for the 2025 ID. Buzz puts the <b>cabin dust-and-pollen filter replacement at every 2 years</b>. There is NO engine air filter on this van (no combustion engine). <b>Held:</b> the filter\'s VW part number — no Volkswagen source retrieved this pass publishes it for the ID. Buzz, and aggregator pages attaching Golf-family filter numbers to this van were NOT verified from a VW source naming the Buzz, so none is printed. <b>Trap:</b> do not order an ID.4 or Golf cabin filter for this van on MEB-platform or brand logic alone. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'BMW', model: 'i4', motor: 'Electric', y0: 2022, y1: 2025,
title: 'Cabin Air Filter (Interior Filter / Microfilter) — 2022–2025 BMW i4 Gran Coupe (part number held)',
oemBrand: 'BMW spec', oemPart: 'Interior filter (part number held)',
rows: [
{ brand: 'BMW spec', part: 'Interior / cabin filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Interior / cabin filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no cabin filter part number is printed for this car yet.</b> The i4 Owner\'s Manual verifies the filter and its service frame: \' <b>The interior filter cleans the incoming fresh air or the circulated interior air in recirculation mode</b>\', and \'the manufacturer of the vehicle recommends having the interior filter changed during vehicle maintenance\' — it is also one of the time-dependent <b>microfilter/activated-charcoal filter</b> checks BMW calls out under Condition Based Service. There is no engine air filter on this car (no combustion engine). No BMW source retrieved this pass publishes the filter\'s part number, so none is printed — do not order a petrol 4 Series Gran Coupe filter on platform logic and call it verified for the i4. No verified specific listing yet — grey rows.'
}
], [3222,3348]);
RPF_REGISTER("g|554", [
{
partId: 'brake-fluid', make: 'Lucid', model: 'Gravity', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 Lucid Gravity (DOT grade held — change every 2 years / 24,000 miles)',
oemBrand: 'Lucid spec', oemPart: 'Brake fluid (DOT grade held — see note)',
rows: [
{ brand: 'Lucid spec', part: 'Brake fluid (grade held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lucid spec', part: 'Brake fluid (grade held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no DOT grade is printed for this SUV yet.</b> What Lucid itself verifies for the Gravity: the Owner\'s Manual (p.217) gives the full check and top-off procedure — remove the <b>rear underhood apron</b>, read the level on the outside of the reservoir <b>without removing the filler cap</b>, keep the fluid <b>at or below the MAX mark</b>, and top off only with <b>new fluid from a sealed, air-tight container</b> (opened or used fluid picks up moisture, which lowers the boiling point, thickens the fluid in cold weather and corrodes hydraulic parts; topping off is not required in normal operation, and a low-fluid notification while driving means stop safely and contact Lucid). Lucid\'s maintenance schedule replaces the brake fluid <b>every 2 years or 24,000 miles</b>. <b>Held:</b> the DOT grade — the Gravity manual text retrieved this pass names none, and the Lucid Air\'s DOT 4 was NOT carried across to this SUV. Read the grade on your reservoir cap or confirm with Lucid before buying fluid. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'BMW', model: 'i4', motor: 'Electric', y0: 2022, y1: 2025,
title: 'Brake Fluid — 2022–2025 BMW i4 Gran Coupe (DOT grade held — CBS time-dependent check)',
oemBrand: 'BMW spec', oemPart: 'Brake fluid (DOT grade held — see note)',
rows: [
{ brand: 'BMW spec', part: 'Brake fluid (grade held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Brake fluid (grade held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no DOT grade is printed for this car yet.</b> What the i4 Owner\'s Manual itself verifies: brake fluid is a <b>time-dependent maintenance item</b> under BMW\'s Condition Based Service system — after stationary periods with the vehicle battery disconnected, BMW directs owners to have \'time-dependent maintenance measures, e.g., <b>brake fluid</b> and microfilter/activated-charcoal filter checks\' performed by an authorized service center, because disconnected periods are not counted by the system. The manual retrieved this pass names <b>no DOT grade and no bottle part number</b> for the i4, and generic \'all BMWs take DOT 4 LV\' service-guide claims were NOT printed here as this car\'s spec. Read the grade on your reservoir cap or confirm with a BMW service center before buying fluid. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'BMW', model: 'iX', motor: 'Electric', y0: 2022, y1: 2025,
title: 'Brake Fluid — 2022–2025 BMW iX (DOT grade held — CBS time-dependent check)',
oemBrand: 'BMW spec', oemPart: 'Brake fluid (DOT grade held — see note)',
rows: [
{ brand: 'BMW spec', part: 'Brake fluid (grade held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Brake fluid (grade held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no DOT grade is printed for this SUV yet.</b> What the iX Owner\'s Manual itself verifies: brake fluid is a <b>time-dependent maintenance procedure</b> under BMW\'s Condition Based Service system — after stationary periods with the vehicle battery disconnected, BMW directs owners to have a service center update \'the time-dependent maintenance procedures, such as <b>checking brake fluid</b> and changing the microfilter/activated-charcoal filter\', because disconnected periods are not taken into account. The manual retrieved this pass names <b>no DOT grade and no bottle part number</b> for the iX, and generic \'all BMWs take DOT 4 LV\' service-guide claims were NOT printed here as this SUV\'s spec. Read the grade on your reservoir cap or confirm with a BMW service center before buying fluid. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'BMW', model: 'iX', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 BMW iX (DOT Grade HELD For 2026 — Held In The Live Layer Too; CBS Time-Dependent Check)',
oemBrand: 'BMW spec', oemPart: 'Brake fluid (DOT grade held — see note)',
rows: [
{ brand: 'BMW spec', part: 'Brake fluid (DOT grade held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'BMW spec', part: 'Brake fluid (DOT grade held — see note)', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly for 2026</b> — the headline itself is held, exactly as the live prior-year layer holds it. No primary source read this run — not the BMW press release, not BMW USA\'s pages, not EPA — publishes a DOT grade or a bottle part number for the 2026 iX, and no 2026 owner\'s manual was read, so none is printed; generic \'all BMWs take DOT 4 LV\' service-guide claims are NOT printed here as this SUV\'s spec. Carried context, labelled: the live 2022–2025 iX entry records from the iX Owner\'s Manual that brake fluid is a <b>time-dependent maintenance procedure</b> under BMW\'s Condition Based Service system — after stationary periods with the vehicle battery disconnected, BMW directs owners to have a service center update the time-dependent procedures, such as checking brake fluid. Read the grade on your reservoir cap or confirm with a BMW service center before buying fluid. Grey rows are placeholders only.'
}
], [3336,3345,3354,23944]);
RPF_REGISTER("g|1014", [
{
partId: 'engine-oil', make: 'Lexus', model: 'NX 350h', motor: 'Hybrid', y0: 2025, y1: 2025,
title: 'Engine Oil \u2014 2025 Lexus NX 350h (0W-16 ILSAC GF-6B, 4.5 qt With Filter)',
oemBrand: 'Lexus spec', oemPart: 'SAE 0W-16 GF-6B, 4.5 qt (4.3 L) with filter',
rows: [
{ brand: 'Lexus spec', part: '0W-16 ILSAC GF-6B motor oil', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: '0W-16 ILSAC GF-6B motor oil', price: '\u2014', where: 'eBay', nolisting: true },
],
companion: 'Manual pp.728-729: <b>ILSAC GF-6B, SAE 0W-16</b> recommended; <b>4.5 qt (4.3 L) with filter, 4.2 qt without</b>, reference \u2014 warm up, off, wait about 5 minutes, dipstick. 0W-20 may be used if 0W-16 unavailable but <b>must be replaced with 0W-16 next change</b>. P.568: low to refill-upper is 1.6 qt. Not the NX 350 turbo oil spec. Intervals in separate guide. Grey rows.'
},
{
partId: 'engine-oil', make: 'Lexus', model: 'RX 350h', motor: 'Hybrid', y0: 2025, y1: 2025,
title: 'Engine Oil — 2025 Lexus RX 350h (0W-16 ILSAC GF-6B, 4.5 qt With Filter)',
oemBrand: 'Lexus spec', oemPart: 'SAE 0W-16 GF-6B, 4.5 qt (4.3 L) with filter',
rows: [
{ brand: 'Lexus spec', part: '0W-16 ILSAC GF-6B motor oil', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: '0W-16 ILSAC GF-6B motor oil', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.567 RX350h: <b>4.5 qt. (4.3 L) with filter, 4.2 qt. (4.0 L) without</b>, reference. P.568: <b>ILSAC GF-6B, SAE 0W-16</b>; 0W-20 may be used if 0W-16 unavailable but <b>must be replaced with 0W-16 at next change</b>. P.472: low to refill-upper <b>1.6 qt. (1.5 L)</b>, reset oil maintenance in center display. TRAP: RX500h same pages is 5.6 qt 0W-20. Grey rows.'
}
], [11553,11578]);
RPF_REGISTER("g|1139", [
{
partId: 'fuel-tank', make: 'Buick', model: 'Envision', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 Buick Envision (FWD 15.9 gal vs AWD 16.1 gal)',
oemBrand: 'GM spec', oemPart: 'Fuel tank (each, by drivetrain/VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.304, a genuine drivetrain split: <b>front wheel drive 15.9 gal (60.2 L), all wheel drive 16.1 gal (60.9 L)</b> — the AWD tank is the bigger one here, so do not copy one figure across. Different capacities do not by themselves prove every tank, pump and sender part differs, and same-looking parts do not prove interchange: <b>NEEDS CONFIRMATION</b> by VIN. Tank, pump, sender and seal numbers HELD; seal audit owed. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Chevrolet', model: 'Blazer', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 Chevrolet Blazer (FWD 19.4 gal vs AWD 21.7 gal)',
oemBrand: 'GM spec', oemPart: 'Fuel tank (each, by drivetrain/VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.330, a big drivetrain split: <b>FWD 19.4 gal (73.4 L), AWD 21.7 gal (82.1 L)</b>. Different capacities do not prove every pump/sender part differs, nor does similar hardware prove interchange: <b>NEEDS CONFIRMATION</b> by VIN. Tank, pump, sender and seals HELD; seal audit owed. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Mazda', model: 'Mazda3', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 Mazda3 (FWD 13.2 gal vs AWD 12.7 gal)',
oemBrand: 'Mazda spec', oemPart: 'Fuel tank (each, by drivetrain/VIN) — number HELD',
rows: [
{ brand: 'Mazda spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mazda spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.10-64: U.S.A./Canada/Israel <b>FWD 50.0 L (13.2 US gal), AWD 48.0 L (12.7 gal)</b> (Mexico FWD 51.0 L is a different market line). All U.S. turbos and NA Carbon Edition are AWD per Spec Deck. Tank, pump, sender and seal numbers HELD; sedan/hatch and FWD/AWD interchange <b>NEEDS CONFIRMATION</b> by VIN. Grey rows.'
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
partId: 'fuel-tank', make: 'Chevrolet', model: 'Equinox', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 Chevrolet Equinox (FWD 14.8 gal / AWD 15.6 gal)',
oemBrand: 'GM spec', oemPart: 'Fuel tank (each, by drivetrain/VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.307: <b>FWD 14.8 gal (56.0 L), AWD 15.6 gal (59.0 L)</b> — two tanks by drivetrain, never order by model alone. Tank, pump, sender and seals HELD for GM catalog by VIN; earlier-generation interchange <b>NEEDS CONFIRMATION</b>, seal audit owed. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Cadillac', model: 'XT6', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 Cadillac XT6 (FWD 19.4 gal / AWD 21.7 gal)',
oemBrand: 'GM spec', oemPart: 'Fuel tank (each, by drivetrain/VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.365 splits capacity by drivetrain: <b>Front-Wheel Drive 19.4 gal (73.4 L), All-Wheel Drive 21.7 gal (82.1 L)</b> — do not order a tank, pump or sender without drivetrain and VIN. Numbers and seals HELD for GM catalog; interchange <b>NEEDS CONFIRMATION</b>, seal audit owed. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Buick', model: 'Enclave', engine: '2.5L Turbo', y0: 2025, y1: 2025,
title: 'Fuel Tank — 2025 Buick Enclave (FWD 19.4 gal / AWD 21.7 gal)',
oemBrand: 'GM spec', oemPart: 'Fuel tank (each, by drivetrain/VIN) — number HELD',
rows: [
{ brand: 'GM spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.333: <b>FWD 19.4 gal (73.0 L), AWD 21.7 gal (82.0 L)</b> — drivetrain decides capacity, so tank, pump, sender and seals are by VIN and HELD. FWD/AWD interchange <b>NEEDS CONFIRMATION</b>. Grey rows.'
},
{
partId: 'fuel-tank', make: 'Mazda', model: 'Mazda3', y0: 2026, y1: 2026,
title: 'Fuel Tank — 2026 Mazda3 (FWD 13.2 US gal vs AWD 12.7 US gal, Verified for 2026; Number HELD)',
oemBrand: 'Mazda spec', oemPart: 'Fuel tank (each, by drivetrain/VIN) — number HELD',
rows: [
{ brand: 'Mazda spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mazda spec', part: 'Fuel tank (each, by drivetrain/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Capacity <b>verified for 2026</b> in the genuine 2026 Mazda3 Owner Manual (8NR3-EA-25G) Capacities p.10-65: U.S.A./Canada/Israel <b>FWD 50.0 L (13.2 US gal), AWD 48.0 L (12.7 US gal)</b> (the Mexico FWD 51.0 L line is a different market). For 2026 every turbo and the Carbon Edition are AWD, the rest FWD (Mazda Newsroom). The tank part number itself is <b>HELD</b> — no number is printed in the book — and pump, sender and seal numbers are held with it; sedan/hatch and FWD/AWD interchange <b>NEEDS CONFIRMATION</b> by VIN. Grey rows.'
}
], [12345,12377,12499,12652,12737,12874,12961,18122]);
RPF_REGISTER("g|1334", [
{
partId: 'fuel-pump', make: 'Toyota', model: 'Camry', motor: 'Hybrid', engine: '2.5L Hybrid', y0: 2025, y1: 2025,
title: 'Fuel Pump — 2025 Toyota Camry Hybrid (Number Held)',
oemBrand: 'Toyota spec', oemPart: 'Fuel pump (each, by VIN) — number HELD',
rows: [
{ brand: 'Toyota spec', part: 'Fuel pump (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota spec', part: 'Fuel pump (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Tank capacity is verified at p.486 (<b>13 gal, 49.3 L</b>) and the refuelling system at p.208, but pump module design, sender integration and any Toyota number are <b>not printed</b> in the owner pages read — HELD by VIN. Do not extend a 2018-2024 pump number to the new-generation tank without a Toyota catalog check. Seal and flange gasket with the job. Grey rows.'
},
{
partId: 'fuel-pump', make: 'Toyota', model: 'Highlander', motor: 'Gas', engine: '2.4L Turbo', y0: 2025, y1: 2025,
title: 'Fuel Pump — 2025 Toyota Highlander 2.4L Turbo (Shut-Off System P.428; Number HELD)',
oemBrand: 'Toyota spec', oemPart: 'Fuel pump (each, by VIN) — number HELD',
rows: [
{ brand: 'Toyota spec', part: 'Fuel pump (each, by VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota spec', part: 'Fuel pump (each, by VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manual p.428 documents the <b>fuel pump shut off system</b>: when the engine stalls or an airbag inflates in a collision, the system <b>stops the supply of fuel to the engine</b>; restart by turning the switch to ACC or OFF and restarting — and if fuel has leaked on the ground the fuel system is damaged and must be repaired, do not restart. Pump module, sender and seal numbers HELD by VIN; tank is the live fuel-tank entry. Grey rows.'
}
], [14068,14383]);
RPF_REGISTER("g|1400", [
{
partId: 'coolant-reservoir', make: 'Lexus', model: 'UX 300h', motor: 'Hybrid', y0: 2025, y1: 2025,
title: 'Coolant Reservoirs — 2025 Lexus UX 300h (Two Reservoirs: Engine MAX/MIN, PCU F/L) — HELD',
oemBrand: 'Lexus spec', oemPart: 'Coolant reservoir (each, by circuit/VIN) — number HELD',
rows: [
{ brand: 'Lexus spec', part: 'Coolant reservoir (each, by circuit/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus spec', part: 'Coolant reservoir (each, by circuit/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '2025 UX 300h Owner Manual p.364, read first-hand: this car has <b>two</b> coolant reservoirs — the engine reservoir (cap, MAX line, MIN line) and the power control unit reservoir (cap, F line, L line) — and a fast level drop after topping up means check the radiator, hoses, both reservoir caps, drain cock and water pump, then have the dealer pressure-test the cap. Reservoir and cap numbers are not printed — HELD by VIN and by circuit; the two reservoirs are not assumed interchangeable. Grey rows.'
},
{
partId: 'coolant-reservoir', make: 'Toyota', model: 'Land Cruiser', motor: 'Hybrid', y0: 2026, y1: 2026,
title: 'Coolant Reservoir — 2026 Toyota Land Cruiser (2.4L Turbo Hybrid — HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Coolant reservoir (each, by circuit/VIN) — number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Coolant reservoir (each, by circuit/VIN) — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Coolant reservoir (each, by circuit/VIN) — number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> No reservoir number was verified for 2026 this run. This hybrid has more than one coolant circuit (engine and power control unit, live coolant entry) — identify which reservoir is on the car before ordering, and confirm by VIN. Grey rows are placeholders only.'
}
], [14754,20741]);
RPF_REGISTER("g|1495", [
{
partId: 'ac-refrigerant', make: 'Audi', model: 'Q3', y0: 2025, y1: 2025,
title: 'A/C Refrigerant — 2025 Audi Q3 (Type and Charge on the Engine-Compartment Sticker — HELD)',
oemBrand: 'Audi spec', oemPart: 'Refrigerant type/charge HELD (sticker governs)',
rows: [
{ brand: 'Audi spec', part: 'A/C refrigerant (by underhood sticker)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'A/C refrigerant (by underhood sticker)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The <b>2025 Owner\'s Manual (Fluids in the A/C system, printed p.90, read this run)</b> does NOT print a refrigerant type or charge for this car: the <b>sticker in the engine compartment provides the type and amount</b> of refrigerant and refrigerant oil, the book warns the <b>refrigerant is flammable</b> and that the system must only be serviced by qualified technicians, and the evaporator note (replacements must comply with SAE J2842 HFO-1234yf and R744) tells you the era, not your car\'s fill. Disclosure: this catalog\'s live 2019-2020 F3 entry records R1234yf for the early cars with the charge held to the OE label — that type is <b>not re-headlined for 2025</b> on the strength of the early cars alone. Read the sticker before any A/C work; this is a recover-and-charge-by-weight job, not a top-off can. Grey rows are placeholders only.'
},
{
partId: 'ac-refrigerant', make: 'Audi', model: 'Q7', y0: 2026, y1: 2026,
title: 'A/C Refrigerant — 2026 Audi Q7 (Type and Charge on the Engine-Compartment Sticker — HELD)',
oemBrand: 'Audi spec', oemPart: 'Refrigerant type/charge HELD (sticker governs)',
rows: [
{ brand: 'Audi spec', part: 'A/C refrigerant (by underhood sticker)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'A/C refrigerant (by underhood sticker)', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Held honestly:</b> as in the 2025 layer, the manual line for this car does NOT print a refrigerant type or charge — the <b>sticker in the engine compartment provides the type and amount</b>, and the refrigerant is flammable, so the system is serviced by qualified technicians only. No 2026 source read this run changes that. <b>Trap:</b> the live catalog\'s 2017 Q7 entry is an <b>R134a</b> car with gram charges — <b>none of that carries to 2026</b>. Read the sticker before any A/C work; this is a recover-and-charge-by-weight job, not a top-off can. Grey rows are placeholders only.'
}
], [15796,20380]);
RPF_REGISTER("g|1535", [
{
partId: 'thermostat', make: 'Hyundai', model: 'Santa Fe', engine: '2.5L Turbo', y0: 2026, y1: 2026,
title: 'Thermostat — 2026 Hyundai Santa Fe 2.5L Turbo (Number HELD)',
oemBrand: 'Hyundai', oemPart: 'Thermostat (each, by VIN) — number HELD, see companion',
rows: [
{ brand: 'Hyundai', part: 'Thermostat (each, by VIN) — number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Thermostat (each, by VIN) — number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Hyundai catalog line pinning a thermostat (or thermostat-housing / water-temperature-control assembly) number to the MX5 2.5T was verified — the same hold as this catalog\'s live 2024-2025 entry — so none is printed; on modern Smartstream engines the thermostat may be serviced as part of a housing assembly, and guessing the service form is how wrong parts get ordered. <b>System context (verified for 2026):</b> refill is the phosphate-based ethylene glycol coolant, 9.13 L system — see the coolant entry. Confirm the assembly form and number by VIN at a Hyundai parts counter. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Subaru', model: 'Outback', y0: 2026, y1: 2026,
title: 'Thermostat — 2026 Subaru Outback (Number HELD)',
oemBrand: 'Subaru', oemPart: 'Thermostat (each, by VIN) — number HELD, see companion',
rows: [
{ brand: 'Subaru', part: 'Thermostat (each, by VIN) — number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Thermostat (each, by VIN) — number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Subaru catalog line pinning a thermostat (or thermostat housing assembly) number to either 2026 engine was verified this run, so none is printed; on modern Subaru engines the thermostat may be serviced as part of a housing assembly, and guessing the service form is how wrong parts get ordered. <b>System context verified for 2026:</b> SUBARU Super Coolant, 8.7 US qt (2.5L) / 9.2 US qt (turbo) — see the coolant entries. Confirm the assembly form and number by VIN. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Honda', model: 'Pilot', engine: '3.5L V6 (J35Y8)', y0: 2026, y1: 2026,
title: 'Thermostat — 2026 Honda Pilot 3.5L V6 J35Y8 (Number HELD)',
oemBrand: 'Honda', oemPart: 'Thermostat (each, by VIN) — number HELD, see companion',
rows: [
{ brand: 'Honda', part: 'Thermostat (each, by VIN) — number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Thermostat (each, by VIN) — number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Honda catalog line pinning a thermostat number to the J35Y8 Pilot was verified for 2026 — the same hold as the live 2023-2025 entry — so none is printed rather than borrowed from the SOHC cars. <b>System context (verified for 2026):</b> refill is Honda Long Life Type 2 coolant, 2.03 US gal change including the reserve tank. Confirm by VIN at a Honda parts counter. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Subaru', model: 'Forester', engine: '2.5L', y0: 2026, y1: 2026,
title: 'Thermostat — 2026 Subaru Forester 2.5L (Number HELD)',
oemBrand: 'Subaru', oemPart: 'Thermostat (each, by VIN) — number HELD, see companion',
rows: [
{ brand: 'Subaru', part: 'Thermostat (each, by VIN) — number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Thermostat (each, by VIN) — number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no Subaru catalog line pinning a thermostat (or thermostat housing assembly) number to the 2026 car was verified this run, so none is printed; on modern Subaru engines the thermostat may be serviced as part of a housing assembly, and guessing the service form is how wrong parts get ordered. <b>System context:</b> SUBARU Super Coolant — see the coolant entry. Confirm the assembly form and number by VIN. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Toyota', model: 'Tacoma', motor: 'Turbo', engine: '2.4L Turbo', y0: 2026, y1: 2026,
title: 'Thermostat — 2026 Toyota Tacoma 2.4L Turbo i-FORCE (T24A-FTS — Number and Opening Temperature HELD)',
oemBrand: 'Toyota spec', oemPart: 'Thermostat (each, by VIN) — number HELD, see companion',
rows: [
{ brand: 'Toyota spec', part: 'Thermostat (each, by VIN) — number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota spec', part: 'Thermostat (each, by VIN) — number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no thermostat number or opening temperature for the 2026 truck was verified this run — the same hold as the live 2024-2025 entry, so neither is printed or borrowed from another T24A application. Confirm by VIN. Grey rows are placeholders only.'
},
{
partId: 'thermostat', make: 'Chevrolet', model: 'Equinox', motor: 'Gas', engine: '1.5L Turbo', y0: 2026, y1: 2026,
title: 'Thermostat — 2026 Chevrolet Equinox 1.5L Turbo (Number HELD)',
oemBrand: 'GM spec', oemPart: 'Thermostat (each, by VIN) — number HELD, see companion',
rows: [
{ brand: 'GM spec', part: 'Thermostat (each, by VIN) — number HELD, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Thermostat (each, by VIN) — number HELD, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no thermostat number, opening temperature, housing design or integrated-module form for the 2026 car was verified this run — the same hold as this catalog\'s live 2025 Equinox entry — so none is printed, and no conventional thermostat or housing is sold on habit for this generation. The cooling context IS verified for 2026 (own coolant entry): DEX-COOL 50/50 only, system 6.4 qt (6.1 L). Seal and gasket audit with any cooling work. Confirm by VIN. Grey rows are placeholders only.'
}
], [17105,17176,17224,17410,17840,17925]);
RPF_REGISTER("g|1829", [
{
partId: 'turbocharger', make: 'Chevrolet', model: 'Blazer', engine: '2.0L Turbo', y0: 2026, y1: 2026,
title: 'Turbocharger — 2026 Chevrolet Blazer 2.0L Turbo (LSY Only; Number HELD)',
oemBrand: 'GM spec', oemPart: 'Turbocharger (each, by VIN) — 2026 number HELD',
rows: [
{ brand: 'GM spec', part: 'Turbocharger (each, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM spec', part: 'Turbocharger (each, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>HELD honestly:</b> no GM primary source read this run pins a turbocharger number to the 2026 LSY, so none is printed. Verified context (GM Chevrolet Pressroom (pressroom.chevrolet.ca) 2026 Chevrolet Blazer Specifications, read first-hand this run / chevrolet.com 2026 Blazer model page, read first-hand this run): the 2.0L is a <b>turbocharged</b> direct-injection I-4 with automatic stop/start, standard on every 2026 trim — the turbo exists on every 2.0L car and on no 3.6L car (the V6 is naturally aspirated). Confirm the unit by VIN before ordering, and plan the oil/coolant feed seals the job disturbs once the number is confirmed. Grey rows are placeholders only.'
},
{
partId: 'turbocharger', make: 'Audi', model: 'Q3', y0: 2026, y1: 2026,
title: 'Turbocharger — 2026 Audi Q3 (Turbocharged Engine Verified; Unit Number HELD)',
oemBrand: 'Audi spec', oemPart: 'Turbocharger (each, by VIN) — 2026 number HELD',
rows: [
{ brand: 'Audi spec', part: 'Turbocharger (each, by VIN) — 2026 number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Audi spec', part: 'Turbocharger (each, by VIN) — 2026 number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'audiusa.com 2026 Audi Q3 inventory vehicle pages (Audi USA, read first-hand this run): the one 2026 engine is <b>Turbocharged</b> (I-4 DOHC / 16V / Direct Injection / Turbocharged) — the turbo exists on every 2026 US car. <b>HELD on the number:</b> no Audi primary source read this run pins a turbocharger unit number to the 2026 car, so none is printed and no prior-generation unit is carried forward. Confirm by VIN, and plan the oil/coolant feed seals the job disturbs once the number is confirmed. Grey rows are placeholders only.'
}
], [22813,22877]);
RPF_REGISTER("g|1936", [
{
partId: 'front-brake-rotors', make: 'Ford', model: 'F-250 Super Duty', y0: 2000, y1: 2000,
title: 'Front Brake Rotors — 2000 Ford F-250 Super Duty 7.3L Power Stroke Diesel (HELD)',
oemBrand: 'Ford', oemPart: 'Front Brake Rotors — number HELD',
rows: [
{ brand: 'Ford', part: 'Front Brake Rotors — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford', part: 'Front Brake Rotors — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no rotor number was verified in a primary Ford source read this run. Secondary Motorcraft leads conflict by 2WD Twin-I-Beam vs 4WD, SRW and stud thread — the split is real, the numbers are not verified. The 2000 F-250 is SRW-only; DRW rotor notes belong to the F-350. Confirm by VIN, drive and stud thread in the Ford catalog. Grey rows are placeholders only.'
},
{
partId: 'front-brake-rotors', make: 'Hyundai', model: 'Elantra', y0: 2013, y1: 2013,
title: 'Front Brake Rotors — 2013 Hyundai Elantra Sedan 1.8L Nu MPI (HELD)',
oemBrand: 'Hyundai', oemPart: 'Front Brake Rotors — number HELD',
rows: [
{ brand: 'Hyundai', part: 'Front Brake Rotors — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Front Brake Rotors — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the MD service manual specifications prove the rotor and pin its size — front disc brake: ventilated disc, disc O.D. Ø 280 mm (11.02 in), disc thickness 23 mm (0.91 in), service limit 21.4 mm (0.84 in) (Hyundai Elantra MD service manual, Brake System Specifications, read in this build) — but the manual prints no part number, and no candidate number was verified in a primary source. Specs are printed as specs only; the part number stays held. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (sources read in the 2026-12-17 whole-car research: the 2013 Elantra sedan Owner\'s Manual (US edition), the 2013 Elantra (MD) Hyundai service manual, and Hyundai TSBs/brochure material cited on the face of each entry) — no Hyundai catalog page tying a number to the 2013 Elantra 1.8L was read, so no number is printed rather than guessed. Grey rows are placeholders only — live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Honda', model: 'CR-V', y0: 2016, y1: 2016,
title: 'Front Brake Rotors - 2016 Honda CR-V 2.4L K24W9 (HELD)',
oemBrand: 'Honda', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'Honda', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front brake rotors ARE fitted - ventilated discs, 11.7 in (2WD) / 11.8 in (AWD) per the Honda Newsroom specifications (batch 1371 front-pads entry). That size split is exactly why no rotor number is printed from aftermarket cross-references alone: confirm drivetrain and measure the rotor on the car before ordering. Pads are 45022-T0A-A01 (batch 1371); rotors are priced per axle pair for the job. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-17 whole-car research for these batches: the 2016 CR-V Owners Manual Ver.3 00X31-T0A-6401, Honda service bulletins 16-011 / 11-053 / 24-073, and Honda dealer catalog pages) - no Honda catalog page tying a number to the 2016 CR-V 2.4L was read, so no number is printed rather than guessed. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Subaru', model: 'Forester', y0: 2017, y1: 2017,
title: 'Front Brake Rotors - 2017 Subaru Forester 2.5L FB25 (HELD)',
oemBrand: 'Subaru', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'Subaru', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front brake rotors ARE fitted; their diameter/thickness specification and number were not verified in a primary source read in this build, so neither is printed - rotors are measured (thickness and runout) before replacement is sold, then ordered by VIN as a pair. Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-18 whole-car research for batches 1413-1422: the 2017 Forester Owner\'s Manual A8220BE-A specification pages and the Subaru 2017 Forester media specifications, and Subaru dealer catalog searches via parts.subaru.com, which returned no number tied to this car for this part type). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Subaru', model: 'Forester', y0: 2015, y1: 2015,
title: 'Front Brake Rotors - 2015 Subaru Forester 2.5L FB25 (HELD)',
oemBrand: 'Subaru', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'Subaru', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front brake rotors ARE fitted; their number/dimensions were not verified in this build - a rotor is condemned on measured thickness/runout or damage evidence, never on appearance alone; rotors service by axle pair. Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-18 whole-car research for batches 1443-1447, and Subaru dealer catalog searches via parts.subaru.com, which returned no number tied to this car for this part type). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Honda', model: 'Accord', y0: 2013, y1: 2013,
title: 'Front Brake Rotors - 2013 Honda Accord 2.4L (HELD)',
oemBrand: 'Honda', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'Honda', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front brake rotors ARE fitted; their number/dimensions were not verified in this build - a rotor is condemned on measured thickness/runout or damage evidence, never on appearance alone; rotors service by axle pair. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-18 whole-car research for batches 1466-1470). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Honda', model: 'Accord', y0: 2017, y1: 2017,
title: 'Front Brake Rotors - 2017 Honda Accord 2.4L (HELD)',
oemBrand: 'Honda', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'Honda', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front brake rotors ARE fitted; their numbers/dimensions were not verified in this build - matched by VIN, condemned on measured thickness/runout, never resurfaced below minimum. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-18 whole-car research for batches 1486-1490). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Kia', model: 'Sorento', y0: 2020, y1: 2020,
title: 'Front Brake Rotors - 2020 Kia Sorento 3.3L V6 (HELD)',
oemBrand: 'Kia', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'Kia', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front brake rotors ARE fitted; their number and diameter were not verified in this build - rotor diameter is measured on the car before ordering, and rotors are priced as a pair per axle. Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-19 whole-car research for batches 1534-1538). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Toyota', model: 'Corolla', y0: 1998, y1: 1998,
title: 'Front Brake Rotors - 1998 Toyota Corolla 1.8L (HELD)',
oemBrand: 'Toyota', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'Toyota', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front brake rotors ARE fitted; their number was not verified in this build - a rotor is replaced on measured thickness and runout, never on appearance alone. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-19 whole-car research for batches 1549-1553). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Dodge', model: 'Grand Caravan', engine: '3.6L V6', y0: 2011, y1: 2014,
title: 'Front Brake Rotors - 2011-2014 Dodge Grand Caravan 3.6L V6 (Pentastar) (HELD)',
oemBrand: 'Dodge', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'Dodge', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Dodge', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front brake rotors ARE fitted; their number was not verified in this build for the 2011-2014 scope - the rotor diameter and form are measured from the rotor removed before ordering, and rotors are replaced in axle pairs on proven thickness or runout failure first. Held honestly: no number for this part was verified in a primary Mopar/FCA source read in this build (the 2026-12-20 whole-car research for batches 1624-1628, Grand Caravan fuel/HVAC/lighting/wipers/batteries/wheels + year-scoped brakes/electrical). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Front Brake Rotors - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front brake rotors ARE fitted; their number, diameter and thickness were not verified in this build - rotors are measured (diameter, thickness, runout) and ordered by VIN, per axle pair. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Toyota', model: 'Camry', y0: 2018, y1: 2024,
title: 'Front Brake Rotors - 2018-2024 Toyota Camry (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front brake rotors ARE fitted (diameter differs by trim/brake package); their numbers were not verified in this build - a rotor is condemned on measured thickness/runout evidence, renewed in pairs, and diameter is measured on the actual car before ordering. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-21 whole-car research for batches 1711-1715). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Honda', model: 'Civic', y0: 2016, y1: 2021,
title: 'Front Brake Rotors - 2016-2021 Honda Civic (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front brake rotors ARE fitted (rotor sizes differ by trim and engine - the Type R front rotors are larger than the standard cars); no rotor number was verified in this build - a rotor is condemned on measured thickness and runout against the service limits stamped on the rotor, by axle pair, never on appearance alone. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-21 whole-car research for batches 1731-1735). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Toyota', model: 'RAV4', y0: 2019, y1: 2025,
title: 'Front Brake Rotors - 2019-2025 Toyota RAV4 (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front brake rotors ARE fitted; their number was not verified in this build - a rotor is condemned on proven thickness and runout measurement against the service limits stamped / published for the rotor, never on a lip or rust alone. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-21 whole-car research for batches 1752-1756). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Ford', model: 'F-150', y0: 2021, y1: 2024,
title: 'Front Brake Rotors - 2021-2024 Ford F-150 (HELD)',
oemBrand: 'Ford (OEM)', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'Ford (OEM)', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM)', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front brake rotors ARE fitted on every form in this range (diameter and thickness differ by form and brake option - measured against the actual truck, never assumed); no rotor number or minimum-thickness figure was verified in this build, so none is printed - a rotor is condemned on measured thickness, runout and condition, and a pulsation complaint is proven to the rotor before parts are ordered. (engines differ - 3.3L V6, 2.7L / 3.5L EcoBoost V6, 5.0L V8, 3.5L PowerBoost hybrid, Raptor and Lightning forms - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary Ford source read in this build (the 2026-12-21 whole-car research for batches 1774-1778). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-brake-rotors', make: 'Ram', model: '1500', y0: 2019, y1: 2024,
title: 'Front Brake Rotors - 2019-2024 Ram 1500 (HELD)',
oemBrand: 'Mopar (OEM)', oemPart: 'Front Brake Rotors - number HELD',
rows: [
{ brand: 'Mopar (OEM)', part: 'Front Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: 'Front Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front brake rotors ARE fitted on every form in this range (rotor size follows the brake package); no rotor number was verified in this build, so none is printed - a rotor is condemned on proven thickness, runout or scoring evidence measured at the rotor, never on a pulsation complaint alone. (engines differ - 3.6L V6 Pentastar eTorque, 5.7L V8 HEMI / eTorque, 6.2L supercharged V8 TRX 2021-2024, 3.0L EcoDiesel V6 2020-2023 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary Mopar source read in this build (the 2026-12-22 whole-car research for batches 1815-1819). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [25847,26112,26321,26763,27048,27265,27474,27908,28078,28804,29288,29601,29826,30027,30247,30652]);
RPF_REGISTER("g|2031", [
{
partId: 'wheel-rim', make: 'Ford', model: 'F-250 Super Duty', y0: 2000, y1: 2000,
title: 'Wheel / Rim — 2000 Ford F-250 Super Duty 7.3L Power Stroke Diesel (HELD)',
oemBrand: 'Ford', oemPart: 'Wheel / Rim — number HELD',
rows: [
{ brand: 'Ford', part: 'Wheel / Rim — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford', part: 'Wheel / Rim — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> no wheel part number was verified in a primary Ford source read in this build, so none is printed. What IS verified, from the door Certification Label of Larry Balzer F-250 (VIN 1FTNW21FXYEB52868, built 11/99, read in batches 1332-1335): the fitted rims are 16x7.0K with LT265/75R16E tires — that label record is scoped to that truck; confirm any other truck by its own label. Held honestly: no number for this part was verified in a primary Ford source read in the whole-car build (Ford 7.3L Diesel Supplement (c)2000 and 2000 Super Duty Owner Guide, read first-hand in batches 1328-1339) — no Ford catalog page tying a number to the 2000 F-250 7.3L was read, so no number is printed rather than guessed. Grey rows are placeholders only — live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Hyundai', model: 'Elantra', y0: 2013, y1: 2013,
title: 'Wheel / Rim — 2013 Hyundai Elantra Sedan 1.8L Nu MPI (HELD)',
oemBrand: 'Hyundai', oemPart: 'Wheel / Rim — number HELD',
rows: [
{ brand: 'Hyundai', part: 'Wheel / Rim — number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Wheel / Rim — number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted in three verified sizes — <b>6.0J×15, 6.5J×16, 7.0J×17</b> (Owner’s Manual §8-3, tire entry in this batch), steel and alloy by trim. The sources read in this build print no Hyundai wheel part number for any of the three, so none is printed; confirm size, style and trim by VIN (and by the wheel on the car) before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (sources read in the 2026-12-17 whole-car research for these batches: the 2013 Elantra sedan Owner’s Manual (US edition, Hyundai Motor America) and the 2013 Elantra (MD) Hyundai service manual Body Specifications, as cited on the face of each entry) — no Hyundai catalog page tying a number to the 2013 Elantra 1.8L was read, so no number is printed rather than guessed. Grey rows are placeholders only — live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Honda', model: 'CR-V', y0: 2016, y1: 2016,
title: 'Wheel Rim - 2016 Honda CR-V 2.4L K24W9 (HELD)',
oemBrand: 'Honda', oemPart: 'Wheel Rim - number HELD',
rows: [
{ brand: 'Honda', part: 'Wheel Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Wheel Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheel rims ARE fitted, but there is no one wheel-rim number for a 2016 CR-V - the wheels split by TRIM and SIZE on the face of Honda Newsroom 2016 CR-V Specifications & Features: 16 in Styled Steel on LX (215/70 R16 tires), 17 in Alloy on SE, EX and EX-L (225/65 R17 tires), and 18 in Alloy on Touring (P225/60 R18 tires), with the compact spare on a separate 17 in spare wheel (Compact Spare Tire T155/90 D17 101M on every trim). Steel vs alloy, diameter and design all change with trim, and no Honda dealer catalog page tying one rim number to the US 2016 CR-V 2.4L was read in this build - the AutoNation Parts wheel pages surfaced were for other Honda models/years and accessory wheels, and rim numbers in marketplace listings are secondary sources and are not printed. Confirm trim, diameter and steel vs alloy by VIN before ordering. Held honestly: no single number for this part was verified as the number for the 2016 CR-V in a primary Honda source read in this build (the 2026-12-17 whole-car research for these batches: Honda Newsroom 2016 CR-V Specifications & Features, the 2016 CR-V Owners Manual Ver.3 00X31-T0A-6401, and Honda dealer catalog pages via AutoNation Parts) - the primary source read splits the part by trim and size, so no number is printed rather than guessed. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Lexus', model: 'RX 450h', y0: 2011, y1: 2011,
title: 'Wheel / Rim - 2011 Lexus RX 450h 3.5L V6 2GR-FXE Hybrid (HELD)',
oemBrand: 'Lexus', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Lexus', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted in the sizes behind the verified tire sizes (18-inch standard, 19-inch optional, per the Lexus 2011 RX specifications); the wheel part numbers, offsets and finish variants for this car were not verified in this build, so no wheel number is printed - a bent or cracked wheel is matched by its size, offset and the number stamped on the wheel itself, then ordered by VIN. Held honestly: no number for this part was verified in a primary Lexus/Toyota source read in this build (the 2026-12-18 whole-car research for batches 1408-1412: Lexus USA Newsroom 2011 RX 450h release via pressroom.lexus.com, re-read this run, the Lexus 2011 RX brochure specifications, the RX 450h owner\'s-manual specification pages, and Lexus dealer catalog searches via parts.lexus.com, which returned no number tied to this car for this part type). Numbers circulating in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Subaru', model: 'Forester', y0: 2017, y1: 2017,
title: 'Wheel / Rim - 2017 Subaru Forester 2.5L FB25 (HELD)',
oemBrand: 'Subaru', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Subaru', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted; their size/style by trim was not verified in this build - a wheel is ordered by the size and style on the car, by trim and VIN. Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-18 whole-car research for batches 1413-1437: the 2017 Forester Owner\'s Manual A8220BE-A specification pages and the Subaru 2017 Forester media specifications, and Subaru dealer catalog searches via parts.subaru.com, which returned no number tied to this car for this part type). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Subaru', model: 'Forester', y0: 2015, y1: 2015,
title: 'Wheel / Rim - 2015 Subaru Forester 2.5L FB25 (HELD)',
oemBrand: 'Subaru', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Subaru', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Subaru', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted; their size/style by trim was not verified in this build - a wheel is ordered by the size and style on the car, by trim and VIN. Held honestly: no number for this part was verified in a primary Subaru source read in this build (the 2026-12-18 whole-car research for batches 1453-1455, and Subaru dealer catalog searches via parts.subaru.com, which returned no number tied to this car for this part type). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Honda', model: 'Accord', y0: 2013, y1: 2013,
title: 'Wheel / Rim - 2013 Honda Accord 2.4L (HELD)',
oemBrand: 'Honda', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Honda', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels/rims ARE fitted; their size, offset and number by trim were not verified in this build - a wheel is matched by the stamping on the removed wheel and by VIN before ordering. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-18 whole-car research for batches 1471-1475). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Honda', model: 'Accord', y0: 2017, y1: 2017,
title: 'Wheel / Rim - 2017 Honda Accord 2.4L (HELD)',
oemBrand: 'Honda', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Honda', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels/rims ARE fitted; their size, offset and number by trim were not verified in this build - a wheel is matched by the stamping on the removed wheel and by VIN before ordering. Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-18 whole-car research for batches 1491-1495). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Kia', model: 'Sorento', y0: 2018, y1: 2018,
title: 'Wheel / Rim - 2018 Kia Sorento 2.4L GDI (HELD)',
oemBrand: 'Kia', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Kia', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted; their size, offset and number by trim were not verified in this build - a wheel is ordered by the size and markings stamped on the removed wheel, and a bent or cracked wheel is never straightened for road use. Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-19 whole-car research for batches 1511-1515). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Kia', model: 'Sorento', y0: 2020, y1: 2020,
title: 'Wheel / Rim - 2020 Kia Sorento 3.3L V6 (HELD)',
oemBrand: 'Kia', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Kia', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Kia', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted; their size and number were not verified in this build - wheel diameter, width and offset are confirmed on the wheel removed from this car before ordering. Held honestly: no number for this part was verified in a primary Kia source read in this build (the 2026-12-19 whole-car research for batches 1539-1543). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Toyota', model: 'Corolla', y0: 1998, y1: 1998,
title: 'Wheel / Rim - 1998 Toyota Corolla 1.8L (HELD)',
oemBrand: 'Toyota', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Toyota', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a wheel IS fitted; its number was not verified in this build by position - the diameter, width, bolt pattern and offset are matched to the wheel removed from this car before ordering. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-19 whole-car research for batches 1564-1568, Corolla finish). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Chevrolet', model: 'Monte Carlo', y0: 1998, y1: 1998,
title: 'Wheel / Rim - 1998 Chevrolet Monte Carlo 3.1L (HELD)',
oemBrand: 'Chevrolet', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Chevrolet', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Chevrolet', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a wheel IS fitted; its number was not verified in this build by position - the diameter, width, bolt pattern and offset are matched to the wheel removed from this car before ordering. Held honestly: no number for this part was verified in a primary Chevrolet source read in this build (the 2026-12-19 whole-car research for batches 1584-1587, Monte Carlo wipers/batteries/heating/wheels). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Lexus', model: 'TX 350', engine: '2.4L Turbo', y0: 2024, y1: 2026,
title: 'Wheel / Rim - 2024-2026 Lexus TX 350 2.4L Turbo (T24A-FTS) (HELD)',
oemBrand: 'Lexus', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Lexus', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheel sizes and offsets differ by option on this car and no wheel number was verified in this build - the wheel form is matched to the wheel removed (diameter, width, offset and bolt pattern measured in hand) before ordering. Held honestly: no number for this part was verified in a primary Lexus/Toyota source read in this build (the 2026-12-19 whole-car research for batches 1604-1608, TX 350 brakes/electrical/ignition/belts/lighting/wipers/batteries/wheels). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Dodge', model: 'Grand Caravan', engine: '3.6L V6', y0: 2011, y1: 2020,
title: 'Wheel / Rim - 2011-2020 Dodge Grand Caravan 3.6L V6 (Pentastar) (HELD)',
oemBrand: 'Dodge', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Dodge', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Dodge', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels/rims ARE fitted; their numbers by size and trim were not verified in this build - the diameter, width and offset are read from the wheel removed before buying. Held honestly: no number for this part was verified in a primary Mopar/FCA source read in this build (the 2026-12-20 whole-car research for batches 1624-1628, Grand Caravan fuel/HVAC/lighting/wipers/batteries/wheels + year-scoped brakes/electrical). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Infiniti', model: 'Q50', engine: '3.0L Twin-Turbo V6 (VR30DDTT)', y0: 2016, y1: 2022,
title: 'Wheel / Rim - 2016-2022 Infiniti Q50 3.0L Twin-Turbo V6 (VR30DDTT) (HELD)',
oemBrand: 'Infiniti', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Infiniti', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Infiniti', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted; their numbers by size and style were not verified in this build - the diameter, width, offset and bolt pattern are read off the wheel fitted to the specific car before buying. Held honestly: no number for this part was verified in a primary Nissan/Infiniti source read in this build (the 2026-12-20 whole-car research for batches 1644-1648, Q50 VR30 exhaust, belts, heating, lighting, wipers, batteries, wheels and ignition). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Lexus', model: 'CT 200h', motor: 'Hybrid', y0: 2011, y1: 2017,
title: 'Wheel / Rim — 2011–2017 Lexus CT 200h (1.8L Hybrid) (HELD)',
oemBrand: 'Lexus (OEM)', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Lexus (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Lexus (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted; their numbers by size and trim were not verified in this build - the wheel fitted to the specific car is matched by size, offset and VIN before ordering. Held honestly: no number for this part was verified in a primary Toyota/Lexus source read in this build (the 2026-12-20 whole-car research for batches 1664-1668, CT 200h 2ZR-FXE belts/hoses, wipers/glass, batteries, HVAC, filters, lighting and wheels). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Wheel / Rim - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted (15-inch and 17-inch forms by trim - see the tire entry for the two verified sizes); the wheel part numbers were not verified in this build - a wheel is ordered by size, offset and style from the actual wheel, and proven straight before a tire is mounted on it. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Audi', model: 'A4', y0: 2009, y1: 2016,
title: 'Wheel / Rim - 2009-2016 Audi A4 (2.0T) (HELD)',
oemBrand: 'Genuine VW/Audi', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Genuine VW/Audi', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Genuine VW/Audi', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted in several diameters and styles by option; their numbers were not verified in this build - a wheel is matched by diameter, width, offset and bolt pattern measured on the removed wheel, never by model name alone. Held honestly: no number for this part was verified in a primary VW/Audi source read in this build (the 2026-12-21 whole-car research for batches 1701-1705). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Toyota', model: 'Camry', y0: 2018, y1: 2024,
title: 'Wheel / Rim - 2018-2024 Toyota Camry (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted (diameters and widths differ by trim within this generation); no wheel size or number is printed here because the trim split was not verified in this build - the tire placard and the wheel on the actual car are the referees, and a replacement wheel is matched on diameter, width, offset and bolt pattern together. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-21 whole-car research for batches 1721-1725). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Honda', model: 'Civic', y0: 2016, y1: 2021,
title: 'Wheel / Rim - 2016-2021 Honda Civic (HELD)',
oemBrand: 'Honda (OEM)', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Honda (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Honda (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted (diameter, width, offset and finish differ by trim and body - steel and alloy forms both exist on this generation); no size figure or number was verified in this build, so none is printed - the size stamped on the wheel and the tire placard on the actual car are the referee, and a wheel is condemned on proven bend, crack or bead-seat evidence, by position. (sedan, coupe and hatchback forms differ by body - the body fitted to the actual car is the referee) Held honestly: no number for this part was verified in a primary Honda source read in this build (the 2026-12-21 whole-car research for batches 1741-1746). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Toyota', model: 'RAV4', y0: 2019, y1: 2025,
title: 'Wheel / Rim - 2019-2025 Toyota RAV4 (HELD)',
oemBrand: 'Toyota (OEM)', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Toyota (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Toyota (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted (diameter, width and form differ by trim - the wheel on the actual car is the referee); no wheel number was verified in this build - a wheel is condemned on proven bend, crack or bead-seat evidence by position, and its lug torque is proven to the service specification after any refit. Held honestly: no number for this part was verified in a primary Toyota source read in this build (the 2026-12-21 whole-car research for batches 1767-1769). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Ford', model: 'F-150', y0: 2021, y1: 2024,
title: 'Wheel / Rim - 2021-2024 Ford F-150 (HELD)',
oemBrand: 'Ford (OEM)', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Ford (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Ford (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted on every form in this range (diameter, width and form follow the trim and package - steel and alloy forms both appear and are not assumed interchangeable for load rating); no wheel number or size was verified in this build, so none is printed - the wheel and door-jamb label on the actual truck are the referee, and a wheel is condemned on proven bend, crack or bead-seat evidence. (engines differ - 3.3L V6, 2.7L / 3.5L EcoBoost V6, 5.0L V8, 3.5L PowerBoost hybrid, Raptor and Lightning forms - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary Ford source read in this build (the 2026-12-22 whole-car research for batches 1789-1791). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Chevrolet', model: 'Silverado 1500', y0: 2019, y1: 2024,
title: 'Wheel / Rim - 2019-2024 Chevrolet Silverado 1500 (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted on every form in this range (diameter, width and form follow trim and package - steel and alloy forms both appear and are not assumed interchangeable for load rating); no wheel number or size was verified in this build, so none is printed - the wheel and door-jamb label on the actual truck are the referee, and a wheel is condemned on proven bend, crack or bead-seat evidence. (engines differ - 2.7L Turbo L3B, 4.3L V6 LV3, 5.3L V8 L82/L84, 6.2L V8 L87, 3.0L Duramax diesel LM2/LZ0 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-22 whole-car research for batches 1807-1809). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'Ram', model: '1500', y0: 2019, y1: 2024,
title: 'Wheel / Rim - 2019-2024 Ram 1500 (HELD)',
oemBrand: 'Mopar (OEM)', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'Mopar (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Mopar (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels / rims ARE fitted in this range (diameter, width and offset follow the trim / package fitted); no number was verified in this build, so none is printed - the wheel fitted to the actual truck is the referee. (engines differ - 3.6L V6 Pentastar eTorque, 5.7L V8 HEMI / eTorque, 6.2L supercharged V8 TRX 2021-2024, 3.0L EcoDiesel V6 2020-2023 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary Mopar source read in this build (the 2026-12-22 whole-car research for batches 1825-1827). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-rim', make: 'GMC', model: 'Sierra 1500', y0: 2019, y1: 2024,
title: 'Wheel / Rim - 2019-2024 GMC Sierra 1500 (HELD)',
oemBrand: 'GM (OEM)', oemPart: 'Wheel / Rim - number HELD',
rows: [
{ brand: 'GM (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'GM (OEM)', part: 'Wheel / Rim - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> wheels ARE fitted on every form in this range (diameter, width and form follow the trim and package; left/right are the same, finishes differ); no wheel number was verified in this build, so none is printed - the package on the actual truck is the referee, and a wheel is condemned on proven bend, crack or bead-seat evidence, with runout measured before blame. (engines differ - 2.7L Turbo L3B, 4.3L V6 LV3, 5.3L V8 L82/L84, 6.2L V8 L87, 3.0L Duramax diesel LM2/LZ0 - the engine fitted to the actual truck is the referee) Held honestly: no number for this part was verified in a primary GM source read in this build (the 2026-12-22 whole-car research for batches 1843-1845). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
}
], [26034,26252,26473,26665,26903,27120,27333,27543,27756,27982,28194,28397,28602,28799,29003,29201,29389,29509,29743,29951,30170,30391,30586,30784,30970]);
