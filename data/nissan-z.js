RPF_REGISTER("nissan|z", [
{
partId: 'oil-filter', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Oil Filter — 2023–2025 Nissan Z (3.0L VR30DDTT)',
oemBrand: 'Nissan (OEM)', oemPart: '15208-65F1B',
rows: [
{ brand: 'Nissan (OEM)', part: '15208-65F1B', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=Nissan+15208-65F1B+oil+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Nissan Value Advantage', part: 'A5208-65F1PNW', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=Nissan+A5208-65F1PNW+oil+filter&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on — Nissan <b>15208-65F1B</b> (paired number 15208-65F1A), verified in Nissan\'s own bulletin NPSB/24-808 for the Z VR30DDTT with a 250 kPa relief valve. <b>Major trap:</b> 15208-65F0E — the standard Nissan filter and its whole WIX 51358 / FRAM PH7317 cross family — is explicitly NOT a valid replacement on this car (98 kPa bypass; Nissan warns it may cause premature engine wear), so no conventional aftermarket row is listed. Oil: SAE 0W-20, 5.6 qt with filter. Air filters (twin elements), cabin filter and spark plugs for this car are not listed yet — no primary Nissan source names their numbers, so they are held rather than guessed.'
},
// Batch 160 (Nissan Z (RZ34) 2023-2025 x4 — build-out around the ONE Z entry already live (oil-filter 15208-65F1B, Batch 57 / Nissan bulletin NPSB/24-808 — NOT duplicated here); research in batch160-research-nissanz.md: spark plugs UNBLOCKED by Nissan\'s own 2023 Z owner\'s manual spec table p.10-9 printing NGK DILKAR8K8G / gap 0.031 in for this car (Nissan 22401 box number still held — the 22401-5CA1D candidate rests on secondary sources whose NGK crosses conflict); coolant verified in the same manual p.10-2 (pre-diluted Genuine NISSAN Long Life Antifreeze/Coolant (blue), genuine bottle 999MP-L25500P); brake fluid verified p.10-3 (Genuine NISSAN Super Heavy Duty Brake Fluid or equivalent DOT 3, bottle 999MP-A4100P per Nissan campaign-bulletin parts tables); air filter = TWIN elements per Nissan USA\'s own "Engine air filter (2 filters)" page, K&N 33-5135 pair + aFe 30-10408DM pair verified by maker data naming the Z, OEM 16546- element number HELD and stated on the entry. HELD ENTIRELY: cabin air filter (no OEM number or maker row verified for the RZ34 — ECOGARD XC10177 is 370Z-only per ECOGARD\'s own product data, a roundup-site trap); all rows grey nolisting (index.html grep: no verified ASIN or /itm/ URL exists for any of these numbers), ZERO new links) built 2026-12-06.
{
partId: 'engine-air-filter', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Engine Air Filters (Pair) — 2023–2025 Nissan Z (3.0L VR30DDTT)',
oemBrand: 'Nissan (OEM)', oemPart: 'Nissan number not yet verified',
rows: [
{ brand: 'K&N', part: '33-5135 (Pair — Includes 2 Filters)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'K&N', part: '33-5135 (Pair — Includes 2 Filters)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'aFe POWER', part: '30-10408DM (Pair, Pro DRY S)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'This car has <b>TWIN airboxes</b> — a complete service replaces <b>TWO elements</b>. Nissan USA\'s own maintenance page for this car is titled "Engine air filter (2 filters)" (replace every 30,000 mi / 36 mo). First pick: the <b>K&N 33-5135</b> washable pair, K&N\'s Z-by-name product ("Includes 2 Filters"); the <b>aFe 30-10408DM</b> oil-free pair (oiled version 30-10408RM) is the second verified pair. Nissan\'s own 16546- element number is <b>not printed yet</b>: no primary Nissan source read for this catalog names it, so it is held rather than guessed — confirm by VIN at the dealer counter for a genuine paper element. <b>Trap:</b> 16546-JK20A pairs fit the 350Z/370Z twin intakes and look tailor-made — they are a different panel and do NOT fit this car. Never service just one side.'
},
{
partId: 'spark-plugs', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Spark Plugs (set of 6) — 2023–2025 Nissan Z (3.0L VR30DDTT)',
oemBrand: 'Nissan (OEM)', oemPart: 'Nissan number not yet verified',
rows: [
{ brand: 'NGK', part: '96008 DILKAR8K8G', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: '96008 DILKAR8K8G', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Set of <b>6</b>, iridium-tipped. The plug type is printed in <b>Nissan\'s own owner\'s-manual spec table</b> for this car (p.10-9): <b>NGK DILKAR8K8G</b> (NGK stock 96008), gap <b>0.031 in (0.8 mm)</b>; Nissan\'s schedule replaces them at 105,000 mi. Nissan\'s 22401-series box number for this plug is <b>not printed yet</b>: the circulating candidate rests on secondary sources whose NGK crosses conflict (one cross table ties it to DILKAR8P8SY — a different plug), so the number waits for a Nissan catalog session rather than a guess, and nothing was imported from the Q50/Q60 on shared-VR30 logic. <b>Trap:</b> one-step-colder tuner plugs (NGK LFR7AIX and the like) are for tuned cars on a tuner\'s gap spec — a stock car takes the DILKAR8K8G at the factory gap.'
},
{
partId: 'coolant-antifreeze', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Coolant / Antifreeze — 2023–2025 Nissan Z (3.0L VR30DDTT)',
oemBrand: 'Nissan (OEM)', oemPart: '999MP-L25500P',
rows: [
{ brand: 'Nissan (OEM)', part: '999MP-L25500P (50/50 Premixed, 1 gal)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '999MP-L25500P (50/50 Premixed, 1 gal)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec verified BY NAME in the Z owner\'s manual (p.10-2): <b>pre-diluted Genuine NISSAN Long Life Antifreeze/Coolant (blue)</b> — the genuine gallon <b>999MP-L25500P</b> is that exact fluid, 50/50 premixed, pour it in straight. <b>TWO circuits take it:</b> the engine cooling system (9-1/2 qt AT / 9-3/8 qt MT, 11 qt NISMO, with reservoir) AND the separate intercooler circuit (3-1/8 qt, 3-5/8 qt NISMO) — a full service needs both. Factory-fill life is 105,000 mi / 7 years. ⚠️ <b>Blue only:</b> the manual warns that mixing any other coolant — including Genuine NISSAN Long Life (green) — shortens the service life. Never orange Dex-Cool, never green universal.'
},
{
partId: 'brake-fluid', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Brake Fluid (DOT 3) — 2023–2025 Nissan Z (3.0L VR30DDTT)',
oemBrand: 'Nissan (OEM)', oemPart: '999MP-A4100P',
rows: [
{ brand: 'Nissan (OEM)', part: '999MP-A4100P (12 oz)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '999MP-A4100P (12 oz)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec verified BY NAME in the Z owner\'s manual (p.10-3): <b>Genuine NISSAN Super Heavy Duty Brake Fluid or equivalent DOT 3</b> (US FMVSS No. 116). The genuine 12 oz bottle is <b>999MP-A4100P</b> — Nissan\'s own campaign-bulletin parts tables describe that number verbatim as "SUPER HEAVY DUTY BRAKE FLUID DOT 3." A full flush takes several bottles. ⚠️ <b>Manual-transmission cars:</b> the CLUTCH reservoir in the same manual table is a DIFFERENT fluid — Genuine NISSAN Brake Fluid R35 Special II or equivalent <b>DOT 4</b>, "never mix different types of fluids." Do not swap the two, and never use DOT 5 silicone in either system.'
},
// Batch 386: Nissan Z depth — built 2026-12-08.
{
partId: 'engine-oil', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Engine Oil — 2023–2025 Nissan Z (3.0L VR30DDTT — SAE 0W-20 SP, 5-5/8 qt)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN Motor Oil 0W-20 SP (or equivalent) — 5.3 L (5-5/8 qt) with filter / 5.1 L (5-3/8 qt) without',
rows: [
{ brand: 'Nissan spec', part: 'Engine oil SAE 0W-20 SP (GF-6A)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Engine oil SAE 0W-20 SP (GF-6A)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, verified identically in two books — the 2023 Z owner\'s manual (§10-2) and the 2025 book (p.372) both specify <b>Genuine "NISSAN Motor Oil 0W-20 SP" (or equivalent)</b>, with a <b>synthetic 0W-20 SP GF-6A</b> oil as the named fallback, at <b>5.3 L (5-5/8 qt) with a filter change and 5.1 L (5-3/8 qt) without</b>. Both books warn that damage from oil other than as recommended is not covered under the New Vehicle Limited Warranty. This entry expands the one-line oil note on the Batch 57 oil-filter entry (which prints the rounded 5.6 qt form of the same 5-5/8 qt figure). The filter itself is Nissan <b>15208-65F1B</b> — see the oil-filter entry, and heed its warning: the common 15208-65F0E family does NOT belong on this engine. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Transmission Fluid — 2023–2025 Nissan Z (9-Speed Automatic — Nissan Matic P ATF)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN Matic P ATF or equivalent — capacity not printed in the owner\'s manual',
rows: [
{ brand: 'Nissan (OEM)', part: 'Matic P ATF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Matic P ATF', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, verified identically in the 2023 (§10-2) and 2025 (p.372) books: the 9-speed automatic takes <b>Genuine NISSAN Matic P ATF or equivalent — ONLY</b>; both books warn <b>do not mix with other fluids</b> and that non-equivalent fluid may damage the transmission, with damage from the wrong fluid excluded from warranty coverage. <b>No capacity is printed</b> (the books show "—"), and there is no fixed change interval: the maintenance schedule has the dealer read the fluid-deterioration data with CONSULT and replace the fluid if the count exceeds <b>77,000</b>. <b>Traps:</b> this is NOT a CVT (no NS-3), and the manual car\'s gear oil does not go in this unit — see the separate manual-transmission entry. No verified specific listing yet — grey rows.'
},
{
partId: 'transmission-fluid', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Transmission Fluid — 2023–2025 Nissan Z (6-Speed Manual — MTF HQ Multi 75W-85)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN Manual Transmission Fluid (MTF) HQ Multi 75W-85 — capacity not printed in the owner\'s manual',
rows: [
{ brand: 'Nissan (OEM)', part: 'MTF HQ Multi 75W-85', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'MTF HQ Multi 75W-85', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, verified identically in the 2023 (§10-2) and 2025 (p.372) books: the 6-speed manual takes <b>Genuine NISSAN Manual Transmission Fluid (MTF) HQ Multi 75W-85</b>. If the genuine fluid is not available, <b>API GL-4 SAE 75W-85</b> may be used <b>as a temporary replacement only</b> — both books direct you back to the genuine HQ Multi as soon as it is available. <b>No capacity is printed</b> (the books show "—"). <b>Traps:</b> GL-5 gear oil is not the spec for this box, and the automatic car\'s Matic P ATF never goes in a manual gearbox. Note the clutch circuit on this same car is its own fluid again (DOT 4 R35 Special II — see the brake-fluid entry\'s note). No verified specific listing yet — grey rows.'
},
{
partId: 'differential-fluid', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Differential Fluid — 2023–2025 Nissan Z (Open Differential, Sport — GL-5 75W-80)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN HYPOID FLUID·S1 GL-5 75W-80 or equivalent — capacity not printed in the owner\'s manual',
rows: [
{ brand: 'Nissan (OEM)', part: 'Hypoid Fluid S1 GL-5 75W-80', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Hypoid Fluid S1 GL-5 75W-80', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry for the OPEN differential (the Sport trim\'s unit), verified identically in the 2023 (§10-2) and 2025 (p.373) books: <b>Genuine NISSAN HYPOID FLUID·S1 GL-5 75W-80 or equivalent</b>. <b>No capacity is printed</b> (the books show "—") — fill to the filler-plug level per the service procedure. Nissan USA\'s own maintenance guide for this car treats the open diff as inspect-only (no scheduled replacement). <b>Trap:</b> Performance and NISMO cars carry a limited-slip differential with a DIFFERENT fluid and a real change interval — see the LSD entry, and do not pour this 75W-80 into an LSD car (or the LSD\'s 80W-90 into this one) on the strength of the badge. No verified specific listing yet — grey rows.'
},
{
partId: 'differential-fluid', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Differential Fluid — 2023–2025 Nissan Z (Limited-Slip Differential — GL-5 80W-90 Conventional)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN Differential Oil Hypoid LSD GL-5 80W-90 (conventional) or equivalent — capacity not printed in the owner\'s manual',
rows: [
{ brand: 'Nissan (OEM)', part: 'Differential Oil Hypoid LSD GL-5 80W-90', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Differential Oil Hypoid LSD GL-5 80W-90', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry for the mechanical LIMITED-SLIP differential (Performance and NISMO cars), verified identically in the 2023 (§10-2) and 2025 (p.373) books: <b>Genuine NISSAN Differential Oil Hypoid LSD GL-5 80W-90 or equivalent CONVENTIONAL (non-synthetic) oil</b> — the books call out the conventional base explicitly, so a synthetic 80W-90 is not a silent substitute. <b>No capacity is printed</b> (the books show "—"). Service is real on this unit: Nissan USA\'s own maintenance guide for the Z schedules LSD oil <b>replacement every 20,000 miles / 24 months</b> on Performance and NISMO cars. <b>Trap:</b> the Sport car\'s open differential takes a different fluid (GL-5 75W-80) — see its entry; the two rear ends share nothing but the housing\'s shape. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Wheel Nuts — 2023–2025 Nissan Z (Torque HELD — Not Printed in the Owner\'s Manual)',
oemBrand: 'Nissan spec', oemPart: 'Wheel nut torque HELD — see note',
rows: [
{ brand: 'Nissan (OEM)', part: 'Wheel nut (torque spec held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: 'Wheel nut (torque spec held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held-spec entry — <b>no wheel-nut torque is printed for the RZ34 here, on purpose:</b> neither the 2023 nor the 2025 Z owner\'s manual states one in the pages that would carry it (the Wheels and Tires specification table, the do-it-yourself wheels section, the flat-tire section — this car has no spare and no wheel-changing procedure for a torque to ride along with). <b>Warning:</b> the figure all over the internet for "Nissan Z" — <b>80 ft-lb (108 N·m)</b> — is printed in the <b>350Z and 370Z</b> books (Z33/Z34), for different cars on different hubs; it is NOT verified for the RZ34 and is not carried over by badge. The RZ34 factory service manual\'s wheel section is the source that settles it — until that is read, torque to the figure on your car\'s service paperwork, not to a forum number. Grey rows are placeholders only.'
},
{
partId: 'tire', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Tires — 2023–2025 Nissan Z (Sport / Performance — 245/45R18 or 255/40R19 + 275/35R19)',
oemBrand: 'Nissan spec', oemPart: '245/45R18 96W at 33/33 psi — or 255/40R19 96W front at 32 psi / 275/35R19 96W rear at 29 psi',
rows: [
{ brand: 'Nissan spec', part: 'Tire (size + pressure — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Tire (size + pressure — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, verified in the 2023 manual\'s Wheels and Tires table (§10-10) and again in the 2025 book (p.379), with the pressures confirmed a third way on the 2025 book\'s reproduction of the car\'s Tire and Loading Information label (p.341). <b>18-inch (Sport): 245/45R18 96W front and rear on 18×9J wheels, 33 psi (230 kPa) both ends. 19-inch (Performance): 255/40R19 96W front at 32 psi (220 kPa) and 275/35R19 96W rear at 29 psi (200 kPa)</b> on 19×9.5J front / 19×10J rear wheels — note the staggered fitment runs LESS pressure at the rear, not more; setting all four to one number is wrong for this car. There is <b>no spare</b> — an emergency puncture repair kit is supplied instead. Your car\'s door-jamb label governs if it differs. The NISMO has its own sizes and pressures — see its entry. No verified specific listing yet — grey rows.'
},
{
partId: 'tire', make: 'Nissan', model: 'Z', y0: 2024, y1: 2025,
title: 'Tires — 2024–2025 Nissan Z NISMO (255/40R19 Front / 285/35R19 Rear)',
oemBrand: 'Nissan spec', oemPart: '255/40R19 100Y XL front at 33 psi — 285/35R19 103Y XL rear at 35 psi',
rows: [
{ brand: 'Nissan spec', part: 'Tire (size + pressure — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Tire (size + pressure — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry for the NISMO only (2024–2025 — the 2023 book predates the car), verified in the 2025 manual\'s Wheels and Tires table (p.379) and its tire-label reproduction (p.341), with the sizes also printed in Nissan USA\'s 2024 Z brochure: <b>255/40R19 100Y XL front at 33 psi (230 kPa), 285/35R19 103Y XL rear at 35 psi (240 kPa)</b>, on NISMO RAYS forged wheels, 19×10J front / 19×10.5J rear. <b>Traps:</b> everything differs from the Performance car in the next bay — the rear tire is a 285, not a 275, the load indexes are XL, and the pressure split runs the OTHER way (rear higher than front, the reverse of the conventional 19-inch fitment). The NISMO also drinks from bigger cooling circuits (11 qt engine coolant, 3-5/8 qt intercooler — see the coolant entry). No spare — puncture repair kit. Your car\'s door-jamb label governs if it differs. No verified specific listing yet — grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Exterior Lights — 2023–2025 Nissan Z (All LED — No Replaceable Exterior Bulbs)',
oemBrand: 'Nissan spec', oemPart: 'All exterior lamps LED (dealer replacement per the manual) — interior bulb wattages in note',
rows: [
{ brand: 'Nissan spec', part: 'Exterior lamp (LED assembly — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Exterior lamp (LED assembly — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the Exterior and Interior Lights chart of the 2023 manual (§8-24): <b>every exterior lamp on this car is LED</b> — headlight, front turn signal, front parking light, front and rear side markers, side turn signal, daytime running light, the whole rear combination light (back-up, turn, stop/tail), license plate light and the high-mounted stop light — and the chart marks them all <b>"visit a NISSAN dealer for replacement"</b>: there is no bulb number to buy, because a failed lamp is an assembly job, not a bulb swap. Any listing selling you a "headlight bulb" for an RZ34 is selling a part this car does not take. The only replaceable bulbs in the chart are interior: <b>map light 8 W, cargo light 5 W, vanity mirror light 1.8 W, glove box light 1.4 W</b>. No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Intelligent Key Battery — 2023–2025 Nissan Z (CR2032)',
oemBrand: 'Nissan spec', oemPart: 'CR2032 (lithium coin) — Intelligent Key',
rows: [
{ brand: 'CR2032', part: 'CR2032 coin cell', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'CR2032', part: 'CR2032 coin cell', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Verified from the car\'s own book: the 2023 manual\'s Intelligent Key Battery Replacement section (§8-21) names the <b>recommended battery: CR2032 or equivalent</b>, fitted with the <b>+ side facing the bottom case</b>, after sliding out the mechanical key and twisting a small screwdriver in the corner slit (cloth over the casing to protect it). The 2024 book (§3-6) puts the key battery\'s life at <b>approximately 2 years</b> — shrinking range and dead buttons are the usual tells, and a discharged key still starts the car by the touch procedure in §5. Hold the new cell by its edges; gripping it across the faces drains it. A swap does not unpair the key. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'A/C Refrigerant — 2023–2025 Nissan Z (HFO-1234yf Verified; Charge HELD)',
oemBrand: 'Nissan spec', oemPart: 'HFO-1234yf (R-1234yf) — charge amount HELD, see the A/C specification label on the car; compressor oil SP-A2 (PAG)',
rows: [
{ brand: 'Nissan spec', part: 'A/C refrigerant R-1234yf (charge held — see note)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'A/C refrigerant R-1234yf (charge held — see note)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Partial-held entry — the TYPE is verified identically in both books (2023 §10-3; 2025 p.373): <b>Air conditioning system refrigerant — HFO-1234yf (R-1234yf)</b>, with <b>Compressor Oil SP-A2 (PAG)</b> or equivalent. This car does NOT take R-134a. The CHARGE amount is held: neither book prints one — both send you to the <b>air conditioner specification label on the vehicle</b> — so no weight is stated here, and any chart that quotes one for this car is not quoting Nissan\'s book. <b>Read the label under YOUR car\'s hood before any A/C service.</b> A/C charging is weighed, licensed work. No verified specific listing yet — grey rows.'
},
{
partId: 'washer-fluid', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Windshield Washer Fluid — 2023–2025 Nissan Z (Fill As Required)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN Windshield Washer Concentrate Cleaner & Antifreeze or equivalent',
rows: [
{ brand: 'Nissan spec', part: 'Washer fluid (fill as required)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Washer fluid (fill as required)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Spec entry, verified identically in the 2023 (§10-3) and 2025 (p.373) books: fill the reservoir with <b>Genuine NISSAN Windshield Washer Concentrate Cleaner & Antifreeze or equivalent</b> automotive washer fluid meeting your region\'s freeze-protection needs. <b>No reservoir capacity is printed in either book, so none is claimed.</b> Never put engine coolant in the washer reservoir. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Nissan', model: 'Z', y0: 2023, y1: 2025,
title: 'Car Battery (12V) — 2023–2025 Nissan Z (Group 47 / H5)',
oemBrand: 'Nissan fitment (maker-verified)', oemPart: 'BCI Group 47 (H5) — group not printed in the owner\'s manual; see note for sourcing',
rows: [
{ brand: 'Group 47 (H5)', part: '12V battery, BCI Group 47 / H5', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Group 47 (H5)', part: '12V battery, BCI Group 47 / H5', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Group verified by maker data, stated plainly: the Z\'s owner\'s manuals print <b>no battery group size</b> (the 2023 book\'s Battery section, §8-12, is care and procedure only), so the group rests on the battery makers\' own catalogs — <b>Interstate Batteries\' own MT-47/H5 page lists the 2023 Nissan Z in its application fitment</b>, and PowerTex\'s maker page for the 2023 Z V6 is likewise a <b>BCI Group 47 / H5</b> battery. Match the label on the battery in YOUR car before ordering (terminal layout and hold-down included). <b>Procedure trap from the manual:</b> when disconnecting, follow the book\'s exact door/window order (§8-12) — closing a door with the battery disconnected defeats the automatic window-indexing and can damage the side roof panel. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-specs', make: 'Nissan', model: 'Z', y0: 2026, y1: 2026,
title: 'Engine Specifications — 2026 Nissan Z (3.0L VR30DDTT Twin-Turbo V6, 2,997 cc — Sport/Performance 400 hp / 350 lb-ft; NISMO 420 hp / 384 lb-ft — Nissan Press Kit Verified For 2026)',
oemBrand: 'Nissan spec', oemPart: 'VR30DDTT 3.0L V6 twin turbo, 2,997 cc, DOHC: Sport/Performance 400 hp @ 6,400 rpm, 350 lb-ft @ 1,600-5,600 rpm; NISMO 420 hp @ 6,400 rpm, 384 lb-ft @ 2,000-5,200 rpm (2026 Nissan Z Heritage Press Kit specifications)',
rows: [
{ brand: 'Nissan spec', part: 'VR30DDTT 3.0L V6 twin turbo, 2,997 cc, DOHC: Sport/Performance 400 hp @ 6,400 rpm, 350 lb-ft @ 1,600-5,600 rpm; NISMO 420 hp @ 6,400 rpm, 384 lb-ft @ 2,000-5,200 rpm (2026 Nissan Z Heritage Press Kit specifications)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'VR30DDTT 3.0L V6 twin turbo, 2,997 cc, DOHC: Sport/Performance 400 hp @ 6,400 rpm, 350 lb-ft @ 1,600-5,600 rpm; NISMO 420 hp @ 6,400 rpm, 384 lb-ft @ 2,000-5,200 rpm (2026 Nissan Z Heritage Press Kit specifications)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026 from primary sources read first-hand this run. Nissan USA Newsroom, 2026 Nissan Z Heritage Press Kit specifications (September 9, 2025): <b>Engine name VR30DDTT 3.0L V6 Twin Turbo; displacement 3.0 / 2997; DOHC; aluminum block/head; bore x stroke 86.0 x 86.0 mm; compression ratio 10.3; maximum engine speed 6,800 rpm; direct injection; twin turbochargers</b>. Outputs, fenced by grade: <b>Sport / Performance — 400 hp @ 6,400 rpm, 350 lb-ft @ 1,600-5,600 rpm</b>; <b>NISMO — 420 hp @ 6,400 rpm, 384 lb-ft @ 2,000-5,200 rpm</b>. The newsroom release agrees (Sport 400 hp at 6,400 rpm and 350 lb-ft; NISMO output rises to 420 hp and 384 lb-ft), and nissanusa.com agrees on the standard tune (400-horsepower, 3.0-L twin-turbo V6, VR30). The press kit also fences hardware by grade: the NISMO engine oil cooler is <b>NISMO-enhanced</b> where the standard cars use an engine-coolant type cooler. There is no other engine for the US 2026 Z on any primary source read this run. Grey rows.'
},
{
partId: 'engine-oil', make: 'Nissan', model: 'Z', y0: 2026, y1: 2026,
title: 'Engine Oil — 2026 Nissan Z (Genuine NISSAN Motor Oil 0W-20 SP, 5-5/8 qt With Filter — CARRIED From The Live 2023-2025 Z Layer)',
oemBrand: 'Nissan spec', oemPart: 'Genuine NISSAN Motor Oil 0W-20 SP (or equivalent) — 5.3 L (5-5/8 qt) with filter / 5.1 L (5-3/8 qt) without — CARRIED from the live 2023-2025 Z layer, see companion',
rows: [
{ brand: 'Nissan spec', part: 'Genuine NISSAN Motor Oil 0W-20 SP (or equivalent) — 5.3 L (5-5/8 qt) with filter / 5.1 L (5-3/8 qt) without — CARRIED from the live 2023-2025 Z layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Genuine NISSAN Motor Oil 0W-20 SP (or equivalent) — 5.3 L (5-5/8 qt) with filter / 5.1 L (5-3/8 qt) without — CARRIED from the live 2023-2025 Z layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 Nissan primary source read this run prints an oil grade or capacity (the press kit prints no fluid specs at all), so none is headlined as 2026-verified. CARRIED CONTEXT (labelled): this catalog\'s live 2023-2025 Z engine-oil entry records the spec verified identically in the 2023 Z owner\'s manual (§10-2) and the 2025 book (p.372) — <b>Genuine NISSAN Motor Oil 0W-20 SP (or equivalent)</b>, synthetic <b>0W-20 SP GF-6A</b> as the named fallback, <b>5.3 L (5-5/8 qt) with a filter change and 5.1 L (5-3/8 qt) without</b>, with both books warning that damage from oil other than as recommended is not covered under the New Vehicle Limited Warranty. The live entry prints no separate NISMO oil capacity, so none is invented here. The filter is the carried <b>15208-65F1B</b> — see the oil-filter entry and its 65F0E warning. A 2026 book read is still owed. Grey rows.'
},
{
partId: 'oil-filter', make: 'Nissan', model: 'Z', y0: 2026, y1: 2026,
title: 'Oil Filter — 2026 Nissan Z (15208-65F1B — CARRIED From The Live 2023-2025 Z Layer; 65F0E Family Does NOT Fit This Engine)',
oemBrand: 'Nissan (OEM)', oemPart: '15208-65F1B — CARRIED from the live 2023-2025 Z layer, see companion',
rows: [
{ brand: 'Nissan (OEM)', part: '15208-65F1B — CARRIED from the live 2023-2025 Z layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '15208-65F1B — CARRIED from the live 2023-2025 Z layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 Nissan primary source read this run prints a filter number, so the number is labelled carried, never 2026-verified. CARRIED CONTEXT (labelled): this catalog\'s live 2023-2025 Z oil-filter entry records the spin-on <b>15208-65F1B</b> (paired number 15208-65F1A), verified in Nissan\'s own bulletin NPSB/24-808 for the Z VR30DDTT with a <b>250 kPa relief valve</b>. <b>Major trap, carried with the number:</b> <b>15208-65F0E</b> — the standard Nissan filter and its whole WIX 51358 / FRAM PH7317 cross family — is explicitly NOT a valid replacement on this car (98 kPa bypass; Nissan warns it may cause premature engine wear), so no conventional aftermarket cross is asserted here either. Confirm by VIN before buying. Grey rows are placeholders only — the live entry\'s own rows are search-route rows, and no live row is copied into this 2026 layer.'
},
{
partId: 'coolant-antifreeze', make: 'Nissan', model: 'Z', y0: 2026, y1: 2026,
title: 'Coolant / Antifreeze — 2026 Nissan Z (Genuine NISSAN Long Life Blue, 999MP-L25500P — CARRIED From The Live 2023-2025 Z Layer; NISMO Capacities Fenced)',
oemBrand: 'Nissan (OEM)', oemPart: '999MP-L25500P — CARRIED from the live 2023-2025 Z layer, see companion; capacities carried and fenced in companion',
rows: [
{ brand: 'Nissan (OEM)', part: '999MP-L25500P — CARRIED from the live 2023-2025 Z layer, see companion; capacities carried and fenced in companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '999MP-L25500P — CARRIED from the live 2023-2025 Z layer, see companion; capacities carried and fenced in companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 Nissan primary source read this run prints a coolant spec or capacity, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled): this catalog\'s live 2023-2025 Z coolant entry records the spec verified BY NAME in the Z owner\'s manual (p.10-2) — <b>pre-diluted Genuine NISSAN Long Life Antifreeze/Coolant (blue)</b>, the genuine gallon <b>999MP-L25500P</b>, 50/50 premixed. <b>TWO circuits take it:</b> the engine cooling system AND the separate intercooler circuit — a full service needs both. Capacities as carried, FENCED by grade: <b>standard cars — engine 9-1/2 qt (automatic) / 9-3/8 qt (manual), with reservoir; intercooler 3-1/8 qt</b>; <b>NISMO only — engine 11 qt; intercooler 3-5/8 qt</b>. Never print the NISMO capacities for a standard car or the standard capacities for a NISMO. Factory-fill life 105,000 mi / 7 years per the live entry. <b>Blue only:</b> the manual warns that mixing any other coolant — including Genuine NISSAN Long Life (green) — shortens the service life. Never orange Dex-Cool, never green universal. Confirm in the 2026 book before buying. Grey rows.'
},
{
partId: 'brake-fluid', make: 'Nissan', model: 'Z', y0: 2026, y1: 2026,
title: 'Brake Fluid — 2026 Nissan Z (Genuine NISSAN Super Heavy Duty DOT 3, 999MP-A4100P — CARRIED From The Live 2023-2025 Z Layer; Manual-Car Clutch Fluid Is A Different DOT 4)',
oemBrand: 'Nissan (OEM)', oemPart: '999MP-A4100P — CARRIED from the live 2023-2025 Z layer, see companion',
rows: [
{ brand: 'Nissan (OEM)', part: '999MP-A4100P — CARRIED from the live 2023-2025 Z layer, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan (OEM)', part: '999MP-A4100P — CARRIED from the live 2023-2025 Z layer, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 Nissan primary source read this run prints a brake-fluid grade or bottle number, so none is headlined as 2026-verified. CARRIED CONTEXT (labelled): this catalog\'s live 2023-2025 Z brake-fluid entry records the spec verified BY NAME in the Z owner\'s manual (p.10-3) — <b>Genuine NISSAN Super Heavy Duty Brake Fluid or equivalent DOT 3</b> (US FMVSS No. 116), the genuine 12 oz bottle <b>999MP-A4100P</b> described verbatim in Nissan\'s own campaign-bulletin parts tables; a full flush takes several bottles. <b>Manual-transmission trap:</b> on a 6MT car the CLUTCH reservoir in the same manual table is a DIFFERENT fluid — Genuine NISSAN Brake Fluid R35 Special II or equivalent <b>DOT 4</b>, never mix different types of fluids. Do not swap the two, and never use DOT 5 silicone in either system. <b>Grade fence:</b> brake hardware differs by grade in the 2026 press kit (front rotors 12.6 in Sport / 14.0 in Performance / 15.0 in NISMO) — that is a rotor fact, not a fluid split; no grade-specific brake fluid is printed in any source read this run. Confirm in the 2026 book before buying. Grey rows.'
},
{
partId: 'transmission-fluid', make: 'Nissan', model: 'Z', y0: 2026, y1: 2026,
title: 'Transmission Fluid — 2026 Nissan Z (Both Gearboxes Verified For 2026: 6-Speed Manual Sport/Performance, 9-Speed Automatic, NISMO Automatic Only — Fluid Names CARRIED From The Live 2023-2025 Z Layer)',
oemBrand: 'Nissan spec', oemPart: 'Automatic: Genuine NISSAN Matic P ATF or equivalent; Manual: Genuine NISSAN MTF HQ Multi 75W-85 — fluid names CARRIED from the live 2023-2025 Z layer, see companion; capacities HELD',
rows: [
{ brand: 'Nissan spec', part: 'Automatic: Genuine NISSAN Matic P ATF or equivalent; Manual: Genuine NISSAN MTF HQ Multi 75W-85 — fluid names CARRIED from the live 2023-2025 Z layer, see companion; capacities HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Automatic: Genuine NISSAN Matic P ATF or equivalent; Manual: Genuine NISSAN MTF HQ Multi 75W-85 — fluid names CARRIED from the live 2023-2025 Z layer, see companion; capacities HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Verified for 2026: the gearbox assignment itself. The 2026 press kit lists the <b>6-speed close-ratio manual as standard on Sport and Performance and NOT offered on NISMO</b>, the <b>9-speed automatic as optional on Sport/Performance</b>, and a <b>NISMO-tuned 9-speed automatic as the NISMO\'s only transmission</b>; the EPA 2026 list agrees (Manual 6-spd and Automatic (S9) for the Z, Automatic (S9) only for the Z NISMO). CARRIED honestly: the fluid names are carried from this catalog\'s live 2023-2025 Z entries, which record them verified identically in the 2023 (§10-2) and 2025 (p.372) books — <b>automatic: Genuine NISSAN Matic P ATF or equivalent ONLY, do not mix with other fluids</b>, no fixed interval (the dealer reads the fluid-deterioration data with CONSULT and replaces the fluid if the count exceeds 77,000); <b>manual: Genuine NISSAN Manual Transmission Fluid (MTF) HQ Multi 75W-85</b>, with API GL-4 SAE 75W-85 as a temporary replacement only. <b>No capacity is printed for either gearbox in the owner books, so capacities are HELD here too.</b> <b>Traps:</b> this is NOT a CVT (no NS-3); GL-5 gear oil is not the manual spec; Matic P never goes in a manual box and manual gear oil never goes in the automatic; the manual car\'s clutch fluid is a third, separate fluid (see the brake-fluid entry). Note this batch covers both gearboxes in ONE entry where the live layer uses two — the fluids stay fenced by gearbox inside it. Grey rows are placeholders only.'
},
{
partId: 'fuel', make: 'Nissan', model: 'Z', y0: 2026, y1: 2026,
title: 'Fuel — 2026 Nissan Z (Premium Gasoline, EPA — Automatic 22 Combined, Manual 20 Combined, NISMO 19 Combined — Verified For 2026)',
oemBrand: 'Nissan spec', oemPart: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings; press kit recommends Premium unleaded) — Automatic (S9) 22 MPG combined (19 city / 28 hwy); Manual 6-spd 20 MPG combined (18 / 24); NISMO Automatic 19 MPG combined (17 / 24)',
rows: [
{ brand: 'Nissan spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings; press kit recommends Premium unleaded) — Automatic (S9) 22 MPG combined (19 city / 28 hwy); Manual 6-spd 20 MPG combined (18 / 24); NISMO Automatic 19 MPG combined (17 / 24)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Premium gasoline (EPA FuelEconomy.gov 2026 listings; press kit recommends Premium unleaded) — Automatic (S9) 22 MPG combined (19 city / 28 hwy); Manual 6-spd 20 MPG combined (18 / 24); NISMO Automatic 19 MPG combined (17 / 24)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'EPA FuelEconomy.gov, Gas Mileage of 2026 Nissan Z (read first-hand this run), governs the fuel-type and economy headline: exactly three configurations, all <b>Premium Gasoline</b> — <b>2026 Nissan Z, 6 cyl, 3.0 L, Automatic (S9): 22 MPG combined (19 city / 28 hwy), 4.5 gal/100 mi</b>; <b>2026 Nissan Z, 6 cyl, 3.0 L, Manual 6-spd: 20 combined (18 / 24), 5.0 gal/100 mi</b>; <b>2026 Nissan Z NISMO, 6 cyl, 3.0 L, Automatic (S9): 19 combined (17 / 24), 5.3 gal/100 mi</b>. The 2026 press kit\'s own EPA Estimated Fuel Economy table prints the identical figures by grade and transmission (Sport/Performance MT 18/24/20, AT 19/28/22, NISMO AT 17/24/19) and its specification table lists <b>Recommended fuel: Premium unleaded</b> for all grades — the two primary sources agree exactly. No AKI/octane number and no tank capacity is printed in the 2026 primary sources read this run, so neither is headlined. <b>Fence:</b> the NISMO has no manual configuration in either 2026 source — never print a NISMO manual MPG figure. Grey rows.'
},
{
partId: 'cabin-air-filter', make: 'Nissan', model: 'Z', y0: 2026, y1: 2026,
title: 'Cabin Air Filter — 2026 Nissan Z (Number HELD For 2026, Order By VIN)',
oemBrand: 'Nissan spec', oemPart: 'Cabin air filter — number HELD for 2026, see companion',
rows: [
{ brand: 'Nissan spec', part: 'Cabin air filter — number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Cabin air filter — number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026 — and held in the live layer too: this catalog has NO live cabin-air-filter entry for the Z in any year, because the Batch 160 build note records the part as HELD ENTIRELY for the RZ34 (no OEM number or maker row verified for this car). No 2026 primary source read this run prints a cabin filter number, so none is headlined and there is no earlier-year Z number to carry. <b>Trap carried from the live build note:</b> ECOGARD XC10177 is 370Z-only per ECOGARD\'s own product data — a roundup-site trap for this car; do not buy it on a Z listing. Match the element removed or confirm by VIN at a Nissan parts counter. Grey rows are placeholders only.'
},
{
partId: 'engine-air-filter', make: 'Nissan', model: 'Z', y0: 2026, y1: 2026,
title: 'Engine Air Filter — 2026 Nissan Z (Nissan Element Number HELD For 2026 — Twin Elements, Replace Both, Order By VIN)',
oemBrand: 'Nissan spec', oemPart: 'Engine air filter elements (pair — twin airboxes, job quantity 2) — Nissan number HELD for 2026, see companion',
rows: [
{ brand: 'Nissan spec', part: 'Engine air filter elements (pair — twin airboxes, job quantity 2) — Nissan number HELD for 2026, see companion', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Nissan spec', part: 'Engine air filter elements (pair — twin airboxes, job quantity 2) — Nissan number HELD for 2026, see companion', price: '—', where: 'eBay', nolisting: true },
],
companion: 'HELD honestly for 2026: the Nissan element number is held in the live layer too, and no 2026 primary source read this run prints one, so no number is headlined. What the live 2023-2025 Z entry does verify, carried here as labelled context: this car has <b>TWIN airboxes</b> — a complete service replaces <b>TWO elements</b> (the pair is the job quantity; never service just one side), and Nissan USA\'s own maintenance page for this car is titled \'Engine air filter (2 filters)\' (replace every 30,000 mi / 36 mo). The live entry\'s maker-verified pairs (K&N 33-5135 and aFe 30-10408DM, both verified by maker data naming the 2023-2025 Z) are named here only as earlier-year context — they are NOT asserted for 2026 and no row for them is carried into this layer. Nissan\'s own 16546- element number was not printed in any primary source read for this catalog, so it is held rather than guessed. <b>Trap:</b> 16546-JK20A pairs fit the 350Z/370Z twin intakes and look tailor-made — they are a different panel and do NOT fit this car. Match the elements removed or confirm by VIN at a Nissan parts counter. Grey rows are placeholders only.'
},
{
partId: 'spark-plugs', make: 'Nissan', model: 'Z', y0: 2026, y1: 2026,
title: 'Spark Plugs — 2026 Nissan Z (NGK DILKAR8K8G, Set Of 6 — CARRIED From The Live 2023-2025 Z Layer; Nissan Box Number Held)',
oemBrand: 'NGK', oemPart: '96008 DILKAR8K8G (set of 6) — CARRIED from the live 2023-2025 Z layer, see companion; Nissan 22401 box number held',
rows: [
{ brand: 'NGK', part: '96008 DILKAR8K8G (set of 6) — CARRIED from the live 2023-2025 Z layer, see companion; Nissan 22401 box number held', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'NGK', part: '96008 DILKAR8K8G (set of 6) — CARRIED from the live 2023-2025 Z layer, see companion; Nissan 22401 box number held', price: '—', where: 'eBay', nolisting: true },
],
companion: 'CARRIED honestly for 2026: no 2026 Nissan primary source read this run prints a plug type, so the plug is labelled carried, never 2026-verified — the job quantity is stated plainly in the headline (<b>set of 6</b> for this V6, verified as 6 cyl / 3.0 L in both the 2026 press kit and the EPA 2026 listings; a single plug is never the job). CARRIED CONTEXT (labelled): this catalog\'s live 2023-2025 Z spark-plug entry records the plug type printed in Nissan\'s own owner\'s-manual spec table for this car (p.10-9) — <b>NGK DILKAR8K8G</b> (NGK stock 96008), iridium-tipped, gap <b>0.031 in (0.8 mm)</b>, replaced at 105,000 mi on Nissan\'s schedule. <b>Held inside this entry:</b> Nissan\'s 22401-series box number — the live entry holds it because the circulating candidate rests on secondary sources whose NGK crosses conflict (one cross table ties it to DILKAR8P8SY, a different plug), and nothing was imported from the Q50/Q60 on shared-VR30 logic; that hold stands for 2026. <b>Trap:</b> one-step-colder tuner plugs (NGK LFR7AIX and the like) are for tuned cars on a tuner\'s gap spec — a stock car takes the DILKAR8K8G at the factory gap. Buy the genuine plug when buying — counterfeit iridium plugs are judged on seller and listing evidence at hunt time, never on price alone. Grey rows.'
}
], [552,1510,1511,1512,1513,5090,5091,5092,5093,5094,5095,5096,5097,5098,5099,5100,5101,5102,23616,23617,23618,23619,23620,23621,23622,23623,23624,23625]);
