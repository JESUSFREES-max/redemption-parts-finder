RPF_REGISTER("hyundai|veloster", [
// Batch 380: Hyundai Veloster depth — built 2026-12-08.
{
partId: 'engine-oil', make: 'Hyundai', model: 'Veloster', engine: '1.6L', y0: 2012, y1: 2012,
title: 'Engine Oil — 2012 Hyundai Veloster (1.6L GDI — 3.5 qt, SAE 5W-20)',
oemBrand: 'Hyundai spec', oemPart: 'SAE 5W-20, API SM / ILSAC GF-4 or above — 3.3 L (3.5 US qt) drain and refill',
rows: [
{ brand: 'Hyundai spec', part: 'Engine oil SAE 5W-20 (API SM / ILSAC GF-4+)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Engine oil SAE 5W-20 (API SM / ILSAC GF-4+)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — verified in the 2012 Veloster manual\'s Recommended Lubricants and Capacities table: <b>3.3 L (3.5 US qt) drain and refill</b> for the 1.6L GDI, oil of <b>API Service SM / ILSAC GF-4 or above</b>, with <b>SAE 5W-20</b> the recommended grade for fuel economy on the book\'s viscosity page. <b>Trap:</b> this 3.5 qt figure is the FIRST-year book only — the 2015 and 2016 manuals raise the same engine to 3.8 qt (see that entry), so do not pour a later chart\'s volume into a 2012 car on autopilot; fill, then check the dipstick. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Hyundai', model: 'Veloster', engine: '1.6L', y0: 2015, y1: 2017,
title: 'Engine Oil — 2015–2017 Hyundai Veloster (1.6L GDI — 3.8 qt, SAE 5W-20)',
oemBrand: 'Hyundai spec', oemPart: 'SAE 5W-20, API SM / ILSAC GF-4 or above — 3.6 L (3.8 US qt) drain and refill',
rows: [
{ brand: 'Castrol', part: 'EDGE Extended Performance 5W-20 — 5-quart jug', dePick: true, price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B00JGQM1WO?tag=redemptionm06-20' },
{ brand: 'Castrol', part: 'EDGE Extended Performance 5W-20 — 5-quart jug', dePick: true, price: '—', where: 'CarParts.com', nolisting: true },
{ brand: 'Castrol', part: 'EDGE Extended Performance 5W-20 — 5-quart jug', dePick: true, price: '—', where: 'ECS Tuning', nolisting: true },
{ brand: 'Hyundai spec', part: 'Engine oil SAE 5W-20 (API SM / ILSAC GF-4+)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Engine oil SAE 5W-20 (API SM / ILSAC GF-4+)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the capacity steps up in the later books: the <b>2015 US manual and the 2016 manual both print 3.6 L (3.8 US qt) drain and refill</b> for the 1.6L GDI, API Service SM / ILSAC GF-4 or above, <b>SAE 5W-20</b> recommended. <b>Traps:</b> the 2012 book prints 3.5 qt for this same engine (see the 2012 entry — the split is real in the books, not a typo to average out); the Turbo takes MORE oil and a different grade (4.8 qt of 5W-30, see its entry); and the 2013–2014 capacity is honestly held in its own entry because neither book figure could be tied to those years. <b>De\'s Pick:</b> Castrol EDGE Extended Performance 5W-20 is the oil De prefers to install — the Amazon row above is the verified 5-quart jug. Castrol rates it up to 25,000 miles; that 25,000-mile figure is Castrol\'s claim, and De\'s interval is 6,000 miles. One 5-quart jug covers the 3.8 US qt drain and refill. Rows with no verified specific listing pinned stay grey.'
},
{
partId: 'engine-oil', make: 'Hyundai', model: 'Veloster', y0: 2013, y1: 2014,
title: 'Engine Oil — 2013–2014 Hyundai Veloster (Grades Verified — Capacity HELD, See Note)',
oemBrand: 'Hyundai spec', oemPart: 'Grades verified (1.6L: SAE 5W-20 / Turbo: SAE 5W-30) — capacity HELD, see note',
rows: [
{ brand: 'Hyundai spec', part: 'Engine oil (grade by engine — capacity held, see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Engine oil (grade by engine — capacity held, see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Partial-held entry — what IS verified for these years comes from the 2014 US manual\'s viscosity page: the <b>1.6L GDI takes SAE 5W-20 (API SM / ILSAC GF-4)</b> and the <b>Turbo GDI takes 5W-30 (API SM / ILSAC GF-4 / ACEA A5 or above)</b>. What is HELD is the <b>drain-and-refill capacity</b>: the 2012 book prints 3.5 qt for the NA engine and the 2015 book prints 3.8 qt, and the year the figure changed was not verified this pass — the 2013/2014 books\' lubricants tables could not be retrieved. So no capacity is settled here: <b>fill in stages and finish on the dipstick</b> rather than pouring any chart volume blind. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Hyundai', model: 'Veloster', engine: '1.6L Turbo', y0: 2015, y1: 2017,
title: 'Engine Oil — 2015–2017 Hyundai Veloster Turbo (1.6L T-GDI — 4.8 qt, SAE 5W-30)',
oemBrand: 'Hyundai spec', oemPart: 'SAE 5W-30, API SM / ILSAC GF-4 / ACEA A5 or above — 4.5 L (4.8 US qt) drain and refill',
rows: [
{ brand: 'Hyundai spec', part: 'Engine oil SAE 5W-30 (ACEA A5 / ILSAC GF-4)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Engine oil SAE 5W-30 (ACEA A5 / ILSAC GF-4)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Turbo is its own oil story: <b>4.5 L (4.8 US qt) drain and refill of 5W-30</b> meeting <b>API SM, ILSAC GF-4, ACEA A5 or above</b>, printed identically in the 2015 US manual and the 2016 manual. <b>Traps:</b> that is a FULL QUART more than the NA car takes, in a heavier grade — a "Veloster takes 5W-20" chart underfills and under-grades the Turbo twice over; the Turbo also runs a shorter oil interval in the same books (first change at 3,000 miles, then every 5,000). Range note: the Turbo was sold from 2013, but its capacity is book-verified only for 2015–2017 — 2013–2014 sits in the held entry. No verified specific listing yet — grey rows.'
},
{
partId: 'coolant-antifreeze', make: 'Hyundai', model: 'Veloster', y0: 2012, y1: 2017,
title: 'Coolant / Antifreeze — 2012–2017 Hyundai Veloster (Ethylene Glycol, Aluminum-Radiator Type)',
oemBrand: 'Hyundai spec', oemPart: 'Ethylene glycol base coolant for aluminum radiator — MT/DCT 5.0 L (5.28 US qt) / AT 5.2 L (5.5 US qt)',
rows: [
{ brand: 'Hyundai spec', part: 'Ethylene glycol coolant (aluminum radiator)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Ethylene glycol coolant (aluminum radiator)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — verified in the 2012 manual and again in the 2015 manual: the cooling system takes an <b>ethylene glycol base coolant for aluminum radiator</b> (mixed with water per the book\'s chart), at <b>5.0 L (5.28 US qt) for manual and DCT cars and 5.2 L (5.5 US qt) for the Turbo\'s automatic</b>. Capacities are system totals — a drain-and-refill takes less, so fill to the reservoir marks and recheck after a heat cycle rather than pouring the chart volume blind. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Hyundai', model: 'Veloster', y0: 2012, y1: 2017,
title: 'Brake / Clutch Fluid — 2012–2017 Hyundai Veloster (DOT 3 or DOT 4)',
oemBrand: 'Hyundai spec', oemPart: 'FMVSS116 DOT-3 or DOT-4 — 0.7~0.8 L (0.7~0.8 US qt)',
rows: [
{ brand: 'Hyundai spec', part: 'Brake fluid DOT 3 or DOT 4 (FMVSS116)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Brake fluid DOT 3 or DOT 4 (FMVSS116)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2012 and 2015 Veloster manuals both specify <b>FMVSS116 DOT-3 or DOT-4</b> brake/clutch fluid, system volume <b>0.7~0.8 L</b>; one reservoir feeds the brakes and (on manual cars) the clutch. Use only fresh fluid from a sealed container. Never substitute DOT 5 (silicone). No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Hyundai', model: 'Veloster', engine: '1.6L Turbo', y0: 2013, y1: 2015,
title: 'Transmission Fluid — 2013–2015 Hyundai Veloster Turbo (6-Speed Automatic — ATF SP-IV)',
oemBrand: 'Hyundai spec', oemPart: 'Hyundai Genuine ATF SP-IV — 7.1 L (7.5 US qt)',
rows: [
{ brand: 'Hyundai spec', part: 'ATF SP-IV automatic transmission fluid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'ATF SP-IV automatic transmission fluid', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the early Turbo\'s conventional 6-speed automatic takes <b>Hyundai Genuine ATF SP-IV</b> (the books also name MICHANG, SK and NOCA ATF SP-IV), <b>7.1 L (7.5 US qt)</b> total capacity, per the 2015 US manual and confirmed in the 2016 manual. <b>Traps:</b> the NA Veloster never had this gearbox — it uses the EcoShift DCT with a gear-oil-type fluid (see the DCT entry), and pouring ATF into the DCT (or DCT fluid into this automatic) is the expensive mistake; from 2016 the Turbo switched to a 7-speed DCT, so this entry ends at 2015. No dipstick service presented as a routine top-up in these books — level service is a dealer procedure. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Hyundai', model: 'Veloster', y0: 2012, y1: 2015,
title: 'Transmission Fluid — 2012–2015 Hyundai Veloster (6-Speed Manual — API GL-4 SAE 75W-85)',
oemBrand: 'Hyundai spec', oemPart: 'API GL-4, SAE 75W-85 Hyundai genuine transaxle fluid — GDI 1.8~1.9 L / Turbo 1.9~2.0 L',
rows: [
{ brand: 'Hyundai spec', part: 'Manual transaxle fluid API GL-4 SAE 75W-85', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Manual transaxle fluid API GL-4 SAE 75W-85', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the 2012 through 2015 books agree: the 6-speed manual takes <b>API GL-4, SAE 75W-85</b> (Hyundai genuine transaxle fluid; the 2015 US book names HK MTF and HD MTF), at <b>1.8~1.9 L (1.90~2.01 US qt) for the GDI and 1.9~2.0 L (2.01~2.11 US qt) for the Turbo</b>. <b>Trap:</b> this spec ENDS at 2015 — the 2016 book switches the manual box to a straight SAE 70W fluid at smaller volumes (see that entry); do not carry 75W-85 forward by model name alone. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Hyundai', model: 'Veloster', y0: 2016, y1: 2016,
title: 'Transmission Fluid — 2016 Hyundai Veloster (6-Speed Manual — API GL-4 SAE 70W)',
oemBrand: 'Hyundai spec', oemPart: 'API GL-4, SAE 70W (HK MTF 70W / SPIRAX S6 GHME 70W / GS MTF HD 70W) — GDI 1.6~1.7 L / T-GDI 1.7~1.8 L',
rows: [
{ brand: 'Hyundai spec', part: 'Manual transaxle fluid API GL-4 SAE 70W', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Manual transaxle fluid API GL-4 SAE 70W', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — a genuine mid-run change, kept separate rather than flattened: the <b>2016 manual</b> replaces the earlier 75W-85 spec with <b>API GL-4, SAE 70W</b> manual-transaxle fluid (named products: <b>HK MTF 70W, SPIRAX S6 GHME 70W, GS MTF HD 70W</b>) and the volumes shrink with it — <b>GDI 1.6~1.7 L (1.7~1.8 US qt), T-GDI 1.7~1.8 L (1.8~1.9 US qt)</b>. Range is held to 2016, the year actually verified — the 2017 book was not read this pass, so no 2017 claim is made. Use the fluid approved by Hyundai for YOUR car\'s year; the two specs are not interchangeable by assumption. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Hyundai', model: 'Veloster', engine: '1.6L', y0: 2012, y1: 2017,
title: 'Transmission Fluid — 2012–2017 Hyundai Veloster (EcoShift DCT — API GL-4 SAE 75W-85)',
oemBrand: 'Hyundai spec', oemPart: 'API GL-4, SAE 75W-85 Hyundai genuine transaxle fluid — 1.9~2.0 L (2.01~2.11 US qt)',
rows: [
{ brand: 'Hyundai spec', part: 'DCT fluid API GL-4 SAE 75W-85', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'DCT fluid API GL-4 SAE 75W-85', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the NA car\'s EcoShift dual-clutch transmission is a manual gearbox at heart and takes gear oil, NOT ATF: <b>API GL-4, SAE 75W-85</b> Hyundai genuine transaxle fluid at <b>1.9~2.0 L (2.01~2.11 US qt)</b>, per the 2012 manual and the 2016 book (which also names the TGO-8 / MS517-14 spec and calls the fill for-life). <b>Traps:</b> ATF SP-IV belongs only to the early Turbo\'s conventional automatic (see that entry); and the Turbo\'s later 7-speed DCT is a different unit whose fluid was not separately verified this pass — it is not covered by this entry. No verified specific listing yet — grey rows.'
},
{
partId: 'power-steering-fluid', make: 'Hyundai', model: 'Veloster', y0: 2012, y1: 2017,
title: 'Power Steering Fluid — 2012–2017 Hyundai Veloster (NONE: Electric MDPS)',
oemBrand: 'Hyundai spec', oemPart: 'No power steering fluid — motor-driven power steering (MDPS)',
rows: [
{ brand: 'Hyundai spec', part: 'Power steering fluid (none — electric steering)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Power steering fluid (none — electric steering)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'There is <b>no power steering fluid to buy or top up</b> on any FS Veloster: the manuals describe <b>MDPS — motor-driven power steering</b>, an electric motor that senses steering-wheel torque and vehicle speed to command assist. There is no steering reservoir or pump under the hood. Heavy or dead steering on this car is an electrical diagnosis, never a fluid top-up. Grey rows are placeholders only — there is nothing to buy.'
},
{
partId: 'washer-fluid', make: 'Hyundai', model: 'Veloster', y0: 2012, y1: 2017,
title: 'Windshield Washer Fluid — 2012–2017 Hyundai Veloster (Fill As Required)',
oemBrand: 'Hyundai spec', oemPart: 'Automotive windshield washer fluid meeting regional freeze protection requirements',
rows: [
{ brand: 'Hyundai spec', part: 'Washer fluid (fill as required)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Washer fluid (fill as required)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Veloster manuals direct owners to fill the reservoir with <b>automotive windshield washer fluid meeting regional freeze protection requirements</b>. <b>No reservoir capacity is printed in the books checked, so none is claimed.</b> Never put engine coolant in the washer reservoir. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Hyundai', model: 'Veloster', y0: 2012, y1: 2017,
title: 'Key Fob / Smart Key Battery — 2012–2017 Hyundai Veloster (CR2032)',
oemBrand: 'Hyundai spec', oemPart: 'CR2032 (3V lithium coin) — transmitter and smart key',
rows: [
{ brand: 'CR2032', part: 'CR2032 coin cell', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'CR2032', part: 'CR2032 coin cell', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the car\'s own books at both ends of the run: the 2012 manual and the 2014 US manual both specify a <b>CR2032</b> for the remote transmitter AND for the smart key — the 2014 book\'s procedure reads <b>"Replace the battery with a new battery (CR2032)"</b> with the positive side facing up. One cell type covers every Veloster key in this range. A swap does not unpair the key. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Hyundai', model: 'Veloster', y0: 2012, y1: 2017,
title: 'Wheel Nuts — 2012–2017 Hyundai Veloster (Torque 65–79 lb-ft / 88–107 N·m)',
oemBrand: 'Hyundai spec', oemPart: 'Wheel nut tightening torque 65~79 lb-ft (9~11 kgf·m, 88~107 N·m) — steel and aluminum wheels',
rows: [
{ brand: 'Hyundai (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM)', part: 'Wheel nut (torque spec — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, cross-checked across the run — the wheel nut tightening torque is printed identically in the <b>2012, 2014 and 2016 Veloster manuals: 65~79 lb-ft (9~11 kgf·m, 88~107 N·m)</b> for steel and aluminum wheels alike, in both the flat-tire section and the Tires and Wheels table. <b>Trap:</b> the second-generation (2019+) Veloster raised the spec to 79~94 lb-ft — same nameplate, different torque; do not carry either figure across the generation break. The nut\'s thread size and hex are NOT printed in these manuals, so they are not claimed here — match the nuts on the car before ordering replacements. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Hyundai', model: 'Veloster', y0: 2012, y1: 2017,
title: 'Tires — 2012–2017 Hyundai Veloster (P215/45R17 / 215/40R18; Pressures by Book Year)',
oemBrand: 'Hyundai spec', oemPart: 'P215/45R17 on 7.0J×17 / 215/40R18 on 7.5J×18 — cold pressure 32 psi (2012 book) / 33 psi (2014 + 2016 books); spare T125/80D15 or D16 at 60 psi',
rows: [
{ brand: 'Hyundai spec', part: 'Tire (size + pressure — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Tire (size + pressure — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry — the Tires and Wheels tables print two factory fitments: <b>P215/45R17 on a 7.0J×17 wheel</b> and <b>215/40R18 on a 7.5J×18</b>, plus a <b>T125/80D15 or T125/80D16 compact spare at 60 psi (420 kPa)</b> where equipped (some cars carry a Tire Mobility Kit instead). The cold inflation pressure DRIFTS by book year and both figures are shown rather than flattened: <b>32 psi (220 kPa) front and rear in the 2012 book; 33 psi (230 kPa) in the 2014 and 2016 books</b>. Your car\'s door-jamb tire label governs — read it before setting pressures. No verified specific listing yet — grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Hyundai', model: 'Veloster', y0: 2012, y1: 2017,
title: 'Exterior Light Bulbs — 2012–2017 Hyundai Veloster (Book Wattage Table; US Fitment Conflict in Note)',
oemBrand: 'Hyundai spec', oemPart: 'Low/High H7 55W per book table — full table + US-guide conflict in note',
rows: [
{ brand: 'Hyundai spec', part: 'Exterior bulb set (see note for numbers)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Exterior bulb set (see note for numbers)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the Bulb Wattage table of the Veloster manual (2015 book, p.8-2): <b>High beam H7 55W; Low beam H7 (or LED) 55W; Front turn PY21W 21W; Side repeater W5W 5W; Front fog H27W 27W; Stop/tail P21/5W 21/5W; Rear turn PY21W 21W; Back-up W16W 16W; Rear fog P21W 21W; License plate W5W 5W</b> (interior: map/room FASTON 8W, luggage FASTON 5W). <b>Conflict disclosed, not hidden:</b> US-market bulb guides list DIFFERENT fitments for US cars — low beam H11B, front/rear turn 1156NA, stop/tail 2357, fog 881 — because US lamps use different sockets than the book\'s table assumes. <b>Match the bulb that comes out of YOUR car before ordering</b>; where the two disagree, the bulb in your hand wins. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Hyundai', model: 'Veloster', y0: 2012, y1: 2017,
title: 'A/C Refrigerant — 2012–2017 Hyundai Veloster (Type + Charge HELD, Label Governs)',
oemBrand: 'Hyundai spec', oemPart: 'Refrigerant type and charge HELD — see the refrigerant label under the hood',
rows: [
{ brand: 'Hyundai spec', part: 'A/C refrigerant (spec held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'A/C refrigerant (spec held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no refrigerant type or charge is printed for the Veloster here, on purpose:</b> none of the manuals checked this pass (2012, 2014, 2015, 2016) states the refrigerant type or charge amount in its specification tables — the books send A/C service to the vehicle\'s refrigerant label and the dealer. This run of cars sits in the industry\'s R134a era, but "era-typical" is not verification, and a wrong-refrigerant charge is an expensive mistake. <b>Read the label under YOUR car\'s hood before any A/C service</b> — it, not a chart, governs. A/C charging is weighed, licensed work. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Hyundai', model: 'Veloster', y0: 2012, y1: 2017,
title: 'Spark Plugs — 2012–2017 Hyundai Veloster (Plug Type HELD, See Note)',
oemBrand: 'Hyundai spec', oemPart: 'Spark plug type HELD — no verified number printed, see note',
rows: [
{ brand: 'Hyundai (OEM)', part: 'Spark plug (type held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM)', part: 'Spark plug (type held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no plug number is printed as verified for the Veloster here:</b> Hyundai\'s owner\'s manuals do not print a spark plug part number, and no NGK catalog page naming the Veloster was retrieved this pass. Retailer data points at candidates — <b>NGK SILZKR6B10E (Hyundai 18846-11070)</b> for the NA 1.6L, with <b>SILZKR7B11</b> crossing in retailer data for hotter Hyundai/Kia applications — but retailer crosses conflict often enough on this engine family (NGK 9723 is cross-listed against BOTH numbers) that neither is settled here. <b>Match the plug that comes out of YOUR engine, or confirm by VIN at a Hyundai dealer, before ordering.</b> Grey rows are placeholders only.'
},
{
partId: 'oil-filter', make: 'Hyundai', model: 'Veloster', y0: 2012, y1: 2017,
title: 'Oil Filter — 2012–2017 Hyundai Veloster (OEM Number HELD — Retailer Crosses Conflict)',
oemBrand: 'Hyundai (OEM)', oemPart: 'OEM filter number HELD — see note (spin-on type)',
rows: [
{ brand: 'Hyundai (OEM)', part: 'Oil filter (number held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM)', part: 'Oil filter (number held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — the Veloster takes a common Hyundai <b>spin-on</b> oil filter, but the OEM number is <b>not printed as verified</b>: retailer catalogs conflict — Baldwin (via PartsGeek) crosses the 2013 Veloster 1.6L to OE <b>26300-35503</b>, while WIX (via the same PartsGeek page) prints OE <b>26300-11100</b> — and no Hyundai OEM catalog page naming the Veloster was retrieved this pass to settle it. The 26300-3550x family is Hyundai\'s standard spin-on line (current number 26300-35505 elsewhere in this catalog), so a dealer VIN lookup will land in that family — but <b>confirm the exact number by VIN before ordering</b> rather than trusting either retailer cross. Grey rows are placeholders only.'
}
], [5024,5025,5026,5027,5028,5029,5030,5031,5032,5033,5034,5035,5036,5037,5038,5039,5040,5041,5042]);
