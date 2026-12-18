RPF_REGISTER("mini|countryman se", [
// Batch 305: MINI Countryman SE (9) — Tesla Cybertruck x9 NOT merged: the catalog already carries verified Cybertruck entries for the same 9 partIds/years (17 Cybertruck entries live); the batch's Cybertruck research is kept in batch305-research.md as a cross-check — built 2026-12-08.
{
partId: 'key-fob-battery', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Key Fob Battery — 2025 MINI Countryman SE ALL4 (CR2032, 3 V)',
oemBrand: 'MINI spec', oemPart: 'CR2032 (one 3 V button cell)',
rows: [
{ brand: 'MINI spec', part: 'CR2032 coin cell', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'CR2032 coin cell', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The U25 Countryman\'s vehicle key carries a replaceable button cell, and the manual\'s replacement procedure ends with the spec: \' <b>Insert a CR2032 3V battery with the positive terminal facing up</b>\'. Procedure: press and hold the button and pull the cover off from the bottom, lift it out of the upper locking mechanism, open the battery-compartment lid with a coin (counterclockwise), swap the cell, and close everything in reverse until the cover audibly engages. Always replace with the same voltage, size and specification — the manual warns an improper battery can damage the key. The SE also supports a Key Card and the MINI Digital Key, but the physical key in your pocket takes this CR2032. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Brake Fluid — 2025 MINI Countryman SE ALL4 (DOT 4 Low Viscosity / ISO 4925 Class 6 — CBS by date)',
oemBrand: 'MINI (OEM)', oemPart: '83132405977 (DOT 4 LV, 1 L)',
rows: [
{ brand: 'MINI (OEM)', part: '83132405977 (DOT 4 LV, 1 L)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI (OEM)', part: '83132405977 (DOT 4 LV, 1 L)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Countryman SE has no engine, but its brakes are conventional hydraulics and its <b>Condition Based Service</b> system tracks <b>brake fluid by date</b> (MINI\'s SE maintenance data lists vehicle check, brake fluid and brake pads as the SE\'s CBS items). The fluid grade is the standing BMW/MINI standard: BMW Service Information states \'only low viscosity DOT4 brake fluids that have been approved by BMW may be used — vehicles concerned: All BMW, MINI and Rolls-Royce\' — <b>DOT 4 Low Viscosity (ISO 4925 Class 6)</b>, genuine bottle <b>83132405977</b>. Regular (non-LV) DOT 4 and DOT 5 silicone are both WRONG. Regenerative braking spares the pads, not the fluid — it still ages out on time. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Coolant — 2025 MINI Countryman SE ALL4 (level checked at CBS — coolant type + capacity held)',
oemBrand: 'MINI spec', oemPart: 'Coolant (type + capacity held)',
rows: [
{ brand: 'MINI spec', part: 'Coolant (spec held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'Coolant (spec held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no coolant type name or system capacity is printed for this car yet.</b> What the Countryman SE\'s own manual and MINI\'s SE maintenance data verify: the SE has a coolant circuit (its manual carries a Coolant section under Operating fluids, p.376, with an under-hood overview), and the <b>coolant level is checked</b> as part of service — on an EV this circuit also serves the battery and drive motors, so it matters more, not less, than on a gas car. <b>Trap:</b> the gas U25 Countryman\'s coolant story (and the older F-series G48 vs HT-12 split in this catalog) was NOT carried across to the SE — its thermal system is a different layout, and no SE-naming source retrieved this pass prints the fluid name or a litre capacity. If the level is low, that is a leak to diagnose at a MINI service centre, not a top-up to guess at. No verified specific listing yet — grey rows.'
},
{
partId: 'reduction-gear-fluid', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Drive Unit Fluid — 2025 MINI Countryman SE ALL4 (no owner-published spec — held)',
oemBrand: 'MINI spec', oemPart: 'Drive unit fluid (spec held)',
rows: [
{ brand: 'MINI spec', part: 'Drive unit fluid (spec held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'Drive unit fluid (spec held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: MINI publishes no owner-service drive fluid spec for this car, so none is printed.</b> The Countryman SE ALL4 drives all four wheels with electric motors through single-speed drive units; its owner\'s manual contains no fluid type, grade or capacity for them, and MINI\'s maintenance guidance treats drive/transmission fluids as <b>long-life fills, typically changed only as part of a repair</b>. There is no dipstick, no drain interval and no owner procedure. <b>Trap:</b> do not pour a gas Countryman automatic or transfer-case fluid into an SE drive unit on a shared \'Countryman\' listing — the SE\'s units are EV hardware, and any fluid service on them is a workshop job identified by the unit, not by model name. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2025, y1: 2025,
title: '12V Battery — 2025 MINI Countryman SE ALL4 (size + part number held)',
oemBrand: 'MINI spec', oemPart: '12V battery (size + part number held)',
rows: [
{ brand: 'MINI spec', part: '12V battery (size held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: '12V battery (size held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no capacity, CCA or group size is printed for this car yet.</b> The Countryman SE still carries a conventional 12-volt vehicle battery alongside its high-voltage traction battery (the manual\'s Replacing components chapter has a Vehicle battery section, p.381), and it runs the locks, lights and the systems that wake the car — a flat 12V battery disables an EV just as surely as a flat traction battery. No figure from the SE\'s own book was verified this pass, and the gas Countryman\'s and the old F60 plug-in hybrid\'s AGM sizes were NOT carried across — EV auxiliary batteries are often smaller and differently specified. Match the label on the battery coming out of the car, and expect the replacement to need registration to the car, as on other current MINIs. No verified specific listing yet — grey rows.'
},
{
partId: 'cabin-air-filter', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Cabin Air Filter — 2025 MINI Countryman SE ALL4 (part number held)',
oemBrand: 'MINI spec', oemPart: 'Cabin air filter (part number held)',
rows: [
{ brand: 'MINI spec', part: 'Cabin air filter', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'Cabin air filter', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no cabin filter part number or interval is printed for this car yet.</b> The Countryman SE filters its cabin air like any other MINI, but no MINI source retrieved this pass publishes the U25 SE filter\'s part number, and the F56/F60 cabin filter pair already in this catalog (64116835404) belongs to the previous-generation cars — it was NOT copied onto this car, because the U25 is a new body with a new HVAC case. There is no engine air filter on this car (no combustion engine). Order by the SE\'s VIN through a MINI parts counter until a verified number lands here. No verified specific listing yet — grey rows.'
},
{
partId: 'wiper-blades', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Wiper Blades — 2025 MINI Countryman SE ALL4 (sizes held)',
oemBrand: 'MINI spec', oemPart: 'Wiper blades (sizes + part numbers held)',
rows: [
{ brand: 'MINI spec', part: 'Front wiper blades', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'Rear wiper blade', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: neither blade lengths nor part numbers are printed for this car yet.</b> The Countryman SE manual\'s Wiper blades section (Replacing components, p.380) gives the owner the replacement procedure for the front blades and the rear-window blade, but publishes no lengths in the pages retrieved — and the previous Countryman\'s blade sizes were not carried across to this new body. Measure the blades coming off the car (or read the size printed on them) before ordering; a dramatic streak or chatter is the replacement cue. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Tires — 2025 MINI Countryman SE ALL4 (sizes + pressures held — use the door-pillar label)',
oemBrand: 'MINI spec', oemPart: 'Tires (sizes + pressures held)',
rows: [
{ brand: 'MINI spec', part: 'Tire (size held)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'Tire (size held)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — <b>held honestly: no tire size or pressure figure is printed for this car yet.</b> The Countryman SE manual\'s Wheels and tires chapter carries its own tire-pressure table for the SE and states the pressures \'can also be found on the tire pressure label on the driver\'s door pillar\' — that table was not legibly retrieved this pass, so no numbers are printed rather than borrowed ones. <b>Traps rejected:</b> the gas U25 Countryman\'s tables (S ALL4 225/55R18 at 2.4 bar/35 psi, JCW sizes) belong to the combustion cars and were NOT applied to the SE, whose weight and fitments differ; dealer listing data suggesting 225/55R18 / 245/45R19 fitments is secondary evidence, not the manual spec. The SE carries a tire repair set, not a spare. Read the size and pressure off YOUR car\'s pillar label before ordering. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2025, y1: 2025,
title: 'Lug Bolts / Wheel Torque — 2025 MINI Countryman SE ALL4 (140 Nm / 101 lb-ft)',
oemBrand: 'MINI spec', oemPart: 'Wheel lug bolt torque 140 N·m (101 lbf·ft)',
rows: [
{ brand: 'MINI spec', part: 'Lug bolts (torque 140 Nm)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'Lug bolts (torque 140 Nm)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — from the Countryman SE manual\'s own wheel-change section: \' <b>After the wheel change — 1. Tighten the lug bolts crosswise. The tightening torque is 101 lbs ft/140 Nm</b>\', then check the tire pressure, reset the Tire Pressure Monitor (or re-initialize the Flat Tire Monitor), and \'Check to make sure the lug bolts are tight with a calibrated torque wrench\'. Like other MINIs this car uses lug BOLTS, not nuts on studs. The manual publishes no thread pitch or socket size in the pages retrieved, so neither is printed here. Note the figure matches the older MINIs in this catalog — but it is printed here from the SE\'s own book, not carried over. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-specs', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 MINI Countryman SE ALL4 Electric (308 hp / 364 lb-ft, EPA 2026 Basis — Model-Year Conflict Disclosed)',
oemBrand: 'MINI spec', oemPart: 'Dual electric motors, ALL4: 308 hp / 364 lb-ft, 0-60 mph 5.4 sec (MINI USA Countryman page); EPA 2026: Automatic (A1), Electricity — 18-inch wheels 96 MPGe combined (99/94), 212 miles; 19-inch wheels 91 MPGe combined (94/88), 204 miles',
rows: [
{ brand: 'MINI spec', part: 'Dual electric motors, ALL4: 308 hp / 364 lb-ft, 0-60 mph 5.4 sec (MINI USA Countryman page); EPA 2026: Automatic (A1), Electricity — 18-inch wheels 96 MPGe combined (99/94), 212 miles; 19-inch wheels 91 MPGe combined (94/88), 204 miles', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'Dual electric motors, ALL4: 308 hp / 364 lb-ft, 0-60 mph 5.4 sec (MINI USA Countryman page); EPA 2026: Automatic (A1), Electricity — 18-inch wheels 96 MPGe combined (99/94), 212 miles; 19-inch wheels 91 MPGe combined (94/88), 204 miles', price: '—', where: 'eBay', nolisting: true },
],
companion: 'VERIFIED-2026 on the EPA basis, with the conflict disclosed. EPA FuelEconomy.gov 2026 listings (read first-hand this run): <b>SE ALL4 (18 inch Wheels), Automatic (A1), Electricity — 96 MPGe combined (99 city / 94 hwy), 35 kWh/100 mi, 212 miles total range, $800 annual fuel cost, $45,200-$48,600 MSRP, 0 grams/mile</b>; <b>SE ALL4 (19 inch Wheels) — 91 MPGe (94 / 88), 37 kWh/100 mi, 204 miles, $850, same MSRP range, 0 grams/mile</b>. MINI USA Countryman page (read first-hand this run): <b>SE All4 — 308 hp, 364 lb-ft, 5.4 sec, starting MSRP $45,200</b>. FENCE: that MINI USA page does not print a model year in the extracted text — the 2026 basis here is the EPA 2026 list, disclosed, not the page alone. <b>MODEL-YEAR CONFLICT — disclosed, not resolved:</b> BMW Group / MINI USA Newsroom, Model Year 2026 MINI Lineup release (June 5, 2025), states verbatim that the Countryman SE ALL4 will remain as a Model Year 2025, and its MY2026 pricing table lists no SE row — yet EPA FuelEconomy.gov lists two 2026 Countryman SE ALL4 configurations. This entry is scoped 2026 on the EPA listing basis only; the BMW Group statement stands alongside it in this companion. No battery-capacity, charging-rate or motor-count figure beyond the page/EPA text above is headlined: figures seen only in dealer/secondary copy (e.g. a kWh capacity or a 216-mile maximum) are NOT carried into this 2026 headline. The gas Countryman figures (241 / 312 hp) belong to the separate Countryman model and are never used here. Grey rows.'
},
{
partId: 'key-fob-battery', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Key Fob Battery — 2026 MINI Countryman SE ALL4 (CR2032, 3 V — CARRIED From The Live 2025 SE Layer; 2026 Basis EPA, Conflict Disclosed)',
oemBrand: 'MINI spec', oemPart: 'CR2032 (one 3 V button cell) — CARRIED from the live 2025 Countryman SE layer, see companion',
rows: [
{ brand: 'MINI spec', part: 'CR2032 (one 3 V button cell) — CARRIED from the live 2025 Countryman SE layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'CR2032 (one 3 V button cell) — CARRIED from the live 2025 Countryman SE layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 primary source read this run prints a key-cell spec, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled): this catalog\'s live 2025 Countryman SE entry records the U25 manual procedure ending — <b>Insert a CR2032 3V battery with the positive terminal facing up</b> — with the coin-opened compartment procedure and the same-voltage/size/spec warning. Note for 2026 generally: BMW Group\'s MY2026 release says most 2026 models produced on/after July 1, 2025 move to Digital Key Plus, replacing one of two physical fobs with Setup/Service cards — the release does not name the SE (which it treats as a 2025 car), so no digital-key change is asserted for this EPA-basis 2026 SE. <b>MODEL-YEAR CONFLICT — disclosed, not resolved:</b> BMW Group / MINI USA Newsroom, Model Year 2026 MINI Lineup release (June 5, 2025), states verbatim that the Countryman SE ALL4 will remain as a Model Year 2025, and its MY2026 pricing table lists no SE row — yet EPA FuelEconomy.gov lists two 2026 Countryman SE ALL4 configurations. This entry is scoped 2026 on the EPA listing basis only; the BMW Group statement stands alongside it in this companion. Grey rows.'
},
{
partId: 'brake-fluid', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 MINI Countryman SE ALL4 (DOT 4 Low Viscosity / ISO 4925 Class 6 — CARRIED From The Live 2025 SE Layer; CBS By Date)',
oemBrand: 'MINI (OEM)', oemPart: '83132405977 (DOT 4 LV, 1 L) — CARRIED from the live 2025 Countryman SE layer, see companion',
rows: [
{ brand: 'MINI (OEM)', part: '83132405977 (DOT 4 LV, 1 L) — CARRIED from the live 2025 Countryman SE layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI (OEM)', part: '83132405977 (DOT 4 LV, 1 L) — CARRIED from the live 2025 Countryman SE layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 primary source read this run prints a brake-fluid grade, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled): this catalog\'s live 2025 Countryman SE entry records the standing BMW/MINI standard — BMW Service Information: only low-viscosity DOT4 fluids approved by BMW may be used, vehicles concerned all BMW, MINI and Rolls-Royce — <b>DOT 4 Low Viscosity (ISO 4925 Class 6)</b>, genuine bottle <b>83132405977</b>, with brake fluid tracked by the SE\'s Condition Based Service by date. <b>Regular (non-LV) DOT 4 and DOT 5 silicone are both wrong.</b> Regenerative braking spares the pads, not the fluid. <b>MODEL-YEAR CONFLICT — disclosed, not resolved:</b> BMW Group / MINI USA Newsroom, Model Year 2026 MINI Lineup release (June 5, 2025), states verbatim that the Countryman SE ALL4 will remain as a Model Year 2025, and its MY2026 pricing table lists no SE row — yet EPA FuelEconomy.gov lists two 2026 Countryman SE ALL4 configurations. This entry is scoped 2026 on the EPA listing basis only; the BMW Group statement stands alongside it in this companion. Grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Coolant — 2026 MINI Countryman SE ALL4 (Type + Capacity HELD For 2026 — Level Checked At CBS)',
oemBrand: 'MINI spec', oemPart: 'Coolant (type + capacity HELD for 2026)',
rows: [
{ brand: 'MINI spec', part: 'Coolant (type + capacity HELD for 2026)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'Coolant (type + capacity HELD for 2026)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no 2026 primary source read this run prints an SE coolant type or capacity, and the live 2025 SE entry held both — so both stay held. DO-NOT-CARRY CONTEXT (labelled, 2025 only): the live 2025 SE entry records a coolant circuit in the SE manual (Operating fluids, Coolant section, p.376) serving the battery and drive motors, with the level checked at service. <b>Trap:</b> the gas U25 Countryman\'s BMW LC-18 story (carried in Batch 1064 from the 2025 gas book) was NOT carried across to the SE — different thermal layout — and the F-series G48/HT-12 split is not this car\'s answer either. A low level is a leak to diagnose, not a top-up to guess at. <b>MODEL-YEAR CONFLICT — disclosed, not resolved:</b> BMW Group / MINI USA Newsroom, Model Year 2026 MINI Lineup release (June 5, 2025), states verbatim that the Countryman SE ALL4 will remain as a Model Year 2025, and its MY2026 pricing table lists no SE row — yet EPA FuelEconomy.gov lists two 2026 Countryman SE ALL4 configurations. This entry is scoped 2026 on the EPA listing basis only; the BMW Group statement stands alongside it in this companion. Grey rows are placeholders only.'
},
{
partId: 'reduction-gear-fluid', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Drive Unit Fluid — 2026 MINI Countryman SE ALL4 (No Owner-Published Spec — HELD For 2026)',
oemBrand: 'MINI spec', oemPart: 'Drive unit fluid (spec HELD for 2026)',
rows: [
{ brand: 'MINI spec', part: 'Drive unit fluid (spec HELD for 2026)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'Drive unit fluid (spec HELD for 2026)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no 2026 primary source read this run publishes an owner-service drive-unit fluid spec, and the live 2025 SE entry held it — so it stays held. DO-NOT-CARRY CONTEXT (labelled, 2025 only): the live 2025 entry records single-speed drive units, no fluid type/grade/capacity, no dipstick or drain interval in the owner book, and long-life fills typically changed only as part of a repair. <b>Trap:</b> never pour a gas Countryman automatic or transfer-case fluid into an SE drive unit on a shared Countryman listing. EPA verifies only the transmission assignment for 2026 — <b>Automatic (A1)</b> — not a fluid. <b>MODEL-YEAR CONFLICT — disclosed, not resolved:</b> BMW Group / MINI USA Newsroom, Model Year 2026 MINI Lineup release (June 5, 2025), states verbatim that the Countryman SE ALL4 will remain as a Model Year 2025, and its MY2026 pricing table lists no SE row — yet EPA FuelEconomy.gov lists two 2026 Countryman SE ALL4 configurations. This entry is scoped 2026 on the EPA listing basis only; the BMW Group statement stands alongside it in this companion. Grey rows are placeholders only.'
},
{
partId: 'car-battery-12v', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2026, y1: 2026,
title: '12V Battery — 2026 MINI Countryman SE ALL4 (Size + Part Number HELD For 2026)',
oemBrand: 'MINI spec', oemPart: '12V battery (size + part number HELD for 2026)',
rows: [
{ brand: 'MINI spec', part: '12V battery (size + part number HELD for 2026)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: '12V battery (size + part number HELD for 2026)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no 2026 primary source read this run prints a 12V capacity, CCA or group size, and the live 2025 SE entry held all three — so all stay held. DO-NOT-CARRY CONTEXT (labelled, 2025 only): the live 2025 entry records a conventional 12V vehicle battery alongside the traction battery (manual Vehicle battery section, p.381) running locks, lights and wake-up systems, with replacement expected to need registration. The gas Countryman\'s and the old F60 plug-in hybrid\'s AGM sizes were NOT carried across. Match the label on the battery coming out of the car. <b>MODEL-YEAR CONFLICT — disclosed, not resolved:</b> BMW Group / MINI USA Newsroom, Model Year 2026 MINI Lineup release (June 5, 2025), states verbatim that the Countryman SE ALL4 will remain as a Model Year 2025, and its MY2026 pricing table lists no SE row — yet EPA FuelEconomy.gov lists two 2026 Countryman SE ALL4 configurations. This entry is scoped 2026 on the EPA listing basis only; the BMW Group statement stands alongside it in this companion. Grey rows are placeholders only.'
},
{
partId: 'cabin-air-filter', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 MINI Countryman SE ALL4 (Part Number HELD For 2026, Order By VIN)',
oemBrand: 'MINI spec', oemPart: 'Cabin air filter (part number HELD for 2026)',
rows: [
{ brand: 'MINI spec', part: 'Cabin air filter (part number HELD for 2026)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'Cabin air filter (part number HELD for 2026)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints a 2026 U25 SE cabin filter number, and the live 2025 SE entry held it — so it stays held. DO-NOT-CARRY CONTEXT (labelled): <b>64116835404</b> is verified in this catalog for the previous-generation F56/F60 cars ONLY; the live 2025 SE entry expressly did NOT copy it onto the U25 (new body, new HVAC case), and that fence stands for 2026. There is no engine air filter on this car (no combustion engine). Match the element removed or confirm by VIN at a MINI parts counter. <b>MODEL-YEAR CONFLICT — disclosed, not resolved:</b> BMW Group / MINI USA Newsroom, Model Year 2026 MINI Lineup release (June 5, 2025), states verbatim that the Countryman SE ALL4 will remain as a Model Year 2025, and its MY2026 pricing table lists no SE row — yet EPA FuelEconomy.gov lists two 2026 Countryman SE ALL4 configurations. This entry is scoped 2026 on the EPA listing basis only; the BMW Group statement stands alongside it in this companion. Grey rows are placeholders only.'
},
{
partId: 'wiper-blades', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Wiper Blades — 2026 MINI Countryman SE ALL4 (Sizes HELD For 2026)',
oemBrand: 'MINI spec', oemPart: 'Wiper blades (sizes + part numbers HELD for 2026)',
rows: [
{ brand: 'MINI spec', part: 'Wiper blades (sizes + part numbers HELD for 2026)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'Wiper blades (sizes + part numbers HELD for 2026)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: no primary source read this run prints SE blade lengths or numbers, and the live 2025 SE entry held both — so both stay held. DO-NOT-CARRY CONTEXT (labelled, 2025 only): the live 2025 entry records the manual\'s front- and rear-blade replacement procedure (Replacing components, p.380) with no lengths published in the pages retrieved, and the previous Countryman\'s sizes were not carried across to this body. Measure the blades coming off the car (or read the size printed on them) before ordering. <b>MODEL-YEAR CONFLICT — disclosed, not resolved:</b> BMW Group / MINI USA Newsroom, Model Year 2026 MINI Lineup release (June 5, 2025), states verbatim that the Countryman SE ALL4 will remain as a Model Year 2025, and its MY2026 pricing table lists no SE row — yet EPA FuelEconomy.gov lists two 2026 Countryman SE ALL4 configurations. This entry is scoped 2026 on the EPA listing basis only; the BMW Group statement stands alongside it in this companion. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Tires — 2026 MINI Countryman SE ALL4 (Sizes + Pressures HELD For 2026 — EPA Verifies 18-Inch / 19-Inch Wheel Configurations Only; Use The Door-Pillar Label)',
oemBrand: 'MINI spec', oemPart: 'Tires (sizes + pressures HELD for 2026)',
rows: [
{ brand: 'MINI spec', part: 'Tires (sizes + pressures HELD for 2026)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'Tires (sizes + pressures HELD for 2026)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026 on sizes and pressures: no 2026 primary source read this run prints an SE tire size or pressure, and the live 2025 SE entry held both. What IS verified for 2026, from the EPA listings read this run: the SE exists in <b>18 inch Wheels</b> and <b>19 inch Wheels</b> configurations (the wheel diameter is part of each EPA configuration name) — a wheel size is not a tire size, so no tire size is derived from it. DO-NOT-CARRY CONTEXT (labelled, 2025 only): the live 2025 entry directs the reader to the tire-pressure label on the driver\'s door pillar, notes the SE carries a tire repair set not a spare, and rejects both the gas U25 tables and dealer fitment suggestions as the SE\'s spec. Read the size and pressure off YOUR car\'s pillar label before ordering. <b>MODEL-YEAR CONFLICT — disclosed, not resolved:</b> BMW Group / MINI USA Newsroom, Model Year 2026 MINI Lineup release (June 5, 2025), states verbatim that the Countryman SE ALL4 will remain as a Model Year 2025, and its MY2026 pricing table lists no SE row — yet EPA FuelEconomy.gov lists two 2026 Countryman SE ALL4 configurations. This entry is scoped 2026 on the EPA listing basis only; the BMW Group statement stands alongside it in this companion. Grey rows are placeholders only.'
},
{
partId: 'lug-nuts', make: 'MINI', model: 'Countryman SE', motor: 'Electric', y0: 2026, y1: 2026,
title: 'Lug Bolts / Wheel Torque — 2026 MINI Countryman SE ALL4 (140 Nm / 101 lb-ft — CARRIED From The Live 2025 SE Layer)',
oemBrand: 'MINI spec', oemPart: 'Wheel lug bolt torque 140 N·m (101 lbf·ft) — CARRIED from the live 2025 Countryman SE layer, see companion',
rows: [
{ brand: 'MINI spec', part: 'Wheel lug bolt torque 140 N·m (101 lbf·ft) — CARRIED from the live 2025 Countryman SE layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MINI spec', part: 'Wheel lug bolt torque 140 N·m (101 lbf·ft) — CARRIED from the live 2025 Countryman SE layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 primary source read this run prints a wheel torque, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled): this catalog\'s live 2025 Countryman SE entry records, from the SE manual\'s own wheel-change section — <b>tighten the lug bolts crosswise, tightening torque 101 lbs ft / 140 Nm</b>, then check pressure, reset the Tire Pressure Monitor (or re-initialize the Flat Tire Monitor), and check tightness with a calibrated torque wrench. This car uses lug BOLTS, not nuts on studs; no thread pitch or socket size was published in the pages retrieved there, so neither is printed here. <b>MODEL-YEAR CONFLICT — disclosed, not resolved:</b> BMW Group / MINI USA Newsroom, Model Year 2026 MINI Lineup release (June 5, 2025), states verbatim that the Countryman SE ALL4 will remain as a Model Year 2025, and its MY2026 pricing table lists no SE row — yet EPA FuelEconomy.gov lists two 2026 Countryman SE ALL4 configurations. This entry is scoped 2026 on the EPA listing basis only; the BMW Group statement stands alongside it in this companion. Grey rows.'
}
], [3470,3471,3472,3473,3474,3475,3476,3477,3478,23626,23627,23628,23629,23630,23631,23632,23633,23634,23635]);
